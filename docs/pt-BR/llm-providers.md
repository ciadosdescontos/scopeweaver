# Provedores de LLM

Em **Sistema › LLM**, crie um perfil para o provedor e modelo que você usa.
Selecione um modelo de configuração se precisar preencher o formulário. Revise
o endpoint, o identificador do modelo e os limites antes de salvar. Modelos de
configuração preenchem o formulário localmente. A criação e a ativação do perfil
são ações separadas.

Mantenha as credenciais do provedor no ambiente ou no perfil apropriado. As
credenciais do adaptador ScopeWeaver e as da ponte OpenCode têm propósitos
distintos. A senha de administrador dá acesso ao aplicativo. A chave do
provedor autentica as requisições do perfil específico. O token da ponte
autentica o cliente na ponte e é tratado separadamente pelas configurações.

## Modelos de configuração

| Opção na interface | O que conferir |
| --- | --- |
| **Z.ai GLM-5.3** | Os modelos de configuração da API geral e do Coding Plan são separados. O cartão de Coding Plan é referência. Use a credencial correspondente ao serviço e confira os limites de uso do seu plano. |
| **OpenCode SDK** | Os modos `native` e `legacy` usam seus próprios contratos de versão. O identificador segue `providerID/modelID`. O token da ponte é separado da chave do provedor. O perfil exige um runtime suportado em Linux ou macOS. |
| **OpenCode Go** | O gateway de assinatura tem configuração e chave próprias. Revise o identificador aceito pelo gateway e as permissões da chave. |
| **Cheaper Inference** | O gateway usa protocolo compatível com OpenAI. Preserve os nomes dos modelos e formatos de autenticação mostrados no formulário, incluindo o literal `Bearer`. |
| **Ollama nativo** | As opções distinguem o servidor na mesma máquina, o servidor no host a partir do Docker e o serviço opcional no Compose. A lista mostra modelos já instalados. Escolher um modelo de configuração pode consultar essa lista. A escolha não baixa nem executa o modelo. |

As versões compatíveis da ponte, os limites de formatos e as condições de
compatibilidade com builds anteriores estão no
[guia detalhado](../llm-providers.md#opencode-sdk-bridge).

## Limites e diagnóstico

- **Janela de contexto** limita a entrada total que o modelo processa de
  uma vez. **Limite de saída** controla quanto ele pode devolver. Use os
  limites que o serviço e o modelo aceitam. Em Ollama nativo, `num_ctx`
  e `num_predict` representam esses dois controles.
- **Keep-alive** controla o tempo de residência do modelo Ollama. O
  número de requisições simultâneas e o tamanho de contexto afetam o
  consumo de memória.
- **Testar conexão** verifica o perfil e informa falhas de acesso. Para
  diagnosticar, confirme o endpoint, a credencial e o ID do modelo. Examine
  a resposta sem compartilhar tokens, chaves ou strings de conexão.
- **Inferência exclusivamente local** é uma política opcional. Ela limita
  as conexões a endereços de loopback e endereços de inferência autorizados
  explicitamente. Em Ollama fora do processo do aplicativo, confira a
  política de rede do próprio servidor. A ponte OpenCode SDK é rejeitada
  nesse modo.

Consulte a [verificação](VERIFICATION.md) para identificar os ambientes
e limites já testados.
