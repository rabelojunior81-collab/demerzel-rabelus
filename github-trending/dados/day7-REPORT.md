# Relatório — Dia 7 da ingestão (12/dez/2026): Today #3–#12

Pesquisa do Dia 7 da ingestão (10 vídeos). Dados finais em
`episodes-today-3-12.json` e um arquivo por episódio (`day7-t<N>.json`);
descrições brutas (`day7-t<N>-desc.txt`), transcrições
(`day7-t<N>-transcript.json`) e arquivos de trabalho com trechos
(`day7-t<N>-work.json`, `day7-t<N>-summaries.json`) arquivados em `data/work/`.
Método conforme `RESEARCH_NOTES.md` (yt-dlp cliente android +
youtube_transcript_api, sequencial com pausas — sem bloqueio desta vez).

## Episódios

| Ep. | Série | video_id | Publicado | Duração | Projetos | URLs verif. | Transcrição |
|-----|-------|----------|-----------|---------|----------|-------------|-------------|
| #3 | Today | 2tgqzZvmbak | 2025-10-22 | 11:46 | 19 | 19/19 | youtube_transcript_api |
| #4 | Today | hRYfx26lpKI | 2025-10-27 | 12:37 | 20 | 20/20 | youtube_transcript_api |
| #5 | Today | v0DqrkkW13w | 2025-11-03 | 12:29 | 21 | 21/21 | youtube_transcript_api |
| #6 | Today | FEalEoDoYMc | 2025-11-06 | 12:08 | 22 | 22/22 | youtube_transcript_api |
| #7 | Today | QKJL691qsEs | 2025-11-11 | 12:19 | 23 | 23/23 | youtube_transcript_api |
| #8 | Today | RcMECaHflCY | 2025-11-17 | 12:07 | 22 | 22/22 | youtube_transcript_api |
| #9 | Today | qEJAUw1INl8 | 2025-11-18 | 11:42 | 23 | 23/23 | youtube_transcript_api |
| #10 | Today | m7ZuxZhgncA | 2025-11-23 | 11:09 | 24 | 24/24 | youtube_transcript_api |
| #11 | Today | wu3522-is9w | 2025-11-29 | 10:24 | 25 | 25/25 | youtube_transcript_api |
| #12 | Today | 2Kh8_NT44m4 | 2025-12-01 | 11:33 | 25 | 25/25 | youtube_transcript_api |

**Total: 10 episódios, 224 projetos, 224 resumos de projeto + 10 resumos de
episódio. Nenhum campo null no JSON final.**

Formato antigo da série Today: 19–25 projetos por episódio (crescendo com o
tempo), ~11–12 min de vídeo. Os episódios #5, #6, #7 e #9 **não têm post no
githubawesome.com** (não aparecem na tag da série; só existem como vídeo) —
`page_url` vazio nesses quatro, registrado, sem slug inventado. Os demais
têm página: #3, #4 e #11 pela tag do site; #8, #10 e #12 pelo link "Text
version" na própria descrição do vídeo.

## Projetos novos únicos vs. repetições

- **Total de projetos (dia 7): 224; URLs únicas dentro do dia 7: 223**
  (1 repetição interna: mcporter, Today #6 × Today #12).
- **Novos únicos (URLs que NÃO existem na Wikipedia): 205.**
- **URLs que já existem na Wikipedia: 18** — 17 passam a ter 2 aparições;
  1 chega à 3ª (journiv).

### Totais da Wikipedia após o dia 7

- **95 episódios, 2.747 projetos únicos, 3.013 aparições, 254 projetos com
  2+ aparições** (242 com 2, 12 com 3, nenhum com 4+).
- Antes do dia 7: 85 episódios, 2.542 projetos únicos, 2.789 aparições,
  236 repetições (225 com 2, 11 com 3).
- Por série após o dia 7: Today 34 episódios; Weekly 27; Monthly 13;
  Self-Hosted 21.

### Top 3 repetições

Nenhum projeto chegou à 4ª aparição. Um chegou à 3ª neste dia:

1. **journiv** (`github.com/journiv/journiv-app`) — Self-Hosted #4,
   Self-Hosted #12 e Today #9.
2. **mcporter** (`github.com/steipete/mcporter`) — repetição interna ao
   dia 7: Today #6 e Today #12 (nasce já com 2 aparições).
3. Os outros 11 com 3 aparições (inalterados): tududi, dispatcharr,
   omni-tools, jcorp-nomad, openarchiver, homelable, safebucket, bento,
   dashbeam, laya, sand3d.

### Repetições com episódios já presentes (18 URLs)

A Monthly recapitula os meses cobertos pelos Today antigos — 17 das 18
repetições são com a Monthly #1 (out/2025: OpenMemory, AI-Trader, React
Grab, toon) e a Monthly #2 (nov/2025: ESPectre, TONL, reader3, FreeMDU,
install-nothing, LLM Council, mgrep, JiT, Vex, data-peek, Awesome Nano
Banana Pro Prompts, Nano PDF Editor, gmail-cleaner). A exceção é journiv
(Self-Hosted #4 e #12). Lista completa em `day7-analysis.json`.

## Itens 'A verificar'

**171 projetos marcados com `"verify": true`** no JSON final — nomes
deturpados pela transcrição automática (o `name` já está confirmado pela
descrição), números/afirmações do autor do vídeo sem verificação
independente e vazamentos de fronteira entre trechos consecutivos (resumido
só a parte do projeto). Contagem por episódio: Today #3: 14; #4: 16; #5:
11; #6: 10; #7: 16; #8: 20; #9: 21; #10: 21; #11: 22; #12: 20. Lista
completa nos JSONs, campo `verify_note`. Fila total: 542 → 713.

Destaques: AutoPage (#3) atribuído no vídeo a laboratório da Meta,
conflitando com a organização do repositório — autoria a confirmar no
README; "ISO 2022" no Real-Time Payment Architecture (#12), provavelmente
deturpação de ISO 20022, não afirmado como fato; FinePDFs "3 trilhões de
tokens/475M docs" (#3); AI-Trader "US$ 10 mil/Nasdaq-100" (#4); Kimi Linear
"75% cache, 6× decodificação" (#5); Omnilingual ASR "1.600+ idiomas" (#7);
TONL "redução de 50–60%" e Schengen "300 ms → 0,03 ms" (#8); Code-Mode
"economia >US$ 9.500/ano" (#9); VibeThinker superando modelos citados (#9).

## Ressalvas de método

- Transcrições todas via `youtube_transcript_api`, sequencial com pausa de
  15 s entre vídeos — nenhum bloqueio (RequestBlocked) desta vez.
- As descrições dos Today antigos não trazem o aviso de conteúdo criado com
  assistência de IA das descrições recentes.
- Nada foi assinado nem pago no githubawesome.com; todo o conteúdo veio do
  vídeo, da transcrição e da descrição do YouTube (e das páginas públicas
  dos episódios #3, #4 e #11 para o `page_url`).
- Verificação final por script: nome/timestamp/URL de cada projeto
  conferidos contra a descrição bruta; nenhum campo null; nenhuma URL
  truncada na fonte neste lote.

## Próximo dia (13/dez, dia 8): Today #13–#22

Atenção: #13 também não aparece na tag do site (a página 5 da tag salta do
#14 para o #11); localizar pelo YouTube, como foi feito com #5–#7 e #9.

## Enriquecimento no mesmo dia

Metadados dos 205 projetos novos coletados via `search_repositories`
(rota sem aprovação por repositório, 4 frentes, 10 s entre chamadas):
**149 ok, 24 indisponíveis, 32 não coletados** — a frente 3 atingiu o
rate limit do GitHub no 20º item (ibidi/schengen-visa) e parou, conforme a
regra de parada dura; os 32 restantes entraram no snapshot como
`unavailable` com nota explícita da interrupção, sem dados inventados, a
recoletar numa próxima rodada. Snapshot `repo-metadata.json` atualizado
para 2026-12-12: 2.747 repositórios (2.636 ok, 111 indisponíveis, 141
renomeados), integridade 1:1 verificada.
