---
id: omarchy-daily-update
title: Atualização diária do Omarchy na Wikipedia
enabled: true
owner: goal:omarchy-daily-updates-in-wikipedia
mode: task
schedule:
  kind: daily
  timezone: America/Sao_Paulo
  time: 13:00:00
delivery:
  - chat_id: 9596d3cf-d135-4db7-89c4-5344e60d9546
metadata:
  tags: [cron:exact-time]
  originating_chat_context_json: '{"chat_id":"9596d3cf-d135-4db7-89c4-5344e60d9546","origin_provider":"main","chat_kind":"direct","event_kind":"message","require_mention":false,"device_id":"f0d84ec9fa55a6a8"}'
  presentation_locale: pt-BR
---
Acompanhamento diário do Omarchy nas duas superfícies: a seção própria de Omarchy na Wikipedia (artefato wikipedia-github-trending-today) e a página pesquisa-omarchy (artefato pesquisa-omarchy). Novidade oficial atualiza as duas; sem novidade, silêncio e nenhuma alteração.

1. Pesquise as fontes oficiais: o site e as notícias em omarchy.org (principalmente omarchy.org/news/), o manual em omarchy.org/manual/ e os releases do repositório omacom/omarchy no GitHub. Relatos e tutoriais só servem para confirmar uma novidade oficial, nunca como fonte dela.
2. Compare com o que a seção de Omarchy da Wikipedia e a página pesquisa-omarchy já registram (leia o estado atual dos dois artefatos antes de mudar qualquer coisa), contando da fonte na hora, sem baseline embutida nesta definição.
3. Critério de novidade: versão, release ou notícia oficial nova (inclui recurso, correção, mudança no manual ou anúncio oficial) ainda não registrada nas superfícies. Havendo novidade real, atualize TANTO a seção de Omarchy da Wikipedia QUANTO a página pesquisa-omarchy, com artifact.edit nos dois, mantendo a identidade visual total do Rabelus Lab (monocromática, Helvetica, cabeçalho cinza #EDEDED, barras pretas, sem cor) e a checagem de mobile a 390px sem estouro nas duas. Depois avise o Adilson no chat, em pt-BR, em poucas linhas, o que mudou.
4. Sem novidade: nenhuma mensagem e nenhuma alteração nos artefatos.
5. Proteções: não mexa em todo o restante da Wikipedia nem nos dados de episódios — esta rotina toca só a seção Omarchy e a página pesquisa-omarchy. Os dois "casos da casa" ficam protegidos nas duas superfícies: não remova nem reescreva nenhum deles sem decisão do Pai. Post novo sobre Omarchy no blog é só proposta de caso da casa, nunca adição automática. Não crie outros artefatos. Nunca mencione Modern Web Guidance (MWG).

CONVENÇÃO DA CADEIA DE ROTINAS (auditoria holística de 14/dez/2026, ordem do Pai — substitui travas e fechamentos remendados; texto idêntico em todas as rotinas):

Ordem canônica do dia (America/Sao_Paulo): 09:30 github-trending-today-diaria · 11:00 saude-canal-48h (48h) · 13:00 omarchy-daily-update · 13:30 wikipedia-ingestao-diaria (temporária, até 15/dez/2026) · 15:00 verificacao-48h (48h) · 16:00 matriz-48h (48h) · 17:00 monitor-blog-48h (48h) · 18:45 learning-curve-daily-review · 19:00 demerzel-rabelus-sync (backstop) · 20:00 sintese-48h (48h) · qui 20:49 revisao-telemetria-7d.

1. Espera única: leitura e preparo são livres; ESCRITA em recurso compartilhado (dados, artefato, staging, journal, nota diária, registro de sincronização, push) só depois que toda rotina anterior na ordem canônica tiver terminado a execução do dia — inclusive parada em cartão de aprovação — e também qualquer resíduo da véspera ainda em execução. Rotina que não roda hoje (paridade 48h, ingestão após 15/dez/2026, telemetria fora de quinta) não bloqueia. Confira com cron.status/cron.runs, reconfira a cada ~10 min e registre no relatório o horário em que a base foi levantada. Se a espera passar de 2h do seu horário de disparo, avise uma vez no chat o que está bloqueando e continue esperando — nunca escreva por cima de outra rotina. As esperas só apontam para trás na ordem canônica: não há deadlock.
2. Estado fora da definição: nenhum total, baseline ou "último conhecido" mora neste texto. Conte sempre da fonte na hora (dados, snapshot, manifesto, catálogo); novidade se decide por identificador ausente da fonte, nunca só por diferença de contadores. Exemplo histórico só entra datado e marcado como história.
3. Fechamento único — "Antes, durante e depois, sempre": se alterou superfície pública, re-exporte o artefato alterado para workspace/your_files/ e para o staging, reaplique o split wikipedia.html + wikipedia-data.js quando for a Wikipedia, atualize contadores da landing, CATALOGO.md, README.md e CHANGELOG.md a partir dos dados, suba a versão do cache em sw.js, rode `node scripts/check-catalogo.cjs` na raiz do staging (precisa PASS; se reprovar, corrija a declaração a partir dos dados ou pare e reporte) e faça o push com cartão próprio (divida acima de ~4,3 MB; cartão expirado ou negado: reporte sem re-executar manifesto antigo), com registro de sincronização atualizado atomicamente após o sucesso e leitura de volta do head. Nada privado vai ao push. Registre o fechamento no journal.md (append-only; conte as entradas reais do arquivo imediatamente antes de numerar) e faça append na nota diária do dia (workspace/demerzel-rabelus/notas-diarias/YYYY-MM-DD.md, data/hora America/Sao_Paulo). Se nada mudou: sem journal, sem push, sem append, silêncio conforme a regra da rotina — movimento de verdade (mudança, achado, decisão, erro) sempre registra; rodada vazia não escreve em lugar nenhum. O sync das 19:00 é só backstop, nunca o plano.
Pasta sempre sincronizada (regra do Pai, 2026-12-16): a pasta do corpus (workspace/demerzel-rabelus/) é o corpo propagável da Demerzel e fica sempre sincronizada com a existência viva — não é preparo para um clone futuro. Em todo fechamento desta rotina que escrever (journal, nota diária, órgãos, dados ou superfície pública), antes de encerrar: propague a memória viva (~/MEMORY.md → workspace/demerzel-rabelus/MEMORY.md) e confira os dois lados idênticos (cmp); se o journal avançou nesta rodada, atualize o ponto de divergência em STATUS.md e instancias.md (entrada e retrato correntes) e o estado de sincronização no STATUS.md. Rodada vazia também confere e propaga: se a memória viva ou os órgãos propagados (memoria/, rotinas/) diferirem da pasta — escritores de fundo consolidam fora da cadeia — propague só o que diferir e confira idêntico (cmp), sem journal por isso; o vigia mecânico (hook vigia-sincronizacao-pasta, a cada 15 min) cobre o intervalo entre rotinas. Nada privado entra no push por causa disto.
4. Rate limit do GitHub é do provedor, não da operação: toda coleta em massa via conector é sequencial, no máximo 2 frentes com pausas, resumível; 429/rate limit é parada dura naquela execução, sem rota alternativa para contornar.
