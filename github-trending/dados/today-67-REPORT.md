# Relatório — GitHub Trending Today #67 (27/dez/2026; ingerido como #66-2, renumerado em 28/dez/2026)

> Renumeração (28/dez/2026): o criador retitulou o vídeo no YouTube para "GitHub Trending Today #67" e, por decisão do Pai, o episódio foi renumerado de #66-2 para #67 em todo o acervo (dados em `data/episodes-67.json`, rota `#/episodio/67`). O corpo deste relatório é o registro da rodada de ingestão de 27/dez e cita a numeração então vigente (#66-2).

Episódio novo detectado na checagem diária das 09:30 (primeira da cadeia;
base levantada às 09:26 -03, sem rotina anterior no dia e sem resíduo da
véspera em execução). Canal conferido ao vivo via yt-dlp (lista de vídeos
do @githubawesome, 50 itens): o vídeo mais novo do canal é um SEGUNDO
"GitHub Trending Today #66" (2RBwabIEpIs), com 35 projetos diferentes dos
do Today #66 já ingerido (GW63LfA_qtw). Weekly segue no #66
(sjLdUeraQXA, ingerido em 24/dez), Monthly no #13 e Self-Hosted no #21.
O vídeo "30 Amazon Keyboards..." não pertence a nenhuma das quatro
séries. Shorts fora de escopo.

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #66-2 | Today | 2RBwabIEpIs | 2026-12-27 | 14:57 | 35 | 35/35 | obtida (legendas automáticas, cliente android) |

Título: "GitHub Trending Today #66: smooth, alma, pectin, darkline,
hyperbox, inferrex, astryx, textglide". Página:
https://githubawesome.com/github-trending-today-66-2/ (publicada
2026-12-27T11:59:17Z, conferida ao vivo). Descrição bruta arquivada em
`data/work/today66-2/today66-2-raw-2RBwabIEpIs.description`; nome,
timestamp e URL de cada projeto extraídos dela por script (base.json) e
conferidos contra o corpus por URL normalizada.

## Numeração duplicada do criador — decisão de classificação

O criador publicou dois vídeos distintos com o número #66 na série
Today. O próprio site dele desambigua o segundo como
"github-trending-today-66-2". Adotada a mesma desambiguação: o episódio
entra como **Today #66-2** (campo episode "66-2" em
`data/episodes-66-2.json`), com rota própria #/episodio/66-2, sem fundir
com o #66 existente. Série existente, episódio novo por video_id ausente
dos dados — dentro do plano por definição; registrado aqui para ciência
do Pai.

## Novos únicos vs. repetições

- **35 projetos, todos novos únicos** (nenhuma URL já presente nos 129
  episódios anteriores, nenhuma repetição interna).
- **Totais da Wikipedia após a ingestão: 130 episódios (Today 67
  entradas — até o #66, incluindo o #66-2; Weekly 29, Monthly 13,
  Self-Hosted 21), 4.171 aparições, 3.810 projetos únicos.** Projetos
  com 2+ aparições inalterados: 343.

## Selos e fila "A verificar"

Resumos em pt-BR a partir dos READMEs (projetos nº 1–11) e da
transcrição do vídeo (todos os 35; transcrição obtida nesta rodada e
segmentada por projeto em transcript-by-project.json), paráfrase fiel,
números sempre marcados como do autor. 34 itens receberam o selo
**"Identidade confirmada em 2026-12-27"**. Selos "Identidade
confirmada": 869 → 903. Selo "Verificado" inalterado: 1.145.

- **native-kit (nº 24)** entrou **"A verificar"**: a busca de metadados
  do GitHub não retornou o repositório e o README não foi coletado.
  Fila "A verificar": 172 → 173. Recoleta pendente.
- **inferrex (nº 7)**: a busca de metadados também não o retornou
  (snapshot o marca indisponível), mas o README foi coletado diretamente
  do repositório — identidade confirmada, com a ressalva na nota.

## Ressalvas de método

- A coleta de READMEs parou por **rate limit do GitHub** no projeto
  nº 12 (benjilx/cli-kit): 11 de 35 READMEs coletados, arquivados em
  `data/work/today66-2/readmes66-2/`. Parada dura respeitada, sem rota
  alternativa; os resumos dos demais projetos vieram da transcrição.
  Recoleta dos READMEs restantes fica pendente para rodada futura.
- A página de texto do episódio no githubawesome.com é restrita a
  assinantes pagantes (só o projeto nº 1 é público); nada foi assinado
  nem pago. A lista de projetos veio da descrição do vídeo.
- Metadados (título, data, duração) e descrição via yt-dlp, cliente
  android, com `--ignore-no-formats-error` (SABR).

## Enriquecimento no mesmo dia

Metadados dos 35 projetos novos coletados pela rota sem aprovação por
repositório (`search_repositories` via conector GitHub, sequencial com
pausa): **33 ok, 2 indisponíveis** (erfanzar/inferrex e
danielwh2/native-kit, não retornados pela busca), nenhum rate limit
nessa frente. Snapshot `repo-metadata.json` atualizado para 2026-12-27:
3.810 repositórios (3.607 ok, 203 indisponíveis, 130 renomeados). Os
cards do #66-2 nascem já enriquecidos, exceto os 2 indisponíveis.
