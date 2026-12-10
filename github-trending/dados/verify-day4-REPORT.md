# Verificação por README — Dia 4 da ingestão (Self-Hosted #1–#3, #21 + Weekly #38–#44)

Data da verificação: 2026-12-09. Arquivo: `data/episodes-selfhosted-1-3-21-weekly-38-44.json`.
Método: README baixado via conector GitHub (`get_file_contents`), SHA do commit registrado no selo.
'Verificado' significa: a afirmação consta no README do projeto, com os números e o método do autor — não é reprodução independente de benchmark.

## Contagens

- Itens 'A verificar' no dia 4: **173**
- Verificados (selo aplicado, sem alteração no resumo): **137**
- Corrigidos (resumo e/ou URL corrigidos pelo README, selo aplicado): **14**
- Não resolvidos (mantidos 'A verificar'): **22**

## Correções aplicadas (14)

### GoatCounter (10 Self-Hosted Google Analytics Alternatives You Should Try)
- Resumo — antes: “Também é super leve: o script de rastreamento adiciona menos de 1 KB ao site, uma das menores pegadas da lista.”
- Resumo — depois: “Também é super leve: o script de rastreamento adiciona cerca de 3,5 KB ao site, segundo o README, uma das menores pegadas da lista.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 64a5809e1dca2193420847ff7181cb5c9d039738): correção: o README diz 'adds just ~3.5K of extra data to your site', e não menos de 1 KB como afirmava o vídeo; resumo corrigido para cerca de 3,5 KB. Nome GoatCounter e descrição geral confirmados.

### dd (GitHub Trending Weekly #38: tabfm, lift, firstmate, dd, openwiki, ds.css, gitfut, tine, OpenTag)
- URL atualizada para o canônico: `https://github.com/husklet/husklet`
- Resumo — antes: “O dd elimina a VM: ele executa contêineres como processos comuns do macOS, com um JIT atuando como kernel Linux em espaço de usuário. Ele fala a API do Docker Engine, então os comandos Docker funcionam normalmente. Para imagens x86, o autor afirma velocidade até 26 vezes maior que a da VM.”
- Resumo — depois: “O Husklet (apresentado no vídeo como dd) elimina a VM: ele executa contêineres Linux leves traduzindo as chamadas de sistema para o host, em vez de iniciar um kernel convidado. Ele expõe uma API compatível com o Docker, então os comandos Docker funcionam normalmente. O projeto está em estágio inicial, focado em workspaces Linux isolados e reproduzíveis.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 974b934a27626d7cf58ef572c38cdb051ad5f852): renomeado: o repositório agora se apresenta como Husklet (mesmo README, SHA 974b934a2762, também em husklet/husklet; URL atualizada para o canônico). A ideia central (contêineres sem VM, chamadas de sistema traduzidas para o host, API compatível com Docker) consta no README; o '26x mais rápido' para imagens x86 não consta no README atual e foi removido do resumo.

### cc-simplerouter (GitHub Trending Weekly #38: tabfm, lift, firstmate, dd, openwiki, ds.css, gitfut, tine, OpenTag)
- Resumo — antes: “O Claude Code só fala com os modelos da Anthropic, então testar outro modelo costuma exigir editar arquivos de configuração ou subir um proxy local. O cc-simplerouter elimina isso: basta iniciar, colar a chave do OpenRouter uma vez e escolher qualquer modelo com chamada de ferramentas numa lista filtrável e pesquisável. Ele não toca no login da assinatura existente do Claude Code, e fixar um provedor de inferência específico sobe um pequeno proxy local só para aquela sessão.”
- Resumo — depois: “O Codex CLI só fala com os modelos da OpenAI, então testar outro modelo costuma exigir editar arquivos de configuração ou subir um proxy local. O cc-simplerouter elimina isso: basta iniciar, colar a chave do OpenRouter uma vez e escolher qualquer modelo com chamada de ferramentas numa lista filtrável e pesquisável. Ele não toca no login da assinatura existente do Codex, e fixar um provedor de inferência específico sobe um pequeno proxy local só para aquela sessão. As versões antigas v0.1.x miravam o Claude Code; o README atual é para o Codex CLI.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit d6cb6e61875f7abfecd3be6ce9cd1bc00a6755a1): correção: o README atual é 'simplerouter for Codex CLI' — lança o Codex CLI com OpenRouter e outros provedores; 'The older v0.1.x releases target Claude Code'. Resumo corrigido de Claude Code para Codex CLI.

### jlens-qwen36 (GitHub Trending Weekly #39: tau, shepherd, openscience, Subtext, boring-computers, riddle, pon)
- Resumo — antes: “Depurador visual local para o Qwen3 627B no Apple Silicon, criado para mostrar quais tokens aparecem dentro do modelo antes da resposta final.”
- Resumo — depois: “Depurador visual local para o Qwen3.6-27B no Apple Silicon, criado para mostrar quais tokens aparecem dentro do modelo antes da resposta final.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 350312d2bc403630fe418724e59c70040d62a517): correção: o README diz 'A visual debugger for a local Qwen3.6-27B (4-bit) on Apple Silicon / MLX' — não Qwen3 627B; resumo corrigido para Qwen3.6-27B.

### finding-unknowns-skills (GitHub Trending Weekly #39: tau, shepherd, openscience, Subtext, boring-computers, riddle, pon)
- Resumo — antes: “O pacote traz oito skills para revisões de pontos cegos, empacotamento de pitch e um quiz de merge antes de publicar algo que não se entende de fato.”
- Resumo — depois: “O pacote traz doze skills destiladas de ensaios públicos, mais duas extensões do mantenedor, para revisões de pontos cegos, empacotamento de pitch e um quiz de merge antes de publicar algo que não se entende de fato.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 03d2525357288f117a5c56e8e47e61b59784e80b): correção: o README diz 'Twelve skills distilled, with attribution, from public essays by Thariq Shihipar, plus two maintainer-designed extensions' — não oito skills; resumo corrigido para doze skills mais duas extensões.

### deja-vu (GitHub Trending Weekly #40: clawk, clodex-ide, neverclick, grok-build, Krbn, domain-sdk, Flawless)
- Resumo — antes: “O mantenedor registra busca morna de 7 a 9 milissegundos sobre gigabytes de dados.”
- Resumo — depois: “O mantenedor registra busca de 0,7 a 0,8 milissegundo em processo sobre gigabytes de dados.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit ec41c67327dffc7064a528071137513dec0dca04): correção: o README diz '0.7–0.8 ms in-process' (e '0.7 ms lookup'), e não 7 a 9 milissegundos; resumo corrigido para 0,7 a 0,8 milissegundo.

### turbo-fieldfare (GitHub Trending Weekly #41: canvas-ui, openworker, thinking-orbs, no-ai-slop, sticker-forge, justif)
- Resumo — antes: “O autor mediu cerca de cinco tokens por segundo em um MacBook Air M2 de 8 GB.”
- Resumo — depois: “O autor mediu de 5,5 a 6,8 tokens por segundo em um MacBook Air M2 de 8 GB.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 90aee64b6d91c93e8d8fef2a979d713c5748e9b0): correção: o README mede '5.5–6.8 tok/s on an 8 GB M2 MacBook Air' (e 14.3 GB para o modelo Gemma 4 26B); resumo corrigido de 'cerca de cinco' para 'de 5,5 a 6,8' tokens por segundo.

### netherite (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat)
- Resumo — antes: “O netherite é uma reimplementação do zero, em C e CUDA, do Minecraft 1.11.2, conferida contra o cliente Java real bit a bit, com aprendizado por reforço em lote via CUDA por cima.”
- Resumo — depois: “O netherite é uma reimplementação do zero, em C e CUDA, do Minecraft 1.7.10, conferida contra o cliente Java real bit a bit, com aprendizado por reforço em lote via CUDA por cima.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 0b3809beb636a8ee3200f64e6550932b86d90a9c): correção: o README diz 'Minecraft 1.7.10 rewritten in C and CUDA, exact against the real Java client' — não 1.11.2; resumo corrigido para 1.7.10.

### TurboVLA (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat)
- Resumo — antes: “No Libero, os pesquisadores relatam 97,7% de sucesso médio com um modelo de 0,2 bilhão de parâmetros, latência de 31,2 ms e 0,9 GB de VRAM em uma RTX 4090.”
- Resumo — depois: “No Libero, os pesquisadores relatam 97,6% de sucesso médio com um modelo de 0,2 bilhão de parâmetros, latência de 31,2 ms e 0,9 GiB de VRAM em uma RTX 4090.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit d679f8a6c6e66111be929a8957a5f184176f65d2): correção: o README diz 'TurboVLA achieves 97.6% average success with only 0.2B parameters, 31.2ms inference latency, and 0.9GiB inference VRAM on a consumer-grade RTX 4090' — 97,6%, não 97,7%; resumo corrigido.

### TrueDeck (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat)
- Resumo — antes: “OpenCode, Codex, Claude, Gemini ou Cursor em painéis divididos, alternância entre abas e restauração de todo o workspace depois.”
- Resumo — depois: “Grok, Codex, Claude, Gemini ou Cursor em painéis divididos, alternância entre abas e restauração de todo o workspace depois.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 3c766d2ab7c8e77651692f3858d8e22ea1b52e7e): correção: o README lista 'Grok, Codex, Cursor, Claude, Gemini, and more' — não OpenCode; 'OpenGrok' ouvido na transcrição era Grok. Resumo corrigido.

### optim-plans (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat)
- Resumo — antes: “O trabalho aprovado roda a partir de um manifesto imutável em uma work tree dedicada do Git, com validação somente leitura e checkpoints antes da integração.”
- Resumo — depois: “Na versão atual (0.3.0), o plano aceito volta para a sessão atual do agente para implementação — não há manifesto separado, worktree dedicada, verificação, retry loop, checkpoints nem portão final.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 0ba7046b0baa015c683fe4c77b66b82a20f79516): correção: o README diz que a versão 0.3.0 'removes the separate controll...' e que 'There is no separate manifest, run worktree, delegated implementation role, verification role, retry loop, checkpoint lifecycle, or terminal finish gate in 0.3.0' — o resumo descrevia o comportamento antigo; corrigido para o atual.

### shitty (GitHub Trending Weekly #43: Cloudflare Computer, waku-agent, querysplat, findphone, Soup, morphicons)
- Resumo — antes: “— sem sixel e sem texto bidirecional, como o README declara abertamente.”
- Resumo — depois: “— sem texto bidirecional, como o README declara abertamente (sixel é suportado).”
- Selo: Verificado em 2026-12-09 no README do repositório (commit a2265f6a8ab2ea0af50e6ef094a8c3ffb2af8e81): correção: 'Vulcan' era mesmo Vulkan e 'zedity' era Zutty ('hard fork and complete rewrite of Zutty'); mas o README lista 'Sixel inline images' como suportado e diz apenas que não há layout de texto bidirecional — o resumo errava ao dizer 'sem sixel'; corrigido.

### Falco (GitHub Trending Weekly #43: Cloudflare Computer, waku-agent, querysplat, findphone, Soup, morphicons)
- Resumo — antes: “O Falco é um motor de navegador com cerca de 36 mil linhas de Rust, sem nada emprestado do Chromium ou do Gecko, até um codificador PNG escrito à mão e sua própria VM de JavaScript com interpretador de bytecode e JIT.”
- Resumo — depois: “O Falco é um motor de navegador com cerca de 73 mil linhas de Rust, sem nada emprestado do Chromium ou do Gecko, até um codificador PNG escrito à mão e sua própria VM de JavaScript com interpretador de bytecode e JIT.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 8e86aff3bf9aa42f09de0d1c544f94826dbf2ff9): correção: o README diz 'Falco is a real browser engine in roughly 73,000 lines of Rust' — não 36 mil; resumo corrigido para cerca de 73 mil linhas.

### LinearAbiltyCastingThreeJS (GitHub Trending Weekly #44: git-knife, ante, Waku, loomfeed, omasnap, roomform, partmode, Dalaran)
- Resumo — antes: “São cinco disparos de habilidade armados com uma tecla, mirados com uma seta no chão que gira sob o mouse e disparados com um clique.”
- Resumo — depois: “São seis habilidades armadas com uma tecla, miradas com uma seta no chão que gira sob o mouse e disparadas com um clique.”
- Selo: Verificado em 2026-12-09 no README do repositório (commit 93422a36c68d3450baae5b2e07fc44a92d4fcd49): correção: o README diz 'Six abilities and two ways to aim them. Four are line casts' — são seis habilidades, não cinco; resumo corrigido. 'Elemental Sandbox' confirmado como título do README.

## Itens não resolvidos — mantidos 'A verificar' (22)

- **BillionMail** (16 Self-Hosted Projects on GitHub: Bytebot, airi, Rybbit, BillionMail, HeadlessX, HomeHub, Dockpeek): README não menciona SPF, DKIM ou DMARC (verificado em 2026-12-09); 'Demark' = DMARC segue sem confirmação no README. Nome BillionMail e descrição geral confirmados.
- **HeadlessX** (16 Self-Hosted Projects on GitHub: Bytebot, airi, Rybbit, BillionMail, HeadlessX, HomeHub, Dockpeek): Playwright confirmado no README; 'n8n' e 'respostas em menos de um segundo' não constam no README (verificado em 2026-12-09).
- **SurfSense** (16 Self-Hosted Projects on GitHub: Bytebot, airi, Rybbit, BillionMail, HeadlessX, HomeHub, Dockpeek): README confirma a geração de podcast (áudio com transcrição, voz na própria máquina), mas não o tempo de 'menos de 20 segundos' (verificado em 2026-12-09).
- **Matomo** (10 Self-Hosted Google Analytics Alternatives You Should Try): Matomo (formerly Piwik) e Matomo Cloud confirmados no README; 'cerca de 22 KB maior' não consta no README (verificado em 2026-12-09).
- **Plausible** (10 Self-Hosted Google Analytics Alternatives You Should Try): README confirma a descrição geral (leve, sem cookies, Elixir + ClickHouse, cloud gerenciado), mas não traz o número 'menos de 1 KB' para o script (verificado em 2026-12-09).
- **Openpanel** (10 Self-Hosted Google Analytics Alternatives You Should Try): Mixpanel confirmado no README ('combines the power of Mixpanel with the ease of Plausible'); 'first and last seen dates' não consta no README (verificado em 2026-12-09).
- **Ackee** (10 Self-Hosted Google Analytics Alternatives You Should Try): Nome Ackee e descrição confirmados no README (Node.js, auto-hospedado, minimalista); 'menos de meio kilobyte' não consta no README (verificado em 2026-12-09).
- **Databuddy** (10 Self-Hosted Google Analytics Alternatives You Should Try): Repositório https://github.com/databuddy-analytics/databuddy indisponível em 2026-12-09 (404 na API do GitHub e na web); sem README para verificar. Nomes PostgreSQL/Redis/ClickHouse e 'cerca de 630 estrelas em out/2025' seguem sem confirmação.
- **Glance** (25 Self-Hosted Projects on GitHub: RefRef, Vikunja, Swing Music, Domain Watchdog, Glance, BookLore): 'Single <20mb binary' confirmado no README; 'cerca de um segundo' para carregar as páginas não consta no README (verificado em 2026-12-09).
- **MinerU** (25 Self-Hosted Projects on GitHub: RefRef, Vikunja, Swing Music, Domain Watchdog, Glance, BookLore): Nome MinerU e descrição confirmados no README; '109 idiomas' de OCR não consta no README (verificado em 2026-12-09).
- **Amical** (25 Self-Hosted Projects on GitHub: RefRef, Vikunja, Swing Music, Domain Watchdog, Glance, BookLore): 'Três vezes mais rápido que digitar' não consta no README (verificado em 2026-12-09).
- **FitTrackee** (25 Self-Hosted Projects on GitHub: RefRef, Vikunja, Swing Music, Domain Watchdog, Glance, BookLore): Nome FitTrackee confirmado no README; '24 esportes' e 'e-bike' não constam no README (verificado em 2026-12-09).
- **dao-code** (GitHub Trending Weekly #38: tabfm, lift, firstmate, dd, openwiki, ds.css, gitfut, tine, OpenTag): Nome dao-code confirmado no README ('A terminal coding agent built around cost' para DeepSeek V4, prefixo byte-estável no cache); 'um recurso completo custa frações de centavo' não consta como afirmação no README — o README traz os preços do DeepSeek V4 (hit ≈ US$ 0,003625/1M tokens, ~1/120 do miss) (verificado em 2026-12-09).
- **openscience** (GitHub Trending Weekly #39: tau, shepherd, openscience, Subtext, boring-computers, riddle, pon): UniProt e arXiv confirmados no README ('connectors to databases such as ChEMBL, UniProt, PubMed and arXiv'); 'mais de 290 habilidades' e 'cerca de 30 bases' não constam no README — o README diz apenas 'Hundreds of bundled skills' (verificado em 2026-12-09).
- **flow** (GitHub Trending Weekly #39: tau, shepherd, openscience, Subtext, boring-computers, riddle, pon): Ondas em braile confirmadas no README ('Braille waveform rendering at 2x4 dots per cell'); '30 quadros por segundo' não consta no README (verificado em 2026-12-09).
- **esp32-ai** (GitHub Trending Weekly #41: canvas-ui, openworker, thinking-orbs, no-ai-slop, sticker-forge, justif): Tabela de 25 milhões de linhas na flash e ~450 bytes por token confirmados no README ('25M of them in a flash lookup table', 'about 450 B' por token); '260 mil parâmetros' do modelo anterior não consta no README (verificado em 2026-12-09).
- **ratel** (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat): O README atual descreve o Ratel como plataforma de observabilidade para agentes ('See what your AI agent gets wrong, and what to change', com traces, catálogo de ferramentas e leituras de qualidade) e não menciona ocultação de ferramentas, busca BM25 nem redução de ~80% de tokens (verificado em 2026-12-09). O resumo descreve outro comportamento — a verificar se o projeto mudou de foco após o vídeo.
- **Audio8_TTS** (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat): Modelo de 0,6 bilhão de parâmetros e 11 idiomas (Preview) confirmados no README ('0.6B family', '11 languages supported in Preview'); o codec neural de 44,1 kHz não consta no README (verificado em 2026-12-09).
- **hwatu** (GitHub Trending Weekly #42: nimbus, xy, persona, drawesome, letsseal, camelAI, OpenSlides, numbat): Nome hwatu e descrição confirmados no README (navegador headless WebKit para agentes, via CLI e MCP); 'checagens de cerca de 35 ms' não consta no README (verificado em 2026-12-09).
- **diri** (GitHub Trending Weekly #43: Cloudflare Computer, waku-agent, querysplat, findphone, Soup, morphicons): Nome diri confirmado no README; 'Sessions that outlive the app' e 'holder process' por terminal confirmados, mas o README não descreve um 'daemon Swift' dono dos PTYs nem o helper segurando o mestre do PTY — a arquitetura de processos do resumo não consta no README (verificado em 2026-12-09).
- **anti-slop** (GitHub Trending Weekly #44: git-knife, ante, Waku, loomfeed, omasnap, roomform, partmode, Dalaran): Nome anti-slop e direção via DESIGN.md confirmados no README; '38 verificações' não consta no README (verificado em 2026-12-09).
- **pyroclear** (GitHub Trending Weekly #44: git-knife, ante, Waku, loomfeed, omasnap, roomform, partmode, Dalaran): Nome pyroclear e descrição confirmados no README (Rust, sem dependências de runtime, restaura o cursor após interrupções); 'mais de 300 paletas' não consta no README (verificado em 2026-12-09).

## Observações

- **Renomeados com URL atualizada para o canônico:** `dd` → `husklet/husklet` (mesmo README, SHA 974b934a2762); `bw24` → `avifenesh/memra` (o repositório antigo dá 404; o novo nome foi confirmado na documentação do autor); `boring-computers` → `boringcomputers/nehemiah` (mesmo README, SHA 02b5341eef80).
- **Databuddy** (`databuddy-analytics/databuddy`): repositório indisponível em 2026-12-09 (404 na API do GitHub e na web); sem README para verificar.
- **ratel** (`ratel-ai/ratel`): o README atual descreve uma plataforma de observabilidade para agentes, sem mencionar ocultação de ferramentas, BM25 ou redução de ~80% de tokens — o resumo descreve outro comportamento; a verificar se o projeto mudou de foco após o vídeo.
- **RealReplicaBench**: o README informa que o projeto foi renomeado para Commerce Agent Bench (URL mantida, pois o repositório é o mesmo).
- **Hemmelig**: repositório arquivado, conforme o próprio README ('This repository is archived') — registrado no selo.
- READMEs baixados em `data/work/verify-day4/<owner>__<repo>.md` (170 arquivos, incluindo `avifenesh__memra.md`); manifesto com SHAs em `data/work/verify-day4/manifest.json`.
- 7 downloads falharam na primeira passada por erro transitório do conector e foram recuperados na segunda passada; nenhum resultado foi inventado.
