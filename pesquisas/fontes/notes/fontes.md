# Notas — fontes principais (lidas em 2026-12-05)

## Oficial — omarchy.org (verificado live)
- https://omarchy.org/ — "Beautiful, fun & agentic Linux", "malleable OS for the age of agents", Oma=omakase, versão 4.6.0 (x86/ARM/Snapdragon), Apple Silicon 2.3.18; Foot terminal padrão, Alacritty/Ghostty/Kitty alternativas; Neovim padrão; Steam/RetroArch; Windows 11 VM via Install > Windows, sem GPU.
- https://omarchy.org/manual/ — Welcome: "omakase Linux distribution based on Arch, Hyprland, Quickshell"; "beautiful system is a motivating system"; Neovim, Google Chrome, Obsidian, LibreOffice, Hype, Monologue, Winamp-style player.
- https://omarchy.org/manual/getting-started/ — ISO USB, <1 min máquinas rápidas, máx 5 min; criptografia total sempre, sem opção sem criptografia; 3 ISOs (x86/ARM/Snapdragon); full-disk vs free-space (dual boot); desligar Secure Boot p/ bootar USB, TPM 2.0 ligado; teclado Bluetooth não funciona na senha LUKS; Space = testar sem instalar; unattended installs p/ VMs/frota; 50 idiomas; edição China.
- https://omarchy.org/manual/omarchy-on/ — Apple Silicon M1-M3/Neo via macOS; RTX Spark/DGX Spark ARM ISO; Snapdragon; Raspberry Pi 4; VirtualBox "performance probably won't be great"; VMware Workstation.
- https://omarchy.org/manual/dual-boot-install/ (via busca) — free-space, LUKS na partição, desligar BitLocker antes, encolher volume no Windows; systemd-boot mostra Windows sozinho; Limine usa limine-scan.
- https://omarchy.org/manual/updates/ (via busca) — Update > Omarchy; canais stable/RC/edge/dev; stable = espelho Arch ~1 mês atrás; pacman -Syu direto é bloqueado; snapshot antes da atualização, rollback no boot (Space / Limine).
- https://omarchy.org/doctrine/ (verificado live) — 10 princípios: Unite the nerds, Hold the line, Have some fun, Beauty is truth, Heritage is duty, Command is service ("not a democracy... benevolent dictatorship"), Welcome the agents, Perfect the computer, Own the machine, You're somebody now.
- https://omarchy.org/news/2026/12/omarchy-4-6/ — 4.6.0, >1.000 PRs, >60 contribuidores em 4 semanas; modelos locais (Inkling 2 Mini recomendado, 32 GB; Qwen3.8 27B 64 GB; Qwen3.8 Flash Next 128 GB; DeepSeek/GLM p/ 2x DGX Spark), partilha via Tailscale; Fortnite via Epic launcher + Proton; systemd-boot + Secure Boot opt-in (limpar chaves BIOS, shim Microsoft pendente); Folio (substitui Nautilus), Omaview (imv/mpv), Plain, Fantasi, Flowtunes, Game Vibes; Chrome padrão em instalações novas (antes Chromium); dock em workspaces tiling; criptografia obrigatória; edição China; install recorde 2,51 s (4.5: 7 s); PipeWire realtime via rtkit (fix); 8 GB tuning; zram cap 8 GiB.

## Wikipedia
- https://en.wikipedia.org/wiki/Omarchy — lançamento 26 jun 2025; dev DHH + Ryan Hughes; licença MIT; pacman; Hyprland+Quickshell; 3.7 mai 2026 (CLI unificada, gaming); 4.0 ago 2026 Quickshell; Fundação Omacom ago 2026 (1Password e 37signals US$ 300 mil cada + US$ 12 mi de 12 pessoas); DigitalOcean US$ 3 mi set 2026; controvérsia/recepção (críticas, Garrett "fundamentalmente incompatível" com software livre — opinião atribuída).

## jamesm.blog (síntese independente, 4 dez 2026)
- https://jamesm.blog/devops/omarchy-linux-for-the-age-of-agents/ — >1,4 mi downloads ISO em ~18 meses; 1.443.549 no ano 1; ~48 mil stars, 6.400 forks (4 dez 2026); homepage lista US$ 23.950.000 prometidos à fundação; cronologia versões 1.x–4.6; Omakub antecessor; 4.5 modo flutuante, Apple Silicon nativo, 50 idiomas, >740 PRs/180 contribuidores.

## Avaliações
- https://tuxai.dev/omarchy-review/ — review Quattro/4.5, atualizado 7 nov 2026; prós/contras; quem deve/não deve usar; tabela vs Omakub/EndeavourOS/Garuda/Manjaro/Ubuntu/Arch manual. ATENÇÃO: seção Troubleshooting sobre dual-boot está desatualizada (diz que ISO exige disco dedicado — contradiz manual atual, free-space desde 4.0).
- https://echoclub.org/blog-omarchy-deep-dive — out 2026, checado vs manual/issues; NVIDIA híbrido "rough", fingerprint pós-suspensão, bateria TLP, Wi-Fi; falha docker-group (jun 2025–4.0.0, corrigido 4.0.1, 24 ago 2026); não é p/ iniciantes; sem AD/MDM; Adobe/AutoCAD sem caminho nativo. ATENÇÃO: afirma Fortnite/Valorant bloqueados — superado pela 4.6 (Fortnite via Secure Boot).
- https://www.howtogeek.com/i-tried-the-viral-linux-distro-that-raised-millions/ (busca) — ISO 5,8 GB; install <2 min em Ryzen 3 2200G.
- https://linuxiac.com/arch-based-omarchy-4-6-adds-secure-boot-fortnite-and-local-ai-support/ — resumo 4.6.

## Uso prático
- https://themissingmanual.dev/guides/the-omarchy-terminal-workflow/4 — Docker pré-instalado + Compose; usuário NÃO está no grupo docker por padrão (sudo docker); opt-in Sudoless Docker em Setup > Security; Lazydocker Super+Shift+D; Docker DB (MySQL/Postgres/Redis/Mongo/MariaDB/MSSQL) só em 127.0.0.1, --restart unless-stopped, sem senha (dev); mise p/ linguagens; agentes como stubs lazy em ~/.local/bin.
- https://acceptallhq.com/guides/omarchy-ai-coding/ (busca) — Wayland nativo compartilha via PipeWire; apps XWayland (Discord) só veem janelas XWayland; fix xwaylandvideobridge.
- https://omarchy-guide.top/en/components/layers/media/ (busca) — PipeWire + WirePlumber + xdg-desktop-portal-hyprland.
- https://www.linuxjournal.com/content/omarchy-405-released-better-nvidia-laptop-support (busca) — 4.0.5, 18 out 2026: NVIDIA híbrido, kernel Linux 7.2.8 BORE, Qt 6.12, áudio Dell XPS 13 Panther Lake.
