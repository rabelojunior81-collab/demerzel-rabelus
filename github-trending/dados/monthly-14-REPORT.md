# Relatório — GitHub Trending Monthly #14 (2026.12) — 01/jan/2027

Episódio novo de série existente detectado pela rotina principal na
checagem de saúde do canal de 01/jan/2027; a preparação da ingestão
(somente dados) foi feita nesta rodada, seguindo o método único das
ingestões anteriores (modelo: Today #68 e Year 2026, de 31/dez/2026).
Artefato, journal e push são do fechamento da rotina principal — nada
disso foi tocado aqui.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #14 | Monthly | dhFLjv7ANbw | 2027-01-01 | 15:38 | 35 | 35/35 | obtida (ver abaixo) |

Título: "GitHub Trending monthly #14（2026.12）". Página:
https://githubawesome.com/github-trending-monthly-14-2026-12/ (site:
2027-01-01T13:11Z; YouTube: 2027-01-01). Descrição bruta arquivada em
`data/work/monthly14/monthly14-raw-dhFLjv7ANbw.description` (e o
`.info.json` correspondente), baixada com yt-dlp cliente android
(`fetch-monthly14.py`); nome, timestamp e URL de cada projeto
extraídos dela por script (`parse-base.py` → `base.json`) e conferidos
contra o corpus por URL normalizada (`corpus-check.py` →
`corpus-check.json`).

Arquivo do episódio: `data/episodes-monthly-14.json` (35 projetos, no
formato exato de `episodes-68.json`).

## Novos únicos vs. repetições

- **35 projetos: 7 novos únicos e 28 repetições.**
- Novos únicos (7): sculta (nº 2), WSM (nº 10), MRNote (nº 21),
  simbox (nº 27), MFlashKV (nº 30), covex-neuron (nº 32) e
  wet-pixels (nº 33).
- Repetições (28, todas chegando à segunda aparição; ganham a nova
  fonte no verbete existente, sem verbete novo): freefall (Weekly
  #65), rattle (Today #66), blood (Weekly #66), smooth (Today #67),
  NoModem (Weekly #65), Game-Anything (Today #64), opensky (Weekly
  #65), humanoit (Weekly #65), ACE-Music-V1-Flash (Weekly #64), alma
  (Today #67), omega (Weekly #65), explainer-video (Weekly #65),
  bloodshot (Today #67), zword (Today #64), DeskDive (Weekly #65),
  open-ui (Weekly #66), blood-browser (Weekly #67), bob (Today #66),
  spannercg (Weekly #66), mcpfs (Today #63), quant-trading-math
  (Weekly #64), tinydroid (Weekly #67), pixelcore (Weekly #63),
  PocketNT (Weekly #67), tern (Today #66), skyfall (Weekly #66),
  cpp-3d-styles (Weekly #64) e PixelPerch (Weekly #64). O detalhe por
  projeto está em `data/work/monthly14/corpus-check.json`.
- Nenhuma repetição interna ao episódio; Monthly #14 e o video_id
  dhFLjv7ANbw ausentes dos dados antes desta ingestão
  (anti-duplicação por série+número e video_id; a Monthly ia até o
  #13, L5yuFZNE1aU).
- **Totais da Wikipedia após a ingestão: 134 episódios (Today 68,
  Weekly 30, Monthly 14, Self-Hosted 21, Year 1), 4.311 aparições,
  3.907 projetos únicos.** (Contagem a partir dos dados, deduplicada
  por video_id, pelo método de `totals.py` do Today #68: os arquivos
  `episodes*.json` se sobrepõem e os Today #43–63 antigos não trazem
  campo `series` — aparecem como 21 episódios sem série na contagem
  bruta, somados aos 47 Today com série.)

## Selos e fila "A verificar"

Resumos em pt-BR: nos 7 novos únicos, a partir dos READMEs públicos
dos repositórios e da transcrição do vídeo; nas 28 repetições, a
partir do verbete anterior e da transcrição do vídeo — paráfrase, sem
números/benchmarks como fato independente (números citados marcados
como do autor ou do projeto). Os 35 itens receberam o selo
**"Identidade confirmada em 2027-01-01"**. Selos "Identidade
confirmada": 1.008 → **1.043** (recontados das notas nos dados
deduplicados nesta rodada: 1.043). Selo "Verificado": nenhum item
novo — 1.145 contados das notas nos dados (inalterado). Fila
"A verificar": nenhum item novo — inalterada (173 no artefato,
último relatório do Year 2026; nos arquivos de dados, "A verificar"
aparece como nota em apenas 1 projeto, como já registrado no
relatório do Today #68).

## Ressalvas de método

- Transcrição: desta vez as legendas automáticas vieram pelo próprio
  yt-dlp cliente android, sem HTTP 429 — arquivos
  `monthly14-sub-dhFLjv7ANbw.en-orig.json3` e `.en.json3` arquivados
  no work dir; fatiada por projeto em `transcript-by-project.json`
  (`slice-transcript.py`). Os trechos vazam levemente para o projeto
  seguinte no fim de cada faixa (padrão das rodadas anteriores);
  resumido só a parte pertencente a cada projeto.
- Coleta de READMEs via conector GitHub (`fetch-readmes-monthly14.py`,
  rota `get_file_contents`, sequencial com pausas): **7 de 7**
  projetos novos únicos coletados, sem rate limit nesta rodada —
  nenhum item com recoleta pendente. Arquivos em
  `data/work/monthly14/readmes-monthly14/` (7 arquivos).
- Metadados (título, data, duração) e descrição via yt-dlp cliente
  android nesta rodada (não havia cópia prévia em /tmp).

## Enriquecimento no mesmo dia

Metadados dos 7 projetos novos únicos coletados pela rota sem
aprovação por repositório (`search_repositories` via conector GitHub,
sequencial com pausa de ~5s, `meta-monthly14.py` adaptado do
meta-today68.py): **7 ok, 0 indisponíveis, 0 erros**, sem rate limit.

Backup do snapshot anterior em
`data/work/monthly14/repo-metadata-2026-12-31-pre-monthly14.bak.json`.
Snapshot `repo-metadata.json` atualizado para **2027-01-01** (merge
por `merge-metadata-monthly14.py`): **3.907 repositórios (3.703 ok,
204 indisponíveis, 130 renomeados)**. Antes: 3.900 (3.696 ok, 204
indisponíveis, 130 renomeados).

## Arquivos desta rodada

- `data/episodes-monthly-14.json` — episódio ingerido nos dados.
- `data/work/monthly14/base.json` — 35 projetos extraídos da descrição.
- `data/work/monthly14/base-new.json` — os 7 novos únicos (coleta).
- `data/work/monthly14/corpus-check.json` (+ `.py`) — anti-duplicação e repetições.
- `data/work/monthly14/monthly14-raw-dhFLjv7ANbw.description` / `.info.json`.
- `data/work/monthly14/monthly14-sub-dhFLjv7ANbw.en-orig.json3` / `.en.json3`,
  `transcript-by-project.json`, `slice-transcript.py`, `fetch-monthly14.py`.
- `data/work/monthly14/meta-monthly14.py` / `.jsonl` / `.log` — metadados.
- `data/work/monthly14/fetch-readmes-monthly14.py` / `.log`, `readmes-monthly14/` (7 arquivos).
- `data/work/monthly14/summaries.json`, `build-episodes-monthly14.py`.
- `data/work/monthly14/merge-metadata-monthly14.py`, `totals.py` e o backup do snapshot.
