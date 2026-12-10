# Enriquecimento de metadados — ingestão dia 5 (Weekly #45–#54, 2026-12-10)

Coleta dos metadados dos 312 projetos novos únicos do dia 5 da ingestão
(Weekly #45–#54) e atualização do snapshot `repo-metadata.json`, pela rota
sem aprovação por repositório (`/opt/hatch/bin/github call-read-tool`,
meta-driver-resume.py), conforme a regra viva nº 9 do LEARNING-Curve
(enriquecimento no mesmo dia).

## Resultado

| | |
|---|---|
| Snapshot anterior | 2026-12-10 (09:40 -03) — 1.913 repos (1.881 ok, 32 indisponíveis) |
| **Snapshot novo** | **2026-12-10** — gerado 2026-12-10T14:59:31-03:00 |
| **Total** | **2.225 repos (2.186 ok, 39 indisponíveis, 141 renomeados)** |
| Coletados no dia 5 | 312 repos — **305 ok, 7 indisponíveis, 0 erros** |

Verificação de integridade 1:1 (após o merge): 2.225 chaves, 0 faltando,
0 sobrando, 0 órfãos contra os 2.225 projetos únicos de todos os
`episodes-*.json`. Nenhum dado inventado: o que não existe ficou
`unavailable`.

## Detalhes

- 8 duplicatas resolvidas pelo merge (registro mais recente venceu):
  renomeados detectados na coleta do dia 5 (ex.: t4t5/omdrop-owl →
  t4t5/owly, lukegus/termix → termix-ssh/termix, the-booklore/booklore →
  booklore-app/booklore, gathin23/tv-vibehack → gathin23/cleanyourtv,
  experientiallabs/world-model-optimizer → experientiallabs/experiential,
  rohit267/net-merge → net-merge/net-merge).
- Os 31 projetos repetidos do dia 5 já tinham metadados no snapshot
  anterior; só os 312 novos foram coletados.
- Os 7 indisponíveis do dia ficam marcados nos cards, sem dados inventados.

## Arquivos

- `~/workspace/github-trending-wiki/data/repo-metadata.json` — snapshot atualizado (1.438.336 bytes)
- `~/workspace/demerzel-rabelus/github-trending/dados/repo-metadata.json` — cópia idêntica p/ o staging (push)
- `~/workspace/github-trending-wiki/data/work/meta-day5ing.jsonl` — coleta bruta (312 linhas)
- `~/workspace/github-trending-wiki/data/work/meta-day5ing-list.txt` — lista dos 312 sem metadados
- `~/workspace/github-trending-wiki/data/work/merge-metadata-day5ing.py` — script do merge (adaptado de merge-metadata-day5.py)
- `~/workspace/github-trending-wiki/data/work/repo-metadata-2026-12-10-pre-day5ing.bak.json` — backup do snapshot anterior
- `~/workspace/github-trending-wiki/data/work/meta-day5ing-REPORT.md` — este relatório
