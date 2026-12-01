# Português do Brasil no ScopeWeaver

**Approved**: 2026-11-30 - user: "Perfeito, plano aprovado. Siga em frente"

> Plano para revisão. Após aprovação, cada critério vira uma verificação com evidência em `tlc-implement`.

## Problem

Quem opera ou avalia o ScopeWeaver em português precisa recorrer a outro idioma para configurar o aplicativo, entender mensagens do servidor e consultar a documentação. O seletor e o registro compartilhado oferecem seis idiomas, e a landing page publica essas mesmas seis opções.

A entrega disponibiliza o português do Brasil como sétimo idioma do aplicativo, com a mesma cobertura de mensagens, instaladores, adaptador, documentação e landing page dos idiomas atuais.

## Shape

O aplicativo amplia o registro compartilhado e reaproveita os catálogos e a persistência existentes. A normalização continua nos módulos puros de Go e TypeScript, cobertos pelos mesmos vetores de teste. As superfícies distribuídas de forma independente mantêm suas próprias mensagens e são verificadas contra o registro no repositório.

1. `locale/definitions.json` (exists) publica `pt-BR`, o nome nativo, a configuração regional do Intl e o alias `pt`.
2. `web/src/i18n` (exists) oferece a opção no seletor, renderiza o catálogo, aplica a formatação brasileira e salva a preferência no armazenamento local e no cookie. A primeira requisição da aplicação lê a preferência antes da hidratação.
3. `server/locale.go` e `locale` (exists) negociam o idioma, informam `Content-Language` e fornecem as mensagens do servidor. A configuração `language` e a preferência das tarefas continuam nos mecanismos existentes. Relatórios usam o idioma da requisição de exportação.
4. Scripts de raiz e `adapters/agent` (exists) entregam mensagens em `pt-BR` em seus respectivos pacotes. Os scripts mantêm suas regras de normalização e precedência. A configuração do adaptador recebe o ID canônico.
5. `landing` (exists) publica `/scopeweaver/pt-BR/` com links recíprocos. `docs` (exists) reúne os guias em português e as referências cruzadas das edições mantidas.

```mermaid
flowchart LR
    Registry["1. locale/definitions.json"]
    Web["2. web/src/i18n"]
    Server["3. server/locale.go e locale"]
    Packages["4. Scripts de raiz e adapters/agent"]
    Public["5. landing e docs"]
    Registry --> Web
    Registry --> Server
    Registry -. verificação de paridade .-> Packages
    Registry -. verificação de paridade .-> Public
    Web -->|"lang, Accept-Language, cookie"| Server
```

**Changes underneath**

| Frente | Mudança |
| --- | --- |
| Domínio | As preferências aceitam um sétimo valor canônico. A negociação reconhece o código de idioma primário `pt`. |
| Dados existentes | `pt-BR` passa a ser um valor dos campos de idioma existentes. O banco mantém o esquema atual e os registros anteriores são lidos como estão. |
| Leitores | Seletor, formatação, requisições HTTP e SSE, configurações do servidor, idioma das tarefas, relatórios, notificações, instaladores, adaptador, landing page e documentação. |

```mermaid
erDiagram
    LOCALE_DEFINITION ||--o{ BROWSER_PREFERENCE : identifies
    LOCALE_DEFINITION ||--o| SERVER_LANGUAGE_SETTING : identifies
    LOCALE_DEFINITION ||--o{ TASK_LANGUAGE_SETTING : identifies
```

New: nenhum campo, entidade ou vínculo armazenado. `pt-BR` é um valor adicional nos campos existentes.

## Surface

| Route | In | Out | Status | Who |
| --- | --- | --- | --- | --- |
| `PUT /api/settings` | Objeto existente, com `language: "pt-BR"` ou as demais opções canônicas | Resposta existente de configuração. `language` aceita `pt-BR`. | `200` com `pt-BR`, `400` com alias enviado como valor de `language`, `401` sem autenticação | Sessão autenticada |
| `GET /api/settings` | Requisição existente | Resposta existente com `language: "pt-BR"` quando configurado | `200`, `401` sem autenticação | Sessão autenticada |
| `GET /scopeweaver/pt-BR/` | Navegação no GitHub Pages | HTML estático com `lang="pt-BR"` | `200` | anyone |

## Landing

| Compromisso | Forma literal | Motivo |
| --- | --- | --- |
| ID de interface, transporte e persistência | `pt-BR`, nome nativo `Português (Brasil)`, Intl `pt-BR` | O ID identifica a edição brasileira nos valores persistidos, nas respostas HTTP e nos metadados públicos. |
| Aliases para negociação | `pt`, `pt-BR` e variantes cujo código de idioma primário é `pt` seguindo o normalizador de cada superfície | O usuário escolheu tratar as variantes de português como a edição brasileira. |
| URL pública | `https://cskwork.github.io/scopeweaver/pt-BR/` | O caminho usa o mesmo ID canônico e segue a estrutura das edições atuais. |

## Criteria

### S1: Usar o aplicativo em português (P1)

O operador escolhe português no navegador, usa a interface e recebe mensagens do servidor no mesmo idioma.

**Acceptance Criteria**

1. WHEN uma pessoa seleciona `Português (Brasil)` THEN o aplicativo SHALL definir o idioma do documento como `pt-BR` e exibir `Português (Brasil)` como opção selecionada.
2. WHEN uma pessoa recarrega após selecionar português THEN o aplicativo SHALL restaurar `pt-BR` da preferência `scopeweaver.locale` e enviar `Accept-Language: pt-BR` na primeira chamada da aplicação.
3. WHEN o armazenamento local está indisponível e o cookie `scopeweaver_locale=pt-BR` está presente THEN o aplicativo SHALL restaurar `pt-BR` do cookie.
4. WHEN um visitante abre a interface com navegador configurado para `pt-BR` e sem preferência salva THEN o aplicativo SHALL apresentar `en` no seletor.
5. WHEN a pessoa troca de `en` para `pt-BR` com um rascunho aberto THEN a interface SHALL manter o texto original do rascunho no mesmo controle. Exercitar configuração inicial, login, tarefas, configurações e chat.
6. WHEN a pessoa troca para `pt-BR` com o filtro do fluxo de logs preenchido THEN a interface SHALL reconectar com `lang=pt-BR` e manter o valor do filtro.
7. WHEN a interface formata `1234.56` em `pt-BR` com duas casas decimais THEN ela SHALL renderizar `1.234,56`. Mapear o calendário para a configuração brasileira e comprovar a formatação do intervalo em teste unitário, pois o seletor de intervalo ainda carece de um consumidor ativo em produção.
8. WHEN a negociação recebe `pt`, `pt-BR`, `PT_br`, `pt-PT`, `pt-AO` ou `pt-Latn-PT` THEN ela SHALL resolver `pt-BR` no frontend, no Go e nos scripts que normalizam idioma.
9. IF o servidor recebe `?lang=pt-PT` com `Accept-Language: en` THEN o middleware SHALL enviar `Content-Language: pt-BR`. Com `?lang=ptx` e `Accept-Language: pt--BR, es;q=0.8`, o resultado esperado é `es`.
10. WHEN uma sessão autenticada salva `{"language":"pt-BR"}` THEN o servidor SHALL responder `200` e restaurar `language=pt-BR` ao reiniciar com a mesma base. O corpo `{"language":"pt-PT"}` deve retornar `400` e preservar o valor salvo.
11. WHEN uma tarefa criada com preferência `pt-BR` é lida depois que o padrão do servidor passa a `en` THEN o servidor SHALL continuar resolvendo `pt-BR` para essa tarefa. Uma tarefa anterior sem preferência usa o padrão configurado.
12. WHEN o operador exporta achados de um fixture por CSV, Markdown ou ZIP com `lang=pt-BR` THEN a exportação SHALL usar rótulos brasileiros e preservar os valores originais após a leitura de cada formato. O ZIP deve conter anexos de evidência byte a byte idênticos aos originais. Identificadores e nomes de campos seguem o formato existente.
13. WHEN uma notificação de fixture é renderizada em `pt-BR` THEN o canal SHALL usar o texto brasileiro para rótulos de mensagem e manter os valores interpolados e os identificadores originais.
14. WHEN os testes de integridade leem os catálogos de produção THEN eles SHALL encontrar uma entrada registrada para cada chave inglesa exigida nas superfícies existentes, nos sete idiomas. Os testes devem detectar chaves ausentes, valores vazios e alterações em variáveis de interpolação, argumentos de formato, tags ricas ou contratos de máquina. O inglês continua sendo a referência de sentido e chaves.
15. WHEN o servidor inicia sem `language` persistido e com `SCOPEWEAVER_LANGUAGE=pt-PT` THEN ele SHALL resolver `pt-BR` como idioma padrão para requisições sem preferência. Com `language=en` persistido, o resultado esperado é `en`.

### S2: Instalar e usar o adaptador em português (P1)

O operador segue a documentação em português e obtém mensagens consistentes nas ferramentas distribuídas.

**Acceptance Criteria**

16. WHEN o operador define `SCOPEWEAVER_LANGUAGE=pt-BR` e executa os fluxos isolados de instalação, build, inicialização, atualização, redefinição de senha e desenvolvimento THEN os seis scripts de shell SHALL emitir as mensagens brasileiras esperadas com os argumentos interpolados intactos.
17. WHEN o fixture nativo do Windows executa `start.bat` com `SCOPEWEAVER_LANGUAGE=pt-PT` THEN o launcher SHALL emitir as mensagens de `pt-BR` em UTF-8 e manter os códigos de saída existentes para binário ausente, saída normal e reinício.
18. WHEN o operador inicia o adaptador distribuído com `SCOPEWEAVER_LANGUAGE=pt-BR` THEN o pacote SHALL apresentar suas mensagens de configuração e respostas próprias em português usando os recursos internos do pacote. O ID canônico deve aparecer na lista de valores aceitos.
19. WHEN o leitor abre `README.pt-BR.md`, `CONTRIBUTING.pt-BR.md` e o índice `docs/pt-BR/README.md` THEN ele SHALL encontrar as edições brasileiras e links válidos para os guias mantidos correspondentes, incluindo os guias de localização, verificação, instalação e adaptadores. O inventário dos guias e documentos de release segue a matriz usada pelo repositório. Os documentos preservam comandos, atribuições e identificadores. Os pontos de entrada executáveis permanecem os definidos pelo repositório.
20. WHEN os testes inspecionam os arquivos de distribuição THEN eles SHALL incluir as edições brasileiras que correspondem à matriz de empacotamento e preservar a cobertura dos seis idiomas atuais.

### S3: Conhecer o ScopeWeaver pela landing page em português (P1)

A página brasileira é descoberta no mesmo seletor público que as outras edições.

**Acceptance Criteria**

21. WHEN um visitante escolhe `Português (Brasil)` no seletor da landing page em qualquer edição publicada THEN o link SHALL abrir `/scopeweaver/pt-BR/` e a página SHALL declarar `lang="pt-BR"`.
22. WHEN o visitante navega por teclado ou toque no seletor da landing THEN o seletor SHALL oferecer as sete opções com rótulos nativos e alvos de pelo menos `44 × 44` pixels. Executar o cenário em `390` e `1440` pixels e confirmar ausência de rolagem horizontal em `320` pixels.
23. WHEN o visitante copia um comando na landing brasileira THEN o navegador SHALL anunciar `Copiado` e copiar o mesmo texto da edição inglesa.
24. WHEN o validador lê as sete edições da landing THEN ele SHALL encontrar links recíprocos, `hreflang="pt-BR"`, URL canônica e estrutura equivalente à inglesa. O sitemap inclui a URL brasileira. Capturas reutilizadas recebem legenda em português que identifica o idioma da interface e os dados fictícios.

## Out of scope

| Excluído | Motivo |
| --- | --- |
| Edição separada de português europeu | A decisão de produto encaminha as variantes de português para `pt-BR`. |
| Tradução de histórico, rascunhos, conteúdo do usuário e evidência bruta | A localização segue os limites de conteúdo já definidos pelo produto. |
| Capturas novas da landing e redesenho das telas | A edição espanhola já demonstra a convenção de reutilização de capturas em inglês. |
| Alterar execução, permissões, limites, autenticação ou ferramentas | A entrega usa o comportamento e os contratos existentes. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Escopo da entrega | Aplicativo, instaladores, adaptador, documentação mantida e landing page no mesmo PR | Usuário escolheu incluir a landing page e manter paridade com os seis idiomas atuais. | y |
| Negociação de português | Variantes de português resolvem `pt-BR` | Usuário escolheu tratar todas as variantes de português como `pt-BR`. | y |
| Nome no seletor | `Português (Brasil)` | Forma nativa que identifica a edição e acompanha a convenção do registro. | n |
| Imagens da landing | Reutilizar as capturas em inglês com legendas brasileiras | Segue a edição espanhola e mantém a procedência das imagens. | n |

**Open questions:** none - all resolved or logged above.

## Sources

- Pedido do usuário para adicionar português do Brasil, com confirmação de paridade na mesma entrega e do tratamento de variantes de português.
- [Regras de contribuição e integração](../../../CONTRIBUTING.md) e [guia de localização](../../../web/src/i18n/README.md).
- [Registro compartilhado](../../../locale/definitions.json), [vetores de normalização](../../../locale/matching-vectors.json), [middleware HTTP](../../../server/locale.go) e [testes de configuração](../../../server/settings_locale_test.go).
- [Catálogo frontend](../../../web/src/i18n/catalog.ts), [validação de registros de produção](../../../server/locale_test.go) e [catálogo do adaptador](../../../adapters/agent/src/messages.js).
- [Edição espanhola da landing](../../../landing/es/index.html), [validador](../../../tools/validate-landing.mjs), [smoke do aplicativo](../../../e2e/smoke.mjs), [smoke da landing](../../../e2e/landing-locales.mjs), [fixtures de scripts](../../../e2e/script-locales.mjs) e [fixtures de pacotes](../../../e2e/package-notices.sh).

## Verification at implementation

- Executar os testes do frontend, o typecheck e o build estático. Usar os testes de catálogos, preferências, formatação e E2E do aplicativo para validar os resultados dos sete idiomas.
- Executar os testes Go de catálogo e os testes de integração com um banco descartável `scopeweaver_test_*` e o binário do mesmo checkout. Manter os testes do adaptador empacotado, dos scripts, do Windows nativo e da landing em Chromium.
- Revisar o significado das traduções, as variáveis de interpolação, as tags, as convenções brasileiras e os links dos guias. Registrar a revisão no PR com a atribuição que puder ser comprovada.
- Seguir a integração descrita em `CONTRIBUTING.md`, a partir do `dev` atualizado. O PR vai para `dev`; a promoção para `main` passa pelos checks e pela revisão humana exigida pelo repositório.
