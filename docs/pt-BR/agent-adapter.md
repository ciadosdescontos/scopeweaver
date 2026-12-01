# Adaptador para Claude Code, Codex e Pi

O adaptador independente consulta um servidor ScopeWeaver pelo contrato HTTP
autenticado. Ele usa Node.js 22 ou superior e acompanha os ZIPs em
`adapters/agent/`. Claude Code e Codex usam o transporte MCP por entrada e
saída padrão. Pi usa a extensão do pacote. O servidor controla as permissões.

## Idioma e conexão

| Variável | Finalidade |
| --- | --- |
| `SCOPEWEAVER_LANGUAGE` | Use `pt-BR` para receber diagnósticos do adaptador em português. Inglês é o padrão. |
| `SCOPEWEAVER_URL` | Origem HTTPS ou HTTP de loopback. O padrão é `http://127.0.0.1:8787`. |
| `SCOPEWEAVER_TOKEN` | Token de uma sessão autenticada. Tem precedência sobre a senha. |
| `SCOPEWEAVER_PASSWORD` | Senha de administrador usada no primeiro pedido autenticado, quando nenhum token foi fornecido. |
| `SCOPEWEAVER_TIMEOUT_MS` | Prazo por requisição. Aceita inteiros de 1 a 120.000 e usa 30.000 por padrão. |

Use um gerenciador de segredos ou o ambiente privado do cliente para as
credenciais. Um token inválido ou expirado produz erro. A consulta é o modo
padrão. Os envios que alteram estado dependem de permissões explícitas.

A variável aceita os IDs canônicos `en`, `ko`, `zh-Hans`, `zh-Hant`, `ja`,
`es` e `pt-BR`. Use `pt-BR` na configuração do adaptador. Ele localiza
títulos, descrições e diagnósticos próprios e envia `Accept-Language: pt-BR`
ao servidor. Os nomes do protocolo, campos e dados retornados conservam os
valores originais. Cada cliente tem sua própria preferência. O pacote inclui
os catálogos e funciona sem os arquivos de idioma da raiz do repositório.

## Verificação

Dentro de `adapters/agent/`, execute `npm ci` e `npm test`. Em um checkout de
desenvolvimento, `npm run check` verifica o código do pacote. Os testes
cobrem o catálogo interno, o cabeçalho de idioma, as mensagens de erro e
a rejeição de valores fora do conjunto canônico.

Para um teste integrado com PostgreSQL descartável, consulte a
[verificação do adaptador](VERIFICATION.md#adaptador). As restrições de uso
estão no [README do projeto](../../README.md#license-and-disclaimer).
