# Relatório — GitHub Trending Weekly #66 (24/dez/2026)

Episódio novo detectado na checagem diária das 09:30 (primeira da cadeia;
base levantada às 09:26 -03, sem rotina anterior no dia e sem resíduo da
véspera em execução — cron.status: 1 execução em curso, a desta rotina).
Canal conferido ao vivo via yt-dlp (lista de vídeos do @githubawesome,
40 itens) e página do episódio no githubawesome.com: Weekly #66 é o
único episódio ausente dos dados — Today segue no #66 (GW63LfA_qtw, já
ingerido), Monthly no #13 e Self-Hosted no #21. O vídeo "30 Amazon
Keyboards..." não pertence a nenhuma das quatro séries. Shorts fora de
escopo.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #66 | Weekly | sjLdUeraQXA | 2026-12-23 | 14:44 | 35 | 35/35 | indisponível (ver ressalvas) |

Título: "GitHub Trending Weekly #66: blood, kuku-remote, spannercg,
wingsuit, webxtract, open-ui, inboxctl". Página:
https://githubawesome.com/github-trending-weekly-66/ (publicada
2026-12-23T14:39:45Z). Descrição bruta arquivada em
`data/work/weekly66/weekly66-raw-sjLdUeraQXA.description`; nome,
timestamp e URL de cada projeto extraídos dela por script (base.json) e
conferidos contra o corpus por URL normalizada.

## Novos únicos vs. repetições

- **35 projetos, todos novos únicos** (nenhuma URL já presente nos 128
  episódios anteriores, nenhuma repetição interna).
- **Totais da Wikipedia após a ingestão: 129 episódios (Today 66,
  Weekly 29, Monthly 13, Self-Hosted 21), 4.136 aparições, 3.775
  projetos únicos.** Projetos com 2+ aparições inalterados: 343.

## Selos e fila "A verificar"

Resumos montados a partir dos READMEs públicos dos repositórios (duas
frentes sequenciais com pausa, paráfrase em pt-BR, sem
números/benchmarks como fato independente; números citados marcados
como do autor). Os 35 itens receberam o selo **"Identidade confirmada
em 2026-12-24"** (nome pela descrição do vídeo + URL verificada +
metadados coletados, sem afirmação numérica pendente). Selos
"Identidade confirmada": 834 → 869. Selo "Verificado" inalterado:
1.145. Fila "A verificar" inalterada: 172.

## Ressalvas de método

- Legendas automáticas do YouTube retornaram HTTP 429 no cliente
  android do yt-dlp — transcrição indisponível nesta rodada, registrada,
  não fingida. Os resumos vieram dos READMEs, não da narração do vídeo.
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
arquivados em `data/work/weekly66/readmes66/`. Snapshot
`repo-metadata.json` atualizado para 2026-12-24: 3.775 repositórios
(3.574 ok, 201 indisponíveis, 130 renomeados). Os cards do #66 nascem
já enriquecidos.
