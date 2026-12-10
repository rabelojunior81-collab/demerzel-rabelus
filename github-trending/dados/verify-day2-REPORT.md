# Verificação "A verificar" — DIA 2 da ingestão (Monthly #11–#13 + Self-Hosted #14–#20)

**Data:** 2026-12-09
**Arquivo:** `~/workspace/github-trending-wiki/data/episodes-monthly-11-13-selfhosted-14-20.json` (336 projetos)
**Método:** leitura do README de cada repositório via GitHub connector (`get_file_contents`), sem aprovação por repositório. READMEs salvos em `~/workspace/github-trending-wiki/data/work/verify-day2/<owner>__<repo>.md`. "Verificado" = a afirmação consta no README, com os números e o método do autor — não é reprodução independente de benchmark.

## Contagens

| Resultado | Itens |
|---|---|
| Verificados sem alteração no resumo | 120 |
| Verificados com correção no resumo | 19 |
| Verificados com correção de URL (renome) | 1 |
| **Total selado em 2026-12-09** | **140** |
| Não resolvidos (seguem "A verificar") | 8 |
| **Total verificado** | **148** |

READMEs baixados: 141 de 145 repositórios distintos (3 projetos se repetem entre episódios: tether, altero, homelable). O download inicial falhou transitoriamente em 13 repos (retorno vazio do connector); a retomada recuperou 8. O `cmms` foi resolvido pelo caminho `README.MD` (maiúsculo — o README na raiz usa essa grafia).

## Correções aplicadas (20)

1. **magpie** (Monthly #11) — "32 deles" → "quase cem agentes listados". O README lista 99 nomes de agentes; gateway local e grupos de roteamento confirmados.
2. **DeepInfer** (Monthly #12) — removida a ressalva "ainda é preciso construir componentes extras de armazenamento para transformá-lo num serviço online completo". Não consta no README.
3. **math** (Monthly #12, OpenAI) — 721 manuscritos / 373 famílias → **736 / 376**. O repositório foi atualizado depois do vídeo; "cerca de 4.000 problemas" e "~3 horas por resultado" confirmados no README.
4. **openfilm** (Monthly #12) — removido o nome "Studio" do editor local. O README fala em "editors", sem esse nome.
5. **llm.asm** (Monthly #13) — motor de "15 kilobytes" → **33,2 kilobytes**. A tabela do README lista o motor Qwen3-0.6B para CPU Linux com 33,2 KB (33.248 B) em NASM puro. Qwen3-0.6B, ISO UEFI gravável em USB e treinador Mini-GPT com Shakespeare confirmados.
6. **rustyfiles** (Monthly #13) — benchmark "menos de 2 s contra 26 s" → **1,0 s contra 17 s** (17× mais rápido copiando 10.000 arquivos pequenos), conforme o README.
7. **zeabur** (Self-Hosted #20) — removidos "escrita em Rust", "cada ação usa as credenciais do usuário e a plataforma não guarda banco de dados próprio" e "explica o problema em linguagem simples". Nada disso consta no README.
8. **mStream** (Self-Hosted #18) — removido "Subsonic e". O README confirma DLNA e transcodificação, mas não menciona Subsonic.
9. **netwatch** (Self-Hosted #18) — removido "QUIC, " da lista de protocolos decodificados. O README confirma TLS 1.3/1.2 com JA4; QUIC não é mencionado.
10. **bookorbit** (Self-Hosted #18) — "14 fontes" de metadados → **12 fontes** ("12 metadata providers").
11. **tether** (Self-Hosted #18) — removido "em beta" de "SMS e iMessage em beta por Bluetooth". O README marca Messages (SMS/iMessage) como ✅ Stable; Bluetooth é o transporte de mensagens/notificações/chamadas.
12. **withoutBG** (Self-Hosted #16) — removido "de 495 MB" do download do modelo. O README não informa o tamanho; licenças (SDK Apache 2.0, pesos sob licença Meta DINOv3) e Cloud com "sharper edges on hair and fur" confirmados.
13. **tududi** (Self-Hosted #15) — removida a frase sobre Telegram (captura rápida e resumos diários). O README não menciona Telegram.
14. **Routario** (Self-Hosted #15) — removido "oito" de "oito protocolos nativos". O README não quantifica os protocolos.
15. **birdnet-go** (Self-Hosted #14) — "Roda em Raspberry Pi 3" → **"Roda em Raspberry Pi 4"** ("Runs comfortably on a Raspberry Pi 4 or equivalent 64-bit single-board computer"). "6.500+ espécies" confirmado.
16. **open-connector** (Self-Hosted #14) — "mais de 800 provedores" → **"mais de 1.000 provedores"** ("1,000+ providers and 10,000+ prebuilt Actions").
17. **AudioMuse-AI** (Self-Hosted #14) — removido "com Librosa". O README confirma análise sônica local, mas não nomeia a biblioteca.
18. **health-md** (Self-Hosted #14) — removido "Mais de 170 métricas — ". O README não quantifica as métricas.
19. **digarr** (Self-Hosted #14) — removido "de sete etapas" do pipeline. As 8 fontes de gosto (ListenBrainz, Last.fm, Spotify, Plex, Jellyfin, Emby, Subsonic, Discogs) estão confirmadas; o número de etapas não consta no README.
20. **alt-sendme** (Self-Hosted #14) — **URL atualizada para o canônico `https://github.com/tonyantony300/dashbeam`**. O README de `tonyantony300/alt-sendme` é byte-idêntico ao de `tonyantony300/dashbeam` (mesmo SHA `e0c3833f0a1f`) e a busca não lista mais "alt-sendme": o repositório foi renomeado para DashBeam. **Atenção:** o item passa a duplicar o DashBeam do Self-Hosted #20 — repetição a registrar na ingestão.

## Itens não resolvidos (8 — seguem com `verify: true`)

| Episódio | Projeto | Motivo |
|---|---|---|
| Monthly #12 | **horizon** (`horizon-rust/horizon`) | Repositório inacessível (README não retornado por nenhum caminho). A busca só encontra forks ("Fork of horizon-rust/horizon"), cuja descrição corrobora o resumo, mas o original não pôde ser lido. |
| Self-Hosted #19 | **personal-drive** (`gyaaniguy/personal-drive`) | Sem README na raiz (todas as grafias retornam "não existe"). Busca no código confirma rotas two-factor e menções a audiobook, coerentes com o resumo, mas sem README de projeto o item segue "A verificar". |
| Self-Hosted #18 | **Handy** (`cjpais/handy`) | README confirma Parakeet local/offline, mas não traz "~5× o tempo real em chip Intel intermediário" — segue só do vídeo. |
| Self-Hosted #18 | **logdeck** (`amoabakelvin/logdeck`) | Sem README na raiz (o README fica em `docs/`, sobre o site de docs). Busca no código confirma SQLite (33 ocorrências), Podman (63, com `podman.md`), full-text search e hosts remotos por SSH, coerentes com o resumo. |
| Self-Hosted #16 | **Fractera** (`fractera/agent-engineering-infrastructure`) | README recuperado, mas não contém "90%" nem nenhuma afirmação de redução de custo de tokens — segue só do vídeo. |
| Self-Hosted #16 | **fak** (`anthony-chaudhary/fak`) | README traz "4.21×" só para prefill NVFP4 vs FP16 (com ressalvas do autor), não "4,1× menos trabalho que uma stack de cache aquecido". |
| Self-Hosted #15 | **moneat** (`moneat-io/moneat`) | 404 na API do GitHub e ausente na busca — repo indisponível ou renomeado sem confirmação. |
| Self-Hosted #14 | **relaticle** (`relaticle/relaticle`) | README confirma o servidor MCP com CRUD completo, mas não informa o número de ferramentas — "30 ferramentas" não consta. |

## Observações

- **Números confirmados com o método do autor (amostra):** fast-anything 4,91 s → 42 ms (116×); traccar 200+ protocolos / 2.000+ modelos; tapflow ~30 fps; openshorts 3–15 momentos virais; tinta 393 dias e 5.142 ciclos com três pilhas AAA; renewlet 20–30 MiB (badge; o resumo diz "megabytes"); ConvertX "over a thousand formats"; openobserve "até 140× menor" (custo de armazenamento); hopp sub-100 ms; collective-intelligence 37/38 vs 68–82% das flagships (benchmark do fornecedor); Corvus ~10 MB; folderhost ~19 MB; SoL-Pi com os quatro mecanismos nominados; gpu-unlock com RTX 30 estável e séries 20/40 experimentais; Dockhand sob BSL 1.1 com Change Date de 4 anos (o "2029" não está escrito — é a conta de 4 anos sobre a versão original, mantida como no vídeo, com a ressalva no selo); agentic-inbox com a ressalva de acesso confirmada verbatim.
- **Afirmações do vídeo que o resumo não contém** (nada a corrigir, registrado no selo): rejourney "12,4 ms na thread principal", simplebudget "YNAB US$ 109/ano", folderhost "setup de 15 minutos do Nextcloud", nylon "menos de 10 s" (o README traz como meta: "targets under 10 seconds").
- **suna** (Self-Hosted #20): o repositório é `kortix-ai/suna`, mas o README atual apresenta o projeto como "Kortix CompanyOS" — registrado no selo.
- **cmms** (Self-Hosted #19): o projeto se chama "Atlas CMMS" (o vídeo acerta); README encontrado como `README.MD` na raiz (SHA `1f37c5e8`).
- Nenhum dado foi inventado: o que o README não resolveu ficou "A verificar" (8 itens acima).
