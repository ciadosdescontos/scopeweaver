# Verificação e limitações

Os checks de CI cobrem frontend, backend, adaptador, launcher nativo do Windows
e navegação com o binário real. Para reproduzir testes que escrevem no banco,
use uma base PostgreSQL descartável `scopeweaver_test_*` e defina
`SCOPEWEAVER_TEST_DSN`. O fixture E2E do adaptador usa uma base
`scopeweaver_adapter_*`.

A verificação de idioma inclui catálogos, normalização, persistência, o idioma
da primeira requisição e a reconexão de eventos. A inspeção estática do
`start.bat` e a execução nativa em Windows são verificações distintas.

Consulte os [comandos de contribuição](../../CONTRIBUTING.md#checks-to-run) e os
[registros de verificação datados](../VERIFICATION.md). Cada resultado se refere
ao commit, às versões e aos ambientes registrados no documento original.
