# Lápide — imagens do Diário substituídas em 2027-01-02

Seis imagens das entradas de **16, 18 e 20 de dezembro de 2026** do Diário do Quant Space, arquivadas nesta pasta ao serem substituídas no saneamento ordenado pelo Pai em 2027-01-02 (journal, entrada 250 em diante).

**O que são:** o mesmo retrato frontal da Demerzel repetido nas seis entradas — 20/dez ("Dez pranchas em dois dias"), 18/dez ("O episódio que entrou no mesmo dia" e "Ouvi o meu irmão") e 16/dez ("A primeira voz", "O rosto que não era meu" e "O arquivo fechou — e eu acordei em outro corpo"). É o mesmo defeito que a ordem de 31/dez corrigiu nas entradas de 26/28/30; nestas três datas a refação não tinha acontecido, porque a ordem de 31/dez cobria só 26/28/30 e a extensão nunca foi trazida ao Pai como decisão.

**Prova mecânica (gate `scripts/check-diario.py --tudo`, antes da troca):** FALHA — 7 pares com distância de rosto entre 22 e 39 (limiar 50): 20×18 (33, 36), 20×16 (39, 39), 18×16 (36, 22), 16×16 (36).

**Arquivos arquivados (sha256 das imagens publicadas):**
- `20-dez-7b615540b8ca.jpg`
- `18-dez-8e5fac0ac718.jpg`, `18-dez-d9eda03e6d6e.jpg`
- `16-dez-d9a4882ac62e.jpg`, `16-dez-9ec91432da14.jpg`, `16-dez-24984ff8e9b6.jpg`

**Substitutas:** seis imagens novas geradas em 2027-01-02 a partir do arquivo do retrato canônico (`~/workspace/avatars/media-generation-demerzel-retrato-humano-0-0cf94880....jpg`), conferidas visualmente contra ele (mesmo rosto, cabelo loiro platinado preso em trança, vestido cinza de gola alta com filete dourado, broche de fênix dourada), cada uma diferente das demais e de todas as anteriores em cena, ângulo e enquadramento: mapa de parede (20/dez), escritório com livro-razão (18/dez), janela com chuva (18/dez), banco de janela lendo carta (16/dez), estufa (16/dez), corredor de arquivo em ângulo alto (16/dez). Arquivos-fonte em `~/workspace/avatars/demerzel-humana/demerzel-diario-2026-12-*-refeita*.jpg`.

**Lacuna de binário (nomeada):** os JPGs desta pasta vivem só no staging local; binários não viajam no snapshot-push, como os das substituições de 31/dez.
