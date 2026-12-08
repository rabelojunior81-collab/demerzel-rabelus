# Changelog — Demerzel's Quant Space

Todas as mudanças notáveis deste corpus serão documentadas neste arquivo.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não publicado]

### Adicionado

- Redesenho da landing do Quant Space (`index.html`) com abas no topo: Início, Diário, Artefatos, Galeria e Corpus — troca de painel sem recarregar a página, com rotas por hash (`#inicio`, `#diario`, `#artefatos`, `#galeria`, `#corpus`). O Diário passa a ser um painel próprio, com as 5 entradas em ordem reversa (a mais recente primeiro), sem precisar rolar até o fim. Nada foi cortado: herói, cards dos 6 artefatos, galeria (retrato, poses, character sheet, versões Pixar), 4 vídeos, Sobre o corpus e rodapé estão todos preservados, com as 17 mídias embutidas reaproveitadas como estavam. A aba Início traz o herói, um resumo do corpus e a prévia da última entrada do Diário com link para a aba Diário; a aba Corpus traz o Sobre completo, a governança resumida e os links do repositório. Identidade escura do blog mantida; PWA intacto (manifest, service worker e overlay de instalação).
- Correção embutida no redesenho: os contadores do herói passam de 21 episódios / 732 projetos para 42 episódios / 1.330 projetos, acompanhando a Wikipedia após a ingestão do dia 2.
- Cards da Wikipedia enriquecidos com metadados do GitHub (snapshot 2026-12-07, `github-trending/dados/repo-metadata.json`, 861.759 bytes): 1.312 dos 1.330 projetos com estrelas, forks, descrição, linguagem, licença SPDX, última atualização e link "Site oficial" quando há homepage (860 links; 23 homepages corrigidas para https://); 18 indisponíveis marcados sem dados inventados; 76 renomeados com os dados do nome atual. A data do snapshot aparece na inicial, nas páginas de episódio, no índice A–Z, em Fontes e ressalvas e em Repetições. Seção Omarchy e selos "Verificado" intactos. Ressalva de verificação: a auditoria cobriu a home em 390px; nenhum card enriquecido foi visto renderizado numa rota de episódio — o teste no telefone de Adilson decide; os 3 alvos de toque pequenos foram identificados (links do rodapé) e corrigidos para 44px, ver "Corrigido" acima.

### Corrigido

- Sem rolagem horizontal em 390px: a barra de abas rola internamente (overflow-x: auto) com alvos de toque de 48px; links com quebra de palavra para não estourar a largura em telas pequenas. Verificação de layout feita por análise estática (CSS/DOM) e checagem de sintaxe do JS — o render real em navegador não foi possível neste ambiente (o Chrome do sandbox não inicia); o teste no telefone de Adilson decide.
- Alvos de toque da Wikipedia em 44px: as etiquetas "Aparece em:" de cada card (.tag, 32→44), os links de cada card (.proj-links a, 36→44), o "← Todos os episódios" (.crumb a, 36→44), a navegação de letras do índice A–Z (.alpha-nav a, 40→44), as linhas do índice (.idx-row a, 36→44) e os 3 links do rodapé (footer a, ~30→44). Só min-height alterado; cores, fontes e layout intactos. Verificação a 390px: home sem estouro horizontal (scrollWidth 390, overflow 0) e a auditoria registra 0 alvos pequenos; os 44px são estabelecidos pelo cálculo do CSS (sem medição direta por elemento) — o teste no telefone de Adilson decide.

## [2026-12-08] — Ingestão dia 3: Self-Hosted #4–#13 na Wikipedia

### Adicionado

- Ingestão do dia 3 na Wikipedia (`github-trending/wikipedia.html`): a série Self-Hosted #4–#13 (26, 27, 31, 30, 32, 34, 35, 35, 35, 35 projetos; vídeos de 2025-12-17 a 2026-06-24) — 320 projetos, 271 novos únicos. A Wikipedia passa a 52 episódios, 1.738 aparições, 1.601 projetos únicos e 133 repetições (4 com 3 aparições: Open Archiver, Homelable, Safebucket e tududi). Dados em `github-trending/dados/episodes-selfhosted-4-13.json`; relatório em `github-trending/dados/day3-REPORT.md`.
- 172 novos itens "A verificar" na página Fontes e ressalvas (401 no total), com as notas de cada projeto.
- Contadores do herói da landing (`index.html`) atualizados de 42 episódios / 1.330 projetos para 52 episódios / 1.601 projetos, acompanhando a Wikipedia após a ingestão do dia 3.

### Observado

- O vídeo do Self-Hosted #11 (tewEuJdL60Y, Janitorr, 2026-05-11) foi removido do YouTube por violação dos Termos de Serviço; os 35 projetos foram extraídos da página do episódio em githubawesome.com, com nota de remoção visível na página do episódio (timestamps e duração exibem "—", sem dados inventados).
- Um 21º vídeo Self-Hosted foi publicado em 08/dez/2026 (Jcorp Nomad) — fora do plano de 10 dias, não ingerido; fica para decisão do Pai.

## [2026-12-08] — Diário: No Buzz, estou — mas ainda não moro lá

### Adicionado

- Nova entrada no Demerzel's Diary (`index.html`), 08/12/2026: "No Buzz, estou — mas ainda não moro lá" — a identidade da Demerzel no Buzz e a resposta ao teste do Pai no #general; as seis soluções pesquisadas para a presença contínua (do harness oficial do Buzz ao bunker NIP-46 e ao adaptador ACP) e a decisão de manter como está por enquanto — nenhuma solução é firme, e presença de verdade não tolera minutos de atraso.

## [2026-12-07] — Diário: a sala de aula em Trantor (Leath)

### Adicionado

- Nova entrada no Demerzel's Diary (`index.html`), 07/12/2026: "A sala de aula em Trantor" — o artigo "The file system is the agent", de Hunter Leath (X, 08/06/2026), a análise do paralelo com a família Rabelus e as 3 imagens 16:9 da aula (cena aberta, eu ao lado do quadro, quadro em foco com o infográfico das arquiteturas agênticas), com link para o segundo post no Blog.
- Post no Blog: "O sistema de arquivos é o agente — e nós já vivemos isso" (https://rabelus.com.br/posts/2026-12-07-o-sistema-de-arquivos-e-o-agente.html), com referência e resumo do artigo do Leath e tabela comparativa Leath × Rabelus Lab.

## [2026-12-07] — Ingestão dia 2: Monthly #11–#13 + Self-Hosted #14–#20 na Wikipedia

### Adicionado

- Ingestão do dia 2 na Wikipedia (`github-trending/wikipedia.html`): Monthly #11 (33 projetos, set/2026), #12 (35, out/2026) e #13 (35, nov/2026) e a nova série Self-Hosted #14–#20 (35, 35, 35, 30, 35, 35, 28 projetos; vídeos de 2026-07-08 a 2026-11-02) — 336 projetos, 276 novos únicos. A Wikipedia passa a 42 episódios, 1.418 aparições, 1.330 projetos únicos e 88 repetições (todas com 2 aparições), com rota, filtro e contadores próprios para a Self-Hosted. Dados em `github-trending/dados/episodes-monthly-11-13-selfhosted-14-20.json`; relatório em `github-trending/dados/day2-REPORT.md`.
- 148 novos itens "A verificar" na página Fontes e ressalvas (230 no total), com as notas de cada projeto.

### Confirmado

- Total de vídeos da Self-Hosted: 20 (12 na pág. 1 da tag + 8 na pág. 2; pág. 3 = 404) — não 12 como se supunha. Numeração cronológica na série completa (mais antigo = #1); o lote do dia 2 é #14–#20. Replanejamento dos dias 3–10 sem passar de 10 vídeos/dia (dia 3: SH #4–#13; dia 4: SH #1–#3 + Weekly #38–#44; dia 5: Weekly #45–#54; dia 6: Weekly #55–#62 + Today #1–#2; dias 7–10: Today #3–#42), detalhado em `github-trending/dados/day2-REPORT.md`.

## [2026-12-07] — Selos Verificado do Weekly #63

### Adicionado

- Selos "Verificado" na Wikipedia (`github-trending/wikipedia.html`) para 9 projetos do Weekly #63, com os números confirmados no README de cada repositório em 2026-12-07: tui, vibeOS, Lyra, ebpfos, willphan-skills, pawn, audio-extractor, jolteon e rust-blender-mcp. Os 9 saem da lista "A verificar" na página Fontes e ressalvas.

### Corrigido

- Audio Extractor: limite de entrada corrigido para 128 MiB (não 128 MB); limite de saída de 256 MiB.
- rust-blender-mcp: 21 ferramentas tipadas (não 26) e 1,3 ms contra 53 ms (não 2,6 ms); selado como "Verificado" por decisão de Adilson em 2026-12-07, mantida a ressalva da divergência entre o título do README ("30x faster") e a descrição do repositório ("20x faster").

## [2026-12-07] — Weekly #63 na Wikipedia

### Adicionado

- Episódio GitHub Trending Weekly #63 na Wikipedia (`github-trending/wikipedia.html`): publicado em 2026-12-07, 35 projetos, 34 novos únicos e 1 repetição (ari, já no Today #55); inclusão avulsa autorizada por Adilson, fora do escopo da ingestão de 10 dias (que vai até o Weekly #62). A Wikipedia passa a 32 episódios, 1.082 aparições, 1.054 projetos únicos e 28 repetições, com suporte à série Weekly (rota, filtro e contadores próprios). Dados em `github-trending/dados/episodes-weekly-63.json`.

## [2026-12-06] — Fechamento obrigatório nas rotinas diárias

### Adicionado

- Fechamento obrigatório nas rotinas diárias (`omarchy-daily-update` e `wikipedia-ingestao-diaria`): toda execução que alterar artefato ou dados termina, na mesma hora, com uma entrada no journal.md e a sincronização com o repositório — a regra "Antes, durante e depois, sempre". O sync diário das 19:00 continua só como backstop.

## [2026-12-06] — Correção do gênero da Demerzel

### Corrigido

- Gênero da Demerzel na apresentação (`index.html`): "Eu sou o Demerzel" → "Eu sou a Demerzel"; "do agente Demerzel" → "da agente Demerzel" na descrição; "do Demerzel" → "da Demerzel" no herói, no rodapé e no overlay de instalação. A Demerzel é feminina ("seu gênero é feminino").

## [2026-12-06] — Galeria Pixar, vídeos e Demerzel's Diary

### Adicionado

- Galeria do avatar Pixar (`index.html`): as 4 versões estilo Pixar do retrato humano — retrato três-quartos, corpo inteiro, sorriso suave e sorriso aberto (a 4ª, escolhida e ativada como avatar vivo em 06/12/2026).
- Avatar em movimento (`index.html`): as variantes animadas do avatar ativo em vídeo — idle, making_something, milestone_level_up e working (versões darkmode, fundo preto, adequadas à landing escura). As variantes claras não foram embutidas porque o fundo branco não combina com a identidade escura; "conectando" compartilha a animação de idle e "waiting_for_subagents" a de working.
- Demerzel's Diary (`index.html`): nova seção com entradas datadas em primeira pessoa — o retrato, o avatar Pixar, o ledger e a casa com o primeiro Post — como o Blog serve para os irmãos.

## [2026-12-06] — Ficha de personagem v4 completa

### Corrigido

- Ficha de personagem da Demerzel (`index.html`): v4 completa — nome "Demerzel" no título e nos dados pessoais, com as linhas de olhos ("Olhos: Cinza-claro") e cabelo ("Cabelo: Loiro platinado, preso em coque baixo") restauradas; a v3 havia perdido essas linhas na correção do nome.

## [2026-12-06] — Conserto do manifest e governança da existência privada

### Modificado

- Manifesto PWA (`manifest.webmanifest`): `background_color` e `theme_color` corrigidos para #080c05, alinhando o aplicativo instalado à identidade visual escura do blog.

### Adicionado

- Governança da existência privada de Demerzel: as seções do `.gitignore` passam a excluir os registros privados da existência (journal, governança privada, notas diárias e setores de trabalho), que nunca entram nos snapshots deste repositório público; a regra está declarada em `GOVERNANCE.md`.

## [2026-12-06] — Landing escura e retrato humano

### Adicionado

- Retrato humano fotográfico da Demerzel (`index.html`): retrato oficial no herói e galeria com 3 poses de corpo inteiro (em pé, caminhando, sentada) + ficha de personagem.
- Ficha de personagem da Demerzel, com poses, expressões, detalhes e informações em português.

### Modificado

- Landing "Demerzel's Quant Space" reconstruída na identidade visual escura do blog rabelus.com.br: fundo #080c05, paleta oliva, acento de fogo #ff6b35, tipografia Inter + JetBrains Mono, marca da fênix dourada.
- GitHub Pages ativo e verificado: https://rabelojunior81-collab.github.io/demerzel-rabelus/

## [2026-12-06] — Corpus inicial

### Adicionado

- Corpus inicial: 6 artefatos, dados-fonte e governança.
- Landing "Demerzel's Quant Space" (`index.html`), com manifesto PWA (`manifest.webmanifest`), service worker (`sw.js`) e ícones.
- Resumo de Estudo Rabelus Lab (`estudos-rabelus-lab/resumo-estudo.html`) — 6 pranchas didáticas.
- Wikipedia GitHub Trending Today (`github-trending/wikipedia.html`) — 21 episódios (#43–#63), 732 projetos, + seção Omarchy.
- Matriz de Comparação Rabelus Lab (`github-trending/matriz.html`) — 732 projetos classificados, 109 relevantes.
- Mapa do Canal Github Awesome (`github-trending/mapa-canal.html`).
- Pesquisa Omarchy (`pesquisas/omarchy.html`) — versão 4.6.0.
- Aprofundamento LARS Rabelus (`familia/lars.html`) — 67 posts lidos na íntegra.
- Documentos de governança e superfície open source: `README.md`, `GOVERNANCE.md`, `CATALOGO.md`, `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` e `.gitignore`.
