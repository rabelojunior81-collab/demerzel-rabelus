# Relatório — GitHub Trending Year 2026 (31/dez/2026)

Episódio de SÉRIE NOVA detectado pela rotina principal na checagem diária
das 09:30 de 31/dez/2026 e registrado na entrada 225 do journal como fora
do plano, aguardando decisão. O Pai aprovou expressamente no chat em
31/dez/2026 às 09:57 (-03): "Cria a série Year e ingere o episódio". A
ingestão segue o método único das ingestões anteriores (modelo: Today
#68, de 31/dez/2026).

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| 2026 | Year | 2dDzya_VCEU | 2026-12-31 | 15:56 | 35 | 35/35 | indisponível (HTTP 429 nas legendas automáticas) |

Título do vídeo: "Top 35 GitHub Repositories Trending in 2026". Página:
https://githubawesome.com/top-35-github-repositories-trending-in-2026/.
Descrição bruta arquivada em `data/work/year2026/year2026-raw-2dDzya_VCEU.description`
(e o `.info.json` correspondente); nome, timestamp e URL de cada projeto
extraídos dela por script (`parse-check.py` → `base.json`) e conferidos
contra o corpus por URL normalizada (`corpus-check.json`).

Arquivo do episódio: `data/episodes-year-2026.json` (35 projetos, no
formato exato de `episodes-68.json`). A série "Year" nasce com este
episódio: episódio identificado pelo ano ("2026").

## Novos únicos vs. repetições

- **35 projetos: 21 novos únicos e 14 repetições.**
- Repetições (ganham a nova fonte no verbete existente, sem verbete
  novo): rea (Today #53), deepseek-harness (Today #45; Monthly #10),
  superpowers (Monthly #1), ponytail (Monthly #8), hermes-agent
  (Today #29), caveman (Monthly #6), t3code (Weekly #57), hyperframes
  (Today #36), open-design (Monthly #6 e #7; Today #33), impeccable
  (Today #27), autoresearch (Today #26), rtk (Today #30),
  security-audit-skill (Monthly #8; Weekly #55) e humanizer
  (Monthly #4; Today #19 e #38 — chega à quarta aparição).
- Nenhuma repetição interna ao episódio; Year 2026 ausente dos dados
  antes desta ingestão (anti-duplicação por série+número e video_id).
- **Totais da Wikipedia após a ingestão: 133 episódios (Today 68,
  Weekly 30, Monthly 13, Self-Hosted 21, Year 1), 4.276 aparições,
  3.900 projetos únicos.** (Contagem a partir dos dados, deduplicada
  por video_id, pelo mesmo método de `totals.py` do Today #68.)

## Selos e fila "A verificar"

Resumos em pt-BR: nos 7 novos com README coletado (openclaw,
mattpocock/skills, ECC, andrej-karpathy-skills, orca, anthropics/skills
e graphify), a partir do README do repositório; nos 14 novos restantes,
só da descrição do repositório registrada nos metadados — a coleta de
READMEs parou por rate limit do GitHub no oitavo repositório
(msitarzewski/agency-agents), com recoleta pendente registrada na nota
de cada verbete afetado (parada dura, sem rota alternativa). Nas 14
repetições, resumo a partir do verbete anterior. Os 35 itens receberam
o selo **"Identidade confirmada em 2026-12-31"**. Selos "Identidade
confirmada": 973 → **1.008**. Selo "Verificado": inalterado (1.145).
Fila "A verificar": inalterada (173). Metadados dos 21 novos únicos:
21 ok, incorporados ao snapshot `repo-metadata.json` de 2026-12-31
(3.879 → 3.900 repositórios; 3.696 ok, 204 indisponíveis, 130
renomeados).

## Fechamento

Artefato `wikipedia-github-trending-today` editado (série Year criada)
e exportado; split reaplicado no staging; landing, CATALOGO.md,
README.md e CHANGELOG.md atualizados a partir dos dados; cache do
service worker v63 → v64; gate `check-catalogo.cjs` PASS. Push público
ÚNICO cobrindo esta ingestão e a do Today #68 (entrada 225, que estava
nomeada como pendente): ver a entrada do journal deste fechamento.

Pushes públicos confirmados (head lido de volta em c27099c6):
9e57f4f7 (wikipedia-data.js), c42bf317 (index.html, CATALOGO.md,
README.md, CHANGELOG.md, sw.js) e c27099c6 (wikipedia.html,
episodes-68.json, episodes-year-2026.json, repo-metadata.json,
today-68-REPORT.md, year-2026-REPORT.md). Fechamento registrado na
entrada 226 do journal.
