# Matriz Rabelus — notas de método e casos limítrofes

Fonte: 64 episódios, 1.913 projetos únicos varridos (ver "Merge dos novos lotes" abaixo).
Arquivo da matriz: `matrix-rabelus.json` (594 projetos relevantes, 751 marcações prancha-projeto).

Base original: `episodes-43-63.json` (21 episódios Today #43 a #63, 732 aparições / 728 únicos, 109 relevantes). As seções "Método", "Achados gerais", "Casos limítrofes", "O que foi excluído como ambíguo" e "Exclusões notáveis" descrevem essa base. O merge de 2026-12-10 acrescentou 485 relevantes dos lotes Monthly #1–#13, Self-Hosted #1–#21, Weekly #38–#44 e #63, e Today #64 — ver seção própria ao final.

## Método

- Varredura completa dos 732 projetos, em 4 lotes por episódio (A: #43–47, B: #48–52, C: #53–57, D: #58–63), cada lote classificado por um agente e depois fundido por script com validação automática contra a fonte (nome, URL e timestamp conferidos; nenhuma divergência, nenhum duplicado).
- Classificação SOMENTE pelo `summary_pt` e pelo nome do projeto. Nenhum caso exigiu conferência de README: os resumos foram suficientes para decidir; os ambíguos foram resolvidos como exclusão com nota, não por checagem externa.
- Níveis de utilidade: Alta = cobre conceito central da prancha e é usável na prática ou no estudo; Média = complementa ou aprofunda um conceito; Baixa = tangencial, só toca o tema. Um projeto pode cobrir várias pranchas, cada uma com nível e justificativa próprios.
- Rigor aplicado: não forçar relevância. Editor de código genérico só entra se tiver relação real com Git/GitHub/CI; skill de agente só entra se tocar em Git, GitHub, CI/CD, Docker, rede ou hospedagem; virtualização genérica não conta como VPS; sandbox não conta como Docker; menção incidental a Git não conta.
- Top picks por prancha (até 5, utilidade Alta): prioridade para projetos que cobrem várias pranchas; na prancha 05, um representante por subtema (VPN, tailnet, SSH). Na base, a prancha 06 não tinha nenhum Alta — ver achado abaixo (o merge de 2026-12-10 trouxe os 5 primeiros Alta da 06).

## Achados gerais

- 109 de 732 projetos (14,9%) têm relação com pelo menos uma prancha; 623 foram excluídos.
- Cobertura por prancha: 06 VPS/auto-hospedagem 39 · 01 Git 27 · 02 GitHub 27 · 05 SSH/Tailscale 17 · 03 CI/CD 13 · 04 Docker 13.
- Utilidade: Alta 26 · Média 59 · Baixa 51 (136 marcações). 25 projetos cobrem 2 ou mais pranchas; pullboard (#54) cobre 3 (01, 02, 03) e runner-up (#58) cobre 3 (03, 04, 05).
- Prancha 06 é a mais coberta e a mais rasa: 39 coberturas, 19 Média e 20 Baixa, zero Alta. Muitos projetos auto-hospedáveis, mas nenhum cobre os conceitos centrais de VPS (KVM, recursos do plano, hPanel, backup vs snapshot) com profundidade. Melhores: zsvirt (VMs e snapshots), openanalytics, the-burrow, HyScribe e pipod — todos Média.
- Prancha 03 é a mais escassa: só 3 Alta (jactionlint, runner-up, mobile-agent-testers) e 13 coberturas no total. Prancha 04 também só tem 3 Alta (pipod, kiri, registreasy).
- Pranchas 01 e 02 são as mais bem servidas em Alta: 7 cada.

## Casos limítrofes (57 notas, por lote)

### Lote A (episódios #43–47) — 15 notas

- ratchet (#43): excluído — o hook pós-ferramenta é de agente de código, não hook do Git nem check do GitHub.
- syncular (#43): excluído — o 'log de commits' é de sincronização de banco de dados, não de controle de versão Git.
- Cloudflare OS (#44): excluído — dá uma cópia privada por usuário, mas rodar fora da Cloudflare ainda não é possível; não é auto-hospedagem.
- auteur (#44): excluído — o bloqueio de envio por verificações executáveis é QA de design, não checks de CI/CD do GitHub.
- jc-rs (#44): excluído — o binário estático para containers mínimos e a menção a CI são incidentais; não é ferramenta de Docker nem de CI.
- Cambium (#44): excluído — governa corpora dentro de um repositório, mas não usa conceitos de Git, GitHub ou CI.
- ttfx (#45): excluído — usa CI no próprio desenvolvimento para comparar frames; não é ferramenta de CI/CD.
- Graft (#45): excluído — mapa do repositório por análise de código (tree-sitter), sem usar conceitos de Git ou GitHub.
- fullstack-agent (#46): excluído — 'clonar' aparece só como passo de instalação; não aplica conceitos de Git.
- confetti (#47): excluído — apenas destaca sintaxe de arquivos de config SSH e hosts; não ensina nem usa SSH.
- headroom (#43): incluído com ressalva — utilidade Baixa na prancha 03, pois builds e deploys são secundários frente ao foco em cotas de IA.
- sol-advisor (#43): incluído com ressalva — utilidade Baixa na prancha 02, pois a verificação de diff e a aprovação são de subagentes, não de pull request no GitHub.
- Hermes3D (#46): incluído com ressalva — utilidade Baixa na prancha 02, pois só visualiza revisões de PR relatadas por um gateway.
- inkstone (#43) e crm (#43): incluídos com ressalva — utilidade Baixa na prancha 06, pois a auto-hospedagem é real mas não é numa VPS Hostinger.
- rakazo (#45): incluído com ressalva — utilidade Baixa na prancha 06, pois o 'computador Linux próprio' do bot pode rodar em vários lugares, não necessariamente numa VPS.

### Lote B (episódios #48–52) — 16 notas

- keslr_connect (#48) excluído: identidade de rede via OpenID Connect, não é rede privada WireGuard nem SSH da prancha 05.
- try-omarchy-windows (#48) e omacvm (#52) incluídos com utilidade Baixa na prancha 06: são virtualização local, não VPS na Hostinger, mas ilustram o conceito de máquina virtual.
- rune (#49) excluído: IDE genérica sem menção a Git, GitHub ou CI.
- cargo-pretty (#50) excluído: dashboard local de build do Cargo, sem pipeline de GitHub Actions.
- jev-review (#50) tem duas entradas: a de devagrawal09 (n=15) foi excluída por ser um prompt genérico de revisão sem diff ou PR; a de NiazMorshed2007 (n=27) foi incluída com Baixa na prancha 02 porque envia um diff focado para revisão.
- lead (#50) excluído: a menção a CI é incidental, o projeto é um índice de teste para busca textual no Postgres.
- abide (#50) e perch (#50) excluídos: verificações locais de código sem vínculo com GitHub Actions, checks ou pull request.
- jev-search (#50) excluído: auto-hospedagem aparece só como requisito de chaves, não é o tema do projeto.
- flux (#51) excluído: pareamento por rede local entre desktop e celular, sem VPN, WireGuard ou SSH.
- keel (#51) excluído: inspeciona mudanças de agentes sem menção a diff, Git ou pull request.
- kharcha (#52) excluído: o backup criptografado é do registro do aplicativo no celular, não backup/snapshot de VPS da prancha 06.
- ResolveHQ (#49) excluído: help desk que roda na infraestrutura da Cloudflare, hospedagem serverless e não VPS nem Docker.
- Comma (#52) excluído: observa repositórios, mas sem operações de Git, pull request ou deploy.
- omnibin (#51) excluído: gerência de comandos Nix via cache, não registry Docker nem imagem/contêiner.
- whirl (#52) e jevbox (#52) incluídos com utilidade Baixa na prancha 06: a auto-hospedagem é recurso secundário, não o tema central dos projetos.
- Choruz (#48) e life-recorder (#49) incluídos com utilidade Baixa na prancha 05: SSH e VPN aparecem como recurso secundário, não como tema central.

### Lote C (episódios #53–57) — 14 notas

- Incluído com ressalva — armada (#54): usa contêineres Cloudflare e snapshot de ambiente, mas não Docker; por isso só prancha 04 com utilidade Baixa.
- Incluído com ressalva — swiftvm (#54): VMs, templates e snapshots são análogos aos conceitos de KVM e snapshot da prancha 06, mas rodam em macOS e não numa VPS; por isso só prancha 06 com utilidade Baixa.
- Incluído com ressalva — SPACE (#55): sandboxes a partir de templates lembram imagem e contêiner, mas são microVMs Firecracker e não Docker; por isso só prancha 04 com utilidade Baixa.
- Incluído com ressalva — minilytics (#56): é auto-hospedado, mas roda em Cloudflare Workers/D1 e não numa VPS; por isso só prancha 06 com utilidade Baixa.
- Incluído com ressalva — openidea (#56): o Git aparece apenas como recurso integrado da IDE, sem aprofundar os conceitos; por isso só prancha 01 com utilidade Baixa.
- Incluído com ressalva — pinrail (#57): a revisão é de diffs de agente, sem menção a Git, PR ou CI; por isso prancha 02 Média e prancha 01 Baixa.
- Excluído como ambíguo — box (#53): sandbox de agentes com isolamento de SO e política de comandos, mas sem Dockerfile, imagem, registry ou Compose; não é Docker.
- Excluído como ambíguo — photo-frame-dashboard (#53): faz backup de firmware de porta-retratos, mas backup de firmware não é backup/snapshot de VPS da prancha 06.
- Excluído como ambíguo — freellmapi (#54): expõe um endpoint local de API, mas é experimentação pessoal sem servidor, VPS ou auto-hospedagem estruturada.
- Excluído como ambíguo — ElyOffice (#55): menciona 'apps de Markdown e Git' apenas de passagem, sem relação funcional com os conceitos das pranchas.
- Excluído como ambíguo — TwinDesk (#55 e #57): acesso remoto entre dois PCs por WebRTC em rede local, sem SSH, VPN, Tailscale ou WireGuard.
- Excluído como ambíguo — rederive (#56): usa o histórico de commits apenas como fonte de contexto para perguntas, sem trabalhar os conceitos de Git.
- Excluído como ambíguo — unbloat-android-tv (#56): faz backup de apps e configurações da TV antes da limpeza, mas não é backup/snapshot de VPS.
- Excluído como ambíguo — couch-tv (#57): usa uma ponte Python num PC sempre ligado, mas a auto-hospedagem é incidental ao controle da TV, não o tema do projeto.

### Lote D (episódios #58–63) — 12 notas

- terminal-mac (ep58) excluído: dá a agentes um desktop macOS isolado como VM, mas não é VPS, Docker nem acesso remoto — virtualização genérica sem relação com as pranchas.
- wrapvm (ep59) excluído: cria uma VM por diretório de projeto para agentes, sem relação com VPS Hostinger, Docker ou SSH.
- agent-desktop-fleet (ep62) excluído: roda desktops Linux isolados como VMs na própria máquina para agentes, sem Docker nem VPS.
- signet (ep61) excluído: controla versões aprovadas de agentes e skills com snapshots e assinaturas, mas o resumo não menciona Git ou GitHub — controle de versão genérico, não Git.
- vsrustium (ep63) excluído: editor de código genérico reconstruído em Rust, sem Git embutido mencionado no resumo — diferente de Winc (ep58), que tem diff, staging, blame e grafo de commits.
- swarm (ep62) incluído com ressalva, Baixa na 05: é mensagens P2P criptografadas entre dispositivos, não WireGuard, Tailscale ou SSH — só toca a ideia de rede privada.
- mcpfs (ep63) incluído com ressalva, Baixa na 06: a única relação é a exposição do mount a VMs via VirtioFS, não hospedagem em VPS.
- gitmanual (ep59) incluído com ressalva, Baixa na 02: só lê repositórios do GitHub para gerar guias de instalação, sem PR, issue ou revisão.
- RecompLauncher (ep61) incluído com ressalva, Baixa na 02: usa releases do GitHub como canal de distribuição, sem colaboração ou revisão.
- nixorium (ep63) incluído com ressalva, Baixa na 06: gerencia PCs Linux de um laboratório, não uma VPS — só toca a administração de máquinas próprias.
- frp-ban (ep59) incluído: Média na 05 pela detecção de força bruta em SSH e Baixa na 06 pelo servidor central auto-hospedado.
- claude-ready (ep63) incluído com Baixa na 01 e na 02: audita e prepara um repositório, mas não aplica conceitos centrais de Git ou de colaboração no GitHub.

## O que foi excluído como ambíguo (resumo)

- Menção incidental a Git/GitHub sem função relacionada (ex.: ElyOffice #55, signet #59).
- Virtualização local ou genérica sem VPS/Docker (ex.: terminal-mac, wrapvm, agent-desktop-fleet, omacvm e try-omarchy-windows entraram só com Baixa na 06).
- Sandbox sem relação com Docker (ex.: box #53).
- Acesso remoto sem SSH/VPN (ex.: TwinDesk #55 e #57).
- Checagens locais sem GitHub Actions (ex.: abide, perch #48).
- Rede local sem VPN/SSH (ex.: flux #48).
- Backup de aplicativo, não de VPS (ex.: kharcha #48).
- Identidade OIDC, não rede privada (ex.: keslr_connect #48).
- Editor genérico sem Git embutido (ex.: vsrustium #63, ao contrário de Winc).
- Projetos com resumo truncado ou garbado, classificados só pelo que estava seguro no resumo.

## Merge dos novos lotes (2026-12-10)

### Escopo e contabilidade da varredura

- Episódios varridos: 64 no total — Today #43–#63 (21, base), Monthly #1–#10 (10), Monthly #11–#13 + Self-Hosted #14–#20 (10), Self-Hosted #4–#13 (10), Self-Hosted #1–#3 e #21 + Weekly #38–#44 (11), Weekly #63 (1) e Today #64 (1).
- Projetos únicos varridos: 1.913. Contagem por lote (aparições → novos únicos): Today #43–#63: 732 → 728 (4 repetições internas: SCM, atticus-mac, tv-detox, TwinDesk); Monthly #1–#10: 315 → 292; Monthly #11–#13 + SH #14–#20: 336 → 275; SH #4–#13: 320 → 271; SH #1–#3, #21 + Weekly #38–#44: 321 → 278; Weekly #63: 35 → 34 (1 repetição: 'ari', já nos 732); Today #64: 35 → 35. Soma: 728 + 292 + 275 + 271 + 278 + 34 + 35 = 1.913.
- Atenção: o episódio 63 existe em duas séries diferentes — Today #63 (base original) e Weekly #63 (lote novo) — com 35 projetos cada e zero sobreposição. O mesmo vale para 43 e 44 (Today na base, Weekly no lote novo). Por isso as entradas novas carregam o campo `series` (`Monthly`, `Self-Hosted`, `Weekly`, `Today`); o número do episódio sozinho é ambíguo entre séries. As 109 entradas originais foram mantidas byte a byte, sem o campo (todas Today #43–#63).
- Resultado do merge: 594 relevantes de 1.913 (31,1%); 751 marcações; 147 multi-board; cobertura por prancha: 06 VPS/auto-hospedagem 455 · 04 Docker 103 · 01 Git 69 · 02 GitHub 51 · 05 SSH/Tailscale 49 · 03 CI/CD 24. Utilidade: Alta 59 · Média 320 · Baixa 372.

### Método do merge

- Mesmo método da base: classificação somente pelo `summary_pt` e pelo nome do projeto, mesmo rigor (não forçar relevância), mesmos níveis de utilidade.
- Recebidas 515 entradas relevantes nos 4 arquivos de classificação (27 + 145 + 255 + 88); após deduplicação, 485 entraram no arquivo.
- Deduplicação por URL normalizada do GitHub (owner/repo em minúsculas, sem barra final, sem `.git`). Nenhuma URL nova coincide com as 109 originais (conferido).
- Critério de desempate entre duplicados: manter a entrada com boards/justificativa mais completos; se equivalentes, manter a primeira na ordem dos arquivos (Monthly #1–#10, Monthly #11–#13 + SH #14–#20, SH #4–#13, SH #1–#3 + #21 + Weekly #38–#44 + #63 + Today #64).
- Top picks recompostos com a mesma regra da base (até 5 por prancha, só Alta, prioridade a multi-board; prancha 05 com um representante por subtema — VPN, tailnet, SSH). Mudanças: prancha 01 — entram walgit e git-bug, saem global-law e drydock; prancha 02 — entra OpenReview (3 pranchas), sai farol; prancha 04 — entram sencho, Dockhand e compose-lint, sai kiri; prancha 05 — entram Termix (termix-ssh/termix), Pangolin, warpgate e Octelium, ficam só tailnet-do dos originais; prancha 06 — os 5 Alta estreiam no top 5. Prancha 03 sem mudanças (continua com os mesmos 3 Alta).
- Ordem das entradas no arquivo: as 109 originais primeiro, na ordem original; depois as 485 novas, na ordem dos arquivos de classificação. `cross_board`: os 25 originais verbatim, seguidos dos 122 novos (3+ pranchas primeiro, depois 2, na ordem de entrada).

### Deduplicação: 30 URLs removidas

- Total de duplicados entre os 4 arquivos novos: 30 (cada URL aparecia exatamente duas vezes; nenhum arquivo tinha duplicado interno). Correção ao briefing da tarefa: entre SH #4–#13 e Monthly #11–#13 + SH #14–#20 são 18 sobreposições, não 26 — Karakeep, citado como exemplo, aparece só em SH #4–#13 (`karakeep-app/karakeep`). As outras 12 sobreposições são entre os demais pares de arquivos.
- 18 entre SH #4–#13 e Monthly #11–#13 + SH #14–#20 (mantida → descartada): tududi (SH #10, 06 Média → SH #15, 06 Baixa); Docmost (SH #9, 06 Média → SH #14, 06 Baixa); DVinyl (SH #7, 06 Média → SH #16, 06 Baixa); Open Archiver (SH #4, 06 Média → SH #18, 06 Baixa); RomM (SH #5, 06 Média → SH #17, 06 Baixa); Safebucket (SH #7, 06 Média → SH #17, 06 Baixa); Alexandrie (SH #5, 06 Média → SH #15, 06 Baixa); ignis (SH #12, 06 Média → SH #15, 06 Baixa); Airpipe (SH #13, 05 Média → SH #15, 05 Baixa); Jabali (SH #11, 06 Alta + 04 Baixa → SH #14, só 06 Alta); slskd (SH #11, 06 Média + 04 Baixa → SH #14, só 06 Baixa); agentic-inbox (SH #16 → SH #9, equivalentes); nylon (SH #15 → SH #13, equivalentes, ambas 05 Alta); jcorp-nomad (SH #14 → SH #10, equivalentes); homelab (SH #17, 06 Média + 02 Baixa → SH #13, 06 Média + 03 Baixa; mantida a justificativa mais rica da 06); kandev (SH #15, 4 pranchas → SH #11, 2 pranchas); sencho (SH #14, 04 Alta → SH #13, 04 Média); Termix termix-ssh (SH #20 → SH #12, equivalentes, 3 pranchas).
- 2 entre Monthly #1–#10 e Monthly #11–#13 + SH #14–20: NoteDiscovery (SH #17 → Monthly #2, equivalentes); dashbeam (SH #20, nome atual → Monthly #2, que trazia o nome antigo 'alt-sendme').
- 7 entre SH #4–#13 e SH #1–#3 + #21 + Weekly #38–#44 + #63 + Today #64: Dispatcharr (SH #4, 06 Média → SH #1, 06 Baixa); zerobyte (SH #21, cita "backup vs snapshot" → SH #4); omni-tools (SH #1, cita imagem Docker 28 MB → SH #6); Aurral (SH #21 → SH #6, cuja justificativa ressalva não afirmar a hospedagem); Swetrix (SH #2, cita Docker Compose → SH #13); soulbeet (SH #21 → SH #9); kyoo (SH #10, 06 Média + 04 Baixa → SH #21, só 06 Baixa).
- 3 entre Monthly #11–#13 + SH #14–20 e SH #1–#3 + #21 + Weekly #38–#44 + #63 + Today #64: kept (SH #18 → SH #21, equivalentes); talivia (SH #17 → Weekly #42, equivalentes); compose-lint (SH #16, 04 Alta + 03 Média → SH #21, só 04 Média).

### Timestamps nulos do SH #11

- As 31 entradas do SH #11 no arquivo de SH #4–#13 têm `timestamp: null` na fonte. Mantidos como null — nenhum timestamp foi inventado.
- Das 31, 30 entraram no arquivo merged (Janitorr, Trailarr, Prismarr, Signal, slskd, arkon, docmd, helloesp, AudioMuse-AI, Refearnapp, Future-AGI, fireshare, Initiative, AiSOC, tuliprox, Binderly, Torii, CAAL, Stonks, Stash, oPodSync, Twenty, BugPin, Omni, wakit, LubeLogger, Jabali, LitePay, Telepage, Questarr). A 31ª é Kandev, descartada na deduplicação em favor da entrada de SH #15 (que tem timestamp 05:53).
- Atenção para o rebuild do artefato: o campo `timestamp` aceita null; a interface deve tratar null como "sem timestamp" e não como "00:00".

### Homônimos (URLs diferentes, entradas separadas)

- Lidify: `chevron7locked/lidify` (SH #6, 06 Média + 04 Baixa) e `thewicklowwolf/lidify` (SH #10, 06 Baixa + 04 Baixa) — projetos diferentes com o mesmo nome.
- Termix: `termix-ssh/termix` (SH #20, 05 Alta + 04 Média + 06 Baixa; top pick da prancha 05) e `lukegus/termix` (SH #1, 05 Alta + 06 Baixa) — projetos diferentes com o mesmo nome.

### Correção aplicada no merge

- laranode (SH #19): a justificativa do worker afirmava ser a "Primeira Alta da prancha 06", o que é falso no corpus fundido — Sidekick (SH #5) e Fractera (SH #16) são Alta na 06 e anteriores. A frase foi removida da justificativa; o restante foi mantido verbatim. Nenhum outro dado de worker foi alterado.

### Novos achados

- Prancha 06 tem enfim Alta: 5 projetos — Sidekick (SH #5, o primeiro Alta da prancha), vito, Jabali, Fractera e laranode. A prancha segue a mais coberta (455) e deixa de ser a mais rasa: agora tem 5 Alta, 223 Média e 227 Baixa.
- Prancha 04 salta de 13 para 103 coberturas e de 3 para 11 Alta (sencho, Dockhand, compose-lint, dockge, arcane, Dockpeek, dd, gvx somam-se a pipod, kiri e registreasy).
- Prancha 05 salta de 6 para 19 Alta (nylon, wardnet, warpgate, webssh, Termix ×2, Pangolin, XPipe, Octelium, newt, terminator-desktop, Gluetun, tailremote).
- Prancha 03 continua a mais escassa: 24 coberturas e os mesmos 3 Alta; nenhum projeto novo de CI/CD chegou a Alta.
- Prancha 01: 12 Alta (5 novos: walgit, git-ai, git-bug, claude-code-merge-queue, git-knife). Prancha 02: 9 Alta (2 novos: OpenReview, Finn-loop).
- Cobertura geral sobe de 14,9% (109/732) para 31,1% (594/1.913) — o salto reflete a natureza dos lotes novos (sobretudo Self-Hosted, dominado por projetos auto-hospedáveis da prancha 06).

## Exclusões notáveis por lote (além das notas acima)

- Lote A: ratchet, syncular, Cloudflare OS, auteur, jc-rs, Cambium, ttfx, Graft, fullstack-agent, confetti.
- Lote B: os dois `jev-review` do #50 — só o de NiazMorshed2007 entrou (envia diff focado).
- Lote C: box (#53, sandbox ≠ Docker), TwinDesk (#55 e #57), ElyOffice (#55).
- Lote D: terminal-mac, wrapvm, agent-desktop-fleet, signet, vsrustium.
## Atualização 48h (2026-12-12)

- Escopo: os 31 episódios ainda fora da matriz — Weekly #45–#54 (dia 5, 10/dez), Weekly #55–#62 + Today #1–#2 (dia 6, 11/dez), Weekly #64 (12/dez) e Today #3–#12 (dia 7, 12/dez). O Weekly #45–#54 entrou na Wikipedia na tarde de 10/dez, depois do merge da manhã, e ficou fora da janela estrita de 48h; foi incluído agora para a matriz não ficar com lacuna permanente.
- Projetos novos únicos varridos: 834 (312 + 282 + 35 + 205, deduplicados por URL normalizada contra os 1.913 já varridos e entre si). Classificação em 6 lotes pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 128 relevantes novos, 179 marcações. Matriz agora: 95 episódios varridos, 2.747 projetos únicos, 722 relevantes (26,3%), 930 marcações (Alta 81 · Média 393 · Baixa 456), 190 multi-board. Cobertura por prancha: 06 VPS/auto-hospedagem 513 · 04 Docker 120 · 01 Git 113 · 02 GitHub 75 · 05 SSH/Tailscale 70 · 03 CI/CD 39.
- Novas Alta (22 marcações): 01 dgit, mergeon, git-rewrite-commits, Furgit; 02 factory, pr-lens, open-code-review, devbox; 03 Pipedash (a 4ª Alta da prancha mais escassa); 04 kern, BlockGate, DockrTUI, DockTail; 05 Tailtab, motty, headless, canvi, DockTail; 06 AgentVerse-OS, shipyard, panel, Stormkit.
- Top picks: prancha 02 — entram factory e devbox (3 pranchas), saem oss-pr-reviewer e tstack; prancha 03 — Pipedash entra como 4º top pick; prancha 06 — entram panel, AgentVerse-OS e Stormkit (3 pranchas), saem Jabali, Fractera e laranode; pranchas 01, 04 e 05 mantêm o top 5 (notas atualizadas com as Alta fora por limite).
- 86 notas limítrofes dos 6 lotes registradas na execução (exclusões por menção incidental, sandbox ≠ Docker, virtualização genérica ≠ VPS, auto-hospedagem não afirmada no resumo).

## Atualização 48h (2026-12-14)

- Escopo: os 20 episódios ainda fora da matriz — Today #13–#22 (dia 8, 13/dez) e Today #23–#32 (dia 9, 14/dez). Base levantada às 16:00 -03, após o fim das rotinas anteriores do dia (Today 09:30, saúde do canal 11:00, Omarchy 13:00 e ingestão 13:30 concluídas; verificação 48h não roda hoje, próxima em 15/dez; nenhum cartão de aprovação pendente).
- Contabilidade: 634 aparições nos 20 episódios; 582 projetos únicos novos (51 repetições com episódios já varridos e 1 repetição interna), deduplicados por URL normalizada contra os 2.747 já varridos. Classificação em 5 lotes pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 88 relevantes novos, 115 marcações, 24 multi-board, 494 excluídos sem relação segura e 0 "a classificar" (todos os resumos permitiram decidir relevância ou exclusão). Matriz agora completa: 115 de 115 episódios varridos, 3.329 projetos únicos, 810 relevantes (24,3%), 1.045 marcações (Alta 104 · Média 434 · Baixa 507), 214 multi-board. Cobertura por prancha: 06 VPS/auto-hospedagem 544 · 01 Git 140 · 04 Docker 137 · 02 GitHub 91 · 05 SSH/Tailscale 83 · 03 CI/CD 50.
- Novas Alta (23 marcações): 01 git-wt, critique, Parallel Code, gitas, deff, Overstory, diffity, Coasts, revdiff; 02 gh-issue-sync, tuicr, GitHub Agentic Workflows; 03 GitHub Agentic Workflows e actrun (a prancha mais escassa passa de 4 para 6 Alta); 04 learn-docker-and-k8s, HolyClaude, dockerfile-roast; 05 BackApp, doom-coding, Tailsnitch, TailVNC; 06 BackApp e vpskit.
- Top picks: mantidos nas pranchas 01, 02, 04, 05 e 06 (notas atualizadas com as Alta fora por limite); prancha 03 ganha o 5º top pick, actrun (Today #27), com GitHub Agentic Workflows Alta fora por limite. O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- 77 notas limítrofes dos 5 lotes registradas na execução (exclusões por acesso remoto sem SSH/VPN, sandbox ≠ Docker, virtualização genérica ≠ VPS, aplicativo local puro fora da 06, auto-hospedagem não afirmada no resumo, menção incidental a Git/CI/backup).

## Atualização 48h (2026-12-16)

- Escopo: os 11 episódios ainda fora da matriz — Today #33–#42 (dia 10 da ingestão, 15/dez) e Today #65 (15/dez). Base levantada às 15:59 -03, após o fim das rotinas anteriores do dia (Today 09:30 sem episódio novo, saúde do canal 11:00 e Omarchy 13:00 concluídas; verificação 48h não roda hoje, próxima em 17/dez; nenhum cartão de aprovação pendente).
- Contabilidade: 384 aparições nos 11 episódios; 342 projetos únicos novos (41 repetições com episódios já varridos e 1 repetição interna, loopkit), deduplicados por URL normalizada contra os 3.329 já varridos. Classificação em 6 lotes pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 49 relevantes novos, 64 marcações, 14 multi-board, 293 excluídos sem relação segura e 0 "a classificar" (todos os resumos permitiram decidir relevância ou exclusão). Matriz agora completa: 126 de 126 episódios varridos, 3.671 projetos únicos, 859 relevantes (23,4%), 1.109 marcações (Alta 113 · Média 458 · Baixa 538), 228 multi-board. Cobertura por prancha: 06 VPS/auto-hospedagem 562 · 01 Git 156 · 04 Docker 146 · 02 GitHub 98 · 05 SSH/Tailscale 90 · 03 CI/CD 57.
- Novas Alta (9 marcações): 01 git-commands-cheatsheet, Git-Identity-Manager, rift, contextvc, git-mq; 03 garnix-ci; 04 sandboxd, dory; 05 GooseRelayVPN. Nenhuma Alta nova nas pranchas 02 e 06.
- Top picks: mantidos nas 6 pranchas (notas atualizadas com as Alta fora por limite). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- 86 notas limítrofes dos 6 lotes registradas na execução (exclusões por acesso remoto sem SSH/VPN, sandbox ≠ Docker, virtualização genérica ≠ VPS, aplicativo local puro fora da 06, auto-hospedagem não afirmada no resumo, menção incidental a Git/CI/backup).

## Atualização 48h (2026-12-18)

- Escopo: o único episódio ainda fora da matriz — Weekly #65 (18/dez, ingerido hoje pela saúde do canal). Base levantada às 16:05 -03, após o fim das rotinas anteriores do dia (Today 09:30, saúde do canal 11:00 e Omarchy 13:00 concluídas; verificação 48h fora de paridade, rodou em 17/dez; nenhum cartão de aprovação pendente).
- Contabilidade: 35 aparições no Weekly #65; 34 projetos únicos novos (1 repetição: nanolize, Today #64 → Weekly #65), deduplicados por URL normalizada contra os 3.671 já varridos. Classificação pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 3 relevantes novos, 3 marcações, todas Baixa — omega (04, implantação via Docker só como empacotamento), openwaka (06, equipe pode hospedar a própria cópia) e SakanaCode (05, uso via SSH como modo de acesso secundário); 31 excluídos sem relação segura e 0 "a classificar" (todos os resumos permitiram decidir relevância ou exclusão). Matriz agora completa: 127 de 127 episódios varridos, 3.705 projetos únicos, 862 relevantes (23,3%), 1.112 marcações (Alta 113 · Média 458 · Baixa 541), 228 multi-board. Cobertura por prancha: 06 VPS/auto-hospedagem 563 · 01 Git 156 · 04 Docker 147 · 02 GitHub 98 · 05 SSH/Tailscale 91 · 03 CI/CD 57.
- Nenhuma Alta nova em nenhuma prancha; top picks mantidos nas 6 pranchas (notas atualizadas). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- Notas limítrofes: infinitary-apps excluído (agentes em "cópias próprias" sem menção a Git/worktree — não inventar); tastelab excluído (servidor local de calibração de design, sem auto-hospedagem estruturada nem PR); rustyard excluído (registro aberto de pacotes Rust, não registry Docker); NoModem excluído (rede móvel/IP via ESP32, sem VPN/SSH); 101-percent-of-astra-6.3, code-proof e headerphant excluídos (revisão/prova/testes locais sem PR, diff ou CI); agentes de desktop e skills genéricas sem relação com as pranchas.

## Atualização 48h (2026-12-22)

- Escopo: o único episódio ainda fora da matriz — Today #66 (21/dez, ingerido hoje pela rotina das 09:30). Base levantada às 16:00 -03, após o fim das rotinas anteriores do dia (Today 09:30 com ingestão do #66, saúde do canal 11:00 e Omarchy 13:00 concluídas; verificação 48h fora de paridade hoje, última em 21/dez; nenhum resíduo em execução).
- Contabilidade: 35 aparições no Today #66; 35 projetos únicos novos (0 repetições — conferido por URL normalizada contra todos os demais arquivos de episódios e contra as entradas da matriz), deduplicados contra os 3.705 já varridos. Classificação pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 2 relevantes novos, 2 marcações, ambas na prancha 06 — opentick (Média, terminal de mercado auto-hospedado em binário único) e grad (Baixa, execução auto-hospedada em Kubernetes como modo de execução da pilha de pós-treinamento); 33 excluídos sem relação segura e 0 "a classificar" (todos os resumos permitiram decidir relevância ou exclusão). Matriz agora completa: 128 de 128 episódios varridos, 3.740 projetos únicos, 864 relevantes (23,1%), 1.114 marcações (Alta 113 · Média 459 · Baixa 542), 228 multi-board. Cobertura por prancha: 06 VPS/auto-hospedagem 565 · 01 Git 156 · 04 Docker 147 · 02 GitHub 98 · 05 SSH/Tailscale 91 · 03 CI/CD 57.
- Nenhuma Alta nova em nenhuma prancha; top picks mantidos nas 6 pranchas (nota da prancha 06 atualizada). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- Notas limítrofes: tern excluído (multiplexador de terminal com sessões persistentes entre dispositivos, sem SSH/VPN no resumo — acesso remoto sem SSH não entra na 05); embody excluído (nuvem de sandbox com máquinas reais/emuladores — sandbox e virtualização genérica não são Docker nem VPS); fcode excluído (harness de agente com journal em SQLite, sem Git/worktree/PR no resumo); rustify excluído (build e conferência locais contra casos, sem GitHub Actions/checks — checagem local não é CI/CD); html-canvas e project-blueprint excluídos (revisão de versões e plano com portões, sem diff, PR ou CI); pretrain-index excluído (API REST e servidor MCP remotos são menção incidental de infraestrutura); halcyon excluído (temas/cards para o Home Assistant, não a auto-hospedagem em si); voz/controle de desktop (OpenUltron, open-voice-cursor, benson, opendive, openhoot, notchling) sem SSH/VPN — fora da 05.

## Atualização 48h (2026-12-28)

- Escopo: o único episódio ainda fora da matriz — Today #67 (publicado 27/dez; ingerido como #66-2 e renumerado para #67 por decisão do Pai em 28/dez, entrada 208). Base levantada às 16:00 -03, após o fim das rotinas anteriores do dia (Today 09:30, saúde do canal 11:00 com entrada 207, Omarchy 13:00 e a renumeração das 11:29, entrada 208, concluídas; verificação 48h fora de paridade hoje, última em 27/dez).
- Contabilidade: 35 aparições no Today #67; 35 projetos únicos novos (0 repetições — conferido por URL normalizada contra todos os demais episódios), deduplicados contra os 3.775 já varridos. Classificação pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 4 relevantes novos, 5 marcações, 1 multi-board, 31 excluídos sem relação segura e 0 "a classificar". Relevantes: iosmux (05 Média — compilação/teste de apps iOS num Mac conectado por SSH), botstack (02 Baixa — a implantação cria repositório privado no GitHub), madison (06 Média — agente auto-hospedado) e OpenFactory (01 Baixa + 02 Baixa — fusão e revisão por revisor independente, sem PR/GitHub no resumo). Matriz agora completa: 130 de 130 episódios varridos, 3.810 projetos únicos, 870 relevantes (22,8%), 1.124 marcações (Alta 113 · Média 464 · Baixa 547), 231 multi-board. Cobertura por prancha: 01 Git 158 · 02 GitHub 101 · 03 CI/CD 57 · 04 Docker 147 · 05 SSH/Tailscale 94 · 06 VPS 567.
- Nenhuma Alta nova em nenhuma prancha; top picks mantidos nas 6 pranchas (notas atualizadas). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- Notas limítrofes: cli-kit excluído (a menção a CI é incidental — a animação só para em logs/CI; não é ferramenta de CI/CD); alma excluído (aprovação remota de comandos de agentes sem SSH/VPN no resumo — acesso remoto sem SSH não entra na 05); phonebox-dekko excluído (controle remoto por toque sem SSH/VPN — precedente TwinDesk); botstack incluído só na 02 Baixa (a implantação na Vercel é PaaS, não VPS/auto-hospedagem da 06, e Postgres/Redis configurados não são Docker no resumo); inferrex excluído (motor de inferência local puro, sem auto-hospedagem afirmada como serviço — fora da 06); OpenFactory incluído com ressalva nas duas pranchas em Baixa (precedentes sol-advisor e pinrail: revisão/fusão de agentes sem PR explícito).

## Atualização 48h (2026-12-30)

- Escopo: o único episódio ainda fora da matriz — Weekly #67 (publicado 29/dez, ingerido hoje pela rotina das 09:30). Base levantada às 16:00 -03, após o fim das rotinas anteriores do dia (Today 09:30 com a ingestão do Weekly #67, saúde do canal 11:00 e Omarchy 13:00 concluídas; verificação 48h fora de paridade hoje, última em 29/dez).
- Contabilidade: 35 aparições no Weekly #67; 35 projetos únicos novos (0 repetições — conferido por URL normalizada contra todos os demais episódios; o kiri deste episódio, ErikHellman/kiri, é projeto distinto do kiri de libracoder já na matriz), deduplicados contra os 3.810 já varridos. Classificação pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 2 relevantes novos, 2 marcações, 0 multi-board, 33 excluídos sem relação segura e 0 "a classificar". Relevantes: Orbit (05 Alta — SSH persistente, SFTP e tailnet do Tailscale num só aplicativo) e Mirabase (06 Baixa — pode ser auto-hospedado, com a mesma engine e API da nuvem do projeto). Matriz agora completa: 131 de 131 episódios varridos, 3.845 projetos únicos, 872 relevantes (22,7%), 1.126 marcações (Alta 114 · Média 464 · Baixa 548), 231 multi-board. Cobertura por prancha: 01 Git 158 · 02 GitHub 101 · 03 CI/CD 57 · 04 Docker 147 · 05 SSH/Tailscale 95 · 06 VPS 568.
- Top picks: mantidos nas 6 pranchas; na prancha 05, Orbit entra como nova Alta fora por limite (nota atualizada). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- Notas limítrofes: Mirabase incluído só na 06 — os "arquivos versionados" do resumo são versionamento genérico, sem Git mencionado (precedente signet); konyok excluído (motor local de inferência com servidor de API no próprio Mac, sem auto-hospedagem afirmada como serviço — precedente inferrex); DepBisect excluído (bissecção de dependências por testes em ambientes Python limpos, sem CI, Actions ou contêiner no resumo — precedente abide/perch); skylight excluído (status local de builds e testes numa barra, sem pipeline — precedente cargo-pretty); bungee excluído (desfazer de agente de desktop não é snapshot de VPS nem Git); tinydroid e PocketNT excluídos (camada de compatibilidade e kernel em modo de usuário, sem máquina virtual — virtualização genérica não entra na 06 nem na 04); ftlc classificado pelo que o resumo afirma com segurança (compilador de C/C++, sem relação com as pranchas), sem inventar dado a partir do README não coletado.

## Atualização 48h (2027-01-01)

- Escopo: os três episódios ainda fora da matriz — Today #68 (30/dez), Year 2026 (31/dez) e Monthly #14 (01/jan, ingerido pela saúde do canal das 11:00). Base levantada às 16:00 -03, após o fim das rotinas anteriores do dia (Today 09:30, saúde do canal 11:00 com a ingestão do Monthly #14, Omarchy 13:00 concluídas; verificação 48h fora de paridade hoje, última em 31/dez).
- Contabilidade: 105 aparições nos três episódios; 62 projetos únicos novos (43 repetições de episódios já varridos — conferido por URL normalizada contra todos os demais episódios), deduplicados contra os 3.845 já varridos. Classificação pelo mesmo método (só `summary_pt` e nome, mesmo rigor).
- Resultado: 8 relevantes novos, 10 marcações, 2 multi-board, 54 excluídos sem relação segura e 0 "a classificar". Relevantes: lux-tty (05 Alta — terminal SSH/SFTP e gerenciador de sessões), agent-comms (02 Média — coordenação sobre uma issue do GitHub), pi-roam-projects (01 Média + 02 Baixa — worktree Git por thread; conflito de merge/pull request), orca (02 Baixa + 05 Baixa — entrega em pull request; execução em hosts SSH), gstack (02 Baixa — revisão e pull requests com evidência), openhawk (06 Baixa — auto-hospedado na própria conta Cloudflare), WSM (06 Baixa — máquina virtual de macOS por baixo) e MRNote (06 Baixa — instância própria hospedável). Matriz agora completa: 134 de 134 episódios varridos, 3.907 projetos únicos, 880 relevantes (22,5%), 1.136 marcações (Alta 115 · Média 466 · Baixa 555), 233 multi-board. Cobertura por prancha: 01 Git 159 · 02 GitHub 105 · 03 CI/CD 57 · 04 Docker 147 · 05 SSH/Tailscale 97 · 06 VPS 571.
- Top picks: mantidos nas 6 pranchas; na prancha 05, lux-tty entra como nova Alta fora por limite (nota atualizada). O ranking do Top 10 por prancha é da síntese de 48h, a partir desta classificação — esta rotina classifica, a síntese ranqueia.
- Notas limítrofes: simbox excluído (reprodução de bugs com injeção de falhas e sandbox de teste — sandbox não é Docker e checagem local não é CI/CD); spec-kit excluído (kit do GitHub para desenvolvimento guiado por especificação — ser do GitHub não é tratar dos conceitos da prancha 02, precedente Cambium); openclaw e AnviLLM excluídos (rodam no próprio computador, sem auto-hospedagem afirmada como serviço — precedente inferrex/konyok); pilune excluído (widgets que acompanham Git e servidores locais são menção incidental); opencode excluído (agente de código genérico, sem relação com as pranchas no resumo — mesmo com o resumo limitado à descrição); WSM incluído só na 06 Baixa pelo precedente try-omarchy-windows (máquina virtual por baixo da experiência).
