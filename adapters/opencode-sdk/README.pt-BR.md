# Ponte OpenCode SDK

A ponte fornece ao ScopeWeaver uma integração opcional com runtimes OpenCode
fixados. O modo `native` usa a versão 2.3.0. O modo `legacy` usa a versão
1.19.4. O processo da ponte, o token `SCOPEWEAVER_OPENCODE_TOKEN` e as
credenciais do provedor são configurados separadamente.

Mantenha a ponte em loopback. Um endpoint local pode encaminhar chamadas a um
provedor remoto. A política de inferência local do ScopeWeaver trata esse caso
separadamente. Os runtimes de inferência da ponte exigem a limpeza de grupos de
processos POSIX e são rejeitados no Windows.

## Versões e formatos

| Modo | Componentes fixados |
| --- | --- |
| `native` (padrão) | CLI, cliente e SDK OpenCode 2.3.0 |
| `legacy` | CLI e SDK OpenCode 1.19.4 |

A ponte rejeita outras versões do SDK. O modo legado aceita valores JSON
representáveis com segurança e pode normalizar espaços e escapes
equivalentes. O valor absoluto dos inteiros deve ser de até
9.007.199.254.740.991. O modo legado rejeita históricos opacos ou assinados
e opções de provedor que não fazem parte de seu contrato.

## Protocolo e diagnósticos

O protocolo autenticado `scopeweaver-opencode-sdk` usa a versão 1. A
transmissão usa NDJSON e termina com um único `message_stop` em caso de
sucesso. Os códigos `quota_exhausted`, `context_length_exceeded` e
`free_tier_restricted` distinguem falhas estruturadas do provedor. Os erros
genéricos de autenticação, limite de requisições ou indisponibilidade
conservam suas próprias classificações.

## Perfil e Downgrade

O token salvo vale para o mesmo endpoint do perfil. Mudanças de endpoint ou
formato exigem a credencial correspondente. `localhost`, `127.0.0.1` e
`::1` representam origens distintas para esse fim.

Binários anteriores ao formato `opencode-sdk` só conseguem iniciar quando
o banco já está livre desses perfis. Antes de voltar a uma versão anterior,
faça backup e converta ou remova os perfis incompatíveis usando a versão
atual. Para os detalhes de versão e configuração, consulte a
[referência do pacote](README.md) e o [guia do provedor](../../docs/pt-BR/llm-providers.md).
