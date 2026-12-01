# Verificação independente do português do Brasil

**Verdict**: FAIL

**Proofs**: Revisão de `d8620cb9f1663b3902099185ba744f7c1a67e3b2` contra `origin/dev` em `4069b554`. A execução oficial de `proofs.md` estava em andamento. Os logs anteriores confirmam testes focados de Go, frontend, landing e pacotes. O smoke anterior terminou com uma falha no teste japonês e antecede a nova etapa de configuração em português. A execução nativa do Windows permanece pendente.

**Verifier**: independent sub-agent (author != verifier)

## Checks

| Check | Test | Holds |
| --- | --- | --- |
| C1 | `e2e/smoke.mjs` `first API, SSE reconnect, draft and persisted preference` | yes. Seleciona a opção pelo valor, exige o rótulo nativo e observa `html.lang` e o valor restaurado do controle. |
| C2 | `e2e/smoke.mjs` `first API, SSE reconnect, draft and persisted preference` e `i18n.test.mjs` `all shipped languages restore preferences and carry the first API/SSE locale without altering content` | yes. Novo contexto navega com os dados do anterior e confere o primeiro GET. O teste unitário isola a preferência de localStorage. |
| C3 | `i18n.test.mjs` `Brazilian Portuguese cookie fallback and explicit browser selection` | yes. Leitura e escrita em localStorage lançam exceção. O teste exige o cabeçalho e o idioma do documento em português. |
| C4 | `i18n.test.mjs` `Brazilian Portuguese cookie fallback and explicit browser selection` | no. O teste verifica a preferência interna em um navegador simulado. Nenhum contexto Chromium em português com armazenamento vazio observa o seletor. |
| C5 | `e2e/smoke.mjs` `checkDraftSwitches`, nos cenários de setup, login, tarefa, configuração e chat | no. A prova exercita os cinco controles e mantém valor e identidade ao chegar a pt-BR a partir de es. A transição direta en → pt-BR fica sem o mesmo teste. |
| C6 | `e2e/smoke.mjs` `first API, SSE reconnect, draft and persisted preference` | yes. A troca en → pt-BR aguarda a resposta SSE com o parâmetro de idioma e confere o valor do filtro. |
| C7 | `i18n.test.mjs` `Brazilian Portuguese decimal and calendar formatting` | yes. Verifica `1.234,56`, o objeto de calendário e a data formatada. |
| C8 | `locale/definitions_test.go` `TestSharedMatchingVectors`, `i18n.test.mjs` `frontend and backend share canonical definitions, aliases and matching vectors` e `script-locales.mjs` | yes. Go, TypeScript e os seis shells exercitam os vetores de português. O launcher Windows tem a execução específica em C17. |
| C9 | `server/locale_test.go` `TestPortugueseLocaleMiddlewarePrecedenceAndFallback` | yes. Valida os dois pares exatos e confere o cabeçalho e a resposta localizada. |
| C10 | `server/settings_locale_test.go` `TestShippedSettingsPersistenceAndValidation` e `e2e/smoke.mjs` `settings API saves only the canonical language` | no. Os handlers reais sustentam os códigos e a leitura subsequente, com execução do smoke atual pendente. A reabertura do servidor com pt-BR gravado é simulada pela chamada direta de `loadLanguage`. |
| C11 | `server/task_locale_test.go` `TestPortugueseTaskLocaleRemainsDurable` | no. Testa pt-BR gravado sob um padrão posterior em inglês. A tarefa sem idioma nasce depois que o padrão já foi alterado para inglês. O cenário de uma tarefa legada atravessando a mudança fica aberto. |
| C12 | `server/finding_traffic_test.go` `TestFindingTrafficAPIAndExport/Brazilian_Portuguese_export_preserves_evidence` e `report/locale_test.go` `TestAllShippedReportLanguagesPreserveEvidenceAndMachineValues` | no. Verifica cabeçalhos por substring e os bytes das três respostas no ZIP. CSV e Markdown não são lidos por campo, e valores, identificadores e demais entradas do arquivo não são comparados integralmente. |
| C13 | `notify/locale_test.go` `TestNotificationRenderLanguagesPreserveRawContent/pt-BR` | no. Comprova rótulo e quatro valores em quatro formatos, além do estado bruto do webhook. Uma regressão no ID do achado, no destino ou no estado final passa. |
| C14 | `i18n.test.mjs` `every shipped catalog is complete and preserves placeholders and rich tags`, `TestProductionCatalogCompleteAndFormatCompatible` e `TestAllProductionPackagesHaveRawShippedTranslations` | no. Cobrem chaves, textos vazios, nomes de variáveis e parte dos argumentos de formato. O teste global de registros Go usa a validação textual. Alterações em literais de contrato e construções de tags que mantêm os mesmos nomes podem passar. A falha real no literal `pause`, `resume` e `cancel` confirma a lacuna. |
| C15 | `server/settings_locale_test.go` `TestShippedSettingsPersistenceAndValidation` | no. Confere a função de carga com `pt-PT` e banco sem preferência. Troca a variável para `ko` antes de testar precedência do banco. Nenhuma requisição sem preferência prova os dois casos exatos. |
| C16 | `e2e/script-locales.mjs` `six script helpers` e `supervisor exits/restarts/capped backoff/argument forwarding` | no. Extrai helpers dos seis scripts, exercita mensagens e confere saída não vazia. O cenário de fluxo íntegro com mensagens brasileiras exatas existe para `start.sh`. Instalação e desenvolvimento ficam sem execução; build é exercitado separadamente pelo fixture de pacotes. |
| C17 | `e2e/windows-launcher.mjs` `native missing/normal/restart/failure messages` e `shared matching vectors through native Windows missing-binary output` | no. O alias `pt-PT` cobre o binário ausente. Saída normal e reinício são testados com `pt-BR`. Falta execução nativa para comprovar toda a matriz. |
| C18 | `adapters/agent/test/client.test.js` `copied standalone adapter includes all message resources without checkout locale files` e `MCP startup diagnostics use the selected language without stdout or credential leakage` | no. A cópia isolada confirma um título e uma mensagem próprios. O processo de diagnóstico roda no checkout. O teste que observa `Accept-Language` ainda enumera os seis idiomas anteriores. |
| C19 | `e2e/package-notices.sh` `all five archives contain exact notices` | no. Verifica inventário e destino dos arquivos. Links locais resolvem em inspeção independente, mas o teste não analisa links, equivalência, comandos ou atribuições. Os guias brasileiros são resumos com links para partes indispensáveis em inglês. |
| C20 | `e2e/package-notices.sh` `all five archives contain exact notices` | yes. O fixture de distribuição verifica cinco ZIPs e o conteúdo esperado para a matriz dos sete idiomas. |
| C21 | `tools/validate-landing.mjs` e `e2e/landing-locales.mjs` | no. A prova Chromium segue a próxima edição e só navega para pt-BR a partir de es. O validador não exige que o `href` correto pertença ao item que anuncia o português. A inspeção estruturada independente confirma todos os links no código atual. |
| C22 | `e2e/landing-locales.mjs` `native menu click/keyboard, unclipped targets, copy, assets` | no. Verifica sete rótulos, dimensões e teclado em 390 e 1440 pixels e overflow em 320. O contexto usa mouse mesmo em 390 e 320 pixels. |
| C23 | `e2e/landing-locales.mjs` `native menu click/keyboard, unclipped targets, copy, assets` | no. Confere o texto recebido pelo clipboard e o nome acessível do botão. O anúncio na região viva pode sumir sem falha. |
| C24 | `tools/validate-landing.mjs` | no. Verifica URLs e metadados por substrings, a paridade por contagens e IDs, e legendas por contagem de uma expressão. Uma associação errada entre rótulo e destino ou entre figura e legenda pode passar. |

## Findings

| Finding | Evidence | Fix | Closed |
| --- | --- | --- | --- |
| P1. Alguns textos visíveis distorcem ações ou estados, e outros permanecem em inglês. | `web/src/i18n/messages/pt-br.ts:139` tem fragmentos `nOther` e `no` no aviso de captura desativada exibido em Configurações. A ação do chat em `:349` aparece como “Salve e corra”. O gráfico em `:134`, o título em `:1126`, a dica em `:1742` e os estados em `:2150–2151` reproduzem o inglês. Há 268 valores idênticos a en, incluindo identificadores e valores legítimos. | Corrigir os exemplos, revisar textos de apresentação em configuração, log, chat e tarefas, manter uma lista explícita de literais que coincidem legitimamente e incluir testes para textos estáveis representativos. | Parcial. d1ae2aa e 5e20a57 corrigem os exemplos e revisam rótulos comuns. A revisão editorial integral permanece pendente. |
| P1. A apresentação do provedor perdeu informações relevantes sobre credenciais e comportamento. | `web/src/i18n/messages/pt-br.ts:39` trata Cheaper Inference como descrição, `:73` omite a garantia sobre download e execução automáticos, `:75` deixa a orientação de privacidade do Ollama parcialmente em inglês e `:79` traduz o literal de autenticação `Bearer` como “portador”. | Revisar as descrições dos provedores contra o catálogo inglês, preservar nomes e protocolos, e verificar no teste os literais e as cláusulas de privacidade, credenciais e carregamento. | d1ae2aa. O teste de textos brasileiros fixa nomes, Bearer, OLLAMA_NO_CLOUD e a garantia sobre download e execução. |
| P1. Um diagnóstico anuncia valores de API inválidos. | Em `locale/pt-BR.json:1538`, o erro usado em `server/server.go:1238` e `server/task_control.go:253` apresenta valores traduzidos em lugar de `pause`, `resume` e `cancel`. `server/locale_test.go:114` comprova presença dos textos. | Localizar a frase do diagnóstico e manter os valores literais. Exercitar os literais por locale em teste passivo de contrato e registrar em C14 as verificações de formato, tags e identidade. | d1ae2aa. TestPortugueseActionErrorsPreserveContractValues compara os valores exatos. |
| P1. A paridade documental aprovada não foi entregue. | `README.pt-BR.md:29–44` encaminha os quatro caminhos de instalação às seções inglesas. `docs/pt-BR/VERIFICATION.md:13–15` encaminha os comandos, e `docs/pt-BR/release-notice-repair.md:12–13` encaminha o procedimento completo. `docs/pt-BR/agent-adapter.md` tem 17 linhas, incluindo encaminhamentos; a edição espanhola correspondente tem 106. A inspeção encontrou zero links locais inválidos em 104 destinos. | Completar as partes de instalação, contribuição, verificação, release e adaptadores que cabem na apresentação. Registrar a alteração de escopo das partes operacionais e a decisão sobre paridade como pendências do plano. Automatizar a verificação dos links locais e dos comandos de distribuição. | Parcial. d1ae2aa inclui comandos de verificação e valida os links do repositório. Algumas referências brasileiras ainda resumem as fontes. |
| P1. A evidência do launcher depende de execução nativa e precisa incluir o mesmo alias em todos os fluxos. | `e2e/windows-launcher.mjs:65–93` exercita todos os fluxos em `pt-BR`, mas só binário ausente em `pt-PT`. A revisão ocorre em macOS. | Usar `pt-PT` no cenário nativo brasileiro completo, mantendo o caso canônico nos vetores; conferir saída UTF-8, códigos de saída, reinício e argumentos no job Windows do commit candidato. | Parcial. d1ae2aa usa pt-PT em todos os fluxos do caso brasileiro. A execução nativa permanece pendente. |
| P2. Os testes de preferência deixam descobertas as transições e entradas exatas de C4, C5, C10, C11 e C15. | `e2e/smoke.mjs:84–92` segue a ordem do registro. `web/src/i18n/i18n.test.mjs:461–467` simula navegador vazio sem o seletor. `server/settings_locale_test.go:45–79` chama o carregador diretamente e troca o ambiente. `server/task_locale_test.go:14–36` cria o caso legado com o padrão já em inglês. | Testar Chromium com locale de navegador em português e contexto vazio. Incluir a troca direta nos cinco controles. Preservar `pt-PT` durante a comparação do padrão sem preferência e com inglês persistido; iniciar novamente a aplicação no mesmo banco e consultar o endpoint. Criar ambas as tarefas antes de trocar o idioma padrão. | d1ae2aa. Os cenários testam um navegador pt-BR sem preferência, a troca direta, as preferências ao recarregar e tarefas anteriores à troca. |
| P2. Asserções de exportação e notificação toleram mudanças dos dados do fixture. | `server/finding_traffic_test.go:241–284` e `report/locale_test.go:64–80` procuram substrings e verificam parte do ZIP. `notify/locale_test.go:25–80` popula ID, URL e estados, mas verifica só parte deles. | Ler o CSV com parser e comparar campos, comparar os valores representativos do Markdown e as entradas esperadas do ZIP. Conferir os identificadores interpolados, URLs e estados de webhook, separadamente dos rótulos traduzidos. | d1ae2aa. Os testes comparam campos do CSV, entradas não Markdown do ZIP e identificadores, URL e estados do webhook. |
| P2. As provas de shell e adaptador não vinculam os fluxos completos às traduções observadas. | `e2e/script-locales.mjs:53–71,76–142` aceita saída não vazia dos helpers e verifica os literais portugueses apenas no supervisor. `adapters/agent/test/client.test.js:36–53,267–278,384–407` separa o pacote copiado da prova de inicialização e omite pt-BR na lista do teste de cabeçalho. | Executar entrada e caminho representativo dos seis scripts com dependências simuladas e conferir frase brasileira e argumento exato. Incluir `pt-BR` e rejeição do alias no teste de configuração e cabeçalho, e executar os diagnósticos no adaptador copiado. | Parcial. d1ae2aa cobre idioma no adaptador copiado, no cabeçalho e nas mensagens executadas de instalação, pacote, atualização e redefinição. O dev tem prova de seleção do catálogo e da saída inicial. |
| P2. As provas da landing deixam lacunas em navegação, toque, anúncio e estrutura. | `e2e/landing-locales.mjs:42–45,88–113` usa mouse em celular, segue um sucessor por página e verifica o `aria-label` no botão. `tools/validate-landing.mjs:79–106` não liga todos os elementos pelo mesmo nó da DOM. | Testar a navegação para pt-BR a partir de todas as edições, toque real em contexto móvel e animação de anúncio na região `role=status`. Validar pares de links por elemento e exigir a legenda no interior da figura correspondente. | d1ae2aa. O navegador usa toque em telas pequenas e valida o anúncio e os caminhos para pt-BR. O validador checa as âncoras e legendas associadas a cada figura. |

## Sondagens independentes

- As variantes extras ` PT_Latn_UY ` e `ptol-BR` retornaram `pt-BR` e valor não reconhecido, respectivamente, no normalizador frontend.
- O decimal negativo `-9876.5` com duas casas retornou `-9.876,50`. A data bissexta retornou `29 fev 2024` pelo formatador de intervalo brasileiro.
- Um parser HTML confirmou as 42 arestas do menu e 49 pares de metadados `hreflang` e URL nas sete edições. A inspeção de Markdown encontrou 104 links locais resolvidos em 29 arquivos brasileiros.

## Resultado após correções

A revisão independente permanece registrada no commit que o revisor inspecionou. A rodada atual inclui os quatro commits locais até 5e20a57. O veredito geral segue pendente de Windows nativo e de paridade documental/editorial.

A execução automatizada em 5e20a57 registrou 38 provas aprovadas. As duas
linhas com falha são o mesmo bloqueio do Windows, registrado no critério C17
e no comando que deveria exercitá-lo. O smoke dos sete idiomas, a navegação e
o feedback da landing, o build e os testes focados dos catálogos passaram.

A suíte Go completa passou em execução serial com PostgreSQL descartável. A
regressão do dashboard passou em 14 cenários. Os dois cenários de contexto
do chat para pt-BR em 390 px passaram. A revisão editorial integral e a
paridade documental permanecem abertas.

O teste no Chromium da instância local confirmou Português (Brasil) no topo,
a ordem dos demais idiomas e a preferência após recarregar. O smoke inclui
a verificação da primeira opção e do inglês em um navegador sem preferência.
O relatório bruto gerado em `proofs.md` fica no checkout local.

## Fechamento

- C10 ganhou um teste que salva `pt-BR` pela API, encerra o servidor e inicia
  outro processo com a mesma base descartável e o padrão `en`. Uma nova
  sessão autenticada verifica o valor persistido e o cabeçalho da resposta.
  A verificação independente em `9ac1332` apontou parâmetros que poderiam
  selecionar outro banco e diferenças no ambiente dos processos. A correção
  posterior bloqueia os parâmetros e usa a mesma configuração de conexão
  no cliente PostgreSQL e no servidor.
- C16 ganhou um teste do `dev.sh` que verifica a mensagem brasileira, os
  diretórios e os argumentos recebidos pelos dois comandos simulados. A
  alteração do tratamento de sinais evita reentrar na rotina de encerramento.
- C19 ganhou procedimentos em português para instalação, atualização,
  verificação, configuração de idioma do adaptador e recuperação de avisos de
  licença. A comparação com a edição espanhola encontrou os mesmos 26 guias
  no inventário. Os 102 links locais conferidos em 29 arquivos resolvem.
  As referências operacionais e os registros históricos continuam remetendo
  ao texto de origem. O inventário e a inspeção de links não demonstram
  paridade de conteúdo nesses documentos.
- C14 teve revisão de rótulos comuns da interface, incluindo estados,
  unidades e ações. A revisão editorial de todos os catálogos segue aberta.

A etapa nativa de C17 passou no Windows no commit `9ac1332`, no
[job do PR](https://github.com/ciadosdescontos/scopeweaver/actions/runs/46556891198/job/142334120422).
A publicação da landing depende da integração e do GitHub Pages da
distribuição correspondente.
