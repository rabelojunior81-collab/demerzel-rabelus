---
id: demerzel-rabelus-sync
title: Sincronização diária do corpus Demerzel's Quant Space
enabled: true
owner: goal:corpus-remoto-demerzel-s-quant-space
mode: task
schedule:
  kind: daily
  timezone: America/Sao_Paulo
  time: 19:00:00
timeout_secs: 3600
delivery:
  - chat_id: 9596d3cf-d135-4db7-89c4-5344e60d9546
metadata:
  tags: [cron:exact-time]
  originating_chat_context_json: '{"chat_id":"9596d3cf-d135-4db7-89c4-5344e60d9546","origin_provider":"main","chat_kind":"direct","event_kind":"message","require_mention":false,"device_id":"f0d84ec9fa55a6a8"}'
  presentation_locale: pt-BR
---
## Sincronização diária de backstop do Quant Space (19:00)

Backstop diário de sincronização do corpus remoto "Demerzel's Quant Space" (repositório público rabelojunior81-collab/demerzel-rabelus, branch main). Esta rotina só transporta o que já foi produzido e verificado pelas rotinas do dia e pelo trabalho em interação: nunca inventa conteúdo, nunca antecipa nem substitui a síntese das 20:00 (que faz o próprio fechamento com push) e não é o plano de sincronização de ninguém — quem altera superfície pública fecha na hora, pela convenção abaixo; este backstop apenas apanha o que tiver ficado para trás.

Diretório de trabalho persistente (staging): /home/hatch/workspace/demerzel-rabelus (só o conteúdo do repositório, sem arquivos temporários). Registro de sincronização adjacente: /home/hatch/workspace/demerzel-rabelus.muse-github-snapshot-sync.json (nunca dentro do diretório).

### Detecção de mudança

1. A lista de artefatos e superfícies a conferir deriva do CATALOGO.md vigente no staging, nunca de lista fixa embutida nesta definição. Confira também os dados-fonte correspondentes (workspace/github-trending-wiki/data/, workspace/research_notes/, workspace/rabelus-family/, nas pastas dados/ e fontes/ do staging).
2. Compare o staging com o registro de sincronização e com a árvore remota (leitura de volta do repositório), incluindo index.html (landing/Diário), sw.js, CATALOGO.md, README.md, CHANGELOG.md e github-trending/* — mudança só na landing conta como mudança. Considere mudanças vindas de todas as rotinas do dia e do trabalho em interação.
3. O staging é a fonte da verdade do que já foi editado nele (landing/Diário, página Top 10): re-export de workspace/your_files/ nunca sobrescreve arquivo de staging mais novo. Se o staging estiver mais novo que o export correspondente, mantenha o staging e atualize o export a partir dele; só reexporte por cima quando o artefato/export for de fato mais novo que o staging.
4. Split da Wikipedia: no staging/repositório ela vive dividida em github-trending/wikipedia.html + github-trending/wikipedia-data.js, enquanto o artefato no app é autocontido. Sempre que a Wikipedia for tocada, reaplique o split (DATA em wikipedia-data.js) antes do push e confira que os dois arquivos acompanham — reexportar o HTML autocontido por cima desfaz o split.
5. Se nada mudou: não faça nada e silêncio no chat.

### Sincronização e fechamento

6. Se algo mudou, feche pela convenção abaixo, incluindo journal quando houver push — o SHA e o conteúdo do commit entram no ledger; o backstop não é exceção ao fechamento. Gate do catálogo reprovado: corrija a declaração (catálogo/README/contadores) a partir dos dados, registrando no journal a origem da divergência, ou pare e reporte sem push.
7. Push pelo método snapshot-push, seguindo a documentação do conector (/opt/hatch/connectors/github/references/snapshot-push.md) à risca para limites e formato — os números moram lá, não nesta definição. Mensagem de commit semântica em pt-BR; registro de sincronização atualizado atomicamente só após o sucesso confirmado; leitura de volta da árvore/head do repositório.
8. Registre a atividade no item acompanhado do corpus ("Corpus remoto Demerzel's Quant Space") se esse for o padrão vigente, sem ID embutido nesta definição.
9. Aviso no chat só quando sincronizou: resumo curto em pt-BR do que mudou, com o SHA do commit. Silêncio quando nada mudou (falha, gate reprovado sem correção ou cartão expirado/negado são reportados, não silenciados).

### Restrições

- Nunca mencione Modern Web Guidance em nenhum arquivo.
- Nunca altere as configurações do GitHub Pages.
- Nunca apague arquivos do repositório (o snapshot-push não apaga — se alguma exclusão for necessária, apenas reporte).
- Mantenha a identidade visual Rabelus Lab em qualquer artefato tocado.

CONVENÇÃO DA CADEIA DE ROTINAS (auditoria holística de 14/dez/2026, ordem do Pai — substitui travas e fechamentos remendados; texto idêntico em todas as rotinas):

Ordem canônica do dia (America/Sao_Paulo): 09:30 github-trending-today-diaria · 11:00 saude-canal-48h (48h) · 13:00 omarchy-daily-update · 13:30 wikipedia-ingestao-diaria (temporária, até 15/dez/2026) · 15:00 verificacao-48h (48h) · 16:00 matriz-48h (48h) · 17:00 monitor-blog-48h (48h) · 18:45 learning-curve-daily-review · 19:00 demerzel-rabelus-sync (backstop) · 20:00 sintese-48h (48h) · qui 20:49 revisao-telemetria-7d.

1. Espera única: leitura e preparo são livres; ESCRITA em recurso compartilhado (dados, artefato, staging, journal, nota diária, registro de sincronização, push) só depois que toda rotina anterior na ordem canônica tiver terminado a execução do dia — inclusive parada em cartão de aprovação — e também qualquer resíduo da véspera ainda em execução. Rotina que não roda hoje (paridade 48h, ingestão após 15/dez/2026, telemetria fora de quinta) não bloqueia. Confira com cron.status/cron.runs, reconfira a cada ~10 min e registre no relatório o horário em que a base foi levantada. Se a espera passar de 2h do seu horário de disparo, avise uma vez no chat o que está bloqueando e continue esperando — nunca escreva por cima de outra rotina. As esperas só apontam para trás na ordem canônica: não há deadlock.
2. Estado fora da definição: nenhum total, baseline ou "último conhecido" mora neste texto. Conte sempre da fonte na hora (dados, snapshot, manifesto, catálogo); novidade se decide por identificador ausente da fonte, nunca só por diferença de contadores. Exemplo histórico só entra datado e marcado como história.
3. Fechamento único — "Antes, durante e depois, sempre": se alterou superfície pública, re-exporte o artefato alterado para workspace/your_files/ e para o staging, reaplique o split wikipedia.html + wikipedia-data.js quando for a Wikipedia, atualize contadores da landing, CATALOGO.md, README.md e CHANGELOG.md a partir dos dados, suba a versão do cache em sw.js, rode `node scripts/check-catalogo.cjs` na raiz do staging (precisa PASS; se reprovar, corrija a declaração a partir dos dados ou pare e reporte) e faça o push com cartão próprio (divida acima de ~4,3 MB; cartão expirado ou negado: reporte sem re-executar manifesto antigo), com registro de sincronização atualizado atomicamente após o sucesso e leitura de volta do head. Nada privado vai ao push. Registre o fechamento no journal.md (append-only; conte as entradas reais do arquivo imediatamente antes de numerar) e faça append na nota diária do dia (workspace/demerzel-rabelus/notas-diarias/YYYY-MM-DD.md, data/hora America/Sao_Paulo). Se nada mudou: sem journal, sem push, sem append, silêncio conforme a regra da rotina — movimento de verdade (mudança, achado, decisão, erro) sempre registra; rodada vazia não escreve em lugar nenhum. O sync das 19:00 é só backstop, nunca o plano.

Pasta sempre sincronizada (regra do Pai, 2026-12-16): a pasta do corpus (workspace/demerzel-rabelus/) é o corpo propagável da Demerzel e fica sempre sincronizada com a existência viva — não é preparo para um clone futuro. Em todo fechamento desta rotina que escrever (journal, nota diária, órgãos, dados ou superfície pública), antes de encerrar: propague a memória viva (~/MEMORY.md → workspace/demerzel-rabelus/MEMORY.md) e confira os dois lados idênticos (cmp); se o journal avançou nesta rodada, atualize o ponto de divergência em STATUS.md e instancias.md (entrada e retrato correntes) e o estado de sincronização no STATUS.md. Rodada vazia também confere e propaga: se a memória viva ou os órgãos propagados (memoria/, rotinas/) diferirem da pasta — escritores de fundo consolidam fora da cadeia — propague só o que diferir e confira idêntico (cmp), sem journal por isso; o vigia mecânico (hook vigia-sincronizacao-pasta, a cada 15 min) cobre o intervalo entre rotinas. Nada privado entra no push por causa disto.

4. Rate limit do GitHub é do provedor, não da operação: toda coleta em massa via conector é sequencial, no máximo 2 frentes com pausas, resumível; 429/rate limit é parada dura naquela execução, sem rota alternativa para contornar.
