# Relatório — Dia 6 da ingestão (11/dez/2026): Weekly #55–#62 + Today #1–#2

Pesquisa do Dia 6 da ingestão (10 vídeos). Dados finais em
`episodes-weekly-55-62-today-1-2.json` e um arquivo por episódio
(`day6-<key>.json`); descrições brutas (`day6-<key>-desc.txt`), transcrições
(`day6-<key>-transcript.json`) e arquivos de trabalho com trechos
(`day6-<key>-work.json`, `day6-<key>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
youtube_transcript_api, com fallback de legendas automáticas do yt-dlp em
json3 onde a API bloqueou o IP — ver ressalvas).

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #55 | Weekly | d2ShJhqjqcM | 2026-10-24 | 15:15 | 35 | 35/35 | youtube_transcript_api |
| #56 | Weekly | S8g5nwZN9as | 2026-10-30 | 15:11 | 35 | 35/35 | youtube_transcript_api |
| #57 | Weekly | 20tIkdPmhgQ | 2026-11-03 | 15:16 | 35 | 35/35 | youtube_transcript_api |
| #58 | Weekly | zHZPb7wdQuk | 2026-11-09 | 15:12 | 35 | 35/35 | youtube_transcript_api |
| #59 | Weekly | vnq7Gq2ZxzY | 2026-11-14 | 15:39 | 35 | 35/35 | yt-dlp auto captions json3 |
| #60 | Weekly | uZHMYykJMAw | 2026-11-19 | 14:31 | 35 | 35/35 | yt-dlp auto captions json3 |
| #61 | Weekly | Z0xEtyaEg24 | 2026-11-26 | 15:01 | 35 | 35/35 | youtube_transcript_api |
| #62 | Weekly | KNv3RZgBJEo | 2026-12-01 | 14:36 | 35 | 35/35 | youtube_transcript_api |
| #1 | Today | xlrwDo-nacU | 2025-10-20 | 11:43 | 18 | 18/18 | yt-dlp auto captions json3 |
| #2 | Today | GHUyr2UGTh8 | 2025-10-21 | 11:52 | 18 | 9/18 integrais + 9 truncadas na fonte | yt-dlp auto captions json3 |

**Total: 10 episódios, 316 projetos, 316 resumos de projeto + 10 resumos de
episódio. Nenhum campo null no JSON final.**

Formato antigo dos Today #1–#2: 18 projetos por episódio (não 35), ~11:45 de
vídeo, sem o aviso de IA das descrições recentes. As páginas
`github-trending-today-1/` e `-2/` dão 404: o #2 vive em
`github-trending-today-2-18-fresh-open-source-projects-on-github/` e o #1 é o
episódio sem número
`github-trending-today-deepseek-ocr-gitfetch-smartrag-qerl-freephdlabor-codemachine-cli-ditto/`
(publicado na véspera do #2; tratado como #1, registrado em `_issues`).
No Today #2, 9 URLs estão truncadas com `...` na própria descrição do
YouTube; as URLs completas vieram da página do episódio no githubawesome
(prefixo confere em todas; `_url_note` em cada uma).

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 6): 316; URLs únicas dentro do dia 6: 316**
  (nenhuma repetição interna).
- **Novos únicos (URLs que NÃO existem na Wikipedia): 282.**
- **URLs que já existem na Wikipedia: 34** — 32 passam a ter 2 aparições;
  2 chegam à 3ª (laya e sand3d).

### Totais da Wikipedia após o dia 6

- **84 episódios, 2.507 projetos únicos, 2.754 aparições, 236 projetos com
  2+ aparições** (225 com 2, 11 com 3, nenhum com 4+).
- Antes do dia 6: 74 episódios, 2.225 projetos únicos, 2.438 aparições,
  204 repetições (9 com 3 aparições).
- Por série após o dia 6: Today 24 episódios; Weekly 26; Monthly 13;
  Self-Hosted 21.

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição. Dois chegaram à 3ª neste dia:

1. **laya** (`github.com/nandhakishorm/laya`) — Today #50, Monthly #11 e
   Weekly #55.
2. **sand3d** (`github.com/sandflow-ai/sand3d`) — Today #58, Monthly #13 e
   Weekly #59.
3. Os outros 9 com 3 aparições (inalterados): tududi, dispatcharr,
   omni-tools, jcorp-nomad, openarchiver, homelable, safebucket, bento,
   dashbeam.

### Repetições com episódios já presentes (34 URLs)

A Monthly recapitula os meses cobertos pelos Weekly — 21 das 34 repetições
são com a Monthly #11–#13. Destaques: deepseek-ocr (Monthly #1 × Today #1,
o projeto mais antigo do acervo reaparecendo no primeiro Today);
coop-anything (Weekly #54 × #57, semanas vizinhas); mimvox (Today #64 ×
Weekly #62); agentes-chat e homelab-diagram (Self-Hosted #21); dossier
(Self-Hosted #20); graphicle (Today #54), nsh (Today #55), kero (Weekly
#41), obscura (Monthly #6), security-audit-skill e vorssaint-utils
(Monthly #8). Lista completa em `day6-analysis.json`.

## Itens 'A verificar'

**248 projetos marcados com `"verify": true`** no JSON final — nomes
deturpados pela transcrição automática (o `name` já está confirmado pela
descrição), números/afirmações do autor do vídeo sem verificação
independente e vazamentos de fronteira entre trechos consecutivos (resumido
só a parte do projeto). Contagem por episódio: Weekly #55: 24; #56: 23;
#57: 28; #58: 24; #59: 29; #60: 31; #61: 25; #62: 29; Today #1: 18;
Today #2: 17. Lista completa nos JSONs, campo `verify_note`.

Destaques: MarineGym "107 steps/s" provavelmente deturpado (número omitido
do resumo); Aviator-Predictor marcado (eficácia de previsão em apostas é
afirmação do autor); conjectures (Weekly #61) com trecho fortemente
deturpado e números incertos omitidos; local-inference ouvido como "Flare"
(#56); arken-protocol como "Arcanauth" e blaze como "Rejit/Blazer" (#57);
ovnfs como "Open FS" (#58); cadeia de vazamentos ui→panel→sand3d→yogurt→
agentes-chat (#59).

## Ressalvas de método

- `youtube_transcript_api` bloqueou o IP (RequestBlocked) em parte dos
  vídeos durante a coleta paralela; Weekly #59/#60 e Today #1/#2 usaram as
  legendas automáticas do yt-dlp em json3 (precedente do ep. #46), com a
  fonte registrada em `transcript_source` — não fingida. Os demais vieram
  pela API após novas tentativas espaçadas.
- As descrições dos Weekly trazem o aviso de conteúdo criado com
  assistência de IA; as dos Today #1–#2 (2025) não.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição e da descrição do YouTube (e, nas 9 URLs truncadas
  do Today #2, da página pública do episódio).
- Verificação final por script: nome/timestamp/URL de cada projeto
  conferidos contra a descrição bruta; nenhum campo null; as únicas URLs
  não integrais na descrição são as 9 truncadas na fonte (Today #2),
  conferidas por prefixo e pela página do episódio.

## Próximo dia (12/dez, dia 7): Today #3–#12

A partir do dia 7, só Today antigos: #3–#42 em quatro dias de 10.
