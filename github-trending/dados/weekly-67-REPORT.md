# Relatório — GitHub Trending Weekly #67 (30/dez/2026)

Episódio novo detectado na checagem diária das 09:30 (primeira da cadeia;
base levantada às 09:26 -03, sem rotina anterior no dia e sem resíduo da
véspera em execução — cron.status: 1 execução em curso, a desta rotina).
Canal conferido ao vivo via yt-dlp (lista de vídeos do @githubawesome,
50 itens) e página do episódio no githubawesome.com: Weekly #67 é o
único episódio ausente dos dados — Today segue no #67 (2RBwabIEpIs, já
ingerido), Monthly no #13 e Self-Hosted no #21. O vídeo "30 Amazon
Keyboards..." não pertence a nenhuma das quatro séries. Shorts fora de
escopo.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #67 | Weekly | 50sh9BxlZjM | 2026-12-29 | 14:58 | 35 | 35/35 | indisponível (ver ressalvas) |

Título: "GitHub Trending Weekly #67: bungee, tinydroid, blood-browser,
PocketNT, ftlc, BUADive, Mirabase". Página:
https://githubawesome.com/github-trending-weekly-67/ (publicada
2026-12-29T14:19:04Z). Descrição bruta arquivada em
`data/work/weekly67/weekly67-raw-50sh9BxlZjM.description`; nome,
timestamp e URL de cada projeto extraídos dela por script (base.json) e
conferidos contra o corpus por URL normalizada (a URL do kiri, que na
descrição trazia barra final, foi normalizada).

## Novos únicos vs. repetições

- **35 projetos, todos novos únicos** (nenhuma URL já presente nos 130
  episódios anteriores, nenhuma repetição interna).
- **Totais da Wikipedia após a ingestão: 131 episódios (Today 67,
  Weekly 30, Monthly 13, Self-Hosted 21), 4.206 aparições, 3.845
  projetos únicos.**

## Selos e fila "A verificar"

Resumos em pt-BR a partir dos READMEs públicos dos repositórios
(projetos nº 1–22, exceto o nº 5) e, nos demais, só da descrição do
repositório registrada nos metadados coletados — paráfrase, sem
números/benchmarks como fato independente (números citados marcados
como do autor). Os 35 itens receberam o selo **"Identidade confirmada
em 2026-12-30"** (nome pela descrição do vídeo + URL verificada +
metadados coletados, sem afirmação numérica pendente). Selos
"Identidade confirmada": 903 → 938. Selo "Verificado" inalterado:
1.145. Fila "A verificar" inalterada: 173.

## Ressalvas de método

- Legendas automáticas do YouTube retornaram HTTP 429 no cliente
  android do yt-dlp — transcrição indisponível nesta rodada, registrada,
  não fingida. Os resumos vieram dos READMEs e das descrições dos
  repositórios, não da narração do vídeo.
- A coleta de READMEs via conector GitHub parou por **rate limit do
  provedor no projeto nº 23** (hidsp/dot-agents) — parada dura, sem rota
  alternativa, conforme a convenção. READMEs coletados: 21 de 35
  (nº 1–22, exceto o nº 5, cujo README retornou vazio na coleta). Os
  14 itens sem README (nº 5 e nº 23–35) entraram com a ressalva
  registrada na própria nota do verbete: **recoleta pendente**.
- Metadados (título, data, duração) e descrição via yt-dlp, cliente
  android, com `--ignore-no-formats-error` (SABR).

## Enriquecimento no mesmo dia

Metadados dos 35 projetos novos coletados pela rota sem aprovação por
repositório (`search_repositories` via conector GitHub, sequencial com
pausa): **35 ok, 0 indisponíveis**, antes do rate limit da coleta de
READMEs. Snapshot `repo-metadata.json` atualizado para 2026-12-30:
3.845 repositórios (3.642 ok, 203 indisponíveis, 130 renomeados). Os
cards do #67 nascem já enriquecidos.
