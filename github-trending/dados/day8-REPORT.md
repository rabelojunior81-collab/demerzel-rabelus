# Relatório — Dia 8 da ingestão (13/dez/2026): Today #13–#22

Pesquisa do Dia 8 da ingestão (10 vídeos). Dados finais em
`episodes-today-13-22.json` e um arquivo por episódio (`day8-t<N>.json`);
descrições brutas (`day8-t<N>-desc.txt`), transcrições
(`day8-t<N>-transcript.json`) e arquivos de trabalho com trechos
(`day8-t<N>-work.json`, `day8-t<N>-summaries.json`) arquivados em
`data/work/`. Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android
+ transcrições, sequencial com pausas).

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #13 | Today | mXJlJhHe6OA | 2025-12-09 | 11:48 | 27 | 27/27 | yt-dlp json3 |
| #14 | Today | BdR4STPI2ns | 2025-12-15 | — | 27 | 27/27 | yt-dlp json3 |
| #15 | Today | -aUHVOcsnRQ | 2025-12-22 | 13:19 | 29 | 29/29 | yt-dlp json3 |
| #16 | Today | TEFl-vVbHrE | 2025-12-29 | 13:07 | 30 | 30/30 | yt-dlp json3 |
| #17 | Today | rxPzZKCjIRA | 2026-01-06 | 13:03 | 29 | 29/29 | yt-dlp json3 |
| #18 | Today | pnoAAB9L4OE | 2026-01-13 | 13:35 | 29 | 29/29 | youtube_transcript_api |
| #19 | Today | otecqTX8kdg | 2026-01-19 | 14:20 | 30 | 30/30 | yt-dlp json3 |
| #20 | Today | xc3Bsex15fc | 2026-01-26 | 13:39 | 31 | 31/31 | yt-dlp json3 |
| #21 | Today | tbTdKDUK8PQ | 2026-02-03 | 14:07 | 32 | 32/32 | youtube_transcript_api |
| #22 | Today | a1dVtpA9ES8 | 2026-02-10 | 13:26 | 30 | 30/30 | yt-dlp json3 |

**Total: 10 episódios, 294 projetos, 294 resumos de projeto + 10 resumos de
episódio. Nenhum `summary_pt` null no JSON final** (a duração do #14 é null:
o yt-dlp não devolveu duração — ver ressalvas).

O #13 não aparece na tag da série no githubawesome.com (a página 5 da tag
salta do #14 para o #11), mas tem página própria acessível pelo link curto
"Text version" da descrição (`link.githubawesome.com/githubtrendingtoday13`)
— `page_url` registrado com esse link. O #14 tem slug longo
(`github-trending-today-14-tock-clawdis-chorus-macusb-tenk-proxychecker-stepifi-tomcp-shout/`);
os demais usam o slug curto `github-trending-today-<N>/`, conferido pelo
link "Text version" de cada descrição.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 8): 294; URLs únicas dentro do dia 8: 294**
  (nenhuma repetição interna).
- **Novos únicos (URLs que NÃO existem na Wikipedia): 262.**
- **URLs que já existem na Wikipedia: 32** — 30 passam a ter 2 aparições;
  2 chegam à 3ª (mapcn e nanobot).

### Totais da Wikipedia após o dia 8

- **105 episódios, 3.009 projetos únicos, 3.307 aparições, 284 projetos com
  2+ aparições** (270 com 2, 14 com 3, nenhum com 4+).
- Antes do dia 8: 95 episódios, 2.747 projetos únicos, 3.013 aparições,
  254 repetições (242 com 2, 12 com 3).
- Por série após o dia 8: Today 44 episódios; Weekly 27; Monthly 13;
  Self-Hosted 21.

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição. Dois chegaram à 3ª neste dia:

1. **mapcn** (`github.com/anmolsaini16/mapcn`) — Monthly #3, Monthly #4 e
   Today #16.
2. **nanobot** (`github.com/hkuds/nanobot`) — Monthly #4, Monthly #5 e
   Today #21.
3. Os outros 12 com 3 aparições (inalterados): tududi, dispatcharr,
   omni-tools, jcorp-nomad, openarchiver, homelable, safebucket, bento,
   dashbeam, laya, sand3d, journiv.

### Repetições com episódios já presentes (32 URLs)

A Monthly recapitula os meses cobertos pelos Today antigos — 29 das 32
repetições são com a Monthly #3 (dez/2025), #4 (jan/2026) e #5 (fev/2026).
As exceções são com a Self-Hosted: priceghost (Self-Hosted #7 × Today #20),
dockhand (Self-Hosted #16 × Today #16) e keeper.sh (Self-Hosted #8 ×
Today #16). Lista completa em `day8-analysis.json`.

## Itens 'A verificar'

**248 projetos marcados com `"verify": true`** no JSON final — nomes
deturpados pela transcrição automática (o `name` já está confirmado pela
descrição), números/afirmações do autor do vídeo sem verificação
independente e vazamentos de fronteira entre trechos consecutivos (resumido
só a parte do projeto). Contagem por episódio: Today #13: 26; #14: 26;
#15: 24; #16: 21; #17: 26; #18: 17; #19: 27; #20: 31; #21: 26; #22: 24.
Lista completa nos JSONs, campo `verify_note`. Fila total: 713 → 961.

## Ressalvas de método

- `youtube_transcript_api` bloqueou o IP (RequestBlocked) em 8 dos 10
  vídeos — só #18 e #21 vieram por essa rota. Os outros 8 usaram as
  legendas automáticas do yt-dlp em json3 (fallback do dia 6; fonte
  registrada, não fingida). No #19 a primeira tentativa não gerou arquivo;
  a segunda, com `en-orig,en`, gerou.
- Today #14: 9 URLs truncadas com `...` na descrição do YouTube — URLs
  completas da página do episódio, prefixo conferido. A duração do vídeo
  não veio no info.json do yt-dlp (nem `duration` nem `duration_string`) e
  ficou `null`, sem estimativa inventada; a última legenda termina em
  703 s (11:43).
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição/legendas e da descrição do YouTube (e das páginas
  públicas dos episódios para `page_url` e para as URLs truncadas do #14).
- Verificação final por script: nome/timestamp/URL de cada projeto
  conferidos contra a descrição bruta; nenhum `summary_pt` null.

## Enriquecimento no mesmo dia — bloqueado por rate limit

A recoleta dos 32 metadados interrompidos no dia 7 (passo novo da rotina)
foi tentada primeiro, sequencialmente: **rate limit do GitHub já no
primeiro item** (`ibidi/schengen-visa`) — parada dura, sem retry, conforme
a regra. Resultado: **0 de 32 recoletadas, 32 restantes**; e, pela mesma
parada, os metadados dos 262 projetos novos do dia 8 também não foram
coletados. Os 262 entraram no snapshot como `unavailable` com nota
explícita ("a recoletar", sem dados inventados). Snapshot
`repo-metadata.json` atualizado para 2026-12-13: 3.009 repositórios
(2.636 ok, 373 indisponíveis — dos quais 294 a recoletar: 32 do dia 7 +
262 do dia 8 —, 141 renomeados), integridade 1:1 verificada.

## Próximo dia (14/dez, dia 9): Today #23–#32

A recoleta dos 294 metadados a recoletar deve ser tentada antes do
enriquecimento do dia 9, sequencialmente e com pausas, parando ao primeiro
sinal de rate limit.
