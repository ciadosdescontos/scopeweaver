# Como contribuir com o ScopeWeaver

[English](CONTRIBUTING.md) · [한국어](CONTRIBUTING.ko.md) · [简体中文](CONTRIBUTING.zh-Hans.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [日本語](CONTRIBUTING.ja.md) · [Español](CONTRIBUTING.es.md) · Português (Brasil)

O projeto recebe correções, documentação, testes, atualizações de dependências e
backports do ARTEX. Consulte as [regras de uso](README.md#license-and-disclaimer).
Proponha mudanças maiores em uma issue e mantenha cada PR focado em um assunto.

## Localização e testes

Cubra os sete idiomas distribuídos em mensagens ao usuário e guias mantidos.
Use o inglês como referência para as chaves, o significado e os marcadores.
Preserve identificadores, comandos, dados do usuário e evidências brutas.
Consulte o [guia de localização](docs/pt-BR/i18n.md).

Adicione ou atualize testes que falhariam sem a mudança. Use apenas bancos
PostgreSQL descartáveis, com prefixo `scopeweaver_test_` ou
`scopeweaver_adapter_` no teste E2E do adaptador. Registre no PR o que foi
verificado e eventuais pendências. Ao portar uma mudança do ARTEX, credite o
commit e a autoria conforme o [guia original](CONTRIBUTING.md#requirements-for-a-pull-request).

Use os comandos abaixo a partir da raiz do repositório. `make test-db` requer o
PostgreSQL de testes e cria uma base descartável para a execução.

```bash
(cd third_party/norma && go test ./... -count=1)
make test-db
(cd web && npm ci && npm test && npm run build:static)
(cd adapters/agent && npm ci && npm test && npm run check)
node e2e/script-locales.mjs
node tools/validate-landing.mjs
```

No Windows, execute `node e2e/windows-launcher.mjs` para conferir o launcher
nativo. O [guia de verificação](docs/pt-BR/VERIFICATION.md) descreve os cenários
de navegador e a configuração do banco descartável.

## Revisão e integração

1. Crie uma branch `feat/*` ou `fix/*` a partir do `dev` atualizado.
2. Abra o PR contra `dev` e aguarde os checks exigidos e a revisão humana.
3. Depois da integração, aguarde os checks no commit exato de `dev`. A promoção
   para `main` usa um PR de `dev` e um commit de merge.
4. Verifique novamente os checks em `main`.

Os checks exigidos são `branch-policy`, `frontend`, `agent-adapter`, `backend`,
`windows`, `chat-browser` e `smoke`. O mantenedor faz a revisão humana final
antes de qualquer merge. Consulte os
[comandos e detalhes no guia original](CONTRIBUTING.md#checks-to-run).

As contribuições seguem a [AGPL-3.0](LICENSE).
