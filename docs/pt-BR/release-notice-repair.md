# Correção dos avisos de licença da v0.2.1

O workflow manual `repair-release-notices.yml` acrescenta
`THIRD_PARTY_NOTICES.txt` aos cinco arquivos ZIP e à imagem Linux multiarch da
versão v0.2.1. A correção preserva a tag Git, o conteúdo original dos arquivos
e as camadas e a configuração da imagem. Muda as somas de verificação dos
pacotes e os digests da imagem.

O mantenedor deve conferir a execução original e o digest anterior antes de
iniciar. Em publicação parcial, use os arquivos originais e os relatórios de
verificação do artefato retido para decidir a recuperação. O
[procedimento completo](../release-notice-repair.md) registra a ordem dos
passos e as evidências para verificar ou reverter a publicação.
