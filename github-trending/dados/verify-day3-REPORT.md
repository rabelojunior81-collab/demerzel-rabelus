# Verificação dos itens "A verificar" — Dia 3 da ingestão (Self-Hosted #4–#13)

**Data da verificação:** 2026-12-09
**Arquivo verificado:** `~/workspace/github-trending-wiki/data/episodes-selfhosted-4-13.json`
**Método:** leitura do README de cada repositório via GitHub connector (`get_file_contents`), no modelo do Weekly #63. "Verificado" significa que a afirmação consta no README do projeto, com os números e o método do autor indicados — não é reprodução independente de benchmark.
**READMEs baixados:** `~/workspace/github-trending-wiki/data/work/verify-day3/<owner>__<repo>.md` (160 de 163 repos únicos; índice com SHAs em `readme-index.json`; dossiê de evidências em `verify-day3-DOSSIER.md`; checagens dirigidas em `verify-day3-CHECKS.txt` e `verify-day3-CHECKS2.txt`; scripts em `verify-day3-download.py`, `verify-day3-retry.py`, `verify-day3-dossier.py`, `verify-day3-checks.py`, `verify-day3-checks2.py`, `verify-day3-apply.py`; backup pré-verificação em `verify-day3/episodes-selfhosted-4-13.json.bak-pre-verify`).

## Contagens

| Resultado | Itens |
|---|---:|
| Total de itens com `verify: true` | 172 |
| **Verificados (selo aplicado, sem alteração no resumo)** | **133** |
| **Divergentes (resumo corrigido conforme o README + selo)** | **31** |
| **Não resolvidos (mantêm `verify: true`)** | **8** |
| Itens com selo/nota de verificação no JSON | 164 |

## Correções aplicadas (31 itens divergentes)

| Item | Correção |
|---|---|
| SH#4 n10 MediaManager | Removidos Prowlarr, Jackett e Jellyfin (não constam no README); resumo reescrito como sucessor moderno da pilha *arr, com TVDB/TMDB e OAuth/OIDC. |
| SH#4 n18 Posterizarr | Removido Lidarr (não consta no README); Radarr (webhooks nativos) e Tautulli confirmados. |
| SH#4 n24 TimeTracker | "Mais de 130 recursos em 13 categorias" → "mais de 140 recursos em 14 categorias" (docs/FEATURES_COMPLETE.md, linkado no README: "140+ Features across 14 major categories"; o README diz "All 130+ features"). |
| SH#5 n23 Rockbox Zig | "20 codecs" → "mais de 20 codecs" (README: "20+ codecs", gapless playback; o projeto se apresenta como "Rockbox Daemon"). |
| SH#5 n26 Secluso | Removidos OpenMLS e Rust (não constam no README); mantidos câmera cifrada na origem, decifragem só no celular e setup em 5 minutos no Raspberry Pi. |
| SH#5 n27 Melodee | Resumo reescrito conforme o README atual: nova arquitetura consolidada, APIs nativas e Docker Compose; .NET 10, Blazor, OpenSubsonic e Raspberry Pi não constam neste README. Ressalva registrada: 1.0.0 é base de engenharia ainda sem qualificação para produção; a implementação C# estabelecida continua em melodee-net. |
| SH#6 n1 Lidify | Projeto hoje se apresenta como **Kima** (servidor de música com motor de vibe por som/sensação/gênero via CLAP, importação de playlists e downloads via Lidarr/Soulseek); resumo reescrito — a descrição antiga (músicas curtidas no Spotify → Lidarr monitorar o artista) não corresponde ao README atual. |
| SH#6 n23 vito | Removidos Nginx e setups com vários servidores (não constam no README); mantidos gestão de servidores e deploy de apps PHP, MySQL/MariaDB, firewall, SSL Let's Encrypt, filas, SSH e cron. |
| SH#6 n31 job-ops | Removidos quadro kanban de arrastar candidaturas e análises de taxa de sucesso (não constam no README); resumo reescrito como assistente de busca em 10+ quadros de vagas com reescrita de CV, pontuação de compatibilidade e verificação de visto. |
| SH#7 n16 Safebucket | Removidos AWS S3, Google Cloud Storage e MinIO (não constam no README); mantidos infraestrutura plugável, URLs pré-assinadas, SSO via qualquer provedor OIDC e RBAC. |
| SH#7 n20 Doppelganger | Projeto hoje se apresenta como **Figranium Browsers** (editor visual de tarefas sobre Playwright, por agendamento ou API, com revisão de capturas e gravações); removidos rotação de proxy HTTP/SOCKS, troca automática de IP e importação de listas de proxies (não constam no README). |
| SH#7 n23 nutalert | "Mais de 80 serviços via Apprise" → "dezenas de destinos" (README: "dozens of notification destinations", com Discord, Slack, Telegram, e-mail e outros via Apprise). |
| SH#7 n28 NeatMail | Resumo reescrito: assistente de IA para Gmail/Outlook que rastreia promessas com prazos, arquiva em marcador "Follow up" e redige follow-ups, com classificação por OpenAI e webhooks Pub/Sub. Removidos as categorias predefinidas e o limite de 95% de confiança (não constam no README). |
| SH#8 n3 MiniStack | "20 serviços AWS" → "mais de 60 serviços AWS" (README: "60+ AWS services emulated on a single port (4566)"); 30 MB de RAM e < 2 s confirmados. |
| SH#8 n16 Rudel | Projeto hoje se apresenta como **Opaline** (app local para sessões de Claude Code, Codex e Gemini, com pilha local embutida em ClickHouse e Postgres); resumo reescrito. |
| SH#8 n23 malhaus | Resumo reescrito por completo: **plataforma de triagem estática de malware com LLMs** (radare2, strings, FLOSS, objdump, pefile, oletools, binwalk, exiftool, Ghidra opcional). O resumo anterior (rastreador de anime e mangá) estava errado. |
| SH#9 n4 Stirling Image | Projeto hoje se apresenta como **SnapOtter** ("a free, self-hosted toolbox for images, videos, audio, and PDFs", "200+ tools"); "mais de 30 ferramentas" → "mais de 200 ferramentas". Removidos remoção de fundo com IA, upscale Real-ESRGAN, OCR PaddleOCR e seam carving (não constam no README). |
| SH#9 n6 paper-console | "16 módulos" → "18 módulos" (lista do README: News API, RSS, Weather, Email, Sudoku, Maze, Adventure, Astronomy, Calendar, Webhook, Print Endpoint, QR Code, Text/Note, Quotes, Journal Prompt, History, System Monitor, Word of the Day); 8 canais confirmados. |
| SH#9 n22 Conduit | Removido o modo de chamada de voz com CallKit nativo do iOS (não consta no README); mantidos cliente nativo iOS/Android para Open WebUI, streaming via WebSocket, Mermaid e LaTeX. |
| SH#9 n25 scrumboy | Removido "único binário Go estático" (não consta no README); mantidos Kanban, sprints, story points, Docker e integração MCP com Claude Code/Cursor. |
| SH#9 n29 Feishin | Removido o visualizador de áudio estilo MilkDrop (não consta no README); mantidos reescrita do Sonixd, backends MPV/web, letras sincronizadas e scrobbling. |
| SH#10 n8 tududi | Removida a integração com Telegram para capturar ideias e receber resumo diário (não consta no README); mantidos hierarquia, tarefas recorrentes, CalDAV e SSO. |
| SH#10 n15 selfsync | Removida a criptografia Nigori do Chromium (não consta no README); mantidos servidor próprio de sincronização do Chrome/Edge com banco SQLite em um só arquivo. |
| SH#10 n34 familiar | "25 ferramentas" → "27 ferramentas" (README: "27 tools for search, playback, metadata correction, and playlist creation"). |
| SH#11 n22 Stash | "Pipeline de 8 etapas" → "pipeline de 9 etapas" (README: "A 9-stage consolidation pipeline..."). |
| SH#11 n25 BugPin | "Menos de um minuto" → "menos de cinco minutos" (README: "Get BugPin up and running in under 5 minutes"). |
| SH#11 n27 EDDI | "12 provedores" → "19 provedores" (README: "any of 19 model providers"); conformidade registrada como guias de implantação (guides, not certifications), não como certificação. |
| SH#11 n28 wakit | Projeto renomeado para **OpenBSP**; `github_url` atualizada para o canônico `https://github.com/matiasbattocchia/open-bsp-api` (README confirmado no novo repo, mesmo SHA). Removido o protocolo A2A do resumo (não consta no README); mantidos Chat Completions, servidor MCP e plugin de Claude Code. |
| SH#12 n1 tududi | Removidas a comparação com Todoist e Things e o enquadramento sobre gamificação/ansiedade (não constam no README); resumo reescrito com a hierarquia, tarefas recorrentes, CalDAV, SSO e compartilhamento de projetos. |
| SH#12 n10 homarr | "Mais de 20.000 ícones" → "mais de 11 mil ícones" (README: "Icon picker with over 11K icons"); 40+ integrações confirmadas pela lista do README (95 links de integração). |
| SH#13 n20 lingarr | Removida a integração com Sonarr e Radarr (não consta no README); mantidos DeepL/Google e LLM local via Ollama. |

## Itens não resolvidos (8 — mantêm `verify: true`)

| Item | Motivo |
|---|---|
| SH#6 n4 omni-tools | "Mais de 80 ferramentas" não consta no README (só "a variety of online tools" e imagem Docker de 28 MB). |
| SH#6 n18 secrux | Repositório indisponível (404; a organização SecurityCrux não tem mais repositórios públicos). |
| SH#7 n2 Checkmate | "100 MB de RAM" e "mais de mil monitores" não constam no README (o restante — uptime, SSL, Docker, alertas, status pages — confirmado). |
| SH#7 n6 outline | README apenas introdutório; os recursos específicos (edição em tempo real, slash commands, Postgres/Redis/S3) não constam no README. |
| SH#7 n24 FaveSwitch | Repositório indisponível (404; o possível sucessor favarr também retorna 404). |
| SH#9 n11 postiz-app | "Mais de 28 canais" e WordPress não constam no README (exibe 14 redes sociais). |
| SH#9 n24 AgentsMesh | Repositório removido do GitHub (404 sem redirecionamento; remoção por volta de 2026-10-29). |
| SH#11 n16 AiSOC | "16 integrações" e redução de ruído "de 50 para 1" não constam no README (Kafka, triagem automatizada e fila de risco confirmados). |

## Renomeações de projeto detectadas no README (nome do JSON mantido; explicado no selo)

- **Lidify → Kima** (SH#6 n1, repo `chevron7locked/lidify`)
- **Doppelganger → Figranium Browsers** (SH#7 n20, repo `mnemosyne-artificial-intelligence/doppelganger`)
- **Rudel → Opaline** (SH#8 n16, repo `obsessiondb/rudel`)
- **Stirling Image → SnapOtter** (SH#9 n4, repo `stirling-image/stirling-image`)
- **wakit → OpenBSP** (SH#11 n28, repo renomeado para `matiasbattocchia/open-bsp-api`; URL atualizada no JSON)

## Observações

- **Repos indisponíveis (3):** `agentsmesh/agentsmesh`, `ponzischeme89/faveswitch` (o possível sucessor `favarr` também 404) e `securitycrux/secrux` — todos 404 na API do GitHub em 2026-12-09.
- **README com nome de arquivo fora do padrão:** `lingarr-translate/lingarr` usa `Readme.MD` (resolvido; SHA `16148878f8d4`); `homarr-labs/homarr` tem o README em `docs/README.md` (SHA `cb8352e74cb8`).
- **Rate limit:** dois 429 transitórios durante o download (future-agi, secrux) foram resolvidos na retomada; secrux revelou-se 404 de fato.
- **Verificações numéricas confirmadas no README (amostra):** LittleLink 100+ estilos de botões; RomM 400+ plataformas; TimeTracker 130+ (docs: 140+/14 categorias); Calibre-Web 27 formatos; pyre-code 68 problemas; unsloth 2× mais rápido com 70% menos VRAM; Kokoro-82M; Apprise 209 serviços na tabela do README; homarr 95 integrações listadas; paper-console 18 módulos / 8 canais; familiar 27 ferramentas; Stash pipeline de 9 etapas; EDDI 19 provedores; BugPin < 5 minutos; MiniStack 60+ serviços AWS, ~30 MB de RAM, < 2 s.
- **Nenhum dado foi inventado.** Tudo o que o README não resolveu ficou "A verificar".
