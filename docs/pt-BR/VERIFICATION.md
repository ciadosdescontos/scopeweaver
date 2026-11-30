# Verificação e limitações

Os checks de CI cobrem frontend, backend, adaptador, launcher nativo do Windows
e navegação com o binário real. Para reproduzir testes que escrevem no banco,
use uma base PostgreSQL descartável `scopeweaver_test_*` e defina
`SCOPEWEAVER_TEST_DSN`. O fixture E2E do adaptador usa uma base
`scopeweaver_adapter_*`.

A verificação de idioma inclui catálogos, normalização, persistência, o idioma
da primeira requisição e a reconexão de eventos. A inspeção estática do
`start.bat` e a execução nativa em Windows são verificações distintas.

O smoke usa o frontend estático integrado a um binário construído no mesmo
checkout. Inicie esse binário em loopback com uma base nova de teste. Em seguida,
execute a suíte com `SCOPEWEAVER_URL`, `SCOPEWEAVER_PG_DSN` e
`SCOPEWEAVER_BINARY` apontando para essa instância de teste.

```bash
cd e2e
npm ci
npx playwright install chromium
npm run smoke
```

O smoke desativa e restaura conexões no banco de teste para verificar a tela de
configuração durante uma falha. Use uma base exclusiva da execução. A suíte
registra capturas e resultados no diretório `e2e/e2e-results/`.

Consulte os [comandos de contribuição](../../CONTRIBUTING.md#checks-to-run) e os
[registros de verificação datados](../VERIFICATION.md). Cada resultado se refere
ao commit, às versões e aos ambientes registrados no documento original.
