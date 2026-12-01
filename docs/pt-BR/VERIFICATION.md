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

## Banco descartável e reinício

Execute `make test-db` na raiz para criar uma base temporária, passar seu DSN
às suítes de Go e remover a base ao final. Se você administra a base de teste,
defina `SCOPEWEAVER_TEST_DSN` com um nome que comece por `scopeweaver_test_`.
As suítes não usam o DSN da aplicação como alternativa. Sem a variável de
teste, os cenários que precisam de PostgreSQL são pulados.

O smoke também executa `node e2e/settings-locale-restart.mjs` em uma base
própria e temporária. O teste salva `pt-BR` pela API, encerra o processo,
inicia outro binário no mesmo banco com padrão `en` e consulta a configuração.
A conexão de testes precisa de permissão para criar e remover essa base.

## Launcher do Windows

Em Windows com Node.js e Go disponíveis no PATH, execute a partir da raiz.

```powershell
node e2e/windows-launcher.mjs
```

O fixture usa executáveis de teste e confere a saída UTF-8, argumentos e
códigos de saída e reinício, incluindo `pt-PT` como alias de `pt-BR`. O job
`windows` registra a execução nativa para o commit candidato.

## Adaptador

Os testes de protocolo e idioma rodam em `adapters/agent` com `npm test`.
O teste integrado do adaptador exige uma base descartável
`scopeweaver_adapter_*`, com o DSN em `SCOPEWEAVER_TEST_DSN`. Execute na raiz
depois de preparar essa base.

```bash
SCOPEWEAVER_ADAPTER_E2E=1 go test ./server -run '^TestAgentAdapterE2E$' -count=1 -v
```

Consulte os [comandos de contribuição](../../CONTRIBUTING.pt-BR.md#localização-e-testes) e os
[registros de verificação datados](../VERIFICATION.md). Cada resultado se refere
ao commit, às versões e aos ambientes registrados no documento original.
