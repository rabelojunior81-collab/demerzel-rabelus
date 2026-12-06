# Relatório — Monthly #1–#10 (GitHub Trending Monthly, Github Awesome)

Pesquisa do Dia 1 da ingestão (06/dez/2026). Dados finais em `episodes-monthly-1-10.json`
e um arquivo por episódio (`monthly<N>.json`); descrições brutas (`monthly<N>-desc.txt`),
transcrições (`monthly<N>-transcript.json`) e arquivos de trabalho com trechos
(`monthly<N>-work.json`, `monthly<N>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android + youtube_transcript_api).

## Episódios

| Ep. | Mês | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-----|----------|-----------|---------|----------|-------------|-------------|
| #1 | out/2025 | uZUQ0tpAvO8 | 2025-11-02 | 12:49 | 20 | 20/20 | youtube_transcript_api |
| #2 | nov/2025 | K3VYK3AeeT4 | 2025-12-03 | 12:12 | 25 | 25/25 | youtube_transcript_api |
| #3 | dez/2025 | f1p3ngJ400M | 2026-01-05 | 13:43 | 30 | 30/30 | youtube_transcript_api |
| #4 | jan/2026 | FAzQa4C0AYk | 2026-02-05 | 15:13 | 33 | 33/33 | youtube_transcript_api |
| #5 | fev/2026 | k4i5i-h859I | 2026-03-04 | 13:50 | 33 | 33/33 | youtube_transcript_api |
| #6 | abr/2026 | 2cdpYJzPXWE | 2026-05-01 | 15:49 | 35 | 35/35 | youtube_transcript_api |
| #7 | mai/2026 | afCTOG-aEt4 | 2026-06-01 | 15:17 | 35 | 35/35 | youtube_transcript_api |
| #8 | jun/2026 | G7Y5ruEVp8A | 2026-07-01 | 15:08 | 35 | 35/35 | youtube_transcript_api |
| #9 | jul/2026 | tns5IUs-Um4 | 2026-08-01 | 15:26 | 35 | 35/35 | youtube_transcript_api |
| #10 | ago/2026 | NcR3AU8GSrQ | 2026-09-01 | 14:33 | 34 | 34/34 | youtube_transcript_api |

**Total: 10 episódios, 315 projetos, 315 URLs verificadas, 315 resumos de projeto + 10 resumos de episódio. Nenhum campo null no JSON final.**

## Confirmação da contagem de projetos por episódio da Monthly

Sim — a Monthly **não** tem 35 projetos por episódio. A contagem varia e foi confirmada
episódio a episódio contra a descrição do vídeo (nº de linhas com timestamp + link) e
contra a frase de abertura de cada vídeo:

| Ep. | Projetos | Confirmação na descrição/vídeo |
|-----|----------|-------------------------------|
| #1 | **20** | "20 open-source projects" |
| #2 | **25** | "25 Projects You Need To Know" (título) |
| #3 | **30** | "we've got 30 popular GitHub projects of December 2025" |
| #4 | **33** | "33 popular projects from last month" |
| #5 | **33** | "33 hottest repos of the month" |
| #6 | **35** | "all 35 projects featured for April" |
| #7 | **35** | "35 popular projects from May" |
| #8 | **35** | "35 popular projects from June" |
| #9 | **35** | "35 popular projects from July" |
| #10 | **34** | "bringing together 34 projects" (agosto) |

## Enumeração — como #1–#10 foram identificados

- A página de tag https://githubawesome.com/tag/github-trending-monthly/ lista só #4 e #6–#13;
  #1, #2, #3 e #5 têm slugs diferentes e foram localizados pelo sitemap e pela lista de
  vídeos do canal (@githubawesome, 243 vídeos).
- #1 = `uZUQ0tpAvO8` ("GitHub Trending monthly #1", 2025-11-02, recapitulação de out/2025).
  **Não existe página de blog para o #1** (slug testado retorna 404; ausente do sitemap) —
  só o vídeo no YouTube.
- #2 = novembro/2025 (`K3VYK3AeeT4`, página `/november-2025-github-trends-25-projects-you-need-to-know/`);
  #3 = dezembro/2025 (`f1p3ngJ400M`, página `/december-2025-github-trends/`);
  #4 = janeiro/2026 (`FAzQa4C0AYk`, "fourth monthly recap", 33 projetos);
  #5 = fevereiro/2026 (`k4i5i-h859I`, "February's 33 Hottest").
- **Março/2026 não tem episódio Monthly**: o #6 (2026.04, publicado 2026-05-01) sucede
  diretamente o #5 (fev/2026). Não há vídeo de março na lista do canal nem post no blog.
  O #7 cobre mai/2026, #8 jun/2026, #9 jul/2026, #10 ago/2026.
- #2 é o único episódio cuja descrição usa links curtos (`link.githubawesome.com/...`) em
  vez de URLs diretas do GitHub: os 25 foram resolvidos por redirecionamento (curl -L) e
  registrados em `monthly2-shortlinks.json`. Em 3 casos o nome da descrição difere do nome
  do repositório de destino: "moss" → `hexagonal-sun/moss-kernel`, "s&box" →
  `Facepunch/sbox-public`, "alt-sendme" → `tonyantony300/dashbeam`. O `name` do JSON segue
  a descrição (convenção dos episódios #43–#62); a URL é a do destino do link.

## Projetos novos únicos vs. repetições

- **Total de projetos (Monthly #1–#10): 315; URLs únicas dentro da Monthly: 312.**
- **Novos únicos (URLs que NÃO existem em `episodes-43-63.json`): 292.**
- **URLs que já existem em `episodes-43-63.json`: 20** (todas com 2 aparições no total).
- **Repetições dentro da Monthly #1–#10: 3 URLs** (cada uma em 2 episódios).

### Top 3 repetições (dentro da Monthly)

Todas as repetições têm contagem 2 — não há projeto com 3+ aparições. As 3 repetições
internas à Monthly (as mais relevantes, pois mostram o projeto voltando no mês seguinte):

1. **mapcn** (`github.com/anmolsaini16/mapcn`) — Monthly #3 e Monthly #4.
2. **nanobot** (`github.com/hkuds/nanobot`) — Monthly #4 e Monthly #5.
3. **open-design** (`github.com/nexu-io/open-design`) — Monthly #6 e Monthly #7.

### Todas as repetições (23 URLs com 2 aparições)

| Projeto | URL | Aparições |
|---------|-----|-----------|
| Amagine3D | https://github.com/amagine-ai/amagine3d | Monthly #10, Today #46 |
| mapcn | https://github.com/anmolsaini16/mapcn | Monthly #3, Monthly #4 |
| OpenBot | https://github.com/copilotkit/openbot | Monthly #10, Today #46 |
| sol-advisor | https://github.com/dannymac180/sol-advisor | Monthly #10, Today #43 |
| deepseek-harness | https://github.com/deepseek-ai/deepseek-harness | Monthly #10, Today #45 |
| anti-slop | https://github.com/dmmulroy/anti-slop | Monthly #10, Today #45 |
| kimi-k3-in-c | https://github.com/fareedkhan-dev/kimi-k3-in-c | Monthly #10, Today #43 |
| gemma-translator | https://github.com/google-gemma/gemma-translator | Monthly #10, Today #44 |
| claudish-to-english | https://github.com/gvzdv/claudish-to-english | Monthly #10, Today #45 |
| MangoDisk | https://github.com/harry0703/mangodisk | Monthly #10, Today #46 |
| nanobot | https://github.com/hkuds/nanobot | Monthly #4, Monthly #5 |
| kage | https://github.com/mengto/kage | Monthly #10, Today #44 |
| threeui | https://github.com/mengto/threeui | Monthly #10, Today #46 |
| scroll-craft | https://github.com/nateherkai/scroll-craft | Monthly #10, Today #46 |
| open-design | https://github.com/nexu-io/open-design | Monthly #6, Monthly #7 |
| hallmark | https://github.com/nutlope/hallmark | Monthly #7, Today #56 |
| PRAXIST | https://github.com/sapientinc/praxist | Monthly #10, Today #47 |
| phone-harness | https://github.com/shawnpana/phone-harness | Monthly #10, Today #44 |
| anatomy | https://github.com/thebuggeddev/anatomy | Monthly #10, Today #43 |
| crm | https://github.com/trycompai/crm | Monthly #10, Today #43 |
| fx | https://github.com/vercel-labs/fx | Monthly #10, Today #46 |
| terminal-code | https://github.com/zenbu-labs/terminal-code | Monthly #10, Today #46 |
| zsvirt | https://github.com/zsvirt/zsvirt | Monthly #10, Today #45 |

Nota: 17 das 20 sobreposições com `episodes-43-63.json` são do Monthly #10 (ago/2026)
contra Today #43–#47 — esperado: a recapitulação de agosto reúne projetos apresentados
nos episódios diários de agosto. A outra sobreposição é `hallmark` (Monthly #7 × Today #56).

## Itens 'A verificar'

**81 projetos marcados com `"verify": true`** no JSON final. A maioria são nomes
deturpados pela transcrição automática (o `name` já está confirmado pela descrição) ou
números de benchmark/afirmações do autor do vídeo, que não foram verificados de forma
independente. Nenhum deles teve dado inventado: o resumo usa só o que o trecho permite afirmar.

### Monthly #1 — 5 itens

- **#2 DeepSeek-OCR**: Compressão de tokens visuais 10x menor que tokens de texto é afirmação do narrador/autor; confirmar no README.
- **#3 TOON**: Redução de 30% a 60% nos tokens é afirmação do autor; confirmar no README.
- **#6 NeuTTS Air**: Especificações (backbone 0.5B, clonagem com 3 s de áudio, janela de 248 tokens) são do autor; confirmar no README.
- **#12 PokeeResearchOSS**: Resultados 'state-of-the-art' em benchmarks (HLE, Gaia, BrowseComp) são do autor; confirmar no README.
- **#15 Paper2Video**: Afirmação de ser o primeiro dataset/sistema do tipo é do autor; confirmar no README.

### Monthly #2 — 5 itens

- **#5 Supertonic**: Geração até 167x mais rápida que o tempo real e 66M de parâmetros são afirmações do autor; confirmar no README.
- **#10 Z-Image**: Qualidade comparável a modelos 10x maiores é afirmação do autor; confirmar no README.
- **#19 TONL**: Redução de 50% a 60% vs JSON é afirmação do autor; confirmar no README.
- **#21 ESPectre**: Trecho da transcrição garbado/truncado; confirmar funcionamento e integrações no README.
- **#24 FLUX.2**: Precisão 'state-of-the-art' e funcionamento sem fine-tuning são afirmações do autor; confirmar no README.

### Monthly #3 — 11 itens

- **#1 witr**: nome falado como 'wit' na transcrição (ASR)
- **#2 ml-sharp**: números de desempenho do autor (menos de 1 s; mais de 100 fps)
- **#5 MicroQuickJS**: números do autor (10 KB de RAM; ~100 KB de ROM)
- **#7 sqlit**: nome falado como 'Sequelite' na transcrição (ASR)
- **#10 Quotio**: nome falado como 'Quoshio' na transcrição (ASR)
- **#11 textarea**: nome falado como 'textaria.my' na transcrição (ASR)
- **#12 tinypdf**: números do autor (3,3 KB; quase 70 vezes menor que o jsPDF)
- **#17 NitroGen**: afirmação do autor sobre 'o maior conjunto de dados' de gameplay
- **#19 TurboDiffusion**: números do autor (100 a 200 vezes mais rápido; 5 s em menos de 2 s)
- **#22 TRELLIS.2**: nome falado como 'trellis.two' e termo 'O Voxel' garbado na transcrição (ASR); número de parâmetros do autor (4 bilhões)
- **#23 TuxMate**: números do autor (150 aplicações; 15 categorias)

### Monthly #4 — 25 itens

- **#1 Everything Claude Code**: número de estrelas informado pelo autor (quase 40 mil)
- **#2 Planning with Files**: afirmação sobre aquisição de US$ 2 bi pela Meta e termo 'clawed code skill' garbado na transcrição (ASR)
- **#3 agent-browser**: número do autor (93% menos contexto); 'Vercel' falado como 'Versel' e 'daemon' como 'demon' (ASR)
- **#5 kreuzberg**: nome falado como 'Cudsburg' na transcrição (ASR)
- **#6 json-render**: 'Vercel' falado como 'Versel' na transcrição (ASR)
- **#7 Ralph**: termos garbados na transcrição ('clawed', 'agents.mmd') (ASR)
- **#8 City Map Poster Generator**: números do autor (300 dpi; 17 temas)
- **#9 OpenWork**: nome do bot falado como 'Obapenbot' na transcrição (ASR)
- **#10 copilot-sdk**: 'Copilot' falado como 'Copaot' na transcrição (ASR)
- **#11 mapcn**: repetição do Monthly #3; 'MapLibre' falado como 'Maple Liberg' e 'tooltips' como 'tool tips' (ASR)
- **#12 Qwen3-TTS**: trecho garbado ('3se secondond'); latência de 97 ms informada pelo autor; '11 Labs' refere-se a ElevenLabs
- **#13 1Code**: 'GUI' falado como 'guey' na transcrição (ASR)
- **#14 Antigravity Awesome Skills**: número de skills informado pelo autor (631+)
- **#15 Engram**: trecho garbado ('instant 01 access') na transcrição (ASR)
- **#16 moltworker**: nome falado como 'molt worker'; tempo de cold start (1 a 2 min) informado pelo autor
- **#18 beautiful-mermaid**: 'ASCII art' falado como 'asy art' na transcrição (ASR)
- **#19 zerobrew**: números do autor (5x na primeira instalação; até 20x nas repetições)
- **#21 nanobot**: números de linhas informados pelo autor (4 mil vs 430 mil)
- **#25 skills**: trecho final truncado e vaza para o projeto seguinte ('Chart GPU just threw your')
- **#26 ChartGPU**: trecho começa no meio da frase — início pertence ao projeto anterior (#25)
- **#27 HeartMuLa**: nome falado como 'Hartmoola' na transcrição (ASR)
- **#30 DeepSeek-OCR 2**: trecho garbado ('par with their first OCR model'); afirmação de paridade/precisão é do autor
- **#31 taws**: trecho inicial garbado ('To brings AWS'); números do autor (94 tipos de recursos; 60 serviços)
- **#32 LingBot-World**: nome falado como 'Lingbot World'; 16 fps em tempo real é afirmação do autor
- **#33 Trellis**: 'Zustand' falado como 'Zuston' e 'linter' como 'llinter' (ASR)

### Monthly #5 — 7 itens

- **#1 nanobot**: número '99% menor que o OpenClaw' é afirmação do narrador; confirmar no README
- **#3 zeroclaw**: afirmação de origem em pesquisadores de Harvard/MIT e números de desempenho (menos de 5 MB de RAM, cold start de 10 ms) são do narrador; confirmar no README
- **#5 openfang**: '16 camadas de segurança e 40 adaptadores de canais' são números do narrador; confirmar no README
- **#8 vinext**: 'até 4x mais rápido' é resultado de benchmark inicial citado pelo narrador; confirmar no README
- **#12 IronClaw**: afirmação de que 'impede fisicamente prompt injection' é forte e precisa de confirmação no README
- **#14 pinchtab**: 'cerca de 800 tokens por página em vez de 10 mil' é número do narrador; confirmar no README
- **#22 claudes-c-compiler**: números (16 instâncias do Claude Opus, US$ 20 mil em créditos) e a afirmação de que compila o kernel Linux e o Doom são do narrador; confirmar no README

### Monthly #6 — 6 itens

- **#2 caveman**: redução de 'até 75%' no consumo de tokens é número do narrador; confirmar no README
- **#4 graphify**: trecho garbado ('Lightning-fast T pass...') e número '71 vezes menos tokens por consulta' duvidoso; confirmar no README
- **#9 emdash**: afirmação de que 'elimina completamente' as vulnerabilidades de PHP do WordPress é forte e precisa de confirmação no README
- **#12 obscura**: números de desempenho (menos de 80 ms de inicialização, 30 MB de RAM por página) são do narrador; confirmar no README
- **#21 CubeSandbox**: números (cold start abaixo de 60 ms, menos de 5 MB por sandbox, mais de 2.000 agentes simultâneos) são do narrador; confirmar no README
- **#24 autoagent**: afirmação de liderança no leaderboard Spreadsheet Bench é do narrador; confirmar no README

### Monthly #7 — 6 itens

- **#11 9arm-skills**: Transcrição truncada no meio da frase e vazando para o projeto seguinte (3DCellForge).
- **#12 3DCellForge**: Início da transcrição pertence ao projeto anterior (9arm-skills).
- **#17 deepclaude**: Trecho garbado/truncado na transcrição ('makes you Deep Claude swaps the engine...').
- **#26 forkd**: Tempo de 101 ms é afirmação do autor, sem medição independente.
- **#27 HRM-Text**: Pontuações 82,2 (DROP) e 81,9 (ARC Challenge) são números do autor.
- **#32 smallcode**: Nome do benchmark garbado na transcrição ('sub UE bench'); resumo omite o nome do benchmark.

### Monthly #8 — 7 itens

- **#1 ponytail**: Percentuais (54% menos código, 20% menos custo, 27% mais rápido) são do benchmark dos mantenedores.
- **#8 DeepSpec**: Transcrição truncada e vazando para o projeto seguinte (eve).
- **#9 eve**: Início da transcrição pertence ao projeto anterior (DeepSpec).
- **#13 nub**: Números de benchmark (15 ms vs 400 ms do PNPM) são do autor.
- **#17 JoyAI-Echo**: Aceleração de 7,5x é afirmação da equipe.
- **#21 testsprite-cli**: Nome falado garbado na transcrição ('Test Sprite Keeley').
- **#31 cnfast**: Números de benchmark (3,8x, 113.291 grupos) são dos mantenedores.

### Monthly #9 — 5 itens

- **#11 AgentENV**: números de desempenho (retomada < 50 ms) são dos mantenedores, não verificados de forma independente
- **#12 scriptc**: números de desempenho (inicialização ~2 ms, binários 170–200 KB) são dos mantenedores
- **#13 esp32-ai**: números (9,5 tokens/s) e preço (US$ 8) são do mantenedor; projeto descrito como experimento de arquitetura
- **#18 turbo-fieldfare**: números de desempenho (2 GB, 5,1–6,3 tokens/s) e versão do modelo são do mantenedor/transcrição
- **#24 local-llm**: custo (US$ 40 mil) e comparação com o Claude Opus são afirmações do autor, não verificadas

### Monthly #10 — 4 itens

- **#5 kimi-k3-in-c**: números de desempenho (8,24 GB de pico, 26,5 s por token, 1,7 TB) são dos mantenedores
- **#17 fx**: tamanho do binário garbado na transcrição ('7.8 byte'); não afirmado
- **#26 JoyAI-Video-Edit**: números de desempenho (30,19 fps a 720×1280) são da equipe
- **#29 moli**: números de desempenho (73 MB vs 7.773 MB; 34,85 ms vs 169,37 ms) são da equipe

## Ressalvas de método

- As descrições dos episódios #8, #9 e #10 trazem o aviso (em inglês) de que o conteúdo
  foi criado com assistência de IA e pode conter imprecisões — vale o mesmo cuidado dos
  episódios #43–#63 com números e afirmações de desempenho citadas no vídeo.
- Transcrição automática ruidosa em todos os episódios: nomes falados deturpados (ex.:
  #1 TOON ouvido como "tune", #2 mgrep como "M. Grep", #4 kreuzberg como "Cudsburg",
  #9 skills de Jakub Krehel ouvido como "Jacob Crail", #10 kage como "Koji"); os nomes
  do JSON são os da descrição. Casos registrados por episódio em `_issues` nos arquivos
  `monthly<N>-summaries.json` (e, no JSON final, como `verify_note`).
- Vazamento entre trechos consecutivos da transcrição (fatiamento por timestamp): #1
  nanochat→DeepSeek-OCR, #2 FLUX.2→Valdi, #4 skills→ChartGPU, #5 automaton→Excalidraw MCP,
  #7 9arm-skills→3DCellForge, #8 DeepSpec→eve. Resumido só a parte pertencente a cada projeto.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do vídeo, da
  transcrição oficial e da descrição do YouTube.
- Verificação final por script: nome/timestamp/URL de cada projeto conferidos contra a
  descrição bruta; nenhum campo null; todas as URLs presentes na descrição (ou resolvidas
  dos links curtos do #2).
