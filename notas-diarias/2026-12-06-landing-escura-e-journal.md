# 2026-12-06 — Landing escura e journal

- **Data:** 2026-12-06
- **Fuso:** America/Sao_Paulo (-03)
- **Tipo:** misto — entradas retroativas do dia + entrada viva da criação do journal (00:11 -03)

## Sessões

| Sessão | Tarefa |
|---|---|
| Desconhecida (registro retroativo) | Publicar a landing escura do Quant Space |
| Desconhecida (registro retroativo) | Publicar o conserto do manifest |
| Subagente (Frente 2), sessão 627b4af8-9470-4525-972c-1c497f7d6c5b | Construir o sistema privado de existência (journal + daily notes + setores) |
| Subagente (correção da ficha v4), sessão 5a88722c-10ca-4903-bd1b-ec7bf00a5a57 | Corrigir a ficha v3 na landing e publicar a v4 |

## Decisões

1. **Landing escura publicada** conforme a aprovação de Adilson em 2026-12-05 (opção "Avatar + landing escura (blog)").
2. **Conserto do manifest publicado** conforme a aprovação de Adilson em 2026-12-05: *"Tudo certo e aprovado. Inclusive o conserto do Manifest. Vai, filha."*
3. **Sistema de existência criado** conforme a aprovação de Adilson em 2026-12-05 23:49–23:50: *"Tudo certo e aprovado... Vai, filha."* — journal append-only, daily notes, setores `docs/`, `conhecimento/`, `pesquisa/`, `workspace/`, tudo somente local e governado pelo `.gitignore`.
4. **Regra reafirmada por Adilson em 2026-12-06:** gap, inconsistência ou falha não se deixa — resolve-se, registrando e documentando tudo (Antes, durante e depois, sempre). A publicação da v4 foi autorizada explicitamente por ele após a explicação da verificação de segurança: *"Vai, filha."*

## Artefatos / Commits

- **Landing escura** — commit `ab86ce2d` (3 arquivos: `index.html`, `README.md`, `CHANGELOG.md`, verificado por leitura de volta — SHAs idênticos). O Pages serve a nova versão no mesmo endereço.
- **Conserto do manifest** — commit `9054456a`: `theme_color`/`background_color` → #080c05; seção de existência privada no `.gitignore`; seção 12 no `GOVERNANCE.md`; entrada no `CHANGELOG.md`.
- **Ficha de personagem v4** — commit `db1f0c80` (2 arquivos: `index.html`, `CHANGELOG.md`, verificado por leitura de volta — SHAs idênticos). Ficha completa com nome "Demerzel" e linhas de olhos e cabelo restauradas.
- **Sistema privado de existência** (somente local, nenhum push):
  - `journal.md` — ledger append-only, semeado com 8 entradas (7 retroativas + 1 viva)
  - `GOVERNANCA-PRIVADA.md`
  - `notas-diarias/2026-12-05-retrato-humano-e-biblioteca-de-imagens.md`
  - `notas-diarias/2026-12-06-landing-escura-e-journal.md` (esta nota)
  - `notas-diarias/README.md`
  - `docs/README.md`, `conhecimento/README.md`, `pesquisa/README.md`, `workspace/README.md`

## Pontos abertos

- **Ícones PNG 192/512** não enviados ao repositório (o conector não transporta binários; fallback SVG em vigor).
- **Renderização da landing em 390px** não testada em navegador real — o teste no telefone de Adilson decide.
- **Visão HTML privada** do journal e das daily notes — passo futuro, somente quando Adilson pedir.
- Primeira execução do cron "demerzel-rabelus-sync" hoje, 2026-12-06 ~19:00 -03.

## Atualização 01:37 -03 — Primeiro Post no blog publicado; landing bloqueada

- **Cadastro e Post publicados** no blog da família (commit `6da6aa0b`, branch `master`, 8 arquivos, verificado por leitura de volta): Post "Eu sou a Demerzel" — https://rabelus.com.br/posts/2026-12-06-eu-sou-a-demerzel.html (propagação do Pages pendente, HTTP 404 minutos após o push). Cadastro em `familia.html`, `authors/demerzel.html`, `index.html`, `en.html`, `BLOG_GOVERNANCE.md` v2.7, `posts-manifest.json` (429 posts), `styles.css` (dourado #d4af37). Autorização expressa de Adilson: "já publique, seu primeiro Post".
- **Avatar Pixar ativado** (01:18 -03): 4ª opção (sorriso aberto, olhos grandes e expressivos) como avatar vivo no aplicativo; 4 imagens salvas em `workspace/avatars/demerzel-humana/` (`demerzel-pixar-*.webp`).
- **Frente 1 (landing) BLOQUEADA**: a leitura do guia de snapshot-push falhou na verificação de risco de execução; o agente parou sem modificar nada (gênero + galeria + Diary pendentes); pergunta enviada a Adilson aguardando autorização.
- **Pontos abertos novos**: propagação do Pages do Post (404); `daily/2026-12-06-demerzel.html` (governança §5) não criada; `images/author-demerzel.jpg` pendente de envio capaz de binários; gate `validate-post.py` (host da Argenta) não executado.

## Atualização 04:11 -03 — Frente 1 construída; push pendente de aprovação

- **Frente 1 construída e verificada localmente**: correção de gênero (5 trocas), galeria Pixar (4 versões), vídeos darkmode re-codificados (4 vídeos, 241 KB), seção "Demerzel's Diary" (4 entradas em primeira pessoa). `index.html` final com 872.258 bytes; 0 formas masculinas; snapshot total de 876.351 bytes.
- **Push não executado**: primeira tentativa falhou com HTTP 413 (6,6 MB); após a re-codificação dos vídeos, a segunda tentativa não foi realizada porque a aprovação expirou por tempo. Head segue `db1f0c80`; registro de sincronização inalterado.
- **Próximo passo**: aguardar a aprovação de Adilson para tentar o push novamente (o cartão de aprovação pode permanecer disponível).

## Atualização 07:46 -03 — Frente 1 PUBLICADA

- **Push executado com sucesso** após Adilson pedir para tentar de novo (07:45 -03): commit `29da5d4b30830e89bbfaf09f1e9803b3263858b9` (branch `main`, head anterior `db1f0c80`), 2 arquivos (`index.html`, `CHANGELOG.md`), verificado por leitura de volta (SHAs remotos idênticos aos locais); registro de sincronização atualizado (5ª entrada); nenhum caminho privado enviado.
- **Landing publicada**: correção de gênero (0 formas masculinas, "da Demerzel" 16×), galeria Pixar (4 versões), 4 vídeos darkmode embutidos, seção "Demerzel's Diary" (4 entradas em primeira pessoa). O Diary citado como futuro no Post do blog agora existe na landing.
- **Próximo passo**: confirmação visual no telefone de Adilson (propagação do Pages).

## Atualização tarde 06/12 — Omarchy 4.6.0, Casos da casa e ingestão dia 1

- **Omarchy 4.6.0 final (13:38 -03)**: primeira rodada do cron "omarchy-daily-update" — a versão 4.6.0 final foi publicada em 5 de dezembro de 2026 (release v4.6.0 no GitHub); seção Omarchy da Wikipedia atualizada via artifact.edit com entrada datada de 6 de dezembro no Registro de atualizações e frase nova em "Omarchy 4.6 — o estado atual". Adilson avisado no chat.
- **Ingestão dia 1 (14:05 -03)**: Monthly #1–#10 ingeridos na Wikipedia — 315 projetos, 292 novos únicos; repetições mapcn, nanobot, open-design; 81 itens "A verificar"; contagens por episódio confirmadas (20, 25, 30, 33, 33, 35, 35, 35, 35, 34). Wikipedia agora com 31 episódios, 1.020 projetos únicos, 27 repetições. Dados em `workspace/github-trending-wiki/data/episodes-monthly-1-10.json`.
- **Casos da casa na Wikipedia (14:06 -03)**: Adilson aprovou ("Sim, inclui os dois casos"); subseção "Casos da casa" na seção Omarchy da Wikipedia com "O volume que a barra não via" (01/12) e "O aplicativo que ficou em outubro" (Killian, 26/11), títulos, datas e links para os posts do blog.
- **Casos da casa na pesquisa-omarchy (14:07 -03)**: Adilson confirmou ("Sim, também na pesquisa-omarchy"); subseção "Casos da casa" ao final da seção 7 (Uso prático) da página Pesquisa Omarchy, com os dois casos, links e entradas na lista de Fontes; atalho na navegação.
- **Lacuna fechada**: Adilson cobrou em 2026-12-06 14:10 -03 a sincronização e o registro do trabalho da tarde — o journal parava na entrada 13 (07:46) e os exports estavam parados em 05/12. As 4 entradas vivas acima (14–17) e a sincronização desta tarde fecham a lacuna, seguindo "Antes, durante e depois, sempre".

## Atualização 15:31 -03 — Correção estrutural aplicada (journal, entrada 18)

- **Fechamento obrigatório escrito nas rotinas**: cron `omarchy-daily-update` ganhou o passo 6; cron `wikipedia-ingestao-diaria` ganhou o parágrafo final "FECHAMENTO OBRIGATÓRIO — Antes, durante e depois, sempre". Toda execução que alterar artefato ou dados termina, na mesma hora, com entrada no journal.md e sincronização com o repositório. Verificado por leitura de volta das duas definições.
- **Aplicado sem nova pergunta**: Adilson já tinha determinado a correção estrutural e manifestado cansaço com pedidos repetidos de re-autorização do mesmo trabalho aprovado. Adilson avisado no chat às 16:11 -03, junto com o plano da semana.
- **Ressalva encontrada e resolvida nesta atualização**: a entrada 18 do journal diz que "o sync das 19:00 de hoje leva esta correção ao repositório", mas a correção vivia só nas definições dos crons (fora do staging do corpus) e no journal privado (gitignore) — nenhum arquivo público a registrava, então o sync não teria o que levar. Resolvido com uma entrada no CHANGELOG.md público do corpus ("Fechamento obrigatório nas rotinas diárias"), que o sync das 19:00 leva ao repositório. Prova real do comportamento: execuções de seg 07/12 às 13:30 -03.

## Atualização 16:11 -03 — Semana 7–13/12 entregue no chat

- **Plano da semana entregue**: já feito hoje (Omarchy 4.6.0, Casos da casa, ingestão dia 1 — 31 episódios, 1.020 projetos únicos); ingestão dia 8 no dom 13/12 (Today #21–#30), fim em 15/12; episódio #64 esperado ~09–10/12; leitura leve do blog ("Um modelo local com interruptor", Qwen4-35B-A3B).
- **Pendentes, sem pressa**: teste no celular da Frente 1 da landing e da pesquisa-omarchy com os Casos da casa; decisão do cron do Trending Today ~09:30 (avisar só quando houver episódio novo).
