# Relatório — Dia 10 da ingestão (15/dez/2026): Today #33–#42 — lote final

Pesquisa do Dia 10 da ingestão (10 vídeos), último lote do plano. Dados
finais em `episodes-today-33-42.json` e um arquivo por episódio
(`day10-t<N>.json`); descrições brutas (`day10-raw-<video_id>.description`),
transcrições (`day10-t<N>-transcript.json`) e arquivos de trabalho
(`day10-t<N>-work.json`, `day10-t<N>-summaries.json`) arquivados em
`data/work/`. Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
transcrições, sequencial com pausas). Convenção da cadeia respeitada:
Today das 09:30 fechou com o #65 ingerido (journal entrada 105), saúde do
canal não rodava hoje (paridade 48h) e o Omarchy das 13:00 encerrou sem
novidade; base levantada às 13:30 -03.

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #33 | Today | 4D6bAf9BSIo | 2026-05-04 | 15:07 | 35 | 35/35 | yt-dlp json3 |
| #34 | Today | DlwsYrtZFas | 2026-05-26 | 15:39 | 35 | 35/35 | yt-dlp json3 |
| #35 | Today | 35A-g-Cs-cg | 2026-06-04 | 15:05 | 35 | 35/35 | yt-dlp json3 |
| #36 | Today | AVWk63cfMgg | 2026-06-09 | 15:35 | 35 | 35/35 | yt-dlp json3 |
| #37 | Today | JKQwLV3MBMM | 2026-06-17 | 14:54 | 35 | 35/35 | youtube_transcript_api |
| #38 | Today | fKRWVWn0QJ4 | 2026-06-28 | 15:21 | 35 | 35/35 | youtube_transcript_api |
| #39 | Today | ZotwULorjwI | 2026-07-06 | 16:09 | 35 | 35/35 | youtube_transcript_api |
| #40 | Today | keillCm88ZY | 2026-07-12 | 15:25 | 35 | 35/35 | youtube_transcript_api |
| #41 | Today | 96YqNsoqxpY | 2026-07-21 | 15:05 | **34** | 34/34 | youtube_transcript_api |
| #42 | Today | CHsKSt4B_Uc | 2026-07-29 | 15:23 | 35 | 35/35 | youtube_transcript_api |

**Total: 10 episódios, 349 projetos, 349 resumos de projeto + 10 resumos de
episódio. Nenhum `summary_pt` null no JSON final.** Nome/timestamp/URL de
cada projeto conferidos por script contra a descrição bruta; nenhuma URL
truncada; `page_url` de todos no slug curto `github-trending-today-<N>/`.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 10): 349; URLs únicas dentro do dia 10: 348**
  (1 repetição interna: `archive228/loopkit` no #39 e no #41).
- **Novos únicos (URLs que NÃO existem na Wikipedia): 307.**
- **Repetições: 42 aparições** sobre projetos já presentes (41 com episódios
  anteriores + a interna do loopkit). A Monthly recapitula os meses dos
  Today antigos: 37 das 42 são com a Monthly #6–#9.

### Totais finais da Wikipedia após o dia 10

- **126 episódios, 3.671 projetos únicos, 4.031 aparições, 342 projetos com
  2+ aparições** (324 com 2, 18 com 3, nenhum com 4+).
- Antes do dia 10: 116 episódios, 3.364 projetos únicos, 3.682 aparições,
  303 repetições (288 com 2, 15 com 3).
- Por série: Today 65 episódios (#1–#65 completos); Weekly 27; Monthly 13;
  Self-Hosted 21. **O backlog do plano (escopo B) está fechado.**

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição. Três chegaram à 3ª neste dia:

1. **open-design** (`github.com/nexu-io/open-design`) — Monthly #6,
   Monthly #7 e Today #33.
2. **vorssaint-utils** (`github.com/vorssaint/vorssaint-utils`) — Monthly
   #8, Weekly #61 e Today #37.
3. **humanizer** (`github.com/blader/humanizer`) — Monthly #4, Today #19
   e Today #38.

Lista completa das 42 repetições em `day10-analysis.json`.

## Itens 'A verificar'

**263 projetos marcados com `"verify": true`** no JSON final — nomes
deturpados pela transcrição automática (o `name` já está confirmado pela
descrição), números/afirmações do autor do vídeo sem verificação
independente e vazamentos de fronteira entre trechos consecutivos
(resumido só a parte do projeto). Contagem por episódio: Today #33: 33;
#34: 22; #35: 26; #36: 32; #37: 21; #38: 27; #39: 26; #40: 25; #41: 33;
#42: 18. Fila total: 672 → 935.

## Ressalvas de método

- `youtube_transcript_api` bloqueou o IP (RequestBlocked) em #33–#36 —
  esses usaram as legendas automáticas do yt-dlp em json3 (fallback do
  dia 6; fonte registrada, não fingida). #37–#42 vieram da API (#39 e #42
  só após retentativa com pausa; o fallback json3 deu HTTP 429 nos dois).
- **Today #41 anuncia 35, lista 34:** a descrição diz "35 trending" mas só
  tem 34 linhas com URL. O 35º narrado sem linha é o último, ouvido na
  transcrição como "Machine genome" — sem URL inventada, registrado no
  `verify_note` do burrow. Além disso, os timestamps da descrição do #41
  estão ~um segmento atrasados em relação à narração a partir do nº 6;
  cada projeto foi resumido pelo trecho que de fato o narra, mantendo
  nome/timestamp/URL da descrição, com `verify` nos afetados (33/34).
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, das transcrições e da descrição do YouTube (e das páginas
  públicas dos episódios para `page_url` e contagem anunciada).

## Recoleta e enriquecimento no mesmo dia

**Recoleta: 0 itens "a recoletar"** no snapshot ao abrir o dia (a fila
zerou no dia 9 e o #65 da manhã não deixou resíduo) — nada a recoletar,
0 restantes.

**Enriquecimento dos 307 novos únicos** no mesmo dia, pela rota sem
aprovação por repositório (`search_repositories` via
`/opt/hatch/bin/github call-read-tool`), em 2 frentes sequenciais com
pausa entre chamadas: **269 ok, 38 indisponíveis**, nenhum rate limit,
sem dados inventados. Snapshot `repo-metadata.json` atualizado para
2026-12-15: 3.671 repositórios (3.470 ok, 201 indisponíveis, 141
renomeados), integridade 1:1 verificada contra os 126 episódios.

## Fim do plano

Com o dia 10, o backlog de ingestão (Monthly #1–#13, Self-Hosted #1–#21,
Weekly #38–#64, Today #1–#65) está completo. A rotina temporária
`wikipedia-ingestao-diaria` se remove após este fechamento. Passagem de
bastão: a recoleta de metadados "a recoletar" que vier a restar passa a
ser responsabilidade da `verificacao-48h` — hoje a fila está zerada, sem
dívida órfã. Episódios novos das séries existentes seguem entrando pela
checagem diária das 09:30.
