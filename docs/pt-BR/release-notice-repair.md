# Correção dos avisos de licença da v0.2.1

O workflow manual `repair-release-notices.yml` acrescenta
`THIRD_PARTY_NOTICES.txt` aos cinco arquivos ZIP e à imagem Linux multiarch da
versão v0.2.1. A correção preserva a tag Git, o conteúdo original dos arquivos
e as camadas e a configuração da imagem. Muda as somas de verificação dos
pacotes e os digests da imagem.

## Antes da correção

1. Confira se o workflow original da tag concluiu a publicação dos pacotes
   e da imagem.
2. Anote o digest imutável da imagem multiarch e confirme que ele corresponde
   às tags `v0.2.1` e `latest`.
3. Execute a correção manual no repositório da release original. O workflow
   usa o `GITHUB_TOKEN` do próprio job para atualizar a release e o GHCR.

O artefato da execução guarda por 30 dias os ZIPs originais e corrigidos,
somas, hashes dos executáveis, manifestos e configurações por plataforma e
os digests das duas imagens. A release disponibiliza
`THIRD_PARTY_NOTICES.txt` e preserva as somas originais em
`SHA256SUMS.original`. Informe as mudanças de checksums e digests nas
notas da release.

## Recuperação de publicação parcial

1. Baixe o artefato antes de expirar. Consulte `archive-verification.json`,
   `image-verification.json` e os índices das imagens para identificar as
   etapas que concluíram. Evite iniciar outra execução sobre esse estado.
2. Se `SHA256SUMS.original` já estiver publicado, compare-o com a cópia do
   artefato. Se estiver ausente, publique a cópia verificada.
3. Conclua a substituição do aviso, dos cinco ZIPs e de `SHA256SUMS` com os
   arquivos corrigidos do mesmo artefato.
4. Faça `v0.2.1` e `latest` apontarem para o digest corrigido já verificado.
   Baixe os pacotes publicados novamente, rode
   `sha256sum --check SHA256SUMS` e confira o digest das duas tags.

Para reverter, use os ZIPs originais e o digest em
`original_image_digest` do artefato. Preserve esse registro fora da retenção
do workflow. A [referência da manutenção](../release-notice-repair.md)
registra os comandos de recuperação usados pelo mantenedor original.
