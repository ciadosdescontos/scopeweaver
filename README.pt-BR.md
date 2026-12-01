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

O ScopeWeaver requer PostgreSQL. Cada banco e diretório de dados deve ter uma
única instância ativa. Se já houver uma instalação, faça backup do banco e de
`data/` antes de substituir a instância.

### Instalador interativo

Em um checkout do fork, execute `SCOPEWEAVER_LANGUAGE=pt-BR ./install.sh`.
O instalador oferece duas opções.

- **Docker** inicia a aplicação e o PostgreSQL. A senha do banco fica em
  `.env`. Pressione Enter no campo de senha para gerar uma.
- **Compilação local** usa um PostgreSQL existente ou inicia o banco com
  Docker. O instalador grava a conexão em `config.json`, compila o frontend e
  o servidor e inicia a aplicação.

As respostas `y/n`, os nomes dos comandos e as opções de linha de comando
mantêm a grafia original.

### Docker Compose

Para montar a imagem a partir do checkout, crie `.env` usando `.env.example`
como base, caso ainda não exista. Defina `POSTGRES_PASSWORD` nesse arquivo
antes de iniciar os serviços.

```bash
docker compose up -d --build
```

O volume PostgreSQL e os diretórios `data/` e `skills/` persistem entre
recriações do serviço. Abra `http://localhost:8787/setup` no primeiro acesso
para definir a senha de administrador.

### Binário pré-compilado

Extraia o arquivo `scopeweaver-<versão>-<sistema>-<arquitetura>.zip` para a sua
plataforma e prepare o PostgreSQL separadamente. Para uma instalação nova,
copie `config.example.json` para `config.json` e preencha os campos de
conexão. Em uma instalação existente, preserve o arquivo e confirme quais
variáveis de ambiente estão ativas.

Em PowerShell, você pode verificar a conexão com os mesmos dados do
`config.json` antes de iniciar. Substitua a porta, o usuário e o banco pelos
valores reais.

```powershell
Test-NetConnection 127.0.0.1 -Port 5432
psql -h 127.0.0.1 -p 5432 -U artex -d artex -W -c "SELECT current_database(), current_user, inet_server_port();"
```

Inicie com `.\start.bat` no Windows ou `./start.sh` no Linux e no macOS.
O launcher supervisiona o processo e aplica o reinício após atualizações.
Se aparecer `connection refused`, interrompa com Ctrl+C e confirme que
o PostgreSQL aceita login no host e na porta configurados. O log de
inicialização informa qual arquivo de configuração a aplicação usou.
`SCOPEWEAVER_CONFIG` seleciona outro arquivo e `SCOPEWEAVER_PG_DSN`
prevalece sobre os campos de conexão. Se uma instalação existente abrir
`/setup` inesperadamente, confirme a conexão e o nome do banco antes de
continuar.

### Compilação a partir do código-fonte

Com Node.js e Go nas versões indicadas no repositório, execute a partir da raiz.

```bash
(cd web && npm ci && npm run build:static)
mkdir -p server/webui/dist
rsync -a --delete web/out/ server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -o scopeweaver ./cmd/scopeweaver
```

A tag de build `embedui` inclui a interface estática no binário.
`./build.sh --release` gera os arquivos de distribuição para Linux e macOS
em amd64/arm64 e Windows em amd64. Os pacotes incluem os avisos de licença.

## Atualização

Revise as mudanças do fork pelo [fluxo de manutenção](CONTRIBUTING.pt-BR.md#manutenção-do-fork)
e faça backup antes de atualizar. Os procedimentos de atualização reiniciam o
serviço e podem interromper operações em andamento.

- **Docker Compose do fork.** Com o checkout na revisão desejada, execute
  `docker compose up -d --build scopeweaver` para recriar o serviço a partir
  do código dessa revisão.
- **Instalação local do fork.** Recompile a interface e o binário da revisão
  desejada e depois reinicie o serviço com o launcher da sua plataforma.
- **Pacote de release.** Compare a soma do arquivo com o `SHA256SUMS` da
  mesma release. Pare o processo antes de substituir o executável e preserve
  `config.json`, `data/` e o banco. O botão de atualização do aplicativo
  usa as releases do projeto original.

O guia de [provedores de LLM](docs/pt-BR/llm-providers.md) descreve a
configuração do aplicativo e o armazenamento de credenciais.

## Documentação

- [Índice da documentação](docs/pt-BR/README.md)
- [Guia para contribuir](CONTRIBUTING.pt-BR.md)
- [Proveniência](docs/pt-BR/PROVENANCE.md)
- [Verificação e limitações](docs/pt-BR/VERIFICATION.md)
- [Licença AGPL-3.0](LICENSE)
