# Relatório — Dia 3 da ingestão (08/dez/2026): Self-Hosted #4–#13

Pesquisa do Dia 3 da ingestão (10 vídeos). Dados finais em
`episodes-selfhosted-4-13.json` e um arquivo por episódio
(`day3-<key>.json`); descrições brutas (`day3-<key>-desc.txt`), transcrições
(`day3-<key>-transcript.json`) e arquivos de trabalho com trechos
(`day3-<key>-work.json`, `day3-<key>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
youtube_transcript_api). Análise de repetições em `data/work/day3-analysis.json`.

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #4 | Self-Hosted | QE4oonS2Gs4 | 2025-12-17 | 12:14 | 26 | 26/26 | youtube_transcript_api |
| #5 | Self-Hosted | 5m9A3mBd4wA | 2025-12-24 | 12:14 | 27 | 27/27 | youtube_transcript_api |
| #6 | Self-Hosted | 0Qc1EkemyHo | 2026-01-21 | 14:42 | 31 | 31/31 | youtube_transcript_api |
| #7 | Self-Hosted | IS9PcrqLvIQ | 2026-02-25 | 12:54 | 30 | 30/30 | youtube_transcript_api |
| #8 | Self-Hosted | _j_GisoWXVk | 2026-03-25 | 13:27 | 32 | 32/32 | youtube_transcript_api |
| #9 | Self-Hosted | a-6VY0i9C3Q | 2026-04-18 | 14:47 | 34 | 34/34 | youtube_transcript_api |
| #10 | Self-Hosted | IncUYEqMZ_A | 2026-04-22 | 15:13 | 35 | 35/35 | youtube_transcript_api |
| #11 | Self-Hosted | tewEuJdL60Y | 2026-05-11 | — | 35 | 35/35 | — (vídeo removido) |
| #12 | Self-Hosted | lPZrLtM3JBI | 2026-06-15 | 15:19 | 35 | 35/35 | youtube_transcript_api |
| #13 | Self-Hosted | DYRDAJD0-8Q | 2026-06-24 | 15:02 | 35 | 35/35 | youtube_transcript_api |

**Total: 10 episódios, 320 projetos, 320 URLs verificadas, 320 resumos de projeto + 10 resumos de episódio. Nenhum campo null exceto timestamp/duração do #11 (ver abaixo).**

## Self-Hosted #11 — vídeo removido do YouTube

O vídeo `tewEuJdL60Y` ("35 Self-Hosted Projects on GitHub", Janitorr, 2026-05-11)
foi **removido do YouTube por violação dos Termos de Serviço** — confirmado por
yt-dlp e por youtube_transcript_api em 08/dez/2026. Sem descrição, sem
transcrição, sem duração. Nenhum re-upload encontrado em busca.

Fonte substituta: a página do episódio no blog do canal,
https://githubawesome.com/35-self-hosted-projects-on-github-2/ — os 35 projetos
(nome, URL do GitHub e texto descritivo em inglês) foram extraídos da página e
conferidos; os resumos em pt-BR são paráfrases desse texto. No JSON final o
episódio traz `video_removed: true`, `video_removed_note`, `page_url`,
`duration: null` e `timestamp: null` em todos os 35 projetos — nada inventado.
O artefato deve exibir "—" no lugar de timestamp/duração e a nota de remoção.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 3): 320; URLs únicas dentro do dia 3: 298.**
- **Novos únicos (URLs que NÃO existem na Wikipedia): 271.**
- **URLs que já existem na Wikipedia: 27** (todas passam a ter 2 aparições,
  exceto as que já tinham 2 — ver abaixo).
- **Repetições internas ao dia 3: 22 URLs** (cada uma em 2 episódios Self-Hosted).

### Totais da Wikipedia após o dia 3

- **52 episódios, 1.601 projetos únicos, 1.738 aparições, 133 projetos com 2+
  aparições** (4 com 3 aparições; nenhum com 4+).
- Por série: Today 21 episódios / 732 projetos; Weekly 1 / 35; Monthly 13 / 418;
  Self-Hosted 17 / 553.

### Top 3 repetições

As 4 com 3 aparições (todas Self-Hosted):

1. **openarchiver** (`github.com/logiclabs-ou/openarchiver`) — Self-Hosted #4, #17 e #18.
2. **homelable** (`github.com/pouzor/homelable`) — Self-Hosted #9, #15 e #18.
3. **safebucket** (`github.com/safebucket/safebucket`) — Self-Hosted #7, #13 e #17.
4. **tududi** (`github.com/chrisvel/tududi`) — Self-Hosted #10, #12 e #15.

### Todas as repetições internas ao dia 3 (22 URLs, 2 aparições cada)

| Projeto | URL | Aparições |
|---------|-----|-----------|
| papra | https://github.com/papra-hq/papra | Self-Hosted #4, #9 |
| Sync-in server | https://github.com/sync-in/server | Self-Hosted #4, #8 |
| Dispatcharr | https://github.com/dispatcharr/dispatcharr | Self-Hosted #4, #9 |
| Journiv | https://github.com/journiv/journiv-app | Self-Hosted #4, #12 |
| Pocket ID | https://github.com/pocket-id/pocket-id | Self-Hosted #4, #9 |
| Feishin | https://github.com/jeffvli/feishin | Self-Hosted #5, #9 |
| Tracearr | https://github.com/connorgallopo/tracearr | Self-Hosted #5, #7 |
| omni-tools | https://github.com/iib0011/omni-tools | Self-Hosted #6, #12 |
| Dawarich | https://github.com/freika/dawarich | Self-Hosted #6, #9 |
| Linkwarden | https://github.com/linkwarden/linkwarden | Self-Hosted #6, #9 |
| Trip | https://github.com/itskovacs/trip | Self-Hosted #6, #8 |
| SoulSync | https://github.com/nezreka/soulsync | Self-Hosted #7, #10 |
| safebucket | https://github.com/safebucket/safebucket | Self-Hosted #7, #13 (+ #17 existente) — 3 aparições |
| homescreen-hero | https://github.com/trentferguson/homescreen-hero | Self-Hosted #7, #8 |
| portabase | https://github.com/portabase/portabase | Self-Hosted #9, #12 |
| sparkyfitness | https://github.com/codewithcj/sparkyfitness | Self-Hosted #9, #12 |
| vaultls | https://github.com/7ritn/vaultls | Self-Hosted #10, #12 |
| tududi | https://github.com/chrisvel/tududi | Self-Hosted #10, #12 (+ #15 existente) — 3 aparições |
| trailbase | https://github.com/trailbaseio/trailbase | Self-Hosted #10, #12 |
| NetAlertX | https://github.com/netalertx/netalertx | Self-Hosted #10, #13 |
| Snacks | https://github.com/derekshreds/snacks | Self-Hosted #10, #11 |
| note-mark | https://github.com/enchant97/note-mark | Self-Hosted #10, #12 |

(Ver `day3-analysis.json` para a lista completa das 27 repetições com episódios
já presentes e das 22 internas; as aparições exatas por episódio estão no
JSON final.)

### Repetições com episódios já presentes (27 URLs)

Exemplos: jcorp-nomad (SH #14), karakeep (SH #17), alexandrie (SH #15),
tududi (SH #15), kandev (SH #15), romm (SH #17), termix (SH #20), nylon
(SH #15), agentic-inbox (SH #16), DVinyl (SH #16), job-ops (SH #14), docmost
(SH #14), airpipe (SH #15), ignis (SH #15), tapmap (SH #18), repowise
(SH #18), sencho (SH #14), super-productivity (SH #17), jabali-panel
(SH #14), slskd (SH #14), audiomuse-ai (SH #14), rejourney (SH #14).

## Itens 'A verificar'

**172 projetos marcados com `"verify": true`** no JSON final — a maioria por
nomes deturpados pela transcrição automática (o `name` já está confirmado
pela descrição) ou números/afirmações do autor do vídeo, não verificados de
forma independente. Nenhum deles teve dado inventado: o resumo usa só o que o
trecho permite afirmar. Contagem por episódio: SH #4: 18; #5: 17; #6: 26;
#7: 24; #8: 17; #9: 16; #10: 16; #11: 14; #12: 13; #13: 11.

Destaques (lista completa nos JSONs, campo `verify_note`):

- **SH #4:** quase todos ASR (Cinephage "Cinnaphage", Pangolin "Panggalan",
  CheckCle "Czechly"); trecho de Open Archiver truncado no fim.
- **SH #5:** ASR em 17; trecho de FOSSBilling truncado no fim.
- **SH #6:** 26 itens — ASR + números do autor (130+ recursos, 400
  plataformas, 30 MB de RAM, < 2 s); vazamento vito→Cachet; gru truncado.
- **SH #7:** 24 itens — ASR + vazamentos Veritas Kanban→pam, DVinyl→NeatMail;
  Checkmate truncado.
- **SH #8:** 17 itens — ASR + vazamentos Keeper→Grimmory, MiniStack→server;
  Keeper truncado no fim, início de OpenPhotos truncado.
- **SH #9:** 16 itens — ASR (Dawarich, chiri, Dispatcharr, AgentsMesh,
  Feishin, Soulbeet, Homelable) + números do autor (unsloth, pyre-code,
  postiz-app, Stirling Image, paper-console).
- **SH #10:** 16 itens — ASR; kyoo menciona "Kavita", divergente do projeto
  apresentado (a confirmar); números do autor (trailbase, jcorp-nomad).
- **SH #11:** 14 itens — números/afirmações do autor na página (Future-AGI
  29.000 req/s e 50+ métricas; AiSOC redução 50:1 e 16 integrações; EDDI 12
  provedores, GDPR/HIPAA/AI Act; CAAL modelo 8B; tempos de instalação de
  BugPin e wakit).
- **SH #12:** 13 itens — ASR (tududi, LinguaCafe, speakr, Termix, lupine,
  databasus, Journiv, Eneru, rejourney, fredy) + números do autor
  (OmniTools, homarr, Kokoro-FastAPI).
- **SH #13:** 11 itens — ASR (nao, puter, Notyx, lingarr, Memtly.Community,
  Colota, AcouLM, brows3, Gluetun); MuckScraper com trecho truncado no
  início; homelab "Push a change to get" (provável "to git").

## Ressalvas de método

- 3 descrições trazem erro de digitação no separador de timestamp
  (`11:59- any-sync-bundle`, `10:31 -qlib`, `07:39 -databasus`): o parser
  tolera a falta de espaço; sem a correção faltariam 3 projetos.
- 1 link de projeto usa `http://` (nao, SH #13): normalizado para `https://`
  no JSON, validação feita nas duas formas — mesmo padrão do dia 2.
- As descrições trazem o aviso (em inglês) de que o conteúdo foi criado com
  assistência de IA e pode conter imprecisões — vale o mesmo cuidado dos
  episódios anteriores com números e afirmações de desempenho citadas no vídeo.
- Transcrição automática ruidosa em todos os episódios. Vazamentos entre
  trechos consecutivos (SH #6 vito→Cachet; #7 Veritas Kanban→pam e
  DVinyl→NeatMail; #8 Keeper→Grimmory e MiniStack→server): resumido só a
  parte pertencente a cada projeto.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição oficial, da descrição do YouTube e — só para o SH #11,
  vídeo removido — da página do episódio no blog do canal.
- Verificação final por script: nome/timestamp/URL de cada projeto conferidos
  contra a descrição bruta (nas formas http e https; SH #11 contra a página
  do episódio); nenhum campo null exceto timestamp/duração do #11; todas as
  320 URLs presentes na fonte.

## Novo vídeo fora do escopo

Um 21º vídeo Self-Hosted foi publicado hoje, 08/dez/2026, 11:27 UTC:
"35 Self-hosted Projects on Github" (Jcorp Nomad; video_id `0n9wH-crdNg`,
https://githubawesome.com/35-self-hosted-projects-on-github-9/). Não faz
parte do plano de 10 dias (Self-Hosted #1–#20); **não ingerido**. Fica para
decisão do Pai — como foi o Weekly #63 no dia 2. A numeração cronológica
#1–#20 permanece válida; o novo vídeo seria o #21.
