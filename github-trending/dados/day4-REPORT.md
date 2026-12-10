# Relatório — Dia 4 da ingestão (09/dez/2026): Self-Hosted #1–#3 + #21 + Weekly #38–#44

Pesquisa do Dia 4 da ingestão (11 vídeos). Dados finais em
`episodes-selfhosted-1-3-21-weekly-38-44.json` e um arquivo por episódio
(`day4-<key>.json`); descrições brutas (`day4-<key>-desc.txt`), transcrições
(`day4-<key>-transcript.json`) e arquivos de trabalho com trechos
(`day4-<key>-work.json`, `day4-<key>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
youtube_transcript_api). Análise de repetições em `data/work/day4-analysis.json`.

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #1 | Self-Hosted | 9yb4o2IwkqM | 2025-10-08 | 11:19 | 16 | 16/16 | youtube_transcript_api |
| #2 | Self-Hosted | mSvME1vpa10 | 2025-10-23 | 08:24 | 10 | 10/10 | youtube_transcript_api |
| #3 | Self-Hosted | cQGUJSbpzDg | 2025-12-11 | 11:30 | 25 | 25/25 | youtube_transcript_api |
| #21 | Self-Hosted | 0n9wH-crdNg | 2026-12-08 | 14:35 | 35 | 35/35 | youtube_transcript_api |
| #38 | Weekly | -kEOSut9oMI | 2026-07-03 | 15:10 | 35 | 35/35 | youtube_transcript_api |
| #39 | Weekly | sA2uZm0-W-g | 2026-07-09 | 15:14 | 35 | 35/35 | youtube_transcript_api |
| #40 | Weekly | -miMdT-oL8A | 2026-07-16 | 15:31 | 35 | 35/35 | youtube_transcript_api |
| #41 | Weekly | KqL-2KEGqxc | 2026-07-25 | 15:24 | 35 | 35/35 | youtube_transcript_api |
| #42 | Weekly | Xre9cIkhob8 | 2026-07-31 | 15:16 | 35 | 35/35 | youtube_transcript_api |
| #43 | Weekly | z2bBycujTmw | 2026-08-05 | 15:41 | 35 | 35/35 | youtube_transcript_api |
| #44 | Weekly | P_gT4ED3B1Q | 2026-08-12 | 11:13 | 25 | 25/25 | youtube_transcript_api |

**Total: 11 episódios, 321 projetos, 321 URLs verificadas, 321 resumos de projeto + 11 resumos de episódio. Nenhum campo null no JSON final.**

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 4): 321; URLs únicas dentro do dia 4: 319.**
- **Novos únicos (URLs que NÃO existem na Wikipedia): 278.**
- **URLs que já existem na Wikipedia: 41** (todas passam a ter 2 aparições,
  exceto as 4 que já tinham 2 — ver abaixo).
- **Repetições internas ao dia 4: 2 URLs** (cada uma em 2 episódios).

### Totais da Wikipedia após o dia 4

- **63 episódios, 1.879 projetos únicos, 2.059 aparições, 172 projetos com 2+
  aparições** (8 com 3 aparições; nenhum com 4+).
- Por série: Today 21 episódios / 732 projetos; Weekly 8 / 270; Monthly 13 / 418;
  Self-Hosted 21 / 639.

### Top 3 repetições

As 8 com 3 aparições (4 novas neste dia):

1. **jcorp-nomad** (`github.com/jstudner/jcorp-nomad`) — Self-Hosted #10, #14 e #21 (3ª aparição, como previsto na prévia do SH #21).
2. **dispatcharr** (`github.com/dispatcharr/dispatcharr`) — Self-Hosted #4, #9 e #1.
3. **omni-tools** (`github.com/iib0011/omni-tools`) — Self-Hosted #6, #12 e #1.
4. **bento** (`github.com/nyblnet/bento`) — Monthly #9, Self-Hosted #16 e Weekly #41.
5. **openarchiver** (`github.com/logiclabs-ou/openarchiver`) — Self-Hosted #4, #17 e #18.
6. **homelable** (`github.com/pouzor/homelable`) — Self-Hosted #9, #15 e #18.
7. **safebucket** (`github.com/safebucket/safebucket`) — Self-Hosted #7, #13 e #17.
8. **tududi** (`github.com/chrisvel/tududi`) — Self-Hosted #10, #12 e #15.

### Todas as repetições internas ao dia 4 (2 URLs, 2 aparições cada)

| Projeto | URL | Aparições |
|---------|-----|-----------|
| rybbit | https://github.com/rybbit-io/rybbit | Self-Hosted #1, Self-Hosted #2 |
| waku-agent | https://github.com/shenseanchen/waku-agent | Weekly #43, Weekly #44 |

### Repetições com episódios já presentes (41 URLs)

Exemplos: openworker, canvas-ui, thinking-orbs, turbo-fieldfare, colibri,
no-ai-slop, bento, riddle, personal-model, h3.c, morphicons (Monthly #9–#10 ×
Weekly #38–#44 — a Monthly recapitula julho–agosto/2026, meses cobertos pelos
Weekly #38–#44); jcorp-nomad, zerobyte, kyoo, aurral, soulbeet, kept,
superbot, netwatch, compose-lint (SH #21 × episódios já presentes — os 9
previstos na prévia); dispatcharr, omni-tools, surfsense, talivia, swetrix
(SH #1–#3 × SH #4–#20); bindwidth (Today #43), anti-slop (Today #48).
Ver `day4-analysis.json` para a lista completa.

## Itens 'A verificar'

**173 projetos marcados com `"verify": true`** no JSON final — a maioria por
nomes deturpados pela transcrição automática (o `name` já está confirmado
pela descrição) ou números/afirmações do autor do vídeo, não verificados de
forma independente. Nenhum deles teve dado inventado: o resumo usa só o que o
trecho permite afirmar. Contagem por episódio: SH #1: 12; #2: 10; #3: 11;
#21: 21; Weekly #38: 13; #39: 26; #40: 16; #41: 13; #42: 15; #43: 21; #44: 15.

Destaques (lista completa nos JSONs, campo `verify_note`):

- **SH #1:** ASR em 12 (Bytebot "Bitebot", airi "Project ARY", Rybbit "Ribbit",
  komari "Kamari", Dockpeek "Doc Peak", Dispatcharr "Dispatch R", Foxel "Fox",
  chhoto-url "Chto URL"); termos (Playwright "playright", n8n "NADN", Traefik
  "Trafix", IPTV "IPv", DMARC "Demark"); números do autor (SurfSense <20 s,
  omni-tools 28 MB, chhoto-url <6 MB e <15 MB RAM, HeadlessX <1 s).
- **SH #2:** 10 de 10 — ASR em todos (Umami "Yummi", Matomo "Mtomo", Piwik
  "Pewick", Swetrix "Swatrix", litlyx "Litix", Ackee "AI"); números do autor
  (Matomo ~22 KB, Plausible/GoatCounter <1 KB, Ackee <0,5 KB, Databuddy ~630
  estrelas em out/2025); trecho do Umami vaza para o próximo projeto, trecho
  do Rybbit truncado.
- **SH #3:** ASR em 11 (MinerU "Miner U", Hemmelig "Hemel ig", WYGIWYH "We G U
  H", Hi.Events "Hide events", FitTrackee "Fit Tracky", Meteroid "Meteoroid",
  Llumen "Lumen"); termos (WHOIS, e-bike, 128 MB); números do autor (Glance
  <20 MB e ~1 s, MinerU 109 idiomas, Amical 3× mais rápido, Flagsmith 15 SDKs,
  FitTrackee 24 esportes, Llumen <1 s).
- **SH #21:** ASR em 21 (HolyArrs "Holiars", agentes-chat "Agentis.chat",
  SoduWork "Soda Work", kyoo "Queue", aurral "Oral", floccus "Flocus",
  PeakCut "Peacut", qobuz "Coba's", LORE "Laura", AcruxCore "Ekrex Core",
  paladio "Palladio", OpenTodo "Open Toto", caldrin "Cauldron", Komga
  "Comga"); trecho do AcruxCore truncado e vazando para everydashcam.
- **Weekly #38:** ASR em 13 (oomwoo "Umu", dao-code "Dalcode", DEHUB "DHub",
  leronx "Layeronex", sim-use "Simulase", OpenTag "Open tag", mdflux "MD
  Flex", Godcoder "God Coder", MarkItDown "Market Down"); números dos autores
  (lift 90,2%, dd 26x, sim-use 16x, DEHUB 500+ recursos).
- **Weekly #39:** 26 itens — ASR em quase todos (tau "Tao", shepherd
  "Shepard", tutti "2D", colibri "Calibri", sail-skill "Sales skill", mira
  "mirror", pon "Pawn", env.style "On VAR style"); "clawed code" interpretado
  como Claude Code em vários projetos; números do autor (colibri 744 bi de
  parâmetros, motion-anything 403 receitas, mira 5B e 20 FPS).
- **Weekly #40:** 16 itens — ASR (clawk "Clock", grok-build "Grock", Krbn
  "CarryAnn", Audar "Otter", paxm "Paxum", personal-model "Person", kubeez
  "Kubrick's"); números dos mantenedores (RaptorQR 50x, pixel-art-fixer 77%,
  deja-vu 7–9 ms, ai-trains-ai 0,63 em 54 passos); termos (ElevenLabs "11
  Labs", Mem0 "Mem Zero", xAI "SpaceX AI").
- **Weekly #41:** 13 itens — ASR (openworker com vazamento, justif
  Knuth-Plass, kero "Carol"/libghostty, pireel "Peril"/WebCodecs,
  turbo-fieldfare "Turbo Field Fair", VOX-COLLAGE-BROLL, BossConsole "cloud
  code" = Claude Code, minisqlite WAL "wall"); números dos autores
  (esp32-ai, minisqlite, turbo-fieldfare, macos-laguna-s2.1, pgContext,
  simslim).
- **Weekly #42:** 15 itens — ASR (decimen "Decimal", HNewhere "H New Hair",
  snowflow "Snowfloat", kimi-k3 "Kimiko 3", qwen-scribe "Quen Scribe", Qwen3
  ASR "When 3 ASR", netherite "Oracle" = original, TrueDeck OpenCode
  "OpenGrok", cynative "Signative", optim-plans "Optum", sakura-crossing
  "Soccer Crossing", hwatu "Quatu"); números dos pesquisadores (xy, ratel
  ~80% tokens, snowflow 3,22 ms, TurboVLA, Audio8_TTS, hwatu ~35 ms).
- **Weekly #43:** 21 itens — ASR (waku-agent "val" = eval, anydoc "Any dot",
  findphone distância deturpada, shitty Vulkan "Vulcan", open-edit Codex
  "code x", da-cli ".hali", VirtualMacOniPad dyld "dylb", outreachr
  "Outreacher", diri "Deary"/Daemon "Damon", MAGI-2 "Mag Ii", canivibecodeit
  "motes" = moats, creakwork12 "Creek Work 12"); números do vídeo (Swiftlet
  RAM/velocidade, Token-Saver <20 páginas, Falco ~36 mil linhas, RealReplicaBench
  107 tarefas, MAGI-2 114 bi de parâmetros, 8 GPUs Hopper, 307 GB).
- **Weekly #44:** 15 itens — ASR (ante "Anti", omasnap "Oma key" = Omarchy,
  VoCat IKEv2 "IGV2", Dalaran "Dalloran", rosbag2 "ROS bag 2", mkdirs "MK
  Dares", moli "Molly", pi-peer "Pipe here", OpenMausBot "Open Mastbot");
  sprite-maker chamado de "Sprite Studio" no trecho; números do vídeo
  (arc-task-gen 150 mi de parâmetros, anti-slop 38 verificações,
  attention-span ~43% menos tokens, pyroclear 300+ paletas).

## Ressalvas de método

- As descrições trazem o aviso (em inglês) de que o conteúdo foi criado com
  assistência de IA e pode conter imprecisões — vale o mesmo cuidado dos
  episódios anteriores com números e afirmações de desempenho citadas no vídeo.
- Transcrição automática ruidosa em todos os episódios. Vazamentos entre
  trechos consecutivos (SH #2 Umami→Rybbit; SH #21 AcruxCore→everydashcam;
  W41 openworker→thinking-orbs; W39 tau→tutti): resumido só a parte
  pertencente a cada projeto.
- SH #21: os brutos em /tmp/sh21 citados na prévia já não existiam; o vídeo
  foi recolhido do zero (yt-dlp + transcrição) na ingestão do dia 4. Os 9
  repetições e 26 novos da prévia foram confirmados exatamente pelo merge.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição oficial e da descrição do YouTube.
- Verificação final por script: nome/timestamp/URL de cada projeto conferidos
  contra a descrição bruta (nas formas http e https); nenhum campo null;
  todas as 321 URLs presentes na descrição; nenhum erro no merge.

## Próximo dia (10/dez, dia 5): Weekly #45–#54

Atenção: segundo a tag do Weekly, o #45 tem 30 projetos e o #47 tem 34
(não 35) — confirmar na coleta.
