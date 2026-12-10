# Verificação "A verificar" — DIA 1 da ingestão (Monthly #1–#10)

- **Data:** 2026-12-09
- **Arquivo:** `~/workspace/github-trending-wiki/data/episodes-monthly-1-10.json`
- **Método:** README de cada repositório baixado via GitHub CLI (`get_file_contents`), com SHA do arquivo registrado no selo. "Verificado" = a afirmação consta no README, com os números e o método do autor — não é reprodução independente de benchmark.
- **READMEs:** 80 únicos baixados em `data/work/verify-day1/<owner>__<repo>.md` (81 itens; nanobot aparece 2 vezes, no Monthly #4 e em fevereiro). Manifesto com SHAs em `data/work/verify-day1/manifest.json`.

## Contagens

| Resultado | Itens |
|---|---|
| Verificados (selo aplicado, resumo intacto) | 40 |
| Corrigidos (resumo ajustado ao README + selo) | 26 |
| Não resolvidos (permanecem `verify: true`) | 15 |
| **Total** | **81** |

Após a verificação, o arquivo tem 15 itens `verify: true` (eram 81) e 66 selos "Verificado em 2026-12-09".

## Correções aplicadas (26)

1. **TONL** (Nov #19) — "reduz 50% a 60%" → "até 60%". README: "Up to 60% Smaller"; exemplo 89→49 tokens (−45%); 32–45% no geral.
2. **ESPectre** (Nov #21) — removido "através de paredes". README não afirma detecção através de paredes.
3. **ml-sharp** (Dez #2) — removido "mais de 100 quadros por segundo". README diz apenas "rendered in real time".
4. **textarea** (Dez #11) — removido "salvamento automático a cada 500 ms". README não afirma o intervalo.
5. **TurboDiffusion** (Dez #19) — removido "em menos de 2 segundos". README confirma 100–200x (título do paper) e clipe de 5 s numa única RTX 5090.
6. **TuxMate** (Dez #23) — "150 aplicações em 15 categorias" → "270 aplicações verificadas em 17 categorias".
7. **kreuzberg** (Jan #5) — "57 formatos" → "112 formatos (146 extensões)"; removidos "PDFs protegidos por senha" e "sem upload para a nuvem" (não constam no README; "no GPU required" confirmado).
8. **OpenWork** (Jan #9) — removida a menção ao bot de WhatsApp (não consta no README).
9. **copilot-sdk** (Jan #10) — "inicia e gerencia um processo da CLI em segundo plano" → o SDK v2 carrega o runtime Rust dentro da aplicação via C ABI, com JSON-RPC em memória, sem processo separado; repositório em transição para Microsoft Copilot SDK.
10. **Antigravity Awesome Skills** (Jan #14) — renomeado para **Agentic Awesome Skills**; "mais de 631 skills" → "mais de 3.400 skills" (3.412+ no README); URL atualizada para a canônica `https://github.com/sickn33/agentic-awesome-skills`.
11. **moltworker** (Jan #16) — "permanece ativo indefinidamente no plano gratuito" → o Sandbox exige o plano Workers Paid (US$ 5/mês); cold start de 1–2 min confirmado.
12. **zerobrew** (Jan #19) — "5x na primeira instalação; até 20x nas repetições" → "7,8x no geral a frio (mediana 7,5x) e 25x a quente (mediana 62x), em 100 pacotes".
13. **ChartGPU** (Jan #26) — removidos "três linhas de código" e "tooltips e crosshairs" (não constam no README; séries de linha, candlestick e dispersão + zoom confirmados).
14. **DeepSeek-OCR 2** (Jan #30) — removida a afirmação de paridade com o primeiro modelo (não consta no README).
15. **claudes-c-compiler** (Fev #22) — removidos "100 mil linhas", "16 instâncias" e "US$ 20 mil em créditos" (não constam no README; confirmados: 100% escrito pelo Claude Opus 4.6; compila kernel Linux, TCC e Doom).
16. **CubeSandbox** (Abr #21) — removido "mais de 2 mil agentes num único servidor" (não consta no README; <60 ms e <5 MB confirmados).
17. **3DCellForge** (Mai #12) — removido o enquadramento em células biológicas/organelas: o README descreve um estúdio genérico de modelos 3D (a demonstração do projeto é com células).
18. **forkd → Sandstorm** (Mai #26) — repositório renomeado para **Sandstorm**; resumo reescrito a partir do README atual (v0.6: gVisor padrão, Firecracker como segundo backend; início de 84 ms em VM em nuvem e 100 ms em máquina KVM a partir de template aquecido); URL atualizada para `https://github.com/deeplethe/sandstorm`. O "101 ms" do vídeo corresponde aproximadamente aos 84–100 ms medidos no README; o runtime de fork é a v0.5.3.
19. **HRM-Text** (Mai #27) — "40 bilhões de tokens" removido; "até 1.000 vezes menos dados" → "150 a 900 vezes menos dados" (e 130–600x menos computação); "82,2 no DROP" → "82,3" (ARC-C 81,9 confirmado).
20. **nub** (Jun #13) — "15 ms contra mais de 400 do PNPM" → "11 ms contra 191 do pnpm exec (17x); dispatch de scripts ~24x mais rápido que o pnpm run".
21. **cnfast** (Jun #31) — "3,8x em 65 cargas de trabalho, zero divergências em 113.291 grupos" → "25x mais rápido que tailwind-merge + clsx em 58 repositórios reais"; removida a frase sobre templates marcados (não consta no README).
22. **scriptc** (Jul #12) — removidos QuickJS no modo dinâmico e "inicialização ~2 ms, binários 170–200 KB" (não constam no README).
23. **esp32-ai** (Jul #13) — "cerca de 9,5 tokens por segundo" → "9,88 tokens por segundo"; preço "US$ 8" removido (não consta no README).
24. **turbo-fieldfare** (Jul #18) — "5,1 a 6,3 tokens por segundo" → "5,5 a 6,8 tokens por segundo" (M2 medido); 14,3 GB de pesos confirmado.
25. **kimi-k3-in-c** (Ago #5) — "cerca de 1,7 TB" → "1,56 TB" (8,24 GB de pico e 26,5 s/token confirmados).
26. **JoyAI-Video-Edit** (Ago #26) — "30,19 quadros por segundo a 720×1280" → "30 quadros por segundo a 720×1248".

## Verificados sem alteração no resumo (40)

TOON, NeuTTS Air, PokeeResearchOSS, FLUX.2, witr, MicroQuickJS, sqlit, Quotio, tinypdf, NitroGen, TRELLIS.2, Planning with Files, json-render, Ralph, City Map Poster Generator, mapcn, Qwen3-TTS, 1Code, Engram, beautiful-mermaid, skills, HeartMuLa, taws, LingBot-World, Trellis, openfang, IronClaw, pinchtab, caveman, graphify, emdash, 9arm-skills, deepclaude, DeepSpec, eve, testsprite-cli, AgentENV, local-llm, fx, moli.

Ressalvas registradas nos selos:
- **NeuTTS Air** — os números "backbone 0.5B" e "janela de 248 tokens" do vídeo não constam no README (a janela de contexto é de 2048 tokens).
- **caveman** — o "até 75%" cabe nos exemplos do README (397→76 e 63→20 tokens), mas o próprio README registra com honestidade: contra a linha de base "be concise", /caveman corta 3% a mais na mediana e /ultracave 35% a mais.
- **taws** — o README também registra 30 serviços com 51 tipos de recursos cobrindo 95%+ do uso típico, além do headline "94+ tipos em 60+ serviços".
- **LingBot-World** — o README indica que as novidades passam para o repositório LingBot-World-Infinity.
- **graphify** — o número "71 vezes menos tokens por consulta" não consta no resumo nem foi encontrado no README.
- **Trellis** — os exemplos Zustand/linter são ilustrativos; o mecanismo (specs persistidas e injetadas por sessão) está no README.

## Não resolvidos — permanecem "A verificar" (15)

| Item | O que o README confirma | O que falta |
|---|---|---|
| DeepSeek-OCR (Monthly #1 #2) | Conversão de documentos em texto estruturado; tokens visuais Tiny 64 / Small 100 / Base 256 | Compressão "10x menor que tokens de texto" |
| Paper2Video (Monthly #1 #15) | Pipeline (slides, legendas, voz, talking head) e benchmark próprio | Ser o primeiro dataset/sistema do tipo |
| Supertonic (Nov #5) | ~66M de parâmetros; execução local via ONNX | "Até 167x mais rápido que o tempo real" |
| Z-Image (Nov #10) | 6B de parâmetros; <16 GB de VRAM; texto bilíngue | Qualidade comparável a modelos 10x maiores |
| Everything Claude Code (Jan #1) | Vitória no hackathon da Anthropic; 328 skills; hooks de lint/tipos | "Quase 40 mil estrelas" (contagem viva, não consta no README) |
| agent-browser (Jan #3) | CLI em Rust; daemon Playwright; snapshots compactos | Redução de "93% do contexto" |
| nanobot (Jan #21) | Gateway Python leve; WebUI; memória persistente; apps de chat | Contagens de linhas (4 mil vs 430 mil do OpenClaw) |
| nanobot (Fev #1) | Funções centrais; gateway leve | "99% menor que o OpenClaw" |
| zeroclaw (Fev #3) | Origem em Harvard/MIT; runtime em Rust | "<5 MB de RAM", "cold start de 10 ms" e sandbox de WebAssembly (o README lista sandboxes em nível de SO) |
| vinext (Fev #8) | Reimplementação da API do Next.js sobre o Vite; deploy no Workers | "Até 4x mais rápido" (benchmarks tratados no README como iniciais e direcionais) |
| obscura (Abr #12) | Motor headless em Rust; V8; endpoint CDP; variantes stealth | "<80 ms de inicialização, 30 MB de RAM por página" |
| autoagent (Abr #24) | Loop do meta-agente (modificar, testar, manter/descartar) | Liderança no leaderboard Spreadsheet Bench |
| smallcode (Mai #32) | Agente para LLMs pequenos (8B–35B); harness de benchmark próprio | "87% com modelo de 4B ativos" e o nome do benchmark |
| ponytail (Jun #1) | Benchmark (39 tarefas, Opus 5.5, 5 execuções); "menos código, menos custo, mais velocidade" | Percentuais 54% / 20% / 27% (não constam no texto do README; provavelmente nas imagens dos gráficos) |
| JoyAI-Echo (Jun #17) | Echo-LongVideo com banco de memória áudio-vídeo; 10+ minutos | Aceleração de "7,5x com destilação" |

## Observações de processo

- A primeira tentativa de download falhou silenciosamente em todos os itens por um bug no script: o item `resource` da resposta do CLI não tem o campo `type` — o conteúdo vem em `resource.text`. Corrigido e baixado novamente; nada foi inventado.
- 6 repos falharam no primeiro passe por case-sensibilidade de owner/repo no CLI (ex.: `Pokee-AI`, `HeartMuLa`, `FareedKhan-dev`): resolvidos com a capitalização exata e baixados.
- Um 429 e um timeout ocorreram no fim do download (HeartMuLa); após pausa, o README foi baixado. Nenhum item ficou sem README.
- O README do TOON é um symlink (`README.md` → `packages/toon/README.md`); o SHA do selo é o do arquivo de destino (`19e14096ef342d634af07a1acbeb904cf117608e`).
- Backup do JSON original em `/tmp/episodes-monthly-1-10.bak.json` (não versionado; apenas para conferência do diff).
- Scripts usados: `data/work/download_verify_day1.py` (download retomável), `data/work/decision_aid.py` (trechos por palavra-chave), `data/work/apply_verify_day1.py` (aplicação das 81 decisões).
