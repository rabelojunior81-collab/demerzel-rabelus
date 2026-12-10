# Relatório — Dia 5 da ingestão (10/dez/2026): Weekly #45–#54

Pesquisa do Dia 5 da ingestão (10 vídeos). Dados finais em
`episodes-weekly-45-54.json` e um arquivo por episódio
(`day5-<key>.json`); descrições brutas (`day5-<key>-desc.txt`), transcrições
(`day5-<key>-transcript.json`) e arquivos de trabalho com trechos
(`day5-<key>-work.json`, `day5-<key>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
youtube_transcript_api). Análise de repetições em `data/work/day5-analysis.json`
e `data/work/day5-analysis-full.json`.

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #45 | Weekly | 1-GCC81GtCE | 2026-08-19 | 12:45 | 30 | 30/30 | youtube_transcript_api |
| #46 | Weekly | 3tC3zQX1X3I | 2026-08-26 | 14:54 | 35 | 35/35 | youtube_transcript_api |
| #47 | Weekly | BT4ywlPr6Pk | 2026-09-02 | 15:05 | 34 | 34/34 | youtube_transcript_api |
| #48 | Weekly | uAocwDKfDuQ | 2026-09-11 | 15:30 | 35 | 35/35 | youtube_transcript_api |
| #49 | Weekly | etbGWMJIbik | 2026-09-17 | 14:55 | 35 | 35/35 | youtube_transcript_api |
| #50 | Weekly | GeYevz27gyc | 2026-09-24 | 15:11 | 35 | 35/35 | youtube_transcript_api |
| #51 | Weekly | v_qRzycVoyg | 2026-10-01 | 14:56 | 35 | 35/35 | youtube_transcript_api |
| #52 | Weekly | yn2abf29vAw | 2026-10-08 | 14:52 | 35 | 35/35 | youtube_transcript_api |
| #53 | Weekly | FDnll3ityJg | 2026-10-13 | 15:13 | 35 | 35/35 | youtube_transcript_api |
| #54 | Weekly | PYgTElh4CSk | 2026-10-18 | 15:12 | 35 | 35/35 | youtube_transcript_api |

**Total: 10 episódios, 344 projetos, 344 URLs verificadas, 344 resumos de projeto + 10 resumos de episódio. Nenhum campo null no JSON final.**

As contagens da tag foram confirmadas na coleta: **#45 tem 30 projetos e #47 tem 34** (não 35); os demais têm 35. Nenhum vídeo removido; nenhuma descrição divergente.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 5): 344; URLs únicas dentro do dia 5: 343.**
- **Novos únicos (URLs que NÃO existem na Wikipedia): 312.**
- **URLs que já existem na Wikipedia: 31** (todas passam a ter 2 aparições).
- **Repetições internas ao dia 5: 1 URL** (editable-design, Weekly #47 × #49).

### Totais da Wikipedia após o dia 5

- **74 episódios, 2.225 projetos únicos, 2.438 aparições, 204 projetos com 2+
  aparições** (9 com 3 aparições; nenhum com 4+).
- Antes do dia 5 (incluindo o Today #64, já presente): 64 episódios, 1.913
  projetos únicos, 2.094 aparições, 172 repetições (9 com 3 aparições —
  dashbeam chegou à 3ª pelo Today #64).
- Por série após o dia 5: Today 22 episódios; Weekly 18; Monthly 13;
  Self-Hosted 21.

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição neste dia. Os 9 com 3 aparições
(inalterados pelo dia 5):

1. **tududi** (`github.com/chrisvel/tududi`) — Self-Hosted #10, #12 e #15.
2. **dispatcharr** (`github.com/dispatcharr/dispatcharr`) — Self-Hosted #4, #9 e #1.
3. **omni-tools** (`github.com/iib0011/omni-tools`) — Self-Hosted #6, #12 e #1.
4. **jcorp-nomad** (`github.com/jstudner/jcorp-nomad`) — Self-Hosted #10, #14 e #21.
5. **openarchiver** (`github.com/logiclabs-ou/openarchiver`) — Self-Hosted #4, #17 e #18.
6. **homelable** (`github.com/pouzor/homelable`) — Self-Hosted #9, #15 e #18.
7. **safebucket** (`github.com/safebucket/safebucket`) — Self-Hosted #7, #13 e #17.
8. **bento** (`github.com/nyblnet/bento`) — Monthly #9, Self-Hosted #16 e Weekly #41.
9. **dashbeam** (`github.com/tonyantony300/dashbeam`) — Monthly #2, Self-Hosted #20 e Today #64.

### Repetição interna ao dia 5 (1 URL, 2 aparições)

| Projeto | URL | Aparições |
|---------|-----|-----------|
| Editable-Design | https://github.com/yejy53/editable-design | Weekly #47, Weekly #49 |

### Repetições com episódios já presentes (31 URLs)

A Monthly recapitula agosto–outubro/2026, meses cobertos pelos Weekly
#45–#54 — por isso 26 das 31 repetições são com a Monthly #10–#12:

- **Monthly #10 × Weekly #45–#46:** cumora, unlazy, ip-as-logo-skill,
  frontieragent, walgit.
- **Monthly #11 × Weekly #48–#51:** dream-loop, niubigeo, nimble, openmuse,
  search, open-glean, laya-mlx, coucou, universal-modder, lint, unreal-agent,
  magpie.
- **Monthly #12 × Weekly #52–#54:** manimgx, leanrea, tendedero, digup,
  git-ai, harness2, earshot, esp32-iphone-agent, math, openfilm, anatomy.
- **Outras séries:** hqbase (Self-Hosted #17 × Weekly #45), splash
  (Today #50 × Weekly #51), ps2-web-recomp (Today #57 × Weekly #53).

Ver `day5-analysis-full.json` para a lista completa com fontes.

## Itens 'A verificar'

**227 projetos marcados com `"verify": true`** no JSON final — a maioria por
nomes deturpados pela transcrição automática (o `name` já está confirmado
pela descrição) ou números/afirmações do autor do vídeo, não verificados de
forma independente. Nenhum deles teve dado inventado: o resumo usa só o que o
trecho permite afirmar. Contagem por episódio: #45: 16; #46: 32; #47: 30;
#48: 28; #49: 16; #50: 19; #51: 31; #52: 20; #53: 17; #54: 18.

Destaques (lista completa nos JSONs, campo `verify_note`):

- **Weekly #45:** ASR em 16 (cumora "Kumoru", herdr "Herd", northcinder
  "North Sinder", jit "Git-Pass", sylva "Silva", dgit "Didget"); comet
  renomeado para "Zeron" no vídeo; números do autor (Aura 200+ gradientes,
  apex-inference-chip 0,56 token/s, desktop-fly 314/668 neurônios,
  vibepulse US$ 30, vibe-aso até 50 idiomas, ai-data-extractor 10
  ferramentas); sloptrim vaza para arc-code (início truncado).
- **Weekly #46:** 32 itens — ASR em quase todos (latticedb "Lattis DB",
  walgit "Wallgit", doop "Dupe", CarWatch "Caratch", kern "Karna", eidos
  "IDO", sentio "Centio", monocode "Monode", kimodo.cpp "Kimoto.cpp",
  try-omarchy "Try Omari", halofy "Halo", LinearAbilityExtThreeJS "Elemental
  sandbox"; termos "Zigg" = Zig, "cipher" = Cypher, "Tessoract" =
  Tesseract, "Nostra" = Nostr, "agents.mmd" = AGENTS.md, "QUU runtime" =
  provável QEMU); números do autor (workout-guide 302 ilustrações,
  CarWatch 35 bi de parâmetros a 3,5 tokens/s e manual de 745 páginas,
  kern 3,5 ms e 1,52 MB, better-voice 36 MB, hayamimi 1.600 idiomas);
  omarchy-pods vaza para ownmem; LinearAbilityExtThreeJS vaza para hayamimi.
- **Weekly #47:** 30 itens — ASR (slotstream "Quen 3.8 flash"/"Olama",
  Codewhale "Alama ou VLM", TokensBurned "clawed codecs", hexstellar
  "Hexellar", noty "Ni"/"AESGCM", shrimply "libida" = libadwaita, hqtui
  "HQA"/"endcurses"/"ANIE", genart-skill "Ginart", omakade "AAD"/"Omari" =
  Omarchy, fix-anything "W 2.1" = Wan 2.1 e "Laura" = LoRA, cdaf "Cedaf"/
  "shot 256" = SHA-256, qwen38 "Quen", skin-tokens.cpp "GB" = GLB e "mixo"
  = Mixamo, "Vulcan" = Vulkan; autor de neo ouvido como "Hugh Howe");
  número inconsistente em vol-rs ("~600x mais rápido" vs. tempos dados
  281s → 47s, cerca de 6x); vazamentos: LightNav-0→natural-disasters,
  Editable-Design→vol-rs, Blink→loadersz-core, Procedura→quackd.
- **Weekly #48:** 28 itens — ASR (niubigeo "Newbio", Flectar Mail
  "Flector", hyalite "Highlight", vistep "Vstep", mador.js "Mor",
  SuperAstra "Bis Hawk" = BizHawk, NavierStokesAndEuler "Open AAI"/
  "Uler"/"Oiler" = Euler, DeepSelect "DeepSseek"/"BFlat 16" = BF16/"4,96"
  = 4.096, VolAnti "Vante"/"Laura" = LoRa, INSLIB "UDU common filter"/
  "Ublock Spartan", vintage-latex "lux" = LuaLaTeX/"eBaramond" = EB
  Garamond, bot-crossing/tmax "clawed code, codecs", browser-use-pi "V8
  ripple" = REPL, dream-loop "GPT6 Astra"); números do autor (pr-lens 6
  pistas/37 nós, bankmcp 2.700 bancos, okf-agent-memory <300 µs, Flectar
  Mail 20 MB RAM, INSLIB poucos centímetros, macos-sysdata 180 itens e
  33s → <6s, dream-loop ~1 hora, Gridline 83 funções, DeepSelect 2–20x);
  vazamentos: anything2explainer→kool-brushez, astra-advisor e
  booking-microservices com inícios truncados.
- **Weekly #49:** ASR em 16 (fugleramme "Fugler", jevlike "Jevlicki",
  O.status "iPhone Duo" = provável Dynamic Island, iphone-duo-macos-animation
  "Mac Tilt", arsumbris "Our sus", nix-graph "Nyx"/"Nick's path info",
  omarchy-trackpad-plus "Omari", airspace "Blue Sky at Proto"/"NXT",
  video-generator-client com os 4 provedores irreconhecíveis, ember
  "Hexon"/"UFIO Dell"); números do autor (jevlike ~100x, window-sweaters
  37 apps, ember 46 KB/735 KB); vazamentos: lint→plexo, airspace→
  keystone-bench, iphone-duo-macos-animation→omarchy-trackpad-plus,
  pizza-bot com final cortado.
- **Weekly #50:** onda Jev/Laya quase inteira deturpada (laya-mlx/
  laya-coreml/laya "Lya", arc-cua "JV", Jevmind "Jevmin", laya "Convey's");
  ASR (vmodal "Vmodel", riso-windowseat "Rizo Windows 8", mr-mak-workspace
  "Mr. Mac Workspace", astra-flash "Astro Flash", herdr "Herder", Glyd
  "Glide", skills "Isis one skills", skill "UI 56 sync"); números do autor
  (laya-mlx 13,4 ms, laya-coreml 4,98 ms e 2,78x, mini-AGI 99,84% de
  retenção, nimble 90,12% vs 66,36%, FluidUse 1 ms/campo, jev-voice-browser
  300 ms, ddc 226 MB em 5 s e 909.689 arquivos, jeff US$ 2,60 vs US$ 15,60
  por milhão, ThinkingOrbs 725.149 quadros).
- **Weekly #51:** 31 itens — ASR (coucou "Cuckoo", dscode "Dcode", onetake
  "Ontake", reelmimic "Real Mimic", Rungic "Runic", jeeves "Jeves"/"Post
  hog", imajev "Emagev", qduo "Q Duo"/"Qo", hntui "N2E", dioramas
  "Diuramas", CalcKernel "Cal Kernel", threejs "3.js", gpui-fast "GPUi",
  omarchy-spaces "Omari", antigravity-fixer "anti-gravity"/"OOTH" por
  OAuth, tusk "Postgress SQL"/"Reddus" por PostgreSQL/Redis, kcc "Coobo" =
  provável Kobo); "Claude Code" ouvido recorrentemente como "clawed code"
  e "Codex" como "codec"; números do autor (Naive-N0.5-Flash 309B
  parâmetros, 15,5B ativos, 1M de tokens, 315 GB de VRAM; DroidDeck "no
  route required" = provável "no root required"); cascata de vazamentos:
  Rungic→kcc, tusk→hypoarena, zulu→iCode, jobradar→arc-library;
  papermono-shopping-list com final cortado.
- **Weekly #52:** ASR (bloodborne_pc "BB port", tendedero "Tendero",
  convt "Convoy T", pi-pocket "Py Pocket", amane "Amalie", photoc "Photo",
  mortiflix-oss "Motorflix", Charakuru "Karakuru", shipyard "Birth",
  "Vulcan" = Vulkan); números do autor (math 722 manuscritos/372
  famílias, FreeVideo mín. 8 GB VRAM, ts-rust e mintocode benchmarks do
  autor, werm 302 neurônios, c64-keyboard-font 63 símbolos PETSCII);
  vazamentos: mintocode→sloop-fm1, c64-keyboard-font→genex-desktop,
  gdp-ts/sloop-fm1/genex-desktop com inícios truncados.
- **Weekly #53:** ASR (talorys "Telory", mailcheap "Mailchimp" — conflito
  com a marca conhecida, doory "Dory", lintapple "Lint Apple",
  tvbox-silicon "Yingshia", ftop "F top", vegaml "Vegemil"/"Quen 3.5" =
  Qwen 3.5, motionmaxxing "Motion maxing", betterwispr "Better Whisper");
  números do autor (mailcheap ~US$ 4/mês e 10 centavos/mil e-mails,
  esp32-iphone-agent placa US$ 7, ps2-web-recomp GT4 a 50 fps e "só dois
  jogos", w1700k-sdr 320 M amostras/s e bandas 2.4/5/6 GHz, gbos-vm "Google
  Book OS"/"Dell Google Book"); trechos deturpados: RSI-Anything ("Gen
  versus Jeppa"), solid-glass ("shad/ui" = provável shadcn/ui), skills
  ("All Words").
- **Weekly #54:** ASR (git-ai "Gitea" — conflito com o projeto Gitea
  conhecido, sill "Silo", Filee "Filey", leanrea "Lean Rhea", harness2
  "Harness Squirt", timestral "Time Stroll", yomado "Yamato", Hy-Memory
  "High memory", binny "Binni", frametell "Frametel", enclose "Inkoos",
  casa-serra "Casa Sera", Morrow "Moro", parin "Paren"); números do autor
  (trim-1 712 árvores/~1 MB, coop-anything 230+ mods co-op); trechos
  deturpados: Mayoi ("Ghosty's"), Morrow (início), anan-iphone-use ("M5
  stack stopwatch" = provável M5Stack), parin (termina com marca de
  música), openchart (#52) e git-ai (#54) com termos ouvidos apenas como
  "T" e "Syon".

## Ressalvas de método

- As descrições trazem o aviso (em inglês) de que o conteúdo foi criado com
  assistência de IA e pode conter imprecisões — vale o mesmo cuidado dos
  episódios anteriores com números e afirmações de desempenho citadas no vídeo.
- Transcrição automática ruidosa em todos os episódios. Vazamentos entre
  trechos consecutivos (w45 sloptrim→arc-code; w46 omarchy-pods→ownmem e
  LinearAbilityExtThreeJS→hayamimi; w47 quatro pares; w48
  anything2explainer→kool-brushez; w49 lint→plexo, airspace→keystone-bench,
  iphone-duo-macos-animation→omarchy-trackpad-plus; w51 cascata de quatro
  pares; w52 mintocode→sloop-fm1 e c64-keyboard-font→genex-desktop):
  resumido só a parte pertencente a cada projeto.
- "Claude Code" aparece recorrentemente deturpado como "clawed code" e
  "Codex" como "codec" (w47 TokensBurned, w48 bot-crossing/tmax, w51 em
  cinco projetos) — interpretação aplicada com cautela nos resumos.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição oficial e da descrição do YouTube.
- Verificação final por script: nome/timestamp/URL de cada projeto conferidos
  contra a descrição bruta (nas formas http e https); nenhum campo null;
  todas as 344 URLs presentes na descrição; nenhum erro no merge.
- Artefato da Wikipedia e landing do Quant Space NÃO foram alterados neste
  trabalho (dados apenas) — atualização é trabalho do agente pai.

## Próximo dia (11/dez, dia 6): Weekly #55–#62 + Today #1–#2

Último dia com Weekly antigos: #55–#62 (8 vídeos) + os dois primeiros Today
(#1–#2). A partir do dia 7, só Today #3–#42.
