# Provedores de LLM

Em **Sistema › LLM**, crie um perfil para o provedor e modelo que você usa.
Selecione um modelo de configuração se precisar preencher o formulário. Revise
o endpoint, o identificador do modelo e os limites antes de salvar. Modelos de
configuração preenchem o formulário localmente. A criação e a ativação do perfil
são ações separadas.

Mantenha as credenciais do provedor no ambiente ou no perfil apropriado. As
credenciais do adaptador ScopeWeaver e as da ponte OpenCode têm propósitos
distintos. Para um perfil nativo Ollama, escolha um modelo já instalado e
consulte opções como `num_ctx`, `keep_alive` e `num_predict` no
[guia detalhado](../llm-providers.md).

A política de inferência exclusivamente local é opcional. Consulte a
[verificação](VERIFICATION.md) para os ambientes e limites testados.
