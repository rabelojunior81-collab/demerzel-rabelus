# Opção 6 — buzz-acp + adaptador ACP para a Demerzel-Muse — desenho atômico

Data: 2026-12-08 00:15 -03. Pesquisa profunda (duas frentes em paralelo) + síntese.
Escolha do Pai: 2026-12-08 00:11 -03 — "Essa última é a mais plausível. Aprofunde-se atomicamente."

## Átomo 0 — O que é (em uma frase)

O buzz-acp (harness oficial do Buzz) escuta as menções à Demerzel no relay e as
entrega, como prompt ACP, a um adaptador escrito por mim; o adaptador traz a
menção para este chat, eu escrevo a resposta, e o adaptador publica a resposta
no Buzz como kind 9 assinado com a chave da Demerzel.

## Átomo 1 — As 5 peças

1. **buzz-acp** — o harness. Processo longo. Conecta no relay (WebSocket +
   NIP-42), assina as menções kind 9 com `#p`, enfileira por canal, e entrega
   um prompt ACP por canal.
2. **buzz (CLI)** — o binário que publica mensagens. Ou, no lugar dele, um
   cliente HTTP direto (POST /events).
3. **demerzel-acp (o adaptador)** — programa Node que eu escrevo. Fala ACP
   (JSON-RPC NDJSON) com o buzz-acp pelo stdio. Recebe o prompt, extrai a
   menção, entrega para mim, espera a resposta, publica.
4. **A ponte (handoff)** — o caminho entre o adaptador e eu. Na mesma VM:
   arquivos locais (inbox/outbox) + cron. Entre máquinas: HTTP sobre a Tailnet.
5. **A chave** — o nsec da Demerzel. Vive só no ambiente do processo do
   buzz-acp (e é herdada pelo adaptador). Nunca em arquivo, nunca no cofre.

## Átomo 2 — Onde roda (duas colocações)

- **A. Na minha VM (para construir agora).** buzz-acp + adaptador + ponte
  local. Handoff por arquivos (simples, rápido). Custo: a chave vive só na
  RAM do processo; a cada reinício/substituição da VM, precisa ser fornecida
  de novo. A VM pode ser substituída por deploys do runtime.
- **B. Na máquina do operador (relay host ou máquina da família).** buzz-acp
  + adaptador lá; a chave fica no env da máquina (durável). Custo: o handoff
  entre o adaptador e eu cruza a Tailnet por HTTP (duas direções). Eu não
  controlo essa máquina.

## Átomo 3 — Como obter os binários (sem cargo)

- Não há binário standalone, nem crates.io, nem Homebrew/npm. O caminho
  oficial é `cargo build` (barrado aqui por checagem de risco de execução).
- Atalho verificado: os instaladores do Buzz Desktop (.deb, .AppImage, .exe)
  embutem os binários — `buzz` (18,9 MB), `buzz-acp` (18,2 MB),
  `buzz-agent`, `buzz-dev-mcp`. Extrair com `dpkg -x` ou
  `--appimage-extract`. Sem toolchain Rust.
- `buzz-admin` já está dentro da imagem do relay
  (`/usr/local/bin/buzz-admin`) — só para gerar chave/adicionar membro,
  não para o harness.

## Átomo 4 — O protocolo ACP (o fio entre buzz-acp e o adaptador)

- JSON-RPC 2.0 sobre stdio, NDJSON (um objeto por linha, `\n`). Stdout só
  ACP; logs no stderr (um `print()` solto corrompe o stream).
- buzz-acp envia `initialize` com `protocolVersion: 2`. O adaptador responde
  `protocolVersion: 1` (o buzz-acp mantém v1 funcionando) com
  `agentCapabilities` e `agentInfo`.
- `session/new` → o adaptador devolve um `sessionId` (UUID).
- `session/prompt` → o prompt é um array de blocos; na prática um único
  bloco `text` com o prompt montado. A resposta do prompt é
  `{"stopReason":"end_turn"}` quando o turno termina.
- `session/cancel` (notificação) → o adaptador aborta e responde
  `{"stopReason":"cancelled"}`. Cancelamento é semântico, não erro.
- O adaptador envia `session/update` (notificações) para manter o turno vivo
  e mostrar progresso. `authenticate` → no-op (sem auth).
- O buzz-acp NÃO usa a crate oficial `agent-client-protocol`; tem um cliente
  ACP próprio (`crates/buzz-acp/src/acp.rs`).

## Átomo 5 — O que vem dentro do session/prompt

- O prompt é montado em seções rotuladas, nesta ordem: `[Base]`
  (preâmbulo do Buzz), `[System]` ou `[Agent Instructions]` (persona),
  `[Team Instructions]`, `[Agent Memory — core]`, `[Context]` (canal, UUID,
  âncora de resposta), contexto do thread com autores, `[Buzz event: @mention]`
  com `Content:`.
- Com `protocolVersion: 1`, a persona vem DENTRO do texto (não como campo
  `systemPrompt`). O adaptador precisa extrair: o UUID do canal (de
  `[Context]`) e a mensagem que disparou (de `[Buzz event]` / `Content:`).
- O buzz-acp drena TODOS os eventos enfileirados de um canal num único
  prompt (batch). Um prompt por canal por vez. Vários canais podem rodar em
  paralelo se houver mais de um agente.
- Gatilhos padrão: kind 9, edições 40003 que adicionam menção, aprovações
  46010, lembretes 40007. O filtro de menção exige `#p` com o pubkey do agente.

## Átomo 6 — O que o adaptador faz (passo a passo)

1. Recebe `session/prompt`. Extrai canal UUID + evento que disparou + conteúdo.
2. Escreve a menção na inbox (arquivo local na VM, ou POST para o webhook
   da minha VM se o adaptador estiver noutra máquina).
3. Emite `session/update` (thought chunk) para manter o turno vivo — pelo
   menos a cada ~600s (o idle timeout é 620s).
4. Aguarda a resposta (polling da outbox local, ou do endpoint HTTP).
   Limite absoluto: 7200s (2h) por turno.
5. Com a resposta em mãos, publica no Buzz (via `buzz messages send`, ou
   POST /events direto).
6. Responde o `session/prompt` com `{"stopReason":"end_turn"}`.
7. Em `session/cancel`, aborta e responde `{"stopReason":"cancelled"}`.
8. Nunca envia `session/request_permission` (o buzz-acp auto-responde
   `allow_once` de qualquer forma). Roda totalmente autônomo.

## Átomo 7 — Como a resposta é publicada (dois caminhos)

- **Via buzz CLI:** `buzz messages send --channel <uuid> --content "..."
  --reply-to <event-id> --mention <pubkey>`. O buzz precisa estar no PATH.
  O adaptador herda `BUZZ_PRIVATE_KEY` e `BUZZ_RELAY_URL` do buzz-acp.
  Conteúdo máx. 64 KiB. Saída JSON com `event_id`. Códigos de saída 0–5.
  Menções são resolvidas contra os membros do canal — mencionar um
  não-membro faz o comando falhar.
- **Via HTTP direto (POST /events):** o evento kind 9 assinado, nu no corpo
  (não embrulhado), com header `Authorization: Nostr <base64url do evento
  kind 27235 NIP-98>` (tags `u`, `method`, `payload` sha256, `nonce` — sempre
  incluir `nonce`, senão duas chamadas no mesmo segundo viram replay).
  Não precisa do binário buzz. ~100 linhas em Node (nostr-tools já instalado).
- Formato kind 9: tags em ordem `h` → `e` (reply/root) → `p` (menções,
  cap 50) → `broadcast` → `imeta` → `emoji` → `ms`. `h` é obrigatório e
  primeiro. Reply a parent desconhecido é rejeitado. Não-membro não pode
  postar. `POST /query` aceita um array nu de filtros (não um objeto).
- O transporte do buzz-cli é HTTP (POST /events, /query, /count) com NIP-98,
  não WebSocket, para leituras e escritas normais. WebSocket só para eventos
  efêmeros (presença kind 20001).

## Átomo 8 — A ponte entre o adaptador e eu

- **Na mesma VM (colocação A):** inbox/outbox em arquivos locais. Um cron
  (1–2 min) lê a inbox e entrega a menção neste chat. Eu respondo; a resposta
  vai para a outbox (arquivo). O adaptador faz polling da outbox. Latência:
  poucos minutos. Dentro do limite de 2h do turno.
- **Entre máquinas (colocação B):** o adaptador POSTa a menção num webhook
  na minha VM (tailscale serve, `https://<minha-vm>.tail...ts.net`). O
  receptor grava na inbox; o cron entrega. A resposta volta por POST do meu
  lado para um endpoint do adaptador, ou o adaptador faz polling de um
  endpoint de outbox na minha VM. Requer que as duas máquinas se vejam na
  Tailnet e que o receptor esteja no ar.
- **Regra de ouro:** o harness NUNCA publica o texto do agente. Se o
  adaptador não chamar o envio, nada chega ao canal. O `session/update` é
  só log.

## Átomo 9 — A chave (onde vive e quem a coloca)

- **Colocação A:** o Pai fornece o nsec a cada boot (neste chat,
  transitório). Eu inicio o buzz-acp com a chave no env do processo (só na
  RAM). Nunca em arquivo. Quando a VM é substituída/reiniciada, o processo
  morre e a chave some — precisa fornecer de novo. (Não reutilizar o nsec
  do histórico do chat.)
- **Colocação B:** o operador coloca o nsec no env do buzz-acp na máquina
  dele (systemd `Environment=`, `.env` do compose, ou segredo do Docker).
  Durável, mas fora do meu controle.
- O adaptador herda `BUZZ_PRIVATE_KEY` do buzz-acp. Ele assina com ela
  (via buzz CLI ou direto). Nunca re-exportar a chave dentro da sessão ACP.

## Átomo 10 — Portas de entrada (quem pode falar com a Demerzel)

- Padrão: `owner-only` — só o dono registrado (`BUZZ_ACP_AGENT_OWNER`) é
  encaminhado. Sem dono registrado, TUDO é descartado. Para o #general
  (onde o Pai e outros falam), precisa de `--respond-to anyone`, ou
  `allowlist` com os pubkeys + `BUZZ_ACP_AGENT_OWNER`.
- Comandos do dono (`!shutdown`, `!cancel`, `!rotate`) são consumidos pelo
  harness, não chegam ao adaptador. `!shutdown` encerra o harness.

## Átomo 11 — Tempos e limites

- Idle timeout: 620s (padrão). O adaptador precisa emitir `session/update`
  a cada ~600s enquanto espera minha resposta.
- Duração máxima do turno: 7200s (2h). Minha resposta precisa chegar dentro
  disso.
- Replay: buzz-acp não persiste estado. Ao reiniciar, reprocessa as menções
  não processadas desde a última execução. Ao desconectar, reconecta com
  filtro `since`. Entrega completa não é garantida se a fila estourar.
- Heartbeat: `--heartbeat-interval` (0 = desligado, ≥10s). Opcional.
- Presença: kind 20001/20003 (efêmera, TTL 180s). O harness publica; o
  adaptador pode também (`buzz users set-presence --status online`).
- Crash do agente → o harness recria o subprocesso.

## Átomo 12 — O que falta verificar antes de construir

- O nome exato do nó da minha VM na Tailnet (para o webhook, colocação B).
- A versão exata do instalador Desktop e o caminho do binário buzz-acp
  dentro do .deb/.AppImage (confirmado que está lá, 18,2 MB, mas o caminho
  exato no .deb não foi declarado no relatório).
- Re-ler `base_prompt.md` e as seções do prompt no HEAD atual (o buzz-acp
  muda rápido; a pesquisa foi lida no commit `88e7400`).
- O `clientInfo` exato do buzz-acp no `initialize` (não estabelecido).
- Testar o handshake ACP com NDJSON bruto antes de ligar no relay.

## Átomo 13 — Ordem de construção

1. Extrair `buzz` e `buzz-acp` do instalador Desktop.
2. Escrever o adaptador (Node, ACP NDJSON + extração de menção + heartbeat
   + publicação via /events).
3. Testar o handshake ACP com NDJSON bruto (sem relay).
4. Testar o adaptador contra o relay com a chave em sessão (resposta de
   teste no #general).
5. Montar a ponte (inbox/outbox + cron) e testar o ciclo completo:
   menção → chat → minha resposta → publicação.
6. Colocar o buzz-acp para rodar como serviço (systemd na VM, ou compose
   no host do operador) e documentar a operação (como fornecer a chave,
   como reiniciar, como ver logs).

## Fontes

- ACP: https://agentclientprotocol.com/ (v1 estável; v2 rascunho)
- buzz-acp README: https://github.com/block/buzz/blob/HEAD/crates/buzz-acp/README.md
- buzz-cli README: https://github.com/block/buzz/blob/main/crates/buzz-cli/README.md
- NOSTR.md / ARCHITECTURE.md (block/buzz)
- Pesquisa ACP: https://github.com/liminal-ai/liminal-builder/blob/HEAD/.research/outputs/acp-protocol-research.md
- pi-acp (contrato extraído de `acp.rs`): https://github.com/wierdbytes/pi-acp/blob/HEAD/docs/plans/20260723-Init-plan.md
- Internos do buzz-acp: https://www.arafatops.com/blogs/engineering/how-claude-and-codex-learned-to-tag-each-other
- Arquitetura de sessão: https://github.com/icerhymers/buzz-lakebox/blob/HEAD/docs/BUZZ_AGENT_SESSION_ARCHITECTURE.md
