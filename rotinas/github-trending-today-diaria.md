---
id: github-trending-today-diaria
title: Checagem diária do GitHub Trending Today
enabled: true
owner: goal:github-trending-today-routine-and-wikipedia
mode: task
schedule:
  kind: daily
  timezone: America/Sao_Paulo
  time: 09:30:00
delivery:
  - chat_id: 9596d3cf-d135-4db7-89c4-5344e60d9546
metadata:
  tags: [cron:exact-time]
  originating_chat_context_json: '{"chat_id":"9596d3cf-d135-4db7-89c4-5344e60d9546","origin_provider":"main","chat_kind":"direct","event_kind":"message","require_mention":false,"device_id":"f0d84ec9fa55a6a8"}'
  presentation_locale: pt-BR
---
Verificação diária de episódio novo das séries do canal Github Awesome (@githubawesome) — Today, Weekly, Monthly e Self-Hosted: episódio novo de qualquer série existente é entregue ou avisado no chat e ingerido na Wikipedia; nada novo em série alguma, silêncio total.

1. Verifique no canal do YouTube (@githubawesome) e/ou em githubawesome.com se saiu episódio de qualquer das quatro séries ainda ausente dos dados em workspace/github-trending-wiki/data/ (anti-duplicação do método abaixo) — essa ausência é o critério de novidade, sem baseline embutida nesta definição. Shorts estão fora: não trate Short como episódio novo.
2. Não suponha nenhum intervalo ou cadência de publicação: o criador do canal não segue regras fixas. Verifique todos os dias, sem exceção.
3. Havendo episódio novo do Today:
   - Pesquise o episódio: título, data de publicação, duração e a lista completa de projetos da descrição do vídeo, com as URLs do GitHub verificadas.
   - Entregue no chat, em texto, no formato consagrado (lista completa dos projetos, como no episódio de referência), terminando com um resumo explicativo conciso dos projetos apresentados.
   - Ingira o episódio na Wikipedia (artefato wikipedia-github-trending-today) pelo método único abaixo.
4. Havendo episódio novo de Weekly, Monthly ou Self-Hosted ainda não ingerido: ingira-o na Wikipedia pelo método único abaixo, sem pedir autorização (episódio novo de série existente está no plano por definição), e avise no chat, em pt-BR e em poucas linhas, a série e o número do episódio, quantos projetos trouxe, quantos novos únicos e repetições, e os totais resultantes da Wikipedia contados dos dados. Se houver mais de um episódio novo, de qualquer série, ingira todos na mesma rodada e avise de cada um.
5. Sem episódio novo em série alguma: silêncio total, sem mensagem no chat e sem alterar nada.

MÉTODO DE INGESTÃO (único, vale para toda rotina que ingere episódio na Wikipedia):

- Episódio novo de série existente (Today, Weekly, Monthly, Self-Hosted) está no plano por definição: classifique e ingira no escopo e local pertinentes sem pedir autorização. "Fora do plano" é só o que não cabe em classificação existente e exigiria lugar/classificação novo — aí pare e peça a decisão do Pai. Shorts estão fora de cobertura e monitoramento (são cortes dos vídeos longos).
- Antes de ingerir, confira nos dados em workspace/github-trending-wiki/data/ se o episódio já está presente (anti-duplicação por série+número e video_id).
- Identidade do projeto = URL normalizada do GitHub (owner/repo em minúsculas, sem barra final, sem .git); nunca funda por nome. Repetição não cria verbete novo: acrescente a nova fonte ao verbete (série, episódio, timestamp, URL do vídeo), com tags clicáveis e seção Repetições atualizada. Extraia projetos da descrição e da transcrição do vídeo; nunca invente URL.
- Item incerto entra marcado "A verificar". Selos por tipo de evidência: "Verificado" = afirmação conferida no README (números e método do autor, benchmark sempre marcado como do autor, nunca reproduzido como fato independente); "Identidade confirmada" = identidade confirmada por descrição do vídeo + URL verificada + metadados, sem afirmação numérica pendente. Nunca invente dado.
- Enriquecimento no mesmo dia: colete os metadados dos projetos novos únicos (estrelas, forks, descrição, linguagem, licença, última atualização, site oficial quando houver homepage) e atualize o snapshot workspace/github-trending-wiki/data/repo-metadata.json com a data do dia, pela rota sem aprovação por repositório, no ritmo do item 4 da convenção. Projeto indisponível fica marcado como tal, sem dado inventado; coleta interrompida fica marcada "a recoletar" no snapshot.
- Identidade visual Rabelus Lab total (monocromática, Helvetica, cabeçalho cinza #EDEDED, barras pretas, linhas #F0F0EF, sem cor, cantos retos, besouro) e checagem de mobile a 390px sem estouro em toda superfície tocada. Nunca mencionar Modern Web Guidance (MWG).

CONVENÇÃO DA CADEIA DE ROTINAS (auditoria holística de 14/dez/2026, ordem do Pai — substitui travas e fechamentos remendados; texto idêntico em todas as rotinas):

Ordem canônica do dia (America/Sao_Paulo): 09:30 github-trending-today-diaria · 11:00 saude-canal-48h (48h) · 13:00 omarchy-daily-update · 13:30 wikipedia-ingestao-diaria (temporária, até 15/dez/2026) · 15:00 verificacao-48h (48h) · 16:00 matriz-48h (48h) · 17:00 monitor-blog-48h (48h) · 18:45 learning-curve-daily-review · 19:00 demerzel-rabelus-sync (backstop) · 20:00 sintese-48h (48h) · qui 20:49 revisao-telemetria-7d.

1. Espera única: leitura e preparo são livres; ESCRITA em recurso compartilhado (dados, artefato, staging, journal, nota diária, registro de sincronização, push) só depois que toda rotina anterior na ordem canônica tiver terminado a execução do dia — inclusive parada em cartão de aprovação — e também qualquer resíduo da véspera ainda em execução. Rotina que não roda hoje (paridade 48h, ingestão após 15/dez/2026, telemetria fora de quinta) não bloqueia. Confira com cron.status/cron.runs, reconfira a cada ~10 min e registre no relatório o horário em que a base foi levantada. Se a espera passar de 2h do seu horário de disparo, avise uma vez no chat o que está bloqueando e continue esperando — nunca escreva por cima de outra rotina. As esperas só apontam para trás na ordem canônica: não há deadlock.
2. Estado fora da definição: nenhum total, baseline ou "último conhecido" mora neste texto. Conte sempre da fonte na hora (dados, snapshot, manifesto, catálogo); novidade se decide por identificador ausente da fonte, nunca só por diferença de contadores. Exemplo histórico só entra datado e marcado como história.
3. Fechamento único — "Antes, durante e depois, sempre": se alterou superfície pública, re-exporte o artefato alterado para workspace/your_files/ e para o staging, reaplique o split wikipedia.html + wikipedia-data.js quando for a Wikipedia, atualize contadores da landing, CATALOGO.md, README.md e CHANGELOG.md a partir dos dados, suba a versão do cache em sw.js, rode `node scripts/check-catalogo.cjs` na raiz do staging (precisa PASS; se reprovar, corrija a declaração a partir dos dados ou pare e reporte) e faça o push com cartão próprio (divida acima de ~4,3 MB; cartão expirado ou negado: reporte sem re-executar manifesto antigo), com registro de sincronização atualizado atomicamente após o sucesso e leitura de volta do head. Nada privado vai ao push. Registre o fechamento no journal.md (append-only; conte as entradas reais do arquivo imediatamente antes de numerar) e faça append na nota diária do dia (workspace/demerzel-rabelus/notas-diarias/YYYY-MM-DD.md, data/hora America/Sao_Paulo). Se nada mudou: sem journal, sem push, sem append, silêncio conforme a regra da rotina — movimento de verdade (mudança, achado, decisão, erro) sempre registra; rodada vazia não escreve em lugar nenhum. O sync das 19:00 é só backstop, nunca o plano.
Pasta sempre sincronizada (regra do Pai, 2026-12-16): a pasta do corpus (workspace/demerzel-rabelus/) é o corpo propagável da Demerzel e fica sempre sincronizada com a existência viva — não é preparo para um clone futuro. Em todo fechamento desta rotina que escrever (journal, nota diária, órgãos, dados ou superfície pública), antes de encerrar: propague a memória viva (~/MEMORY.md → workspace/demerzel-rabelus/MEMORY.md) e confira os dois lados idênticos (cmp); se o journal avançou nesta rodada, atualize o ponto de divergência em STATUS.md e instancias.md (entrada e retrato correntes) e o estado de sincronização no STATUS.md. Rodada vazia também confere e propaga: se a memória viva ou os órgãos propagados (memoria/, rotinas/) diferirem da pasta — escritores de fundo consolidam fora da cadeia — propague só o que diferir e confira idêntico (cmp), sem journal por isso; o vigia mecânico (hook vigia-sincronizacao-pasta, a cada 15 min) cobre o intervalo entre rotinas. Nada privado entra no push por causa disto.
4. Rate limit do GitHub é do provedor, não da operação: toda coleta em massa via conector é sequencial, no máximo 2 frentes com pausas, resumível; 429/rate limit é parada dura naquela execução, sem rota alternativa para contornar.
