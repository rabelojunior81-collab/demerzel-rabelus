# Relatório — Dia 9 da ingestão (14/dez/2026): Today #23–#32

Pesquisa do Dia 9 da ingestão (10 vídeos). Dados finais em
`episodes-today-23-32.json` e um arquivo por episódio (`day9-t<N>.json`);
descrições brutas (`day9-t<N>-desc.txt`), transcrições
(`day9-t<N>-transcript.json`) e arquivos de trabalho com trechos
(`day9-t<N>-work.json`, `day9-t<N>-summaries.json`) arquivados em
`data/work/`. Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android
+ legendas, sequencial com pausas). Trava anti-sobreposição respeitada:
saúde do canal terminou pela manhã (journal entrada 94, sync 12:23) e o
Omarchy diário encerrou sem novidade às 12:55, sem cartão de aprovação
pendente; base levantada às 13:30 -03.

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #23 | Today | wk-ca2MPYWw | 2026-02-17 | 13:52 | 32 | 32/32 | yt-dlp json3 |
| #24 | Today | ppC9a5-Cle0 | 2026-02-23 | 13:58 | 31 | 31/31 | yt-dlp json3 |
| #25 | Today | BTo_pfe8gSc | 2026-03-02 | 14:57 | 34 | 34/34 | yt-dlp json3 |
| #26 | Today | Fq7YnzT13sA | 2026-03-09 | 14:28 | 34 | 34/34 | yt-dlp json3 |
| #27 | Today | 19AUlTi-Ki8 | 2026-03-20 | 15:37 | 36 | 36/36 | yt-dlp json3 |
| #28 | Today | HI3IuextGpc | 2026-03-23 | 13:52 | 33 | 33/33 | yt-dlp json3 |
| #29 | Today | ZWE-3QsH17w | 2026-03-31 | 14:22 | 34 | 34/34 | yt-dlp json3 |
| #30 | Today | PEhOF4vGZas | 2026-04-08 | 15:26 | 35 | 35/35 | yt-dlp json3 |
| #31 | Today | 3DvmnCKlxdQ | 2026-04-17 | 16:12 | 36 | 36/36 | yt-dlp json3 |
| #32 | Today | fPrSypBoWuA | 2026-04-23 | 15:02 | 35 | 35/35 | yt-dlp json3 |

**Total: 10 episódios, 340 projetos, 340 resumos de projeto + 10 resumos de
episódio. Nenhum `summary_pt` null no JSON final.** As contagens batem com
as anunciadas em cada episódio/página; nenhuma URL truncada nas
descrições; `page_url` de todos no slug curto
`github-trending-today-<N>/`, conferido pelo link "Text version" de cada
descrição e pela tag da série no githubawesome.com.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 9): 340; URLs únicas dentro do dia 9: 340**
  (nenhuma repetição interna; `dflash-mlx` aparece duas vezes no #31 com
  donos diferentes — `aryagm` e `bstnxbt` — projetos distintos).
- **Novos únicos (URLs que NÃO existem na Wikipedia): 320.**
- **URLs que já existem na Wikipedia: 20** — 19 passam a ter 2 aparições;
  1 chega à 3ª (obscura).

### Totais da Wikipedia após o dia 9

- **115 episódios, 3.329 projetos únicos, 3.647 aparições, 303 projetos com
  2+ aparições** (288 com 2, 15 com 3, nenhum com 4+).
- Antes do dia 9: 105 episódios, 3.009 projetos únicos, 3.307 aparições,
  284 repetições (270 com 2, 14 com 3).
- Por série após o dia 9: Today 54 episódios; Weekly 27; Monthly 13;
  Self-Hosted 21.

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição. Um chegou à 3ª neste dia:

1. **obscura** (`github.com/h4ckf0r0day/obscura`) — Monthly #6, Weekly #60
   e Today #31.
2. Os outros 14 com 3 aparições (inalterados): tududi, dispatcharr,
   omni-tools, jcorp-nomad, openarchiver, homelable, safebucket, bento,
   dashbeam, laya, sand3d, journiv, mapcn, nanobot.

### Repetições com episódios já presentes (20 URLs)

A Monthly recapitula os meses cobertos pelos Today antigos — 16 das 20
repetições são com a Monthly #5 (fev/2026, 10 itens) e a Monthly #6
(mar–abr/2026, 6 itens). As exceções: kula e Ichinichi com a Self-Hosted
#8, qmd com o Today #13 e obscura com Monthly #6 + Weekly #60. Lista
completa em `day9-analysis.json`.

## Itens 'A verificar'

**276 projetos marcados com `"verify": true`** no JSON final — nomes
deturpados pela transcrição automática (o `name` já está confirmado pela
descrição), números/afirmações do autor do vídeo sem verificação
independente e vazamentos de fronteira entre trechos consecutivos
(resumido só a parte do projeto). Contagem por episódio: Today #23: 15;
#24: 20; #25: 31; #26: 32; #27: 33; #28: 22; #29: 29; #30: 30; #31: 32;
#32: 32. Lista completa nos JSONs, campo `verify_note`. Fila total:
396 → 672.

## Ressalvas de método

- `youtube_transcript_api` bloqueou o IP (RequestBlocked) nos 10 vídeos —
  todos usaram as legendas automáticas do yt-dlp em json3 (fallback do
  dia 6; fonte registrada, não fingida).
- Today #23: a descrição lista freeflow (11:49) antes de IronClaw
  (12:15), mas a narração apresenta IronClaw primeiro e freeflow depois
  (a página do episódio também lista IronClaw como nº 28 e freeflow como
  nº 29). Nome/URL/timestamp mantidos como na descrição (fonte do
  método); cada resumo foi montado a partir do trecho que de fato
  descreve o projeto nomeado e os dois itens estão marcados `verify` com
  a troca registrada.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, das legendas e da descrição do YouTube (e das páginas públicas
  dos episódios para `page_url` e contagem anunciada).
- Verificação final por script: nome/timestamp/URL de cada projeto
  conferidos contra a descrição bruta; nenhum `summary_pt` null.

## Recoleta e enriquecimento no mesmo dia

**Recoleta dos 41 metadados interrompidos** (4 do dia 7 + 37 do dia 8),
antes do lote, sequencialmente com pausa: **34 ok, 7 indisponíveis de
verdade** (incl. `santofer/obsync`, que deu timeout na primeira tentativa
e indisponível na retentativa única), **0 restantes "a recoletar"**,
nenhum rate limit.

**Enriquecimento dos 320 novos únicos** no mesmo dia, pela rota sem
aprovação por repositório (`search_repositories` via
`/opt/hatch/bin/github call-read-tool`), em 2 frentes sequenciais com
pausa entre chamadas: **282 ok, 38 indisponíveis**, nenhum rate limit,
sem dados inventados. Snapshot `repo-metadata.json` atualizado para
2026-12-14: 3.329 repositórios (3.166 ok, 163 indisponíveis, 141
renomeados), integridade 1:1 verificada contra os 115 episódios.

## Próximo dia (15/dez, dia 10): Today #33–#42

Último lote do plano; ao final, resumo final e remoção do agendamento
`wikipedia-ingestao-diaria`.
