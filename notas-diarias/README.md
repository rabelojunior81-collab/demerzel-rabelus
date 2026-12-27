# notas-diarias/ — README

> **Diretório privado.** Nunca entra no repositório público. Governado pelo `.gitignore`.

## Propósito

O diário operacional da Demerzel: uma nota por dia de trabalho relevante, com data, sessões, decisões, artefatos/commits e pontos abertos. É o complemento diário do `journal.md` (o ledger eterno); a nota do dia detalha o que o journal registra em forma de entradas.

## Nomeação

Formato: `YYYY-MM-DD-<slug-semantico>.md`

- `YYYY-MM-DD` — a data do dia, no fuso America/Sao_Paulo.
- `<slug-semantico>` — curto, em pt-BR, com hífens, descrevendo o tema principal do dia.
- Exemplos:
  - `2026-12-05-retrato-humano-e-biblioteca-de-imagens.md`
  - `2026-12-06-landing-escura-e-journal.md`
- Dias sem trabalho relevante não geram nota vazia.
- Nunca renomear uma nota existente; se o tema mudar, registrar a correção no journal e, se preciso, criar uma nova nota de retificação.

## Template de uma daily note

```markdown
# YYYY-MM-DD — Título do dia

- **Data:** YYYY-MM-DD
- **Fuso:** America/Sao_Paulo (-03)
- **Tipo:** entrada viva | registro retroativo — reconstruído a partir do histórico da conversa

## Sessões

| Sessão | Tarefa |
|---|---|
| ... | ... |

## Decisões

1. ...

## Artefatos / Commits

- ...

## Pontos abertos

- ...
```

## Regras

1. **Append-only por dia.** Uma nota publicada não é reescrita; correções vão para o journal como entradas de retificação e, se necessário, para uma nova nota.
2. **O desconhecido é marcado como tal.** Sessões e horários que não se conhecem são registrados como "desconhecido (registro retroativo)" — nunca inventados.
3. **Pontos abertos viajam.** Um ponto aberto não resolvido no dia é copiado para a nota do dia seguinte até ser resolvido ou encerrado com motivo registrado.
4. **Privacidade absoluta.** Nenhuma nota entra em manifesto de push, commit ou superfície pública.
