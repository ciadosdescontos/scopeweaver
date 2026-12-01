import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const dsn = new URL(process.env.SCOPEWEAVER_PG_DSN || process.env.ARTEX_PG_DSN || "");
assert.ok(["postgres:", "postgresql:"].includes(dsn.protocol), "requires PostgreSQL");
assert.match(dsn.pathname, /^\/scopeweaver_test_[a-z0-9_]+$/, "requires a disposable database");
for (const key of ["dbname", "database", "service"]) {
  assert.ok(!dsn.searchParams.has(key), `database must be selected by the DSN path, not the ${key} option`);
}
assert.ok(process.env.SCOPEWEAVER_BINARY, "requires SCOPEWEAVER_BINARY");
const binary = resolve(process.env.SCOPEWEAVER_BINARY);
const admin = new URL(dsn);
admin.pathname = "/postgres";
const database = `scopeweaver_test_locale_${randomUUID().replaceAll("-", "")}`;
dsn.pathname = `/${database}`;
// Use the same connection defaults for psql and the isolated backend.
const dbEnv = {
  PATH: process.env.PATH,
  PGHOST: process.env.PGHOST,
  PGPORT: process.env.PGPORT,
  PGUSER: process.env.PGUSER,
  PGPASSWORD: process.env.PGPASSWORD,
  PGPASSFILE: process.env.PGPASSFILE,
  PGSSLMODE: process.env.PGSSLMODE,
  PGSSLROOTCERT: process.env.PGSSLROOTCERT,
  PGSSLCERT: process.env.PGSSLCERT,
  PGSSLKEY: process.env.PGSSLKEY,
};
const sql = (statement) => execFileSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-d", admin.href, "-c", statement], {
  env: dbEnv,
  stdio: ["ignore", "ignore", "inherit"],
});

async function withServer(dir, callback) {
  const listener = createServer();
  listener.listen(0, "127.0.0.1");
  await once(listener, "listening");
  const port = listener.address().port;
  await new Promise((done, reject) => listener.close((error) => error ? reject(error) : done()));

  const child = spawn(join(dir, "scopeweaver"), ["-addr", `127.0.0.1:${port}`, "-proxy", "", "-data", join(dir, "data")], {
    cwd: dir,
    env: {
      ...dbEnv,
      SCOPEWEAVER_PG_DSN: dsn.href,
      SCOPEWEAVER_LANGUAGE: "en",
      SCOPEWEAVER_SKILL_DIR: join(dir, "skills"),
    },
    stdio: "ignore",
  });
  await once(child, "spawn");
  const exited = once(child, "exit");
  const api = (path, options) => fetch(`http://127.0.0.1:${port}/api/${path}`, {
    signal: AbortSignal.timeout(2000),
    ...options,
  });
  try {
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline && child.exitCode === null && child.signalCode === null) {
      const status = await api("auth/status").catch(() => null);
      if (status?.ok) {
        await status.body.cancel();
        return await callback(api);
      }
      await status?.body?.cancel();
      await delay(250);
    }
    throw new Error("Locale fixture server did not become ready");
  } finally {
    child.kill("SIGTERM");
    const kill = setTimeout(() => child.kill("SIGKILL"), 5000);
    try {
      await exited;
    } finally {
      clearTimeout(kill);
    }
  }
}

const dir = mkdtempSync(join(tmpdir(), "scopeweaver-locale-restart-"));
const password = randomUUID();
const post = (body) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
let created = false;
try {
  copyFileSync(binary, join(dir, "scopeweaver"));
  chmodSync(join(dir, "scopeweaver"), 0o700);
  mkdirSync(join(dir, "skills"));
  sql(`CREATE DATABASE ${database}`);
  created = true;
  await withServer(dir, async (api) => {
    const init = await api("auth/init", post({ password }));
    assert.equal(init.status, 200);
    assert.equal(init.headers.get("content-language"), "en");
    const { token } = await init.json();
    assert.ok(token, "fixture initialization must return a login token");
    const saved = await api("settings", {
      ...post({ language: "pt-BR" }),
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    });
    assert.equal(saved.status, 200);
    assert.equal((await saved.json()).language, "pt-BR");
  });
  await withServer(dir, async (api) => {
    const login = await api("auth/login", post({ username: "ARTEX", password }));
    assert.equal(login.status, 200);
    const { token } = await login.json();
    assert.ok(token, "fixture login must return a token after restart");
    const settings = await api("settings", { headers: { Authorization: `Bearer ${token}` } });
    assert.equal(settings.status, 200);
    assert.equal(settings.headers.get("content-language"), "pt-BR");
    assert.equal((await settings.json()).language, "pt-BR");
  });
  console.log("PASS [pt-BR] server restart preserves the saved language over the environment default");
} finally {
  try {
    if (created) sql(`DROP DATABASE ${database} WITH (FORCE)`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
