# Proveniência e modificações

O ScopeWeaver deriva do [Autumn-27/ARTEX](https://github.com/Autumn-27/ARTEX) no
commit `160fe13`. O projeto é mantido separadamente em
[cskwork/scopeweaver](https://github.com/cskwork/scopeweaver). A
[licença AGPL-3.0](../../LICENSE), os créditos dos autores e o histórico do
projeto original acompanham a distribuição.

[ciadosdescontos/scopeweaver](https://github.com/ciadosdescontos/scopeweaver) é
um fork de `cskwork/scopeweaver` no GitHub e acrescenta o português do Brasil.
Consulte o [guia de manutenção](../../CONTRIBUTING.pt-BR.md#manutenção-do-fork).

O módulo Go é `github.com/cskwork/scopeweaver`. O ponto de entrada é
`./cmd/scopeweaver`, e os pacotes seguem
`scopeweaver-<version>-<os>-<arch>.zip`. Variáveis `ARTEX_*`, algumas opções de
banco de dados e o usuário legado `ARTEX` têm funções de compatibilidade.

O SDK Norma incluído em `third_party/norma` mantém sua licença Apache-2.0.
[THIRD_PARTY_NOTICES.txt](../../THIRD_PARTY_NOTICES.txt) acompanha a distribuição.
Consulte o [registro completo das modificações](../PROVENANCE.md) e o
[histórico de versões](../../CHANGELOG.md) para commits e datas.
