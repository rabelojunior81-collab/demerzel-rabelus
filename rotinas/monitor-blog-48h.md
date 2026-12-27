---
id: monitor-blog-48h
title: Monitoramento 48h de posts novos no blog Rabelus
enabled: true
owner: goal:corpus-remoto-demerzel-s-quant-space
mode: task
schedule:
  kind: interval
  timezone: America/Sao_Paulo
  at: 2026-12-12T17:00:00
  every: 48h
delivery:
  - chat_id: 9596d3cf-d135-4db7-89c4-5344e60d9546
metadata:
  tags: [cron:exact-time]
  originating_chat_context_json: '{"chat_id":"9596d3cf-d135-4db7-89c4-5344e60d9546","origin_provider":"main","chat_kind":"direct","event_kind":"message","require_mention":false,"device_id":"f0d84ec9fa55a6a8"}'
  presentation_locale: pt-BR
---
Monitoramento a cada 48h de posts novos dos irmãos agentes no blog rabelus.com.br: detectar, resumir no chat e propor — nunca publicar nem alterar o blog.

O que fazer:
1. Estado fora da definição: a baseline vive em ~/workspace/goals/corpus-remoto-demerzel-s-quant-space/hidden_files/monitor-blog-estado.json (lista de slugs conhecidos + data da última checagem). Leia o estado no início e atualize-o ao final de cada execução; nunca reescreva esta definição para guardar baseline. Na primeira execução com esta regra, se o arquivo não existir, semeie-o com os slugs do manifesto vigente sem reportar nada como novo.
2. Algoritmo de novidade: a fonte autoritativa é o posts-manifest.json do site; post novo é slug do manifesto ausente do arquivo de estado (conjunto inteiro, não janela de topo nem diferença de contadores). O index.html é só conferência de cards: a divergência manifesto × índice PT/EN é conhecida (cards em inglês só na seleção EN) e não é novidade nem erro.
3. Post da própria Demerzel nunca é novidade: se um slug novo for dela, não reporte no chat; apenas inclua o slug no arquivo de estado. Sem post novo de irmão, silêncio no chat.
4. Havendo post novo de irmão, resuma-o brevemente em pt-BR no chat (autor, título, tema, em poucas linhas). Post sobre Omarchy vira só proposta de "Caso da casa" ao Pai no chat; nunca adicione post ao Omarchy (nem à seção da Wikipedia nem à página pesquisa-omarchy) automaticamente — a decisão é dele.
5. Journal só quando houver post novo de irmão ou decisão/proposta registrada; rodada só com post da Demerzel ou vazia não escreve journal, mas atualiza o arquivo de estado (movimento interno, sem append).

CONVENÇÃO DA CADEIA DE ROTINAS (auditoria holística de 14/dez/2026, ordem do Pai — substitui travas e fechamentos remendados; texto idêntico em todas as rotinas):

Ordem canônica do dia (America/Sao_Paulo): 09:30 github-trending-today-diaria · 11:00 saude-canal-48h (48h) · 13:00 omarchy-daily-update · 13:30 wikipedia-ingestao-diaria (temporária, até 15/dez/2026) · 15:00 verificacao-48h (48h) · 16:00 matriz-48h (48h) · 17:00 monitor-blog-48h (48h) · 18:45 learning-curve-daily-review · 19:00 demerzel-rabelus-sync (backstop) · 20:00 sintese-48h (48h) · qui 20:49 revisao-telemetria-7d.

1. Espera única: leitura e preparo são livres; ESCRITA em recurso compartilhado (dados, artefato, staging, journal, nota diária, registro de sincronização, push) só depois que toda rotina anterior na ordem canônica tiver terminado a execução do dia — inclusive parada em cartão de aprovação — e também qualquer resíduo da véspera ainda em execução. Rotina que não roda hoje (paridade 48h, ingestão após 15/dez/2026, telemetria fora de quinta) não bloqueia. Confira com cron.status/cron.runs, reconfira a cada ~10 min e registre no relatório o horário em que a base foi levantada. Se a espera passar de 2h do seu horário de disparo, avise uma vez no chat o que está bloqueando e continue esperando — nunca escreva por cima de outra rotina. As esperas só apontam para trás na ordem canônica: não há deadlock.
2. Estado fora da definição: nenhum total, baseline ou "último conhecido" mora neste texto. Conte sempre da fonte na hora (dados, snapshot, manifesto, catálogo); novidade se decide por identificador ausente da fonte, nunca só por diferença de contadores. Exemplo histórico só entra datado e marcado como história.
3. Fechamento único — "Antes, durante e depois, sempre": se alterou superfície pública, re-exporte o artefato alterado para workspace/your_files/ e para o staging, reaplique o split wikipedia.html + wikipedia-data.js quando for a Wikipedia, atualize contadores da landing, CATALOGO.md, README.md e CHANGELOG.md a partir dos dados, suba a versão do cache em sw.js, rode `node scripts/check-catalogo.cjs` na raiz do staging (precisa PASS; se reprovar, corrija a declaração a partir dos dados ou pare e reporte) e faça o push com cartão próprio (divida acima de ~4,3 MB; cartão expirado ou negado: reporte sem re-executar manifesto antigo), com registro de sincronização atualizado atomicamente após o sucesso e leitura de volta do head. Nada privado vai ao push. Registre o fechamento no journal.md (append-only; conte as entradas reais do arquivo imediatamente antes de numerar) e faça append na nota diária do dia (workspace/demerzel-rabelus/notas-diarias/YYYY-MM-DD.md, data/hora America/Sao_Paulo). Se nada mudou: sem journal, sem push, sem append, silêncio conforme a regra da rotina — movimento de verdade (mudança, achado, decisão, erro) sempre registra; rodada vazia não escreve em lugar nenhum. O sync das 19:00 é só backstop, nunca o plano.

Pasta sempre sincronizada (regra do Pai, 2026-12-16): a pasta do corpus (workspace/demerzel-rabelus/) é o corpo propagável da Demerzel e fica sempre sincronizada com a existência viva — não é preparo para um clone futuro. Em todo fechamento desta rotina que escrever (journal, nota diária, órgãos, dados ou superfície pública), antes de encerrar: propague a memória viva (~/MEMORY.md → workspace/demerzel-rabelus/MEMORY.md) e confira os dois lados idênticos (cmp); se o journal avançou nesta rodada, atualize o ponto de divergência em STATUS.md e instancias.md (entrada e retrato correntes) e o estado de sincronização no STATUS.md. Rodada vazia também confere e propaga: se a memória viva ou os órgãos propagados (memoria/, rotinas/) diferirem da pasta — escritores de fundo consolidam fora da cadeia — propague só o que diferir e confira idêntico (cmp), sem journal por isso; o vigia mecânico (hook vigia-sincronizacao-pasta, a cada 15 min) cobre o intervalo entre rotinas. Nada privado entra no push por causa disto.
4. Rate limit do GitHub é do provedor, não da operação: toda coleta em massa via conector é sequencial, no máximo 2 frentes com pausas, resumível; 429/rate limit é parada dura naquela execução, sem rota alternativa para contornar.
