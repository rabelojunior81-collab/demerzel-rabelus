# Matriz Rabelus — notas de método e casos limítrofes

Fonte: `episodes-43-63.json` (21 episódios, #43 a #63, 732 projetos).
Arquivo da matriz: `matrix-rabelus.json` (109 projetos relevantes, 136 marcações prancha-projeto).

## Método

- Varredura completa dos 732 projetos, em 4 lotes por episódio (A: #43–47, B: #48–52, C: #53–57, D: #58–63), cada lote classificado por um agente e depois fundido por script com validação automática contra a fonte (nome, URL e timestamp conferidos; nenhuma divergência, nenhum duplicado).
- Classificação SOMENTE pelo `summary_pt` e pelo nome do projeto. Nenhum caso exigiu conferência de README: os resumos foram suficientes para decidir; os ambíguos foram resolvidos como exclusão com nota, não por checagem externa.
- Níveis de utilidade: Alta = cobre conceito central da prancha e é usável na prática ou no estudo; Média = complementa ou aprofunda um conceito; Baixa = tangencial, só toca o tema. Um projeto pode cobrir várias pranchas, cada uma com nível e justificativa próprios.
- Rigor aplicado: não forçar relevância. Editor de código genérico só entra se tiver relação real com Git/GitHub/CI; skill de agente só entra se tocar em Git, GitHub, CI/CD, Docker, rede ou hospedagem; virtualização genérica não conta como VPS; sandbox não conta como Docker; menção incidental a Git não conta.
- Top picks por prancha (até 5, utilidade Alta): prioridade para projetos que cobrem várias pranchas; na prancha 05, um representante por subtema (VPN, tailnet, SSH). A prancha 06 não tem nenhum Alta — ver achado abaixo.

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

## Exclusões notáveis por lote (além das notas acima)

- Lote A: ratchet, syncular, Cloudflare OS, auteur, jc-rs, Cambium, ttfx, Graft, fullstack-agent, confetti.
- Lote B: os dois `jev-review` do #50 — só o de NiazMorshed2007 entrou (envia diff focado).
- Lote C: box (#53, sandbox ≠ Docker), TwinDesk (#55 e #57), ElyOffice (#55).
- Lote D: terminal-mac, wrapvm, agent-desktop-fleet, signet, vsrustium.