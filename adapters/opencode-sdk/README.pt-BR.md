# Ponte OpenCode SDK

A ponte fornece ao ScopeWeaver uma integração opcional com runtimes OpenCode
fixados. O modo `native` usa a versão 2.3.0. O modo `legacy` usa a versão
1.19.4. O processo da ponte, o token `SCOPEWEAVER_OPENCODE_TOKEN` e as
credenciais do provedor são configurados separadamente.

Mantenha a ponte em loopback. Um endpoint local pode encaminhar chamadas a um
provedor remoto. A política de inferência local do ScopeWeaver trata esse caso
separadamente. Os runtimes de inferência da ponte exigem a limpeza de grupos de
processos POSIX e são rejeitados no Windows.

Confira as [versões, o protocolo e os limites suportados](README.md) antes de
configurar um perfil. Consulte o [guia do provedor](../../docs/pt-BR/llm-providers.md)
sobre a configuração do aplicativo.
