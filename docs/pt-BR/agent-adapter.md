# Adaptador para Claude Code, Codex e Pi

O adaptador independente consulta um servidor ScopeWeaver pelo contrato HTTP
autenticado. Ele usa Node.js 22 ou superior. O servidor continua responsável pelo
modelo e pelas políticas de execução.

- Use `SCOPEWEAVER_LANGUAGE=pt-BR` para localizar os diagnósticos do pacote.
- Defina `SCOPEWEAVER_URL` com a origem do servidor. O adaptador aceita HTTPS
  ou HTTP de loopback.
- Configure a autenticação no ambiente por `SCOPEWEAVER_TOKEN` ou
  `SCOPEWEAVER_PASSWORD`. Trate as credenciais como segredos.
- As consultas estão disponíveis por padrão. Operações de escrita dependem de
  configuração explícita do operador. Respeite as
  [regras de uso](../../README.md#license-and-disclaimer).

A [referência do pacote](../../adapters/agent/README.md) descreve os campos da
configuração e os ambientes verificados.
