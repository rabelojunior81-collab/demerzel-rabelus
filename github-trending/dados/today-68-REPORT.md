# Relatório — GitHub Trending Today #68 (31/dez/2026)

Episódio novo detectado pela rotina principal na checagem diária das
09:30 de 31/dez/2026; a preparação da ingestão (dados) foi feita nesta
rodada, seguindo o método das ingestões anteriores (modelo: Weekly #67,
de 30/dez/2026). Artefato, journal e push são do fechamento da rotina
principal — nada disso foi tocado aqui.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #68 | Today | R0lF4JA7ydM | 2026-12-30 | 15:16 | 35 | 35/35 | obtida (ver abaixo) |

Título: "GitHub Trending Today #68: openhawk, gflow4ai, claymation,
openboard, gpucc, switchblade, bleed". Página:
https://githubawesome.com/github-trending-today-68/. Descrição bruta
arquivada em `data/work/today68/today68-raw-R0lF4JA7ydM.description`
(e o `.info.json` correspondente); nome, timestamp e URL de cada
projeto extraídos dela por script (`parse-base.py` → `base.json`) e
conferidos contra o corpus por URL normalizada.

Arquivo do episódio: `data/episodes-68.json` (35 projetos, no formato
exato de `episodes-67.json`, sem `numbering_history_pt` — não houve
renumeração neste episódio).

## Novos únicos vs. repetições

- **35 projetos: 34 novos únicos e 1 repetição.**
- Repetição: **openboard** (nº 4, https://github.com/igorsyrbu/openboard)
  — já presente no **Weekly #63** (nº 14 daquele episódio). Não cria
  verbete novo: o `episodes-68.json` registra a segunda aparição na
  nota do projeto, e o detalhe está em
  `data/work/today68/corpus-check.json`.
- Nenhuma repetição interna ao episódio; Today #68 ausente dos dados
  antes desta ingestão (anti-duplicação por série+número e video_id).
- **Totais da Wikipedia após a ingestão: 132 episódios (Today 68,
  Weekly 30, Monthly 13, Self-Hosted 21), 4.241 aparições, 3.879
  projetos únicos.** (Contagem a partir dos dados, deduplicada por
  video_id: os arquivos `episodes*.json` se sobrepõem — ex.:
  episodes-43-62 dentro de episodes-43-63 — e os Today #43–63 antigos
  não trazem campo `series`; a indexação ingênua daria 152 registros /
  4.938 aparições, que não são os totais.)

## Selos e fila "A verificar"

Resumos em pt-BR a partir dos READMEs públicos dos repositórios e da
transcrição do vídeo (projetos nº 1–26, exceto o nº 4) e, nos demais,
só da descrição do repositório registrada nos metadados coletados —
paráfrase, sem números/benchmarks como fato independente (números
citados marcados como do autor ou do projeto). Os 35 itens receberam
o selo **"Identidade confirmada em 2026-12-31"**. Selos "Identidade
confirmada": 938 → **973** (contados das notas nos dados; o artefato
em staging confere 938 antes da ingestão). Selo "Verificado": nenhum
item novo — inalterado (1.145 no último relatório, Weekly #67). Fila
"A verificar": nenhum item novo — inalterada (173 no último
relatório). Ressalva de contagem: nos arquivos de dados, "A verificar"
aparece como nota em apenas 1 projeto; os totais 1.145/173 são os do
artefato (selos), reproduzidos aqui do relatório do Weekly #67, não
recontados nesta rodada.

Notas especiais:

- **nº 4 (openboard, repetição):** resumo a partir do verbete do
  Weekly #63 e da transcrição do vídeo; nota registra a segunda
  aparição. Não entrou na coleta de metadados/READMEs desta rodada
  (já estava no corpus e no snapshot).
- **nº 8 (bleed):** README coletado, mas a busca de metadados não
  localizou o repositório (ver enriquecimento) — nota registra
  **recoleta de metadados pendente**.

## Ressalvas de método

- Transcrição: as legendas automáticas retornaram **HTTP 429 no
  cliente android do yt-dlp**, como nas rodadas anteriores; a
  transcrição foi obtida nesta rodada pela URL de legendas (json3,
  `en-orig`) registrada no próprio `info.json` do episódio —
  arquivo `today68-sub-R0lF4JA7ydM.en-orig.json3` (794 eventos),
  fatiada por projeto em `transcript-by-project.json`. Não é fingida:
  os resumos dos projetos com README usam README + transcrição.
- A coleta de READMEs via conector GitHub parou por **rate limit do
  provedor no projeto nº 27** (colombo-77/Trapman) — parada dura, sem
  rota alternativa, conforme a convenção. READMEs coletados: **25 de
  34** projetos novos únicos (nº 1–26 da lista de novos, exceto o nº 4
  openboard, fora da coleta por ser repetição). Os 9 itens sem README
  (nº 27–35) entraram com a ressalva registrada na própria nota do
  verbete: **recoleta pendente** — e seus resumos se limitam à
  descrição do repositório, como no Weekly #67.
- Metadados (título, data, duração) e descrição via yt-dlp, já
  baixados pela rotina principal em `/tmp/ga-check/` e copiados para
  o work dir.

## Enriquecimento no mesmo dia

Metadados dos 34 projetos novos únicos coletados pela rota sem
aprovação por repositório (`search_repositories` via conector GitHub,
sequencial com pausa de ~5s, `meta-today68.py` adaptado do
meta-weekly67.py): **33 ok, 1 indisponível, 0 erros**, sem rate limit
nesta coleta. O indisponível é **R44VC0RP/bleed** (nº 8): a busca não
o localizou, embora o README tenha sido coletado normalmente via
`get_file_contents` — entrou no snapshot como `unavailable`;
recoleta de metadados pendente, registrada na nota do verbete.

Backup do snapshot anterior em
`data/work/today68/repo-metadata-2026-12-30-pre-today68.bak.json`.
Snapshot `repo-metadata.json` atualizado para **2026-12-31** (merge
por `merge-metadata-today68.py`; erros não entram — não houve):
**3.879 repositórios (3.675 ok, 204 indisponíveis, 130 renomeados)**.
Antes: 3.845 (3.642 ok, 203 indisponíveis, 130 renomeados).

## Arquivos desta rodada

- `data/episodes-68.json` — episódio ingerido nos dados.
- `data/work/today68/base.json` — 35 projetos extraídos da descrição.
- `data/work/today68/base-new.json` — os 34 novos únicos (coleta).
- `data/work/today68/corpus-check.json` (+ `.py`) — anti-duplicação e totais.
- `data/work/today68/today68-raw-R0lF4JA7ydM.description` / `.info.json`.
- `data/work/today68/today68-sub-R0lF4JA7ydM.en-orig.json3`,
  `transcript-by-project.json`, `slice-transcript.py`, `fetch68tr.py`.
- `data/work/today68/meta-today68.py` / `.jsonl` / `.log` — metadados.
- `data/work/today68/fetch-readmes68.py` / `.log`, `readmes68/` (25 arquivos).
- `data/work/today68/summaries.json`, `build-episodes68.py`.
- `data/work/today68/merge-metadata-today68.py` e o backup do snapshot.
