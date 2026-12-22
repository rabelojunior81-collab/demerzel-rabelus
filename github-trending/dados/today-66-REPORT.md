# Relatório — GitHub Trending Today #66 (22/dez/2026)

Episódio novo detectado na checagem diária das 09:30 (primeira da cadeia;
base levantada às 09:26 -03, sem rotina anterior no dia e sem resíduo da
véspera em execução). Canal conferido ao vivo via yt-dlp (lista de vídeos
do @githubawesome, 40 itens): Today #66 é o único episódio ausente dos
dados — Weekly segue no #65 (BWnXfLq4URo, já ingerido), Monthly no #13 e
Self-Hosted no #21. O vídeo "30 Amazon Keyboards..." não pertence a
nenhuma das quatro séries. Shorts fora de escopo.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #66 | Today | GW63LfA_qtw | 2026-12-21 | 15:03 | 35 | 35/35 | indisponível (ver ressalvas) |

Título: "GitHub Trending Today #66: tern, bob, OpenUltron, frame-rust,
grad, re-pixel, opentick, susuki". Página:
https://githubawesome.com/github-trending-today-66/ (publicada
2026-12-21T14:57:54Z). Descrição bruta arquivada em
`data/work/today66/today66-raw-GW63LfA_qtw.description`; nome, timestamp
e URL de cada projeto extraídos dela por script (base.json) e conferidos
contra o corpus por URL normalizada.

## Novos únicos vs. repetições

- **35 projetos, todos novos únicos** (nenhuma URL já presente nos 127
  episódios anteriores, nenhuma repetição interna).
- **Totais da Wikipedia após a ingestão: 128 episódios (Today 66,
  Weekly 28, Monthly 13, Self-Hosted 21), 4.101 aparições, 3.740
  projetos únicos.**

## Selos e fila "A verificar"

Resumos montados a partir dos READMEs públicos dos repositórios
(paráfrase em pt-BR, sem números/benchmarks como fato independente;
números citados marcados como do autor). Os 35 itens receberam o selo
**"Identidade confirmada em 2026-12-22"** (nome pela descrição do vídeo
+ URL verificada + metadados coletados, sem afirmação numérica
pendente). Selos "Identidade confirmada": 799 → 834. Selo "Verificado"
inalterado: 1.086. Fila "A verificar" inalterada: 231.

## Ressalvas de método

- Legendas automáticas do YouTube retornaram HTTP 429 nos clientes
  android e ios do yt-dlp e também na URL direta de timedtext do
  info.json — transcrição indisponível nesta rodada, registrada, não
  fingida. Os resumos vieram dos READMEs, não da narração do vídeo.
- A página de texto do episódio no githubawesome.com é restrita a
  assinantes pagantes (só o projeto nº 1 é público); nada foi assinado
  nem pago. A lista de projetos veio da descrição do vídeo.
- Metadados (título, data, duração) e descrição via yt-dlp, cliente
  android, com `--ignore-no-formats-error` (SABR).

## Enriquecimento no mesmo dia

Metadados dos 35 projetos novos coletados pela rota sem aprovação por
repositório (`search_repositories` via conector GitHub, sequencial com
pausa): **35 ok, 0 indisponíveis**, nenhum rate limit. READMEs dos 35
coletados na mesma rodada (`get_file_contents`, sequencial com pausa),
arquivados em `data/work/today66/readmes66/`. Snapshot
`repo-metadata.json` atualizado para 2026-12-22: 3.740 repositórios
(3.539 ok, 201 indisponíveis, 130 renomeados). Os cards do #66 nascem
já enriquecidos.
