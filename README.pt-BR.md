# ScopeWeaver

[English](README.md) · [한국어](README.ko.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [Español](README.es.md) · Português (Brasil)

O ScopeWeaver reúne tarefas, ativos, evidências e revisão humana em um console
auto-hospedado. O aplicativo usa um servidor em Go, uma interface Next.js
integrada e PostgreSQL. Use-o somente para pesquisa em sistemas próprios em
ambientes locais isolados. As condições completas constam na
[licença e nas regras de uso](README.md#license-and-disclaimer).

## Fork

Este fork adiciona português do Brasil e acompanha as mudanças do repositório
original do ScopeWeaver. Clone [o fork](https://github.com/ciadosdescontos/scopeweaver)
e consulte o [guia de manutenção](CONTRIBUTING.pt-BR.md#manutenção-do-fork).
Compile a partir do checkout do fork para rodar suas mudanças. Os links de
releases, as referências a imagens publicadas e o atualizador do aplicativo
apontam para as distribuições do projeto original.

## Idioma

Selecione **Português (Brasil)** no seletor da interface. O navegador lembra sua
preferência. Uma instalação nova abre a interface em inglês. A configuração de
idioma do servidor vale para requisições que chegam sem preferência.

Para definir o idioma do servidor pelo ambiente, use
`SCOPEWEAVER_LANGUAGE=pt-BR`. O valor salvo em `language` no servidor tem
precedência. A negociação resolve `pt` e variantes como `pt-PT` para `pt-BR`.
Clientes HTTP seguem a ordem `lang`, `Accept-Language`,
`scopeweaver_locale` e padrão do servidor. Configurações que aceitam apenas IDs
canônicos, como o adaptador independente, usam `pt-BR`.

Os rótulos da interface, os instaladores e as mensagens para o operador usam
português do Brasil. A interface preserva os rascunhos, os registros existentes,
os nomes de campos e as evidências brutas ao trocar de idioma. As instruções
operacionais dos agentes usam o texto de origem.

## Instalação e configuração

Escolha uma das distribuições existentes e siga as instruções da
[instalação](README.md#installation) para a sua plataforma. Prepare um banco
PostgreSQL antes de iniciar o servidor. Para configurar a conta de administrador
em uma instalação local, abra `http://localhost:8787/setup` no primeiro acesso.

- [Instalador interativo](README.md#option-1-one-click-install-script-recommended)
- [Docker Compose](README.md#option-2-docker-compose-manual)
- [Binário pré-compilado](README.md#option-3-download-a-prebuilt-binary-releases)
- [Compilação a partir do código-fonte](README.md#option-4-build-a-single-binary-from-source)

O guia de [provedores de LLM](docs/pt-BR/llm-providers.md) explica a separação
entre a configuração do aplicativo e as credenciais do provedor. Consulte
[atualização](README.md#updating) para escolher o procedimento correspondente à
forma de instalação.

## Documentação

- [Índice da documentação](docs/pt-BR/README.md)
- [Guia para contribuir](CONTRIBUTING.pt-BR.md)
- [Proveniência](docs/pt-BR/PROVENANCE.md)
- [Verificação e limitações](docs/pt-BR/VERIFICATION.md)
- [Licença AGPL-3.0](LICENSE)
