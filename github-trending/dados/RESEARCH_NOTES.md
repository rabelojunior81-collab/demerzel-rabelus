# Notas de pesquisa — GitHub Trending Today #43–#62

Coleta para a Wikipedia do GitHub Trending Today (Adilson). Dados em
`episodes-43-62.json` (mesmo diretório). Pesquisa feita em 2026-12-04.
Nenhuma transcrição completa foi incluída no JSON final — só resumos em pt-BR.

## Método e fontes

- **Enumeração dos episódios:** páginas de tag
  https://githubawesome.com/tag/github-trending-today/ (pág. 1: #52–#63)
  e .../page/2/ (pág. 2: #40–#51).
- **Video IDs:** extraídos do embed de cada página própria do episódio,
  https://githubawesome.com/github-trending-today-<N>/ (ex.: #58 confirmado
  como `youtu.be/nXxM1lrr6o4`).
- **Metadados (título, data, duração) + descrição do vídeo (lista de
  projetos com timestamps e links):** yt-dlp 2026.11.23, cliente
  `android` (`--extractor-args youtube:player_client=android`,
  `--skip-download --write-description --write-info-json`). O cliente
  padrão travava (timeout) e o cliente `web` devolvia "Only images are
  available" para alguns vídeos.
- **Transcrições (legendas automáticas em inglês):** o download direto de
  legendas via yt-dlp retornou HTTP 429 (Too Many Requests) em 19 dos 20
  vídeos (só o #46 veio por VTT). Contornado com `youtube_transcript_api`
  (19 episódios, 366–409 cues cada), com pausa de 15 s entre requisições.
- **Resumos:** 4 resumidores em paralelo (lotes #43–47, #48–52, #53–57,
  #58–62), cada um com o trecho da transcrição do projeto
  (`_transcript_en`, arquivado em `data/work/ep<N>.json`, fora do JSON
  final). Resumos em pt-BR, paráfrase curta — nada copiado da transcrição.
- **Verificação final:** script de fusão comparou nome/timestamp/URL de
  cada projeto com a descrição bruta do vídeo e validou o JSON final:
  **nenhuma divergência, nenhum campo null**.

## Por episódio

| Ep. | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição | Fonte |
|-----|----------|-----------|---------|----------|-------------|-------------|-------|
| 43 | e6hcbgyuZAw | 2026-08-03 | 15:04 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 44 | 3WpuTNQY5-A | 2026-08-09 | 15:34 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 45 | 8bbAkVBIRnY | 2026-08-15 | 14:55 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 46 | fwDyOvUOmy8 | 2026-08-23 | 13:28 | **32** | 32/32 | VTT (yt-dlp) | vídeo + página githubawesome |
| 47 | 46drTvGQ4rU | 2026-08-30 | 14:50 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 48 | FNxwvVnLFp8 | 2026-09-06 | 14:48 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 49 | rjqz_whc2PQ | 2026-09-14 | 15:37 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 50 | hKfHfdVhqT8 | 2026-09-19 | 15:07 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 51 | qb3ip0NzJKo | 2026-09-27 | 14:51 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 52 | ZQcxaE7yTbQ | 2026-10-05 | 14:42 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 53 | WzrekAqDBP4 | 2026-10-10 | 14:55 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 54 | auAbwspHNnU | 2026-10-15 | 15:00 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 55 | Ie9AjUvfw_s | 2026-10-21 | 15:06 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 56 | ab2e5811SN0 | 2026-10-27 | 15:00 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 57 | PeJqgL1NW0c | 2026-10-31 | 14:55 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 58 | nXxM1lrr6o4 | 2026-11-06 | 14:22 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 59 | i5OYXeCUHwY | 2026-11-11 | 15:15 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 60 | nrxB2WWBBi4 | 2026-11-17 | 14:57 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 61 | RuhuvsofJg8 | 2026-11-23 | 14:49 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |
| 62 | LNfNSnFnFJo | 2026-11-29 | 14:28 | 35 | 35/35 | youtube_transcript_api | vídeo + página githubawesome |

**Total: 20 episódios, 697 projetos, 697 URLs verificadas, 697 resumos
de projeto + 20 resumos de episódio. Nenhum campo null no JSON final.**

## Pendências e ressalvas

- **#46 tem 32 projetos, não 35.** É o que a própria descrição do vídeo
  lista (32 linhas + Introduction) e os capítulos do YouTube confirmam
  (33 entradas). Não é falha de coleta — não inventei 3 projetos.
- **#43, #48, #52 — metadados recuperados com ressalva de método:** o
  yt-dlp falhou neles com "Requested format is not available" (experimento
  SABR do YouTube); resolvido com `--ignore-no-formats-error`. Título,
  data e duração vieram do mesmo `info.json` dos demais.
- **Aviso nas descrições:** as 20 descrições trazem o aviso (em inglês)
  de que o conteúdo foi criado com assistência de IA e pode conter
  imprecisões ou erros — vale o mesmo cuidado do #63 com números e
  afirmações de desempenho citadas no vídeo.
- **Transcrição automática ruidosa:** os nomes dos projetos no JSON são
  os da descrição do vídeo (verificados); a narração automática às vezes
  deturpa nomes. Casos registrados pelo lote #43–47 (o `name` foi mantido
  como na descrição): #43 Wave-Racer ouvido como "Inktide", rabbet como
  "Rabbit"; #44 paritok-4b-v1 como "Parrot Talk", wyzer como "Wiser",
  codex-router/Kimi como "Kimmy", wptui como "WP2I", KADATH como
  "Catnap", kage como "Kodge"; #45 eve-software-factory-template como
  "Foreman", blueferry como "Blue Fairy", zsvirt/ZStack como "Zeus
  Fart", colite/COLMAP como "Collide"/"coal map", mcptoon como "MCP
  tune"; #46 inteiro com palavras triplicadas no VTT ("screenshot tool
  that screenshot tool that…") e Maka como "Apache Moka", threeui como
  "Three UI", bare-browser ouvido como "Brave"; #47 4DAnyone como "Ford
  Anyone", PRAXIST como "Praxis", OpenInstinct/Vercel como "Versel",
  refactoring-ui-skill (Adam Wathan/Steve Schoger) como "Adam Wan and
  Steve Scogger". Trechos truncados: #45 oss-pr-reviewer e mcp-memory
  (resumido só o que estava completo), #47 tsrx.
- **Incertezas do lote #48–52:** ep48 #10
  `GLM-5.3-Flash-J-Space-Capability-Realization-Report` — o trecho
  descreve uma skill "J Space Cognition Suite", sem relação aparente com
  o nome do repositório (URL verificada contra a descrição; vale conferir
  o conteúdo); SlopMonster ouvido como "Slot machine", Choruz como
  "Corvus"; "Omari/Omarky" interpretado como Omarchy e "Alama" como
  modelos locais genéricos (ep48 #13, #17, #21; ep51 #23, #27, #30, #34;
  ep52 #33) — se o nome correto for outro, ajustar. Dois pares de nomes
  quase idênticos no mesmo episódio, com resumos distintos: ep49 #5
  Mac-Duo (sumimakito) vs #29 MacDuo (DhananjayBhosale); ep50 #15
  jev-review (devagrawal09) vs #27 jev-review (NiazMorshed2007). Trechos
  cortados/vazando para o projeto seguinte (resumido só a parte
  completa): ep49 #2, #17, #27; ep50 #31, #32; ep51 #7, #15; ep52 #31.
  Interpretações de ASR aplicadas com cautela: "Laura adapter" → LoRA
  (ep49 #4), "Muoko" → MuJoCo (ep49 #15), "Quen 3.5" → Qwen 3.5 (ep51
  #4), "Quen 38B" → Qwen3 de 8B e "parody" → paridade (ep51 #6),
  "hyperland" → Hyprland (ep51 #23), "Mastadon" → Mastodon (ep51 #8),
  "Amazon SCEs" → Amazon SES (ep49 #10). ep50 #25 "lead": "TIN"
  mantido sem interpretar. ep51 #20 YuE2-Studio: "a 338 song in about 46
  seconds" garbado — resumo diz só "gera uma música em cerca de 46
  segundos em uma RTX 4090". ep52 #2 whirl: domínio garbado omitido.
  ep52 #10 REDox: "Seabore" interpretado como CBOR (ao lado de
  MessagePack) — corrigir se for outro formato.
- **Incertezas do lote #53–57:** #54 Remory (#28): "incluindo o Kodak"
  provavelmente deturpado, agente não identificado; #55 zero-breach
  (#10): campanha "Ad fection" (Candiru) mantida como "Adfection"; #55
  kapitsa (#26): "Qwen and Neumotron" interpretado como Nemotron
  (NVIDIA); #56 neuron-explorer (#7): "Qwen 354B" interpretado como
  Qwen3 54B — **verificar antes de publicar**; #57 crowdbricks (#26):
  abertura truncada, resumido só o núcleo seguro; #56 ascii-reveal (#8):
  fim truncado, detalhe omitido; #54 glide (#22)/VyManager (#23):
  vazamento entre trechos. Nomes divergentes (ASR): #53 rea
  ("Re-engineer"), #53 SeeCode ("Cody"), #54 yobiru ("Yobaru"), #55
  scrawl ("Scroll"), #57 shisei ("She Say"), #57 krd ("Kitty").
- **Incertezas do lote #58–62:** vazamentos entre trechos (resumido só a
  parte pertencente): #58 latch/gputaskman; #60 phonedriver/workflows e
  boring-marketing-skills/allo; #61 restaurant-ai-skills/
  a-better-antivirus; #62 tdl-next/kido e lumreels/android2linux. Nomes
  falados deturpados: #58 "Herder" (herdr-app), "Pokey" (poki), "Sam 3D"
  (sand3d), "Strock" (Stroq), "Wink" (Winc), "Gage" (gauge-cli), "Image
  Gallery" (ImmichGallery), "LivLiv Player" (player); #59 "Reya"
  (raea), "Sofon" (sophon-realtime), "Sakudo" (sakutto), "Fly" (Flide),
  "Rap VM" (wrapvm), "Yumi" (yami), "Dalabray" (dalibre), "T80
  Humanizer" (ste80-humanizer), "Number One" (numbrone), "Flash dates"
  (FlashStates); #60 "Rumi" (roomy), "Unslope of Itch" (unslopovich),
  "Gowain" (gawain), "Criabim" (CreaBIM), "Capricor" (CapriCore), "CS"
  (cis); #61 "Crnarium" (Kernarium), "Sange" (songe), "Windroid"
  (winedroid), "Integrative dashboard" (antigrative-dashboard); #62
  "Taber Net" (tabernetes), "Ashy Sky" (ascii-sky), "Kestrel"
  (Kestryl), "XC Slot" (xcslot), "Kito Run/Build/Push" (kido). #59
  Flide: token "1H 200" omitido (provável "H200"). #59 chrome-capture:
  trecho truncado no fim. #60 PrintLab: "Kodak" mantido como no trecho,
  sem inventar.
- **Versão em texto no site:** as páginas githubawesome.com de cada
  episódio mostram gratuitamente só o início do item 1 (restante para
  assinantes). Nada foi assinado nem pago; todo o conteúdo veio do vídeo,
  da transcrição oficial e da descrição do YouTube.
- **Nada pendente de navegador ao vivo:** nenhum episódio precisou de
  navegação ao vivo; nenhum cronjob foi criado; nenhum artefato foi criado
  (a Wikipedia é trabalho posterior do agente principal).

## Verificações de 2026-12-04 (pós-Wikipedia)

As 5 incertezas marcadas como "a verificar" na Wikipedia foram conferidas
diretamente nos READMEs dos repositórios em 2026-12-04 e corrigidas nos
JSONs (`episodes-43-62.json` e `episodes-63.json`):

- **#56 neuron-explorer:** o modelo é o **Qwen3.5-4B** — o README diz
  "Steering-first neuron explorer for Qwen3.5-4B". A transcrição automática
  ("Qwen 354B") e a interpretação "Qwen3 54B" estavam erradas.
- **#52 REDox:** **CBOR confirmado** — o README lista CBOR e MessagePack
  como formatos suportados, com o pacote `CAPCOM.REDox.Cbor`. "Seabore"
  era CBOR.
- **#48 GLM-5.3-Flash-J-Space:** o conteúdo **é** a J-Space Cognition
  Suite V3.7, skill de controle em tempo de inferência; o nome do
  repositório é o título do relatório de benchmark GLM-5.3-Flash ×
  J-Space. Os números do benchmark são do próprio autor, marcados como
  estimativa.
- **#63 ane-native:** é **MIL (Model Intermediate Language)**, da Apple —
  não MLIR. O README: o SDK gera o MIL a partir do grafo, ou aceita o
  próprio texto MIL.
- **#63 Elijah:** contexto **128 tokens no pré-treino, estendido a 2048
  com YaRN** — conforme a tabela Model do README.

Falta aplicar essas correções no artefato da Wikipedia (que foi construído
a partir dos JSONs antes da verificação).

## Ingestão Dia 3 — Self-Hosted #4–#13 (08/dez/2026)

Dados em `episodes-selfhosted-4-13.json`; relatório completo em
`data/work/day3-REPORT.md`; brutos em `data/work/` (desc, transcrição,
trechos). Método igual ao dos dias 1–2 (yt-dlp cliente android +
youtube_transcript_api). **10 episódios, 320 projetos, 298 URLs únicas, 271
novos únicos vs. Wikipedia, 27 repetições com episódios já presentes, 22
repetições internas ao dia 3, 172 itens "A verificar".** Wikipedia após o
dia 3: 52 episódios, 1.601 projetos únicos, 1.738 aparições, 133 repetições
(4 com 3 aparições: openarchiver #4/#17/#18, homelable #9/#15/#18,
safebucket #7/#13/#17, tududi #10/#12/#15).

**Self-Hosted #11 — vídeo removido do YouTube** (`tewEuJdL60Y`, Janitorr,
2026-05-11): removido por violação dos Termos de Serviço (confirmado por
yt-dlp e youtube_transcript_api); fonte substituta é a página do episódio em
githubawesome.com (35 projetos, nomes/URLs/texto conferidos; resumos em
pt-BR paráfrases do texto da página). JSON traz `video_removed: true`,
`page_url`, `duration: null`, `timestamp: null` nos 35 projetos. Artefato
deve exibir "—" e a nota de remoção.

**Novo vídeo fora do escopo:** 21º Self-Hosted publicado em 08/dez/2026
(Jcorp Nomad, `0n9wH-crdNg`) — não ingerido; numeração #1–#20 intacta.

3 descrições com erro de digitação no separador de timestamp (`11:59-`,
`10:31 -`, `07:39 -`): parser tolera a falta de espaço. 1 link de projeto
com `http://` (nao, SH #13): normalizado para `https://`, validação nas
duas formas. Top repetições internas: papra, Sync-in server, Dispatcharr,
Journiv, Pocket ID, Feishin, Tracearr, omni-tools, Dawarich, Linkwarden,
Trip, SoulSync, safebucket, homescreen-hero, portabase, sparkyfitness,
vaultls, tududi, trailbase, NetAlertX, Snacks, note-mark.

## Ingestão Dia 2 — Monthly #11–#13 + Self-Hosted #14–#20 (07/dez/2026)

Dados em `episodes-monthly-11-13-selfhosted-14-20.json`; relatório completo em
`data/work/day2-REPORT.md`; brutos em `data/work/` (desc, transcrição,
trechos). Método igual ao do dia 1 (yt-dlp cliente android +
youtube_transcript_api). **10 episódios, 336 projetos, 326 URLs únicas, 276
novos únicos vs. Wikipedia, 50 repetições com episódios já presentes, 10
repetições internas ao dia 2, 148 itens "A verificar".** Wikipedia após o
dia 2: 42 episódios, 1.330 projetos únicos, 1.418 aparições, 88 repetições
(todas com 2 aparições).

**Self-Hosted total confirmado: 20 vídeos** (12 na pág. 1 da tag + 8 na
pág. 2; pág. 3 = 404) — não 12 como se supunha no dia 1. Numeração adotada:
cronológica na série completa (mais antigo = #1, 2025-10-08, a mais recente
= #20, 2026-11-02); o lote do dia 2 é #14–#20. Replanejamento dos dias 3–10
(80 vídeos restantes, 10/dia): dia 3 = SH #4–#13; dia 4 = SH #1–#3 +
Weekly #38–#44; dia 5 = Weekly #45–#54; dia 6 = Weekly #55–#62 + Today
#1–#2; dia 7 = Today #3–#12; dia 8 = Today #13–#22; dia 9 = Today #23–#32;
dia 10 = Today #33–#42. Detalhes e tabela completa em `data/work/day2-REPORT.md`.

6 links nas descrições usam `http://` (Handy, issued, homelab, compose-lint,
wardnet, agentic-operator-core): normalizados para `https://` no JSON.
Top 3 repetições: dashbeam (Monthly #2 × Self-Hosted #20), mailflare
(Self-Hosted #18 × #20), altero (Self-Hosted #18 × #19).

## Ingestão Monthly #1–#10 (Dia 1, 06/dez/2026)

Dados em `episodes-monthly-1-10.json`; relatório completo em
`data/work/monthly-1-10-REPORT.md`; brutos em `data/work/` (desc, transcrição,
trechos). Método igual ao de #43–#62 (yt-dlp cliente android +
youtube_transcript_api). **A Monthly não tem 35 projetos por episódio:**
#1=20, #2=25, #3=30, #4=33, #5=33, #6=35, #7=35, #8=35, #9=35, #10=34 —
total 315 projetos, 312 URLs únicas, 292 novas vs. Today #43–#63, 23 repetições
(3 internas à Monthly, 20 com o Today), 81 itens "A verificar". #1
(`uZUQ0tpAvO8`) não tem página de blog; março/2026 não tem episódio Monthly;
#2 usa links curtos `link.githubawesome.com` (25 resolvidos por redirecionamento;
moss→moss-kernel, s&box→sbox-public, alt-sendme→dashbeam). Todas as 315 URLs
verificadas contra a descrição bruta (case-insensitive); nenhum campo null.

## Ingestão Dia 4 — Self-Hosted #1–#3 + #21 + Weekly #38–#44 (09/dez/2026)

Dados em `episodes-selfhosted-1-3-21-weekly-38-44.json`; relatório completo em
`data/work/day4-REPORT.md`; brutos em `data/work/` (desc, transcrição,
trechos). Método igual ao dos dias 1–3 (yt-dlp cliente android +
youtube_transcript_api). **11 episódios, 321 projetos, 319 URLs únicas, 278
novos únicos vs. Wikipedia, 41 repetições com episódios já presentes, 2
repetições internas ao dia 4 (rybbit SH #1 × #2; waku-agent W43 × W44), 173
itens "A verificar".** Wikipedia após o dia 4: 63 episódios, 1.879 projetos
únicos, 2.059 aparições, 172 repetições (8 com 3 aparições: jcorp-nomad,
dispatcharr, omni-tools, bento — novos neste dia — mais openarchiver,
homelable, safebucket, tududi).

**Self-Hosted #21 incluído por decisão do Pai (08/dez):** os 9 repetições e 26
novos da prévia (`data/work/sh21-PREVIEW.md`) foram confirmados exatamente
pelo merge; jcorp-nomad chega à 3ª aparição. Os brutos em /tmp/sh21 citados
na prévia já não existiam — o vídeo foi recolhido do zero na ingestão.

Vazamentos entre trechos: SH #2 Umami→Rybbit; SH #21 AcruxCore→everydashcam;
W41 openworker→thinking-orbs; W39 tau→tutti. Resumido só a parte pertencente
a cada projeto.

**Próximo dia (10/dez, dia 5): Weekly #45–#54.** Atenção: segundo a tag do
Weekly, o #45 tem 30 projetos e o #47 tem 34 (não 35) — confirmar na coleta.

## Ingestão Dia 5 — Weekly #45–#54 (10/dez/2026)

Dados em `episodes-weekly-45-54.json`; relatório completo em
`data/work/day5-REPORT.md`; brutos em `data/work/` (desc, transcrição,
trechos). Método igual ao dos dias 1–4 (yt-dlp cliente android +
youtube_transcript_api). **10 episódios, 344 projetos, 343 URLs únicas, 312
novos únicos vs. Wikipedia, 31 repetições com episódios já presentes, 1
repetição interna ao dia 5 (editable-design, Weekly #47 × #49), 227 itens
"A verificar".** Contagens da tag confirmadas: #45 tem 30 e #47 tem 34
projetos. Wikipedia após o dia 5: 74 episódios, 2.225 projetos únicos, 2.438
aparições, 204 repetições (9 com 3 aparições, nenhum com 4+).

**Enriquecimento no mesmo dia (regra viva nº 9):** metadados dos 312 novos
únicos coletados via rota sem aprovação por repositório
(`/opt/hatch/bin/github call-read-tool`, meta-driver-resume.py): 305 ok, 7
indisponíveis, 0 erros. Snapshot `repo-metadata.json` atualizado para
2026-12-10: 2.225 repos (2.186 ok, 39 indisponíveis, 141 renomeados),
integridade 1:1 verificada (0 faltando, 0 sobrando).

Destaques: vol-rs (#47) com número inconsistente ("~600x mais rápido" vs.
281s → 47s, ~6x); "Claude Code" ouvido recorrentemente como "clawed code"
e "Codex" como "codec"; conflitos potenciais de nome — mailcheap ouvido
como "Mailchimp" (#53) e git-ai como "Gitea" (#54); cascata de vazamentos
no #51 (4 pares) e vazamentos em #45, #46, #47 (4 pares), #48, #49 e #52 —
resumido só a parte pertencente a cada projeto. 26 das 31 repetições são com
a Monthly #10–#12 (a Monthly recapitula ago–out/2026).

**Próximo dia (11/dez, dia 6): Weekly #55–#62 + Today #1–#2.**

## Dia 6 (11/dez/2026): Weekly #55–#62 + Today #1–#2

10 vídeos, 316 projetos (Weekly 35 cada; Today #1–#2, de out/2025, 18
cada), 282 novos únicos, 34 repetições com episódios já presentes (laya e
sand3d chegam à 3ª aparição), nenhuma interna, 248 itens "A verificar".
Wikipedia após o dia 6: 84 episódios, 2.507 projetos únicos, 2.754
aparições, 236 repetições (225 com 2, 11 com 3, nenhum com 4+). Detalhes em
`data/work/day6-REPORT.md`; dados em `episodes-weekly-55-62-today-1-2.json`.

Ressalvas: `youtube_transcript_api` bloqueou o IP em parte da coleta
paralela — Weekly #59/#60 e Today #1/#2 usaram legendas automáticas do
yt-dlp em json3 (fonte registrada, não fingida). Today #1 é o episódio sem
número no githubawesome (publicado na véspera do #2); as páginas
`github-trending-today-1/` e `-2/` dão 404. No Today #2, 9 URLs estão
truncadas com `...` na descrição do YouTube — URLs completas da página do
episódio, prefixo conferido.

**Enriquecimento no mesmo dia (regra viva nº 9):** metadados dos 282 novos
únicos via rota sem aprovação por repositório: 266 ok, 16 indisponíveis
(15 reconferidos individualmente — "Validation Failed" da busca), 0 erros.
Snapshot `repo-metadata.json` atualizado para 2026-12-11: 2.507 repos
(2.452 ok, 55 indisponíveis, 141 renomeados), integridade 1:1 verificada.

**Próximo dia (12/dez, dia 7): Today #3–#12.**

## Verificação 48h — primeira execução (11/dez/2026, 15:00)

Backlog "A verificar": 528 (53 remanescentes + 227 dia 5 + 248 dia 6).
Download de READMEs via conector GitHub com 8 workers paralelos atingiu
HTTP 429 após 31 repositórios (34 itens); 10 itens sem README nos caminhos
tentados; 483 repositórios não baixados. Decididos 44: 6 confirmados,
6 corrigidos pelo README (agent-browser, zeroclaw, ponytail, HeadlessX,
diri, mydb→wodenbase), 32 mantidos com nota atualizada. Restam 516
"A verificar"; selos "Verificado" 535→547. Relatório em
`data/work/verify-48h-20261211-REPORT.md`. Próxima verificação: baixar
sequencial/lento (1–2 workers, com pausas) para não repetir o 429.

## Dia 7 (12/dez/2026): Today #3–#12

10 vídeos, 224 projetos (formato antigo: 19–25 por episódio), 205 novos
únicos, 18 repetições com episódios já presentes (17 com a Monthly #1/#2,
que recapitula out–nov/2025; journiv chega à 3ª aparição), 1 repetição
interna (mcporter, Today #6 × #12), 171 itens "A verificar" (fila 542 →
713). Wikipedia após o dia 7: 95 episódios, 2.747 projetos únicos, 3.013
aparições, 254 repetições (242 com 2, 12 com 3, nenhum com 4+). Detalhes em
`data/work/day7-REPORT.md`; dados em `episodes-today-3-12.json`.

Ressalvas: Today #5, #6, #7 e #9 não têm post no githubawesome.com (fora da
tag da série; só vídeo) — `page_url` vazio, sem slug inventado; localizados
pela busca do YouTube. Transcrições todas via `youtube_transcript_api`
sequencial, sem bloqueio.

**Enriquecimento no mesmo dia (regra viva nº 9):** metadados dos 205 novos
únicos via rota sem aprovação por repositório, em 4 frentes: 149 ok, 24
indisponíveis, 32 não coletados — a frente 3 atingiu o rate limit do GitHub
e parou (parada dura); os 32 entraram como `unavailable` com nota explícita,
a recoletar. Snapshot `repo-metadata.json` 2026-12-12: 2.747 repos (2.636
ok, 111 indisponíveis, 141 renomeados), integridade 1:1 verificada.

**Próximo dia (13/dez, dia 8): Today #13–#22.** #13 também não aparece na
tag do site — localizar pelo YouTube.

## Dia 8 (13/dez/2026): Today #13–#22

10 vídeos, 294 projetos (27–32 por episódio), 262 novos únicos, 32
repetições com episódios já presentes (29 com a Monthly #3–#5, que
recapitula dez/2025–fev/2026; mapcn e nanobot chegam à 3ª aparição),
nenhuma interna, 248 itens "A verificar" (fila 713 → 961). Wikipedia após
o dia 8: 105 episódios, 3.009 projetos únicos, 3.307 aparições, 284
repetições (270 com 2, 14 com 3, nenhum com 4+). Detalhes em
`data/work/day8-REPORT.md`; dados em `episodes-today-13-22.json`.

Ressalvas: `youtube_transcript_api` bloqueou o IP (RequestBlocked) em 8
dos 10 vídeos — só #18 e #21 por essa rota; os outros 8 usaram legendas
automáticas do yt-dlp em json3 (fallback do dia 6). Today #13 fora da tag
do site, mas com página pelo link curto da descrição; Today #14 com slug
longo, 9 URLs truncadas na descrição (completas da página do episódio,
prefixo conferido) e duração `null` (yt-dlp não devolveu; última legenda
em 703 s).

**Enriquecimento bloqueado por rate limit:** a recoleta dos 32 metadados
interrompidos do dia 7 bateu rate limit do GitHub já no primeiro item
(ibidi/schengen-visa) — parada dura, 0/32 recoletadas, 32 restantes; os
262 novos do dia 8 também não foram coletados e entraram como
`unavailable` com nota explícita, a recoletar. Snapshot
`repo-metadata.json` 2026-12-13: 3.009 repos (2.636 ok, 373 indisponíveis
— 294 a recoletar —, 141 renomeados), integridade 1:1 verificada.

**Próximo dia (14/dez, dia 9): Today #23–#32**, com recoleta dos 294
metadados antes do enriquecimento do lote.

## Verificação 48h — segunda execução, triagem B+A (13/dez/2026, 15:00)

Trava anti-sobreposição: ingestão do dia 8 terminou 15:14:59; fila levantada
15:15 com 961 itens (956 repos únicos). Recoleta dos 253 sem metadados por
coleta interrompida (sequencial, lotes pequenos): 214 ok, 39 indisponíveis de
verdade, nenhum rate limit; snapshot 3.009 repos (2.850 ok, 159 indisponíveis,
130 renomeados), 41 fora da fila seguem a recoletar. Triagem B+A: **Grupo I
452** (identidade confirmada, sem selo nesta rodada, aguardando decisão do
Pai sobre o critério) e **Grupo II 509**. Grupo II, mais antigos primeiro,
README.md sequencial sem rate limit: 126 itens decididos (66 confirmados, 47
corrigidos pelo README, 4 mantidos, 9 indisponíveis; coop-anything selado nas
2 aparições com 1 download). Selos 547 → 660; fila 961 → 848 (I 452 + II 396:
57 já checados antes, 13 mantidos hoje, 326 não tentados). Ritmo: ingestão
acrescentou 445 itens desde 11/dez contra 113 selos — fila cresce ~4x mais
rápido que a verificação sela. Relatório em
`data/work/verify-48h-20261213-REPORT.md`.

## Dia 9 (14/dez/2026): Today #23–#32

Trava anti-sobreposição: saúde do canal terminou pela manhã (journal 94,
sync 12:23), Omarchy sem novidade às 12:55, nenhum cartão pendente; base
levantada às 13:30 -03. 10 vídeos, 340 projetos (31–36 por episódio),
320 novos únicos, 20 repetições com episódios já presentes (16 com a
Monthly #5/#6, que recapitula fev–abr/2026; obscura chega à 3ª aparição),
nenhuma interna, 276 itens "A verificar" (fila 396 → 672). Wikipedia
após o dia 9: 115 episódios, 3.329 projetos únicos, 3.647 aparições, 303
repetições (288 com 2, 15 com 3, nenhum com 4+). Detalhes em
`data/work/day9-REPORT.md`; dados em `episodes-today-23-32.json`.

Ressalvas: `youtube_transcript_api` bloqueou o IP nos 10 vídeos — todos
usaram legendas automáticas do yt-dlp em json3. Today #23: descrição
lista freeflow antes de IronClaw, mas a narração (e a página do episódio)
apresenta IronClaw primeiro; resumos montados pelo trecho que descreve
cada projeto, ambos marcados `verify`.

**Recoleta + enriquecimento no mesmo dia (regra viva nº 9):** os 41
metadados a recoletar (4 do dia 7 + 37 do dia 8) foram recoletados antes
do lote, sequencialmente: 34 ok, 7 indisponíveis de verdade, 0 restantes,
sem rate limit. Metadados dos 320 novos únicos pela rota sem aprovação,
2 frentes sequenciais com pausa: 282 ok, 38 indisponíveis. Snapshot
`repo-metadata.json` 2026-12-14: 3.329 repos (3.166 ok, 163
indisponíveis, 141 renomeados), integridade 1:1 verificada.

**Próximo dia (15/dez, dia 10): Today #33–#42** — último lote; resumo
final e remoção do agendamento ao final.

## Dia 10 (15/dez/2026): Today #33–#42 — lote final, backlog fechado

Convenção da cadeia: Today das 09:30 fechou com o #65 ingerido (journal
105), saúde do canal fora de paridade, Omarchy sem novidade; base
levantada às 13:30 -03. 10 vídeos, 349 projetos (35 por episódio, exceto
#41 com 34), 307 novos únicos, 42 repetições (37 com a Monthly #6–#9;
open-design, vorssaint-utils e humanizer chegam à 3ª aparição; 1 interna:
loopkit #39 × #41), 263 itens "A verificar" (fila 672 → 935). Wikipedia
final do plano: **126 episódios (Today 65 completos, Weekly 27, Monthly
13, Self-Hosted 21), 3.671 projetos únicos, 4.031 aparições, 342
repetições (324 com 2, 18 com 3)**. Detalhes em `data/work/day10-REPORT.md`;
dados em `episodes-today-33-42.json`.

Ressalvas: `youtube_transcript_api` bloqueou #33–#36 (fallback yt-dlp
json3); #37–#42 pela API. Today #41 anuncia 35 e lista 34 (35º narrado
"Machine genome" sem URL na descrição — nada inventado) e tem timestamps
~um segmento atrasados vs. narração a partir do nº 6; resumos pelo trecho
que de fato narra cada projeto, `verify` nos afetados.

**Recoleta + enriquecimento:** 0 itens "a recoletar" ao abrir o dia;
metadados dos 307 novos únicos em 2 frentes sequenciais com pausa: 269
ok, 38 indisponíveis, sem rate limit. Snapshot `repo-metadata.json`
2026-12-15: 3.671 repos (3.470 ok, 201 indisponíveis, 141 renomeados),
integridade 1:1 contra os 126 episódios.

**Fim:** backlog do escopo B completo; rotina `wikipedia-ingestao-diaria`
removida após o fechamento. Recoleta futura de metadados passa à
`verificacao-48h` (fila hoje zerada). Episódios novos entram pela checagem
das 09:30.
