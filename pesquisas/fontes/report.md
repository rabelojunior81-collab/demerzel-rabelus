# Omarchy — Pesquisa em profundidade

**Data da pesquisa:** 5 de dezembro de 2026
**Versão vigente na data:** Omarchy 4.6.0 (lançada em 2–4 de dezembro de 2026; a página inicial já exibia 4.6.0 em 5 dez 2026)
**Idioma do relatório:** português (pt-BR), conforme solicitado
**Método:** site oficial e manual verificados ao vivo no navegador de pesquisa em 5 dez 2026; Wikipédia, anúncio oficial da 4.6 e avaliações independentes lidos via índice/busca na mesma data. Afirmações marcadas como opinião de terceiros estão identificadas como tal.

## Resumo

O Omarchy é uma distribuição Linux opinativa ("omakase") criada por David Heinemeier Hansson (DHH, criador do Ruby on Rails), baseada em **Arch Linux + Hyprland (Wayland) + Quickshell**. Lançado em 26 de junho de 2025 como um script de configuração, virou ISO própria na 2.0 (ago 2025), ganhou repositório próprio na 3.0 (set 2025), foi reconstruído em torno de um shell Quickshell na 4.0 "Quattro" (14 ago 2026) e, na 4.6 (dez 2026), aposta em **modelos de IA locais, Secure Boot, Fortnite, apps próprios (Folio, Omaview, Plain) e suporte a ARM/Snapdragon**. É feito para desenvolvedores que vivem no terminal e querem Arch pronto, bonito e orientado a teclado — não para iniciantes absolutos, nem para uso corporativo gerenciado. Seu ponto mais sensível no uso doméstico é a combinação Arch rolling-release + mudanças rápidas de versão, mitigada (mas não eliminada) pelo canal stable com ~1 mês de atraso, snapshots btrfs e rollback no boot.

---

## 1. O que é o Omarchy? Quem criou, quando, e qual a filosofia por trás dele?

### O que é
O manual oficial define: "Omarchy is an *omakase* Linux distribution based on Arch, the tiling window manager Hyprland […], and the desktop construction-kit Quickshell. It ships with everything a modern, savvy computer user needs to be productive immediately." — https://omarchy.org/manual/ (verificado ao vivo, 5 dez 2026). A página inicial resume: "Beautiful, fun & agentic Linux by DHH" e "The malleable OS for the age of agents" — https://omarchy.org/ (verificado ao vivo).

"Oma" vem de **omakase**, o conceito japonês de "deixar o menu por conta do chef": "we pick the tools and tune the details, so you can get straight to work. But this is your computer. You're free to change everything." — https://omarchy.org/

Na prática, ele não é uma distro com formato de pacote próprio: é uma camada de configuração e instalador sobre o **Arch Linux vanilla (rolling release)**, com pacotes vindos do pacman e do AUR — avaliação independente em https://echoclub.org/blog-omarchy-deep-dive (out 2026). O que ele acrescenta é: instalador ISO próprio, repositório de pacotes próprio, espelho Arch próprio, shell de desktop próprio (Quickshell) e um conjunto curado de apps, temas e atalhos.

### Quem criou e quando
- **Criador:** David Heinemeier Hansson (DHH), criador do Ruby on Rails e cofundador/CTO da 37signals (Basecamp, HEY). O site o identifica como "Creator of Omarchy" — https://omarchy.org/. A Wikipédia lista também Ryan Hughes como desenvolvedor — https://en.wikipedia.org/wiki/Omarchy
- **Lançamento:** **26 de junho de 2025**, como "an opinionated configuration of Arch Linux and Hyprland intended primarily as a developer environment" — https://en.wikipedia.org/wiki/Omarchy
- **Antecedente:** o Omakub, script de setup Ubuntu que DHH criou ao sair do macOS (2024). O Omarchy nasceu depois de um fim de semana de DHH testando Arch + Hyprland (post de 2 jun 2025, "Bottling that inspiration before it spoils") e foi lançado como projeto-irmão do Omakub, não substituto — na época. Fontes: https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/ e https://www.linuxpro.com.br/en/2026/09/omarchy-linux-dhh-arch-hyprland/. Segundo o LinuxPro, em 2026 o Omakub foi aposentado e seus repositórios arquivados (há um fork comunitário, Omabuntu) — informação de terceiros, não confirmada no site oficial nesta pesquisa.
- **Organização:** o repositório hoje está em `github.com/omacom/omarchy` (antes `basecamp/omarchy`), licença **MIT**, incubado na 37signals. A **Omacom Foundation**, sem fins lucrativos, financia desenvolvimento, equipe e patrocínios a projetos dos quais o Omarchy depende, incluindo o Hyprland — https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/
- **Financiamento (números variam por data e fonte — tratar com cautela):** a Wikipédia registra que, em agosto de 2026, a fundação foi constituída com US$ 300 mil da 1Password e US$ 300 mil da 37signals, mais US$ 12 milhões de 12 pessoas (Tobias Lütke/Shopify, Patrick Collison/Stripe, Michael Dell, Jack Dorsey, Matthew Prince/Cloudflare, Brendan Iribe, Jason Fried, Drew Houston/Dropbox, Peter Steinberger, Brian Armstrong, Yunjie Dai e o próprio Hansson), e US$ 3 milhões da DigitalOcean em setembro de 2026 — https://en.wikipedia.org/wiki/Omarchy. Já o blog jamesm.blog, citando a homepage em 4 dez 2026, fala em **US$ 23.950.000 prometidos** à fundação — https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/. O How-To Geek cita "mais de US$ 18,7 milhões" — https://www.howtogeek.com/i-tried-the-viral-linux-distro-that-raised-millions/. Não some esses valores: são fotografias de momentos diferentes.
- **Adoção (números autodeclarados pelo projeto):** 1.443.549 downloads de ISO no primeiro ano e cerca de 48.000 estrelas e 6.400 forks no GitHub em 4 dez 2026 — https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/. O próprio autor do blog ressalva: downloads não equivalem a usuários ativos, e nenhum número de usuários ativos foi publicado. A 4.0 "Quattro" teve 100 mil downloads de ISO em uma semana e 200 mil em 18 dias (ago–set 2026), segundo posts de notícias do projeto citados no mesmo blog.

### Filosofia
Três ideias se repetem nas fontes oficiais:

1. **Omakase / defaults opinativos:** o chef escolhe; você pode trocar qualquer escolha, mas não precisa decidir tudo. É a mesma filosofia do Rails aplicada ao desktop.
2. **"A beautiful system is a motivating system, and productivity has always been downstream from motivation."** — frase do manual — https://omarchy.org/manual/. Beleza não é enfeite: é o mecanismo de motivação.
3. **"Let Linux be Linux":** não tenta imitar Windows nem macOS; abraça terminal, arquivos de configuração em texto e fluxo orientado a teclado — https://omarchy.org/manual/.

A **Doutrina Omarchy** (https://omarchy.org/doctrine/, verificada ao vivo) tem dez princípios: *Unite the nerds; Hold the line; Have some fun; Beauty is truth; Heritage is duty; Command is service; Welcome the agents; Perfect the computer; Own the machine; You're somebody now*. Dois pontos geram polêmica e devem ser lidos no original: "Command is service" afirma que "Omarchy is not a democracy. It's a benevolent dictatorship"; "Hold the line" fala em rejeitar códigos de conduta. A Wikipédia registra a recepção controversa: críticos acusam o projeto de normalizar posições políticas de DHH e de não construir muito além de configuração sobre software existente; Matthew Garrett afirmou que o Omarchy é "fundamentalmente incompatível" com os objetivos do software livre — **opiniões de terceiros**, citadas em https://en.wikipedia.org/wiki/Omarchy. O projeto também é explícito em "Welcome the agents": a era dos agentes é tratada como a maior mudança de paradigma desde o microprocessador, e o sistema é desenhado para ser lido, explicado e modificado por agentes de IA.

---

## 2. Sobre o que ele é construído e componentes principais

| Camada | Componente | Fonte |
|---|---|---|
| Base | Arch Linux (rolling release), pacman + AUR, repositório e espelho próprios do Omarchy | https://omarchy.org/manual/; https://omarchy.org/manual/updates/ |
| Compositor / WM | Hyprland — tiling dinâmico, Wayland nativo, animações, HiDPI | https://omarchy.org/manual/; https://tuxai.dev/omarchy-review/ |
| Shell de desktop | Quickshell (`omarchy-shell`) — barra, launcher/menu, notificações, OSDs, painéis, tela de bloqueio, agente polkit, tudo em **um único processo** com plugins (desde a 4.0; antes eram 8 programas: Waybar, Walker, Mako, SwayOSD, hyprlock, hypridle, swaybg, polkit-gnome) | https://tuxai.dev/omarchy-review/; https://en.wikipedia.org/wiki/Omarchy |
| Boot / disco | LUKS (criptografia total), btrfs + Snapper (snapshots), Limine (2.0–4.5) → **systemd-boot nas instalações UEFI novas a partir da 4.6**; SDDM; Plymouth | https://tuxai.dev/omarchy-review/; https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Terminal | **Foot** (padrão desde a 4.0; antes Alacritty/Ghostty). Alacritty, Ghostty e Kitty continuam integrados como alternativas | https://omarchy.org/; https://tuxai.dev/omarchy-review/ |
| Editor | Neovim (com LazyVim) como padrão; VSCode, Cursor, Zed, Sublime, Helix, Vim, Emacs instaláveis e definíveis como padrão do sistema | https://omarchy.org/ |
| Navegador | **Google Chrome** em instalações novas a partir da 4.6 (antes Chromium; quem já tinha Chromium recebe oferta única de migração). Firefox, Brave, Zen etc. instaláveis | https://omarchy.org/news/2026/12/omarchy-4-6/; https://omarchy.org/manual/ |
| Gerenciador de arquivos | **Folio** (app próprio, Qt) a partir da 4.6 — substitui o Nautilus em todas as instalações; `Super + Shift + F` | https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Mídia | **Omaview** (fotos/vídeo/música) substitui imv e mpv; **Plain** (editor de texto/config) em instalações novas; **Fantasi** (geração local de imagem/vídeo/música), **Flowtunes** (música gerada), **Game Vibes** (arcade de jogos feitos por agentes) — todos novos na 4.6 | https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Apps prontos | LibreOffice, Obsidian, Kdenlive, OBS Studio, Spotify, Zoom, web apps (HEY, Basecamp, ChatGPT, WhatsApp, YouTube etc.), player estilo Winamp (Cliamp), Omawrite (Markdown), Omacalc, Hype, Monologue | https://omarchy.org/manual/; https://omarchy.org/ |
| Dev / terminal | tmux, Herdr, lazygit, lazydocker, btop, fastfetch, mise (gerenciador de versões de linguagens), `gh`, Docker + Docker Compose | https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4; https://omarchy.org/ |
| IA / agentes | Painel de agentes (`Super + Ctrl + X`); CLIs pré-conectadas como stubs de carregamento preguiçoso em `~/.local/bin` (Claude Code, Codex, OpenCode, Gemini, Copilot, Crush, Grok, Pi etc. — nada é baixado até o primeiro uso); agente padrão lançável com `Super + Shift + Ctrl + A`; diagnóstico de crash via agente; modelos locais a partir da 4.6 (ver §6) | https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4; https://tuxai.dev/omarchy-review/; https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Rede / sistema | NetworkManager, systemd-resolved, UFW (firewall), Bluetooth, CUPS/impressão, power-profiles-daemon | https://echoclub.org/blog-omarchy-deep-dive; notas de pesquisa de terceiros sobre o stack 4.x |
| Temas | Troca de tema restiliza o sistema inteiro (terminal, barra, notificações, papel de parede, apps próprios); 24 temas empacotados na 4.0 (eram 8); temas/plugins instaláveis de git; ícones agora separados do tema | https://tuxai.dev/omarchy-review/; https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Jogos | Steam, RetroArch (com núcleos Amiga/C64/Amstrad desde a 3.8), Lutris, Heroic, Epic Games launcher (4.6), Moonlight, GeForce NOW, Xbox Cloud Gaming | https://omarchy.org/; https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Comando unificado | CLI `omarchy` (desde a 3.7): `omarchy update`, `omarchy theme`, `omarchy install app`, `omarchy default agent <nome>`, `omarchy language <código>`, etc. | https://tuxai.dev/omarchy-review/; https://omarchy.org/manual/getting-started/ |
| Configuração | Padrões do sistema em `/usr/share/omarchy/`; suas personalizações em `~/.config/` (têm precedência). Hyprland configurado em Lua (`~/.config/hypr/hyprland.lua`) desde a 4.0 | Fontes de terceiros sobre o stack 4.x (ver notas) |

**Menu principal:** `Super + Space` abre o menu Omarchy (instalar, configurar, atualizar); na 4.6, `Super + Alt + Space` abre a grade de apps. Atalhos mudaram entre versões — confira o capítulo Hotkeys do manual vigente antes de decorar.

---

## 3. Instalação, requisitos, dual boot, máquina virtual e o que vem pronto

### Requisitos — atenção a uma lacuna
**O manual oficial, nas páginas lidas, não publica uma tabela de requisitos mínimos (RAM/disco/CPU).** Não foi possível verificar um mínimo oficial. Uma fonte de terceiros (https://addrom.com/omarchy-install-and-use-the-opinionated-arch-linux-desktop/) afirma mínimo de CPU dual-core 64-bit, 4 GB de RAM e 10 GB de disco (recomendado: quad-core, 8 GB+, 20 GB+ de SSD) — **trate como não oficial**. O que é fato documentado: o projeto demonstra o Omarchy rodando até em hardware antigo (um ThinkPad X220 de 2011 com 2 GB, citado em fonte de terceiros) e, na 4.6, há "memory tuning" específico para máquinas de 8 GB — https://omarchy.org/news/2026/12/omarchy-4-6/. Para os **modelos locais de IA da 4.6**, o requisito real é RAM: 32 GB para o modelo recomendado (Inkling 2 Mini), 64 GB para Qwen3.8 27B, 128 GB para Qwen3.8 Flash Next — ver §6. UEFI é obrigatório; não há boot legado (avaliação de terceiros, https://greenlitbooks.com/field-notes/should-you-run-omarchy-honest-assessment).

### Métodos de instalação (oficial)
Fonte: https://omarchy.org/manual/getting-started/ (verificado via índice; conteúdo confirmado em 5 dez 2026):

1. Baixar a ISO da máquina: **x86** (Intel/AMD), **ARM** (NVIDIA DGX Spark, laptops RTX Spark ASUS/Dell, Raspberry Pi 4) ou **Snapdragon** (laptops Qualcomm). Há edição China (omarchy.cn) com espelhos e apps locais.
2. Gravar num pendrive: Rufus (Windows), balenaEtcher (Mac) ou caligula (Linux). Um relato independente de dual-boot alerta para usar o **modo DD no Rufus**, não o modo ISO padrão — https://www.alaukiksharma.site/blog/dual-boot-omarchy-quattro-windows (experiência de terceiros).
3. **Desligar o Secure Boot na UEFI para dar boot no pendrive** (manter TPM 2.0 ligado); o Secure Boot pode ser configurado depois de instalado (na 4.6, com systemd-boot — ver §6).
4. Dar boot pelo pendrive, responder às perguntas (são cinco, segundo a homepage) e escolher o disco.
5. **Instalação sempre com criptografia total (LUKS)** — "There's no option to install without encryption" — e, em disco inteiro, **apaga o disco selecionado: faça backup antes**. Para máquinas que precisam ligar sem ninguém digitar a senha (servidor remoto, máquina de agente), existe login sem senha (*Setup > Security > Passwordless Login*).
6. **Teclado Bluetooth não funciona na tela de senha do disco** (nem no BIOS): use teclado com fio ou dongle 2,4 GHz.
7. **Testar antes:** pressione `Space` na tela de boas-vindas do instalador para usar o desktop completo sem tocar nos discos (Wi-Fi, som, temas e apps funcionam na sessão).
8. **Instalação para outra pessoa:** `Ctrl + C` na primeira tela prepara a máquina e adia usuário/senha para o primeiro boot (a senha escolhida vira também a senha de criptografia).
9. **Instalação autônoma (unattended):** a ISO instala sozinha com a configuração entregue num segundo drive — indicada para VMs e frotas.

**Velocidade (alegação do projeto):** menos de 1 minuto nas máquinas mais rápidas, no máximo 5 minutos em computador antigo. O recorde da 4.5 foi 7 segundos; na 4.6, 2,51 s em hardware rápido (print do instalador no anúncio oficial) — https://omarchy.org/news/2026/12/omarchy-4-6/. Avaliações independentes confirmam a ordem de grandeza: 43 s num Ryzen 9800X3D (LinuxPro, citado em https://medium.com/@anudha_8800/omarchy-according-to-the-internet-what-public-reviews-say-about-dhhs-agentic-linux-c8d1638fbfee) e menos de 2 minutos num Ryzen 3 2200G (How-To Geek). A ISO tem **5,8 GB** (How-To Geek).

**Apple Silicon:** não usa ISO/USB — instala-se a partir do macOS, ao lado do macOS (M1, M2, M3 e MacBook Neo; versão 2.3.18 do instalador "Omarchy M" na homepage). Baseia-se no Asahi Linux (Aurora Silicon), segundo a Wikipédia — https://en.wikipedia.org/wiki/Omarchy. Na 4.6, Macs Apple Silicon podem escolher o canal stable e recebem builds próprios dos pacotes de suporte a Mac — https://omarchy.org/news/2026/12/omarchy-4-6/.

### Dual boot com Windows
- **Método oficial (desde a 4.0): instalação em espaço livre ("free-space install")** — o Omarchy ocupa o espaço não alocado do disco, com LUKS na partição. Passos no manual: no Windows, desligar o BitLocker (o instalador para se ele estiver ativo; apenas suspender não basta), encolher o volume em Gerenciamento de Disco, deixar o espaço sem alocar, e no instalador escolher "Free space install" — https://omarchy.org/manual/dual-boot-install/
- **Boot:** com systemd-boot (4.6), o Windows aparece sozinho no menu (segure `Space` na inicialização se o menu não aparecer); com Limine (instalações antigas), rode `limine-scan` para adicionar o Windows.
- **Pegadinhas documentadas:** se religar o BitLocker depois, inicie o Windows pelo menu de boot do próprio computador (não pelo menu do Omarchy), senão ele pede a chave de recuperação; suspenda o BitLocker antes de configurar o Secure Boot. A chave do Windows (se veio de fábrica) pode ser recuperada com `omarchy windows key`.
- **Atenção — fonte desatualizada:** a seção de Troubleshooting do review TuxAI afirma que "não dá para dual-boot com o instalador ISO" e que seria preciso instalar Arch manualmente — isso **contradiz o manual atual** e refere-se ao comportamento pré-4.0. Não use essa seção — https://tuxai.dev/omarchy-review/ (trecho desatualizado).

### Máquina virtual / experimentar sem instalar
- **Manual oficial** (https://omarchy.org/manual/omarchy-on/, verificado via índice): VM é para *testar* dentro do SO atual, sem instalar no disco. Try Omarchy no Mac Apple Silicon (macOS 15+); **VirtualBox: "you can run Omarchy inside that too, but performance probably won't be great"**; VMware Workstation no Windows 11 também já foi usado. Há ainda o modo live (`Space` no instalador).
- **Try Omarchy para Windows/macOS:** apps oficiais que rodam o desktop completo numa janela (QEMU + GPU via virgl/Venus no Windows; Hypervisor Framework no Mac), sem particionar nada — projeto `omacom/try-omarchy-windows` e `try-omarchy` (macOS). Há também versão web em tryomarchy.dev (citada em https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/). São previews — trate como teste, não como daily driver.
- **WSL2 não serve para o desktop:** o Hyprland não inicia no WSL2 (sem nó DRM); só a CLI — fonte comunitária https://omarchylinux.org/run/wsl2/
- **O sentido inverso — Windows dentro do Omarchy:** *Install > Windows* instala uma VM Windows 11 Pro (via Docker/KVM), com clipboard compartilhado e pasta `~/Windows`, **sem aceleração de GPU/passthrough** — bom para Office e apps de trabalho, não para jogos ou vídeo pesado — https://omarchy.org/. Fonte de terceiros recomenda 64 GB+ de disco para a VM — https://omarchy.amzdir.com/en/docs/installation/virtual-machine/ (não oficial).

### O que vem pronto logo após a instalação
Um desktop completo e temático no primeiro boot: barra, menus, notificações, tela de bloqueio, terminal Foot, Neovim, Chrome, LibreOffice, Obsidian, gerenciador de arquivos Folio, apps de mídia, Steam/RetroArch, Docker, ferramentas de desenvolvimento via menu (*Install > Development*), agentes de IA pré-conectados, temas, papéis de parede, ditado, OCR/extração de texto, gravação de tela e capturas — https://omarchy.org/manual/ e https://omarchy.org/. Não é preciso instalar drivers manualmente na maioria dos hardwares AMD/Intel; NVIDIA é detectada no instalador (ver §4).

---

## 4. Para quem serve e para quem não serve — pontos fortes, limitações e o que dizem usuários e avaliações

### Para quem serve (consenso das avaliações)
- Desenvolvedores que querem **Arch sem a maratona de configuração** — https://tuxai.dev/omarchy-review/
- Quem vive no terminal / Neovim / tmux e quer fluxo orientado a teclado — idem
- Usuários de macOS/Linux cansados do GNOME/KDE e curiosos por tiling — idem
- Desenvolvedores Ruby on Rails/web (o toolchain de DHH é afinado para isso) — idem
- Quem quer usar agentes de IA como parte do sistema (não como app avulso) — https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/
- **Opinião de terceiros (Echo Club):** uma estação de trabalho dedicada a IA, com uma GPU e sem leitor de digitais, é "exatamente o caminho para o qual o Omarchy foi construído" — https://echoclub.org/blog-omarchy-deep-dive

### Para quem NÃO serve
- **Iniciantes em Linux:** o próprio DHH diz que Ubuntu é o pouso mais suave; o Omarchy "suits people who already live in a terminal" — https://echoclub.org/blog-omarchy-deep-dive. O TuxAI é direto: "Not for beginners. Omarchy assumes you are comfortable in a terminal" — https://tuxai.dev/omarchy-review/ (**opinião de avaliação**, mas convergente entre fontes)
- Quem precisa de **Windows/macOS todos os dias** para apps específicos (Adobe Creative Suite, AutoCAD, Office desktop nativo): sem caminho nativo; Wine/CrossOver com ressalvas reais; LibreOffice e web apps são substitutos, não equivalentes — https://echoclub.org/blog-omarchy-deep-dive
- **Ambiente corporativo gerenciado:** sem join a Active Directory, MDM, Group Policy ou tooling de VPN/SSO documentado — "built for an individual workstation, not a managed fleet" — https://echoclub.org/blog-omarchy-deep-dive (**avaliação**)
- Quem quer GNOME ou KDE: trocar o desktop é nadar contra o projeto inteiro — https://tuxai.dev/omarchy-review/
- Quem quer um sistema que nunca precise pensar: mesmo com agentes, Linux desktop ainda recompensa curiosidade — https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/
- Quem depende de **laptop NVIDIA híbrido (Optimus)**: ver limitações abaixo.

### Pontos fortes (com fonte)
| Ponto | Evidência |
|---|---|
| Instalação rapidíssima | 2,51 s (recorde 4.6, projeto); 43 s–<2 min em testes independentes (§3) |
| Coerência visual/temas | Trocar o tema restiliza tudo de uma vez; shell único Quickshell em vez de 8 processos — https://tuxai.dev/omarchy-review/; https://medium.com/@anudha_8800/omarchy-according-to-the-internet-what-public-reviews-say-about-dhhs-agentic-linux-c8d1638fbfee |
| Segurança por padrão | LUKS obrigatório, btrfs + Snapper com rollback no boot, UFW, canal stable com 1 mês de atraso — https://omarchy.org/manual/updates/; https://tuxai.dev/omarchy-review/ |
| Ecossistema Arch completo | pacman + AUR, nada bloqueado; `omarchy install app` para curados — https://tuxai.dev/omarchy-review/ |
| Agentes de IA integrados | 9+ CLIs pré-conectadas, painel de agentes, diagnóstico de crash, modelos locais na 4.6 — §2/§6 |
| Desempenho | Hyprland com GPU, base enxuta; idle ~600–800 MB de RAM em máquina mid-range com 16 GB (**medição do avaliador TuxAI, não benchmark oficial**) — https://tuxai.dev/omarchy-review/ |
| Jogos | Steam/Lutris/RetroArch de primeira classe; Fortnite a partir da 4.6 — https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Impressão | CUPS + Avahi por padrão; impressoras driverless aparecem sozinhas (**avaliação** Echo Club) — https://echoclub.org/blog-omarchy-deep-dive |

### Limitações e riscos (com fonte)
| Limitação | Evidência |
|---|---|
| **NVIDIA híbrido (Optimus) é o ponto mais áspero** | Issues abertas em 2026: monitores externos na dGPU corrompendo após suspensão profunda, gravação de tela falhando, decode de vídeo transparente, config que força decoder NVIDIA no sistema todo — https://echoclub.org/blog-omarchy-deep-dive (**avaliação**, baseada no issue tracker). A 4.0.5 (18 out 2026) melhorou o suporte híbrido e o kernel 7.2.8/BORE — https://www.linuxjournal.com/content/omarchy-405-released-better-nvidia-laptop-support — mas a 4.6 ainda anuncia "prebuilt NVIDIA modules" e Dynamic Boost como novidade, sinal de que a área segue em evolução — https://omarchy.org/news/2026/12/omarchy-4-6/ |
| NVIDIA em geral | Hyprland classifica NVIDIA como "unsupported, but may work"; crashes de hyprlock/DPMS ao acordar relatados — https://echoclub.org/blog-omarchy-deep-dive |
| Leitor de digitais | fprintd nem sempre sobrevive à re-enumeração USB após suspensão; "funciona até suspender uma vez" em parte dos leitores (**avaliação**) — idem. A 4.6 traz painel de fingerprint e suporte a leitores FocalTech — https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Bateria | `power-profiles-daemon` vem por padrão, mas o consenso comunitário citado é que TLP dá bateria materialmente melhor e a migração é manual — https://echoclub.org/blog-omarchy-deep-dive (**opinião comunitária**). A 4.6 adiciona histórico de bateria 24 h, saúde e limite de carga — https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Rolling release quebra | Atualizações já apagaram telas de menu; correção exigiu terminal e rollback de pacote (relato de usuário citado no Medium) — https://medium.com/@anudha_8800/omarchy-according-to-the-internet-what-public-reviews-say-about-dhhs-agentic-linux-c8d1638fbfee (**relatos de terceiros**) |
| Ritmo acelerado apaga coisas | Walker substituiu o Wofi na 1.6 e foi deletado na Quattro; quem migrou "ganhou cerca de um ano". Lançamentos maiores aproximadamente mensais — https://greenlitbooks.com/field-notes/should-you-run-omarchy-honest-assessment (**avaliação**) |
| Anti-cheat | Antes da 4.6, títulos com anti-cheat em nível de kernel (Fortnite, Valorant) eram bloqueados. **A 4.6 muda o quadro para o Fortnite** (Secure Boot + Epic launcher + Proton); Valorant e outros títulos seguem dependendo do publisher — https://omarchy.org/news/2026/12/omarchy-4-6/; a afirmação de bloqueio total em https://echoclub.org/blog-omarchy-deep-dive está **superada para o Fortnite** |
| Segurança — o "docker group" | De jun 2025 até a 4.0.0, o usuário padrão entrava no grupo `docker` — equivalente a root sem sudo (qualquer processo do usuário, incluindo agentes de IA, podia escalar). Corrigido na **4.0.1 (24 ago 2026)**, que removeu o grupo por padrão — https://echoclub.org/blog-omarchy-deep-dive. Hoje: `sudo docker` por padrão; sudoless é opt-in com aviso — https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4 |
| Teclado Bluetooth no boot | Não digita a senha LUKS — precisa de teclado com fio/dongle 2,4 GHz — https://omarchy.org/manual/getting-started/ |
| UEFI/Secure Boot/TPM | Só UEFI; Secure Boot precisa estar desligado para bootar o instalador (na 4.6, religar exige limpar as chaves do BIOS uma vez; shim assinado pela Microsoft ainda pendente) — https://omarchy.org/news/2026/12/omarchy-4-6/ |
| Sem LTS | Não há canal de longo suporte; é rolling release sempre — https://echoclub.org/blog-omarchy-deep-dive |

### O que dizem usuários e avaliações — tom geral (opinião, não fato)
- **Elogios recorrentes:** instalação rápida de verdade; coerência de temas; fluxo de teclado que "converte" após alguns dias; integração de agentes como diferencial genuíno, não marketing — síntese em https://medium.com/@anudha_8800/omarchy-according-to-the-internet-what-public-reviews-say-about-dhhs-agentic-linux-c8d1638fbfee
- **Críticas recorrentes:** The Register questiona se é "uma distro de verdade" (na prática, configuração sobre Arch) e achou a UI desconcertante (janelas sem barra de título/botão de fechar; fechar é `Super + C`); o avaliador do r/hyprland citado no Medium diz que a instalação fácil esconde que o Arch por baixo continua DIY — idem (**opiniões**)
- **Veredito do TuxAI (opinião):** "the best answer to 'I want Arch, but I do not want to spend weeks configuring it'" — https://tuxai.dev/omarchy-review/
- **Veredito do Greenlit Books (opinião):** "the most complete version of the opinionated-desktop bet anyone has shipped", mas jovem e em movimento rápido — https://greenlitbooks.com/field-notes/should-you-run-omarchy-honest-assessment

---

## 5. Comparação com outras opções próximas

### Omarchy vs Arch puro
| Aspecto | Arch puro | Omarchy |
|---|---|---|
| Instalação | Manual (ou `archinstall` guiado); você monta tudo | ISO própria, 5 perguntas, minutos, LUKS+btrfs+snapshot prontos |
| Desktop | Você escolhe e configura cada peça (Hyprland vem "pelado": sem lock screen, barra, menu etc.) | Hyprland + Quickshell + temas + atalhos prontos |
| Atualização | `pacman -Syu` direto, pacotes do dia | `omarchy update` (snapshot + migrações); stable atrasa o espelho Arch ~1 mês; `pacman -Syu` direto é bloqueado de propósito |
| Risco | Você assume | Menor, mas não zero — continua rolling release |
| Liberdade | Total, do zero | Total para mudar, mas os defaults "empurram de volta" quem foge deles |

A síntese de um usuário que migrou Arch → CachyOS → Omarchy (opinião): "CachyOS made the floor faster and the ceiling the same… Omarchy is Arch, but [with] a rice that looks finished" — https://www.jeremymcclure.com/posts/arch-to-cachyos-to-omarchy/

### Omarchy vs outras distros com Hyprland / Arch
| Opção | Diferença principal (fontes) |
|---|---|
| **CachyOS** | Arch otimizado para performance (pacotes x86-64-v3/v4, LTO/PGO, kernel próprio); você escolhe o desktop no instalador; não impõe shell. Desde jun 2026 oferece Hyprland/Noctalia pré-configurado no instalador — rota pragmática para quem quer tiling + kernel afinado e instala os agentes por conta própria. "Omarchy is Arch for aesthetics and agents, CachyOS is Arch for speed" (**opinião**, https://tbreak.com/omarchy-linux-distro-agentic-ai/). Comparação por camadas em https://cloudzy.com/blog/arch-based-distro-differences/ |
| **EndeavourOS** | Arch com entrada mais suave, mas sem as escolhas opinativas do Omarchy; "closest alternative if you want Arch with a gentler entry but do not want Omarchy's opinionated tool choices" (**opinião**, https://tuxai.dev/omarchy-review/) |
| **Manjaro** | Arch com pacotes atrasados, GNOME/KDE/XFCE, mais amigável para iniciantes; menos "mão na massa" que Arch, menos opinativo que Omarchy — https://tuxai.dev/omarchy-review/ |
| **Garuda Linux** | Arch pré-configurado e chamativo, foco em jogos (KDE/Hyprland) — https://tuxai.dev/omarchy-review/ |
| **Omakub** | O "irmão Ubuntu" do mesmo autor (GNOME, Ubuntu 24.04): mais estável e suave para quem vem de Mac/Windows; em modo de manutenção/arquivado em 2026 — https://tuxai.dev/omarchy-review/; https://www.linuxpro.com.br/en/2026/09/omarchy-linux-dhh-arch-hyprland/ |
| **Fedora / Ubuntu 26.04** | Bases estáveis, GNOME, com suas próprias iniciativas de IA (Fedora com SELinux/Podman; Ubuntu como "OS for the agentic era"); são o "default seguro" e, no caso do Ubuntu, o único com suporte a Intune corporativo — https://tbreak.com/omarchy-linux-distro-agentic-ai/; https://itproexpert.com/which-linux-distro-for-which-job-q3-2026-v2/ |

### Omarchy (Hyprland/tiling) vs KDE Plasma / GNOME
- **Modelo de janelas:** tiling automático (janelas se arranjam lado a lado, sem sobreposição) vs flutuante tradicional com barra de título e botões. A 4.5 adicionou **modo flutuante por workspace** (com titlebars e dock) e a 4.6 estendeu o dock aos workspaces tiling e deu titlebar a toda janela flutuante — um aceno a quem não quer tiling no dia 1 — https://omarchy.org/news/2026/12/omarchy-4-6/; https://tuxai.dev/omarchy-review/
- **Interação:** teclado em primeiro lugar (`Super + Space`, `Super + Return`, vim `H/J/K/L`) vs mouse/painéis de configuração. Curva de aprendizado de cerca de uma semana para tiling, segundo o TuxAI (**opinião**).
- **Peso/recursos:** Hyprland + base Arch enxuta é mais leve que GNOME/KDE no mesmo hardware (idle ~600–800 MB, medição do TuxAI) — https://tuxai.dev/omarchy-review/
- **Maturidade/ecossistema:** GNOME/KDE têm décadas de apps, acessibilidade, integração corporativa e suporte a hardware; Omarchy compensa com coerência e agentes, mas herda as arestas do Hyprland (ex.: NVIDIA) e do Arch.
- **Personalização:** no Omarchy, tudo é arquivo de texto editável/entregável a um agente; no GNOME/KDE, painéis gráficos e extensões.

---

## 6. Novidades e desenvolvimentos recentes (2025–2026)

Cronologia das versões-marco (fontes: https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/; https://en.wikipedia.org/wiki/Omarchy; https://omarchy.org/news/2026/12/omarchy-4-6/):

| Versão | Data | Destaque |
|---|---|---|
| 1.x | 26 jun 2025 | Lançamento: script que transformava um Arch limpo num desktop Hyprland configurado |
| 2.0 | 25–26 ago 2025 | ISO própria, repositório de pacotes, snapshots automáticos com rollback, troca de tema ao vivo no navegador |
| 3.0 | 17 set 2025 | ISO offline completa, suporte à maioria dos Intel Macs antigos, escolha de terminal |
| 3.1–3.4 | out 2025–fev 2026 | Copy/paste universal, gerenciador de clipboard, instalador de VM Windows, construtor de temas, espelho stable com 1 mês de atraso, Ghostty, ditado, layouts tmux p/ agentes, Claude Code padrão |
| 3.5–3.6 | abr 2026 | Suporte total a laptops Intel Panther Lake (kernel afinado), bateria |
| 3.7 "Gaming Edition" | 4 mai 2026 | CLI unificada `omarchy`, extração de texto na tela, Steam simplificado, RetroArch pré-configurado |
| 3.8 | 9 mai 2026 | Lembretes, clima ao vivo, transcodificação, núcleos Amiga/C64/Amstrad, escolha de navegador/terminal/editor em todo o sistema |
| **4.0 "Quattro"** | **14 ago 2026** | Shell reescrito em Quickshell (barra, launcher, notificações, lock screen, polkit num só processo pluginável), sistema de plugins, dual-boot (free-space), configs Hyprland em Lua, agente de codificação padrão configurável, apps próprios (Omawrite etc.), 24 temas. 100 mil downloads de ISO em 1 semana; 200 mil em 18 dias |
| 4.0.1–4.0.6 | ago–out 2026 | 4.0.1 (24 ago): correção de segurança do grupo docker + outras; 4.0.5 (18 out): NVIDIA híbrido, kernel Linux 7.2.8 com scheduler BORE, Qt 6.12, áudio Dell XPS 13 Panther Lake |
| **4.5 "Quattro RS"** | **5 nov 2026** | Modo desktop flutuante tradicional por workspace, instalador nativo p/ Macs M1/M2/M3/Neo, 50 idiomas, >740 PRs de 180+ contribuidores em 12 semanas |
| **4.6** | **RC3 em 2 dez 2026; final em 4 dez 2026 (4.6.0)** | Ver detalhamento abaixo |

### Omarchy 4.6.0 — o estado atual (anúncio oficial: https://omarchy.org/news/2026/12/omarchy-4-6/)
- **IA local:** agentes podem rodar com modelo aberto na própria máquina ou noutra máquina da tailnet (Tailscale), configurado no painel de agentes (`Super + Ctrl + X`). Recomendações por RAM: Inkling 2 Mini (Thinking Machines) de 32 GB a 64 GB; Qwen3.8 27B como segunda opção em 64 GB; Qwen3.8 Flash Next em 128 GB; DeepSeek V4.1 Flash e GLM-5.3 Flash para dois DGX Sparks cabeados (até 1M de tokens de contexto). Modelos locais também alimentam Fantasi (imagem/vídeo/música), Flowtunes e Game Vibes.
- **Fortnite + Secure Boot:** Epic Games (launcher Linux nativo) instala o Fortnite com Proton; o que destrava é o novo bootloader **systemd-boot** (UEFI novos) com kernels/bootloaders assinados pelo Omarchy, kernel com IOMMU DMA protection e lockdown. Migração de instalações existentes via *Setup > Security > Secure Boot* (com boot de teste e fallback; a troca é **unidirecional e apaga snapshots anteriores**). Por ora, exige limpar as chaves de Secure Boot no BIOS uma vez e rodar `sudo omarchy-boot-secure enable`; o shim assinado pela Microsoft ainda será submetido.
- **Apps próprios (Qt):** Folio (arquivos, substitui Nautilus), Omaview (fotos/vídeo/música, substitui imv/mpv), Plain (texto/config, padrão em instalações novas), Fantasi, Flowtunes, Game Vibes.
- **Desktop:** dock em todos os workspaces (inclusive tiling), titlebar em toda janela flutuante, conjuntos de ícones independentes do tema, painel de monitores com mapa arrastável, painel de energia (saúde/histórico 24 h/limite de carga), gestos de trackpad por padrão, nova tela de login e splash de boot.
- **Navegador padrão muda:** Google Chrome em instalações novas (Speedometer 32 vs 25 no Ryzen AI Max+, segundo o projeto); Chromium sai; Ladybird fica em *Install > Browser*.
- **Hardware:** suporte oficial a ASUS ProArt P14 e Dell XPS 16 Creator Edition (RTX Spark), DGX Spark como desktop completo, Snapdragon (Zenbook A14/A16 como flagships; firmware para 33 máquinas), Raspberry Pi 4 (Bluetooth, 1440p), melhorias em Apple Silicon (Linux 7.3, canal stable, Steam e apps x86 diretos), HP ZBook Ultra G1a, Zenbook A16 etc.
- **Segurança/instalação:** criptografia obrigatória em instalações novas (login sem senha como alternativa); instalação recorde de 2,51 s; ISOs x86/ARM/Snapdragon + edição China (espelhos locais, Bilibili/Weibo/Qwen/DeepSeek/Amap, DingTalk no lugar do Slack).
- **Performance:** desktop suave sob pressão de memória (Hyprland/shell nunca sofrem swap, zram limitado a 8 GiB; pior stall de frame de 160 ms para 17 ms, segundo o projeto), boot/desligamento mais rápidos, módulos NVIDIA pré-compilados.
- **Correção de áudio relevante:** "Fix desktop apps getting silently killed by giving PipeWire realtime priority through rtkit" — https://omarchy.org/news/2026/12/omarchy-4-6/

### Outros desenvolvimentos de 2026
- **Fundação e governança:** Omacom Foundation (ago 2026), Core Team formalizado em 19 ago 2026, transferência do repositório de `basecamp/omarchy` para `omacom/omarchy` (30 ago 2026) — https://tuxai.dev/omarchy-review/
- **Ecossistema:** sistema de plugins/temas (plugins.omarchy.org), competições de plugins (2ª edição: 575 votantes, 100 plugins, US$ 10 mil em prêmios — homepage, dez 2026), meetups, OMACON (10 abr 2026, Nova York, 130 participantes — fonte de terceiros, https://world.hey.com/merovex/omarchy-is-history-it-is-not-yet-a-paradigm-shift-0a434ae8)
- **Try Omarchy:** apps para Windows e macOS e versão web para experimentar sem instalar — §3
- **Ritmo:** mais de 1.000 PRs fundidos de 60+ contribuidores só nas 4 semanas entre 4.5 e 4.6 — https://omarchy.org/news/2026/12/omarchy-4-6/. O projeto se move muito rápido: trate qualquer guia com mais de 2–3 meses como potencialmente desatualizado (ex.: guias pré-4.0 falam de Waybar/Walker/Alacritty/Chromium/Nautilus/Limine — todos substituídos ou com padrão trocado).

---

## 7. Uso prático para quem já roda Omarchy em computadores Linux da casa

### Docker e containers
- **Docker e Docker Compose vêm pré-instalados.** Por padrão (desde a 4.0.1), o usuário **não** está no grupo `docker`: use `sudo docker ps`, `sudo docker compose up`. O grupo docker equivale a root sem senha — por isso o opt-in *Setup > Security > Sudoless Docker* (ou `omarchy-setup-security-sudoless-docker`) exibe aviso e só vale após reboot — https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4
- **Lazydocker** (`Super + Shift + D`) gerencia containers/imagens numa TUI; pede autorização na primeira vez (roda com privilégios porque o usuário não está no grupo docker) — idem
- **Bancos de dados em um clique:** *Install > Development > Docker DB* sobe MySQL, PostgreSQL, Redis, MongoDB, MariaDB ou MSSQL em container, **só em `127.0.0.1`**, com `--restart unless-stopped` e credenciais de desenvolvimento (ex.: Postgres sem senha). **Nunca exponha esses containers numa interface pública com essas credenciais** — idem. MySQL e MariaDB disputam a porta 3306: só um por vez.
- **Docker não inicia no boot:** só o socket é habilitado; o daemon sobe na primeira vez que algo fala com ele (socket activation) — fonte de terceiros, https://www.starryhope.com/linux/omarchy-development-setup/
- **Atenção para agentes de IA:** um agente que roda `docker` sem sudo vai travar num prompt de senha; ative o sudoless conscientemente ou instrua o agente a usar `sudo` — https://acceptallhq.com/guides/omarchy-ai-coding/
- **Windows VM usa Docker/KVM por baixo** (*Install > Windows*) — §3.
- **Histórico de segurança:** quem instalou antes da 4.0.1 e nunca atualizou pode ainda estar no grupo docker — verifique com `groups` e remova com `sudo gpasswd -d $USER docker` (recomendação de terceiros, https://indiehacker.news/post/omarchy-docker-root-14-months-claude-session-url/). Em instalações atuais, o padrão já é seguro.

### Wayland e XWayland
- O Omarchy é **Wayland puro via Hyprland**; não há sessão X11. Apps antigos/X11 rodam via **XWayland** (compatibilidade automática).
- **Compartilhamento de tela:** apps nativos Wayland compartilham bem via PipeWire/portal (`xdg-desktop-portal-hyprland`). Apps sob XWayland — o exemplo clássico é o **Discord** — só enxergam outras janelas XWayland; a correção indicada na wiki do Hyprland é o `xwaylandvideobridge` — https://acceptallhq.com/guides/omarchy-ai-coding/ (guia de terceiros, verificado contra o manual oficial da 4.5). Na prática doméstica: prefira apps com suporte Wayland nativo (Chrome, por exemplo, roda Wayland nativo) para chamadas/compartilhamento.
- **HiDPI:** o Hyprland tem configuração `xwayland { force_zero_scaling }` para deixar apps XWayland nítidos em telas HiDPI (documentado em guia de recursos de terceiros, https://github.com/ivokun/kebun/blob/HEAD/docs/omarchy/omarchy-features-guide.md).
- **Gravação de tela:** captura via portal/Wayland (o indicador de gravação mostra até nível de microfone na 4.6); em laptop com GPU híbrida, a gravação em display movido pela dGPU já falhou silenciosamente (issue documentado, §4) — teste no seu hardware antes de depender disso.
- **VMs:** o Hyprland precisa de aceleração/DRM; em VirtualBox o desempenho "provavelmente não será bom" e não prova GPU, bateria, suspensão ou compatibilidade de hardware — https://omarchy.org/manual/omarchy-on/

### Áudio (PipeWire)
- **Stack:** PipeWire (servidor de mídia) + WirePlumber (política de dispositivos/roteamento) + `pipewire-pulse`/`pipewire-alsa` para compatibilidade; Bluetooth via BlueZ; mixer TUI WireMix; `pamixer`/`wpctl`/`playerctl` para controle — https://omarchy-guide.top/en/components/layers/media/; https://github.com/ivokun/kebun/blob/HEAD/docs/omarchy/omarchy-features-guide.md (fontes de terceiros, coerentes com o stack Arch padrão)
- **Na 4.6, correção importante:** apps de desktop estavam sendo mortos silenciosamente; o fix foi dar prioridade de tempo real ao PipeWire via rtkit — https://omarchy.org/news/2026/12/omarchy-4-6/
- **Na prática (relato de usuário de 2025, versão 2.0):** após instalar, o som pode sair no dispositivo/perfil errado — troque a saída no menu de áudio do Omarchy (`Super Alt Space → Setup → Audio`, na época); com PipeWire, Discord, Blender, VLC etc. funcionaram — https://github.com/akitaonrails/akitaonrails.github.io/blob/HEAD/content/2025/08/29/new-omarchy-2-0-install/index.en.md (**relato pessoal, versão antiga** — use como pista de troubleshooting, não como estado atual)
- **Correções por hardware na 4.0.5:** áudio dos alto-falantes do Dell XPS 13 Panther Lake e de certos alto-falantes USB — https://www.linuxjournal.com/content/omarchy-405-released-better-nvidia-laptop-support
- **Painéis novos na 4.6:** painel de câmera (ajuste de webcam) e painel para o microfone Shure MV7+ — https://omarchy.org/news/2026/12/omarchy-4-6/
- **No Try Omarchy (Windows):** a ponte de áudio com o Windows já chegou a congelar a VM por 8 s quando não havia dispositivo de reprodução — corrigido ao checar o dispositivo antes de abrir (changelog do projeto, https://github.com/omacom/try-omarchy-windows/blob/HEAD/CHANGELOG.md). Relevante só para quem testa via Try Omarchy.

### Particularidades do uso diário (casa, vários computadores)
- **Atualização é um ritual, não um `pacman -Syu`:** use *Update > Omarchy* ou `omarchy update` (o comando direto de pacman é bloqueado de propósito). O update tira snapshot antes; se quebrar, reinicie e escolha o snapshot anterior no boot (segure `Space`; em instalações Limine antigas, pressione uma tecla ao iniciar o Limine). O rollback restaura `/` (sistema), **não o `/home`** — backup pessoal continua sendo seu — https://omarchy.org/manual/updates/
- **Canais:** stable é o padrão (espelho ~1 mês atrás); RC/edge/dev existem para testes. Atenção: o atraso do stable também atrasa correções de segurança de pacotes como o navegador — ressalva de terceiros em https://petronellatech.com/blog/omarchy-quattro-vs-nixos-2026-developer-comparison/ (na 4.6, o repositório Omarchy passou a atualizar navegadores imediatamente — https://omarchy.org/news/2026/12/omarchy-4-6/)
- **Um usuário por máquina, na prática:** pesquisa de terceiros sobre a 4.0.2 descreve o Omarchy como "single-user by design" (LUKS como porta de entrada; SDDM com autologin gerenciado pela ISO) — https://github.com/markcuda/omarchy-kids-mode/blob/HEAD/research/01-omarchy-platform.md (**não confirmado no manual oficial** — trate como ressalva, não fato; para computadores compartilhados da casa, avalie perfis/contas com cuidado)
- **Vários computadores:** modelos locais podem ser compartilhados via Tailscale entre máquinas Omarchy; Folio integra Dropbox, Taildrop, LocalSend e máquinas da tailnet; há painel de Tailscale com renomeação de conexões — https://omarchy.org/news/2026/12/omarchy-4-6/
- **Configuração é arquivo de texto:** dá para versionar, copiar entre máquinas da casa e entregar a um agente (`~/.config/`, Hyprland em Lua). Padrões do sistema ficam em `/usr/share/omarchy/` — não edite ali; sobreponha em `~/.config/`
- **Energia/suspensão:** `power-profiles-daemon` por padrão; TLP é consenso comunitário para mais bateria (migração manual); no DGX Spark, suspensão/hibernação são desligadas — https://omarchy.org/manual/omarchy-on/
- **Impressão/escaneamento:** CUPS + Avahi por padrão; impressoras de rede sem driver aparecem sozinhas; SANE + sane-airscan para scan (**avaliação** Echo Club) — https://echoclub.org/blog-omarchy-deep-dive
- **Idioma:** 50 idiomas (inclui português), trocáveis ao vivo em *Setup > Region > Language* ou `omarchy language <código>`; formatos regionais (datas, moeda, 24 h) separados em *Setup > Region > Formats* — https://omarchy.org/manual/getting-started/
- **Jogos em casa:** Steam/RetroArch prontos; Fortnite a partir da 4.6 (exige Secure Boot configurado); Moonlight/GeForce NOW/Xbox Cloud para streaming — https://omarchy.org/; https://omarchy.org/news/2026/12/omarchy-4-6/
- **Agentes no dia a dia:** o manual classifica a skill de agente como **experimental** e recomenda rodar em modo de planejamento primeiro, com `omarchy reinstall configs` à mão caso o agente bagunce algo — https://www.linuxpro.com.br/en/2026/09/omarchy-linux-dhh-arch-hyprland/ (citando a documentação oficial). Em casa, isso significa: não deixe o agente com auto-aprovação solta numa máquina com documentos importantes sem snapshot/backup.

---

## Não foi possível verificar / pontos de atenção
- **Requisitos mínimos oficiais (RAM/disco/CPU):** o manual oficial não publica tabela de mínimos nas páginas consultadas. Os números 4 GB RAM / 10 GB disco são de terceiros (Addrom) e não devem ser apresentados como oficiais.
- **Shell padrão:** fontes divergem — o TuxAI afirma Fish como shell padrão, enquanto pesquisas sobre o stack 4.x citam bash + starship. Não afirmei um shell padrão neste relatório.
- **Gerenciador de arquivos em terminal (Yazi):** citado pelo TuxAI como file manager, mas o gerenciador gráfico padrão documentado é Folio (4.6) / Nautilus (4.0–4.5). Não tratei Yazi como padrão.
- **Números da fundação:** US$ 8 mi / 10 mi / 12 mi / 18,7 mi / 23,95 mi aparecem em fontes diferentes e datas diferentes; usei o valor mais recente com a ressalva de data.
- **Versão exata no dia da leitura:** a Wikipédia ainda listava 4.5.0 como "latest release" em 5 dez 2026, enquanto a homepage e o anúncio oficial já mostravam 4.6.0 — a Wikipédia estava desatualizada em relação ao site oficial.
- **XWayland/ PipeWire no manual oficial:** o manual oficial (capítulos lidos) não detalha a stack de áudio/vídeo; as afirmações de §7 sobre PipeWire/WirePlumber/XWayland vêm de guias de terceiros coerentes com o Arch/Hyprland, não de uma página oficial do Omarchy — sinalizado no texto.
- **Omakub arquivado:** afirmado pelo LinuxPro (set 2026); não confirmado no site oficial nesta pesquisa.

## Fontes (por ordem de uso)
- Site oficial: https://omarchy.org/ (verificado ao vivo, 5 dez 2026)
- Manual oficial: https://omarchy.org/manual/ (verificado ao vivo); https://omarchy.org/manual/getting-started/; https://omarchy.org/manual/omarchy-on/; https://omarchy.org/manual/dual-boot-install/; https://omarchy.org/manual/updates/
- Doutrina: https://omarchy.org/doctrine/ (verificado ao vivo)
- Anúncio Omarchy 4.6: https://omarchy.org/news/2026/12/omarchy-4-6/
- Wikipédia: https://en.wikipedia.org/wiki/Omarchy
- Síntese e cronologia: https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/
- História/origem: https://www.linuxpro.com.br/en/2026/09/omarchy-linux-dhh-arch-hyprland/; https://world.hey.com/merovex/omarchy-is-history-it-is-not-yet-a-paradigm-shift-0a434ae8
- Review Quattro/4.5: https://tuxai.dev/omarchy-review/
- Avaliação crítica ("antes de instalar"): https://echoclub.org/blog-omarchy-deep-dive
- Avaliação honesta: https://greenlitbooks.com/field-notes/should-you-run-omarchy-honest-assessment
- Síntese de reviews: https://medium.com/@anudha_8800/omarchy-according-to-the-internet-what-public-reviews-say-about-dhhs-agentic-linux-c8d1638fbfee
- How-To Geek: https://www.howtogeek.com/i-tried-the-viral-linux-distro-that-raised-millions/
- Comparações: https://tbreak.com/omarchy-linux-distro-agentic-ai/; https://cloudzy.com/blog/arch-based-distro-differences/; https://itproexpert.com/which-linux-distro-for-which-job-q3-2026-v2/; https://www.jeremymcclure.com/posts/arch-to-cachyos-to-omarchy/
- 4.0.5: https://www.linuxjournal.com/content/omarchy-405-released-better-nvidia-laptop-support
- 4.6 (imprensa): https://linuxiac.com/arch-based-omarchy-4-6-adds-secure-boot-fortnite-and-local-ai-support/; https://fosswire.org/news/omarchy-46-rc3-adds-local-and-tailnet-ai-models-systemd-boot
- Docker/terminal: https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4; https://www.starryhope.com/linux/omarchy-development-setup/; https://acceptallhq.com/guides/omarchy-ai-coding/
- Áudio/vídeo e stack: https://omarchy-guide.top/en/components/layers/media/; https://github.com/ivokun/kebun/blob/HEAD/docs/omarchy/omarchy-features-guide.md
- VM/dual-boot: https://omarchy.amzdir.com/en/docs/installation/virtual-machine/; https://www.alaukiksharma.site/blog/dual-boot-omarchy-quattro-windows; https://omarchylinux.org/run/wsl2/
- Relato de uso (2.0, áudio): https://github.com/akitaonrails/akitaonrails.github.io/blob/HEAD/content/2025/08/29/new-omarchy-2-0-install/index.en.md
- Segurança docker-group: https://indiehacker.news/post/omarchy-docker-root-14-months-claude-session-url/
- Requisitos (terceiros, não oficial): https://addrom.com/omarchy-install-and-use-the-opinionated-arch-linux-desktop/
- DigitalOcean: https://docs.digitalocean.com/products/marketplace/catalog/omarchy/
