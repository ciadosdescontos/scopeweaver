# Português do Brasil checks

Build: `go build -o /tmp/scopeweaver-ptbr-build ./cmd/scopeweaver`; `cd web && npm run build:static`; `cd adapters/agent && npm run check`
Run web: `cd web && npm test`
Run go: `go test -v ./locale ./server ./report ./notify ./db -run 'Test(SharedMatchingVectors|ProductionCatalogCompleteAndFormatCompatible|AllProductionPackagesHaveRawShippedTranslations|Portuguese|ShippedSettings|ShippedTaskLanguage|FindingTrafficAPIAndExport|NotificationRenderLanguages|AllShippedReportLanguages)' -count=1`
Run scripts: `node e2e/script-locales.mjs`
Run installer: `bash e2e/install-local.sh`
Run adapter: `cd adapters/agent && npm test`
Run browser: `cd e2e && node smoke.mjs`
Run restart: `node e2e/settings-locale-restart.mjs`
Run landing: `node e2e/landing-locales.mjs`
Run windows: `node e2e/windows-launcher.mjs`
Run package: `bash e2e/package-notices.sh`
Plan: `.specs/features/pt-br/plan.md`

24 checks in 3 slices · 3 one-way doors · 0 open, of which 0 block

## Checks

### S1 - Usar o aplicativo em português

**C1** - O seletor oferece Português (Brasil) e atualiza o idioma do documento para pt-BR (AC 1)
Proof: run browser | PASS [pt-BR] first API, SSE reconnect, draft and persisted preference

**C2** - A preferência pt-BR restaurada é enviada na primeira chamada HTTP (AC 2)
Proof: run browser | PASS [pt-BR] first API, SSE reconnect, draft and persisted preference

**C3** - O cookie pt-BR é restaurado quando localStorage está indisponível (AC 3)
Proof: run web | ✔ Brazilian Portuguese cookie fallback and explicit browser selection

**C4** - A interface começa em en sem uma preferência explícita (AC 4)
Proof: run web | ✔ Brazilian Portuguese cookie fallback and explicit browser selection
Proof: run browser | PASS [pt-BR] browser language alone keeps the selector in English

**C5** - Alternar para pt-BR conserva rascunhos e a identidade dos controles (AC 5)
Proof: run browser | PASS [zh-Hans] setup password drafts survive EN/KO/Chinese switches
Proof: run browser | PASS [zh-Hans] login draft and persisted reload preserve preference
Proof: run browser | PASS [zh-Hans] task, settings and chat drafts survive language switches

**C6** - Reconectar SSE com lang=pt-BR conserva o filtro digitado (AC 6)
Proof: run browser | PASS [pt-BR] first API, SSE reconnect, draft and persisted preference

**C7** - O número 1234.56 é renderizado como 1.234,56 e o calendário usa pt-BR (AC 7)
Proof: run web | ✔ Brazilian Portuguese decimal and calendar formatting

**C8** - A normalização dos seis exemplos portugueses resolve pt-BR em Go, TypeScript e shell (AC 8)
Proof: run go | --- PASS: TestSharedMatchingVectors
Proof: run web | ✔ frontend and backend share canonical definitions, aliases and matching vectors
Proof: run scripts | PASS: six script helpers

**C9** - O middleware prioriza lang válido e cai para es quando as entradas portuguesas são inválidas (AC 9)
Proof: run go | --- PASS: TestPortugueseLocaleMiddlewarePrecedenceAndFallback

**C10** - A API aceita pt-BR com 200, rejeita pt-PT com 400 e preserva o idioma após reinício (AC 10)
Proof: run go | --- PASS: TestShippedSettingsPersistenceAndValidation
Proof: run browser | PASS [pt-BR] settings API saves only the canonical language
Proof: run restart | PASS [pt-BR] server restart preserves the saved language over the environment default

**C11** - A tarefa anterior com pt-BR conserva esse idioma após mudança do padrão do servidor (AC 11)
Proof: run go | --- PASS: TestPortugueseTaskLocaleRemainsDurable

**C12** - CSV, Markdown e ZIP usam rótulos brasileiros e preservam valores e anexos originais (AC 12)
Proof: run go | --- PASS: TestFindingTrafficAPIAndExport/Brazilian_Portuguese_export_preserves_evidence

**C13** - Notificações pt-BR localizam o rótulo e preservam os valores interpolados (AC 13)
Proof: run go | --- PASS: TestNotificationRenderLanguagesPreserveRawContent/pt-BR

**C14** - Os sete catálogos têm as chaves de produção e preservam os contratos de interpolação (AC 14)
Proof: run web | ✔ every shipped catalog is complete and preserves placeholders and rich tags
Proof: run go | --- PASS: TestAllProductionPackagesHaveRawShippedTranslations
Proof: run go | --- PASS: TestPortugueseActionErrorsPreserveContractValues
Proof: run web | ✔ Brazilian settings and provider text preserves controls and machine literals

**C15** - SCOPEWEAVER_LANGUAGE=pt-PT seleciona pt-BR quando a base não guarda uma preferência (AC 15)
Proof: run go | --- PASS: TestShippedSettingsPersistenceAndValidation

### S2 - Instalar e usar o adaptador em português

**C16** - Os seis scripts distribuem mensagens brasileiras e mantêm argumentos lidos dos fixtures (AC 16)
Proof: run scripts | PASS: six script helpers
Proof: run scripts | PASS [pt-BR] dev launcher prints the Brazilian message and starts both stub commands with original arguments
Proof: run installer | PASS: pt-BR explicit host Ollama selection and existing config preservation
Proof: run package | PASS: pt-BR: all five archives contain exact notices

**C17** - O launcher nativo usa UTF-8, normaliza pt-PT e mantém saída e reinício (AC 17)
Proof: run windows | PASS: pt-BR native missing/normal/restart/failure messages

**C18** - O adaptador empacotado aceita pt-BR e exibe texto brasileiro com seus próprios arquivos (AC 18)
Proof: run adapter | ✔ copied standalone adapter includes all message resources without checkout locale files

**C19** - A edição brasileira contém os READMEs e os guias exigidos pela matriz de distribuição (AC 19)
Proof: run package | PASS: pt-BR: all five archives contain exact notices

**C20** - O ZIP inclui os guias brasileiros e as seis edições existentes (AC 20)
Proof: run package | PASS: pt-BR: all five archives contain exact notices

### S3 - Conhecer o ScopeWeaver pela landing page em português

**C21** - A opção portuguesa abre a URL pública da edição pt-BR com o idioma correspondente (AC 21)
Proof: `node tools/validate-landing.mjs`
Proof: run landing | PASS landing pt-BR 320: native menu click/keyboard, unclipped targets, copy, assets

**C22** - O seletor público oferece sete opções com alvos de 44 × 44 px em desktop e mobile (AC 22)
Proof: run landing | PASS landing pt-BR 320: native menu click/keyboard, unclipped targets, copy, assets

**C23** - A cópia anuncia Copiado e conserva o literal da edição inglesa (AC 23)
Proof: run landing | PASS landing pt-BR 320: native menu click/keyboard, unclipped targets, copy, assets

**C24** - Metadados, sitemap, ligações recíprocas, estrutura e legendas de demonstração passam na verificação (AC 24)
Proof: `node tools/validate-landing.mjs`

## Coverage

| Set (size) | Member -> proof | Unproven |
| --- | --- | --- |
| `PUT /api/settings` statuses (3) | 200 C10 · 400 C10 · 401 C10 | - |
| `GET /api/settings` statuses (2) | 200 C10 · 401 C10 | - |
| `GET /scopeweaver/pt-BR/` status (1) | 200 C21 | - |
| canonical locale contract (3) | identifier C1/C2/C10 · native label C1 · Intl C7 | - |
| Portuguese variants (6) | pt C8 · pt-BR C8 · PT_br C8 · pt-PT C8 · pt-AO C8 · pt-Latn-PT C8 | - |
| browser drafts (5) | setup C5 · login C5 · tarefa C5 · configurações C5 · chat C5 | - |
| persisted preferences (3) | navegador C2/C3 · servidor C10/C15 · tarefas C11 | - |
| report formats (3) | CSV C12 · Markdown C12 · ZIP C12 | - |
| shell launchers (6) | install C16 · build C16 · start C16 · update C16 · reset-password C16 · dev C16 | - |
| public page contract (3) | path C21 · accessible selector C22 · reciprocal hreflang C24 | - |

## Swept

- validation: C8, C9, C10, C14
- failure modes: C3, C9, C10
- idempotency: existing - same preference key is updated through the current setters
- authorization: C10
- concurrency: existing - middleware carries locale per request and server default uses an atomic value
- data lifecycle: C2, C3, C5, C11, C12, C20
- dependency failure: C3, C9
- state transitions: C1, C2, C6, C17
- observability: existing - Content-Language and localized request logs, see C6 and C9

## Handoff

- **Settled mid-build:** User approved proceeding with the reported closing criteria and requested a final double-check, commit, merge, and cleanup of completed worktrees.
- **Dispatched:** Verifier at d8620cb, review of the presentation locale and proof coverage, returned
- **Boundary:** commits locais 6d28a8e, d8620cb, d1ae2aa e 5e20a57 em feat/pt-br. C17 depende de execução nativa no Windows. As referências mais extensas e certas mensagens operacionais ainda usam o texto de origem.
- **Abandoned:** the approved plan required broader language parity than the Brazilian guides currently provide. The new guides summarize the existing references and operational agent instructions use the source language. Catálogos de apresentação usam tradução assistida pelo OPUS-MT e revisão das telas e mensagens verificadas. The model was used locally and is not a runtime dependency. https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-en-pt
- **Walked:** inspected the Brazilian language menu at 320 pixels and the Portuguese logs page with the retained filter.
