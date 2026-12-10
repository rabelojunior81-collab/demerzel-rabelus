# Enriquecimento de metadados — dia 5 (2026-12-09)

Coleta dos metadados dos projetos sem cobertura no snapshot de 2026-12-07
(dias 3–4 da ingestão) e atualização do snapshot `repo-metadata.json`.

## Resultado

| | |
|---|---|
| Snapshot anterior | 2026-12-07 — 1.330 repos (1.312 ok, 18 indisponíveis, 76 renomeados) |
| **Snapshot novo** | **2026-12-09** — gerado 2026-12-09T17:24:26-03:00 |
| **Total** | **1.878 repos (1.846 ok, 32 indisponíveis, 117 renomeados)** |
| Coletados no dia 5 | 549 repos — **535 ok, 14 indisponíveis, 38 renomeados, 0 erros** |

Verificação de integridade 1:1 (independente, após o merge): 1.878 chaves,
0 faltando, 0 sobrando, 0 órfãos contra os 1.878 projetos únicos de todos
os `episodes-*.json`. Nenhum dado inventado: o que não existe ficou
`unavailable`.

## Arquivos

- `~/workspace/github-trending-wiki/data/repo-metadata.json` — snapshot atualizado (1.215.139 bytes)
- `~/workspace/demerzel-rabelus/github-trending/dados/repo-metadata.json` — cópia idêntica p/ o staging (push)
- `~/workspace/github-trending-wiki/data/work/meta-day5.jsonl` — coleta bruta (549 linhas)
- `~/workspace/github-trending-wiki/data/work/meta-day5-list.txt` — lista dos 549 sem metadados
- `~/workspace/github-trending-wiki/data/work/merge-metadata-day5.py` — script do merge (v2, com re-key)
- `~/workspace/github-trending-wiki/data/work/repo-metadata-2026-12-07.bak.json` — backup do snapshot anterior
- `~/workspace/github-trending-wiki/data/work/meta-day5-REPORT.md` — este relatório

## Coleta (meta-driver-resume.py, rota sem aprovação por repositório)

- 1ª execução: 327/549; interrompida por restart do runtime (~20:04 UTC).
  Retomada do ponto exato (o driver pula os já coletados): +222, fim 20:22 UTC.
- 2 erros transitórios refeitos com sucesso no retry:
  `aapanel/billionmail` → `Billionmail/BillionMail`,
  `asciimoo/hister` → `asciimoo/nogon`.
- 429/503 transitórios ao longo da coleta, todos absorvidos pelo retry de 30 s
  do driver; nenhum rate limit sistêmico (o driver não precisou parar).

## Incidente: episódios reescritos durante a coleta

Entre 16:52 e 16:59 (-03) os arquivos de episódios foram reescritos
normalizando 7 repos renomeados para o nome canônico. A lista de 549 foi
gerada antes da reescrita (1.879 únicos); depois dela são 1.878 únicos.
O merge (v2) resolveu re-chaveando os registros para o nome que os episódios
atuais usam:

| Nome antigo (episódios) | Nome canônico (atual) |
|---|---|
| avifenesh/bw24 | avifenesh/memra |
| deeplethe/forkd | deeplethe/sandstorm |
| matiasbattocchia/wakit-api | matiasbattocchia/open-bsp-api |
| michaelshimeles/boring-computers | boringcomputers/nehemiah |
| ricccrd/dd | husklet/husklet |
| sickn33/antigravity-awesome-skills | sickn33/agentic-awesome-skills |
| tonyantony300/alt-sendme | tonyantony300/dashbeam |

- `avifenesh/bw24` tinha sido registrado `unavailable` por um 429 no momento
  da coleta; o registro foi substituído por coleta direta de `avifenesh/memra` (ok).
- `tonyantony300/alt-sendme` colidiu com a entrada própria de `dashbeam`
  (já existia no snapshot): a chave antiga foi descartada como duplicata —
  é o −1 de 1.879 para 1.878.
- Em 6 casos o nome antigo e o canônico aparecem em episódios distintos
  (ex.: `theoleecj/semif` e `TheoLeeCJ/SemIf-OpenJev`); o registro mais
  recente venceu sob cada chave — as duas chaves existem no snapshot.

## Renomeados coletados no dia 5 (38)

accio-lab/realreplicabench → Accio-org/CommerceAgentBench ·
alez007/modelship → modelship-ai/modelship ·
audio8-ai/audio8_tts → Edge0-AI/Audio8_TTS ·
chevron7locked/lidify → Chevron7Locked/kima-hub ·
deepreinforce-ai/ornith-1 → ornith-ai/Ornith-1 ·
eduardofuncao/pam → eduardofuncao/squix ·
experientiallabs/world-model-optimizer → experientiallabs/experiential ·
foxemsx/riptide → Foxems/riptide ·
habirabbu/musicseerr → DroppedNeedle/DroppedNeedle ·
jelly-org/ui → jelly-org/jelly-ui ·
kasturikhanke/generative-loaders → kasturibuilds/generative-loaders ·
lukegus/termix → Termix-SSH/Termix ·
matiasbattocchia/wakit-api → matiasbattocchia/open-bsp-api ·
mauriceboe/nomad → liketrek/TREK ·
michaelshimeles/boring-computers → boringcomputers/nehemiah ·
mnemosyne-artificial-intelligence/doppelganger → figranium/browsers ·
moldytaint/cinephage → Cinephage/Cinephage ·
morelitea/initiative → beyonders-studio/initiative ·
nahuel990/ministack → ministackorg/ministack ·
obsessiondb/rudel → evrendom/opaline ·
openwalrus/walrus → crabtalk/crab-agent ·
pocket-stack/pocketjs → pocket-nexus/pocketjs ·
refrefhq/refref → amicalhq/refref ·
ricccrd/dd → husklet/husklet ·
sapphosys/chiri → chiriapp/chiri ·
secluso/secluso → secluso/core ·
shaneisrael/fireshare → fireshare-app/fireshare ·
steveiliop56/tinyauth → tinyauthapp/tinyauth ·
stirling-image/stirling-image → snapotter-hq/SnapOtter ·
szerookii/litepay → sowahq/litepay ·
the-booklore/booklore → booklore-app/booklore ·
tm9657/flow-like → Rheosoph/flow-like ·
tobi/omasnap → omacom/omasnap ·
twalichiewicz/backchannel → Triglavis/Backchannel ·
twalichiewicz/hnewhere → Triglavis/Backchannel ·
veteranbv/inky-bird-frame → veteranbv/inky-bird ·
aapanel/billionmail → Billionmail/BillionMail ·
asciimoo/hister → asciimoo/nogon

## Indisponíveis do dia 5 (14)

Sem dados inventados — ficam com status `unavailable` no snapshot:

- 0xwilliamortiz/agents-council
- afonsojramos/react-native-super-calendar
- agentsmesh/agentsmesh
- banastas/comics.banast.as
- belphemur/obsidian-headless-sync-docker
- byrongamatos/slopsmith
- databuddy-analytics/databuddy
- davidguva/openvidreview
- nunoliveiraqwe/torii
- ponzischeme89/faveswitch
- ryjoxtechnologies/octopoda-os
- securitycrux/secrux
- sequilade/tokentab
- tsirysndr/rockbox-zig — redireciona para tsirysndr/rockboxd, não encontrado na busca

Total de indisponíveis no snapshot: 32 (18 do snapshot de 07/12 + 14 novos).

## Top 10 por estrelas (snapshot 2026-12-09)

1. 492.385 — morluto/rea
2. 334.379 — obra/superpowers
3. 318.428 — affaan-m/everything-claude-code
4. 291.899 — deepseek-ai/deepseek-harness
5. 206.513 — dietrichgebert/ponytail
6. 158.141 — safishamsi/graphify
7. 136.749 — voltagent/awesome-design-md
8. 125.410 — juliusbrussee/caveman
9. 111.423 — nexu-io/open-design
10. 87.164 — santifer/career-ops

## Observações p/ o push

- Nenhum push foi feito (outra etapa).
- Atenção: os `episodes-*.json` do staging
  (`~/workspace/demerzel-rabelus/github-trending/dados/`) ainda são as versões
  anteriores à reescrita de 09/12 16:52–16:59 (-03) — só o `repo-metadata.json`
  foi copiado, conforme o escopo desta tarefa. Se o push incluir os episódios,
  vale sincronizar os arquivos de episódios do `data/` antes.
