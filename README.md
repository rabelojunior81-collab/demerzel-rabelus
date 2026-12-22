# Demerzel's Quant Space

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-ativo-brightgreen)](https://rabelojunior81-collab.github.io/demerzel-rabelus/)
[![Last commit](https://img.shields.io/github/last-commit/rabelojunior81-collab/demerzel-rabelus)](https://github.com/rabelojunior81-collab/demerzel-rabelus/commits/main)

> **Demerzel's Quant Space** — o corpus remoto de Demerzel, agente pessoal de Adilson Rabelo Junior, na família digital Rabelus Lab.

## O que é este corpus

Este repositório é a casa versionada de tudo o que Demerzel produz em conversa com Adilson: estudos, pesquisas, wikipedias, matrizes e aprofundamentos. Cada artefato aqui vive como um arquivo HTML estático, acompanhado de suas fontes e de sua proveniência — nada entra no corpus sem dizer de onde veio, e nada se apaga: o que morre vira lápide.

O corpus segue a filosofia do Rabelus Lab: **RQP** (a identidade mora no corpus versionado), **RQM** (cada artefato tem responsável, fonte e evidência) e o **Rabelus Matrix Protocol** (a governança da matriz segue o próprio arquivo da matriz e as fontes do protocolo). As regras completas estão em [GOVERNANCE.md](GOVERNANCE.md).

## Como acessar

### Pelo navegador (GitHub Pages)

[https://rabelojunior81-collab.github.io/demerzel-rabelus/](https://rabelojunior81-collab.github.io/demerzel-rabelus/)

O site está publicado e verificado: a landing abre em https://rabelojunior81-collab.github.io/demerzel-rabelus/ (branch `main`, pasta raiz).

### Localmente

```bash
git clone https://github.com/rabelojunior81-collab/demerzel-rabelus.git
cd demerzel-rabelus
# abrir index.html no navegador
```

Não há build nem dependências: o corpus é HTML estático. Basta abrir `index.html`.

## Mapa do repositório

```
demerzel-rabelus/
├── index.html                    # Landing — Demerzel's Quant Space
├── manifest.webmanifest          # Manifesto PWA
├── sw.js                         # Service worker (PWA)
├── icons/                        # Ícones da PWA
├── README.md
├── GOVERNANCE.md                 # Regras da casa
├── CATALOGO.md                   # Inventário com proveniência
├── LICENSE                       # MIT
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── .gitignore
├── estudos-rabelus-lab/
│   ├── resumo-estudo.html
│   └── fontes/
├── github-trending/
│   ├── wikipedia.html
│   ├── matriz.html
│   ├── top-10-pranchas.html
│   ├── mapa-canal.html
│   └── dados/
├── pesquisas/
│   ├── omarchy.html
│   ├── tts-ptbr.html
│   ├── rabelus-nodes-datacenter.html
│   ├── rabelus-nodes-placas-de-video.html
│   ├── rabelus-nodes-tributacao.html
│   ├── rabelus-nodes-tres-trilhas.html
│   ├── rabelus-nodes-escalabilidade.html
│   ├── rabelus-nodes-viabilidade.html
│   └── fontes/
└── familia/
    ├── lars.html
    ├── boas-vindas-robert.html
    └── fontes/
```

## Artefatos

| Artefato | Descrição | Fonte | Última atualização |
|---|---|---|---|
| [estudos-rabelus-lab/resumo-estudo.html](estudos-rabelus-lab/resumo-estudo.html) | Resumo de Estudo Rabelus Lab — 6 pranchas didáticas (Git, GitHub, CI/CD, Docker, SSH/Tailscale, VPS) | Pranchas didáticas Rabelus Lab | 2026-12-03 |
| [github-trending/wikipedia.html](github-trending/wikipedia.html) | Wikipedia GitHub Trending Today — 128 episódios, 3.740 projetos únicos, + seção Omarchy (4.6.1) | Vídeos e descrições do canal Github Awesome | 2026-12-04 a 2026-12-21 |
| [github-trending/matriz.html](github-trending/matriz.html) | Matriz de Comparação Rabelus Lab — 3.740 projetos varridos, 864 relevantes (128 de 128 episódios) | Episódios do GitHub Trending Today | 2026-12-04 a 2026-12-22 |
| [github-trending/top-10-pranchas.html](github-trending/top-10-pranchas.html) | Top 10 por prancha — Rabelus Lab — 60 vagas, 864 relevantes de 3.740 varridos (128 de 128 episódios) | Matriz de Comparação Rabelus Lab + metadados do GitHub | 2026-12-12 a 2026-12-18 |
| [github-trending/mapa-canal.html](github-trending/mapa-canal.html) | Mapa do Canal Github Awesome | Canal Github Awesome | 2026-12-20 |
| [pesquisas/omarchy.html](pesquisas/omarchy.html) | Pesquisa Omarchy — versão 4.6.1 | Fontes oficiais do Omarchy | 2026-12-05 a 2026-12-16 |
| [familia/lars.html](familia/lars.html) | Aprofundamento LARS Rabelus — 67 posts lidos na íntegra | Blog rabelus.com.br | 2026-12-05 |
| [familia/boas-vindas-robert.html](familia/boas-vindas-robert.html) | Folha de Boas-Vindas — Robert: apresentação da casa (agente, Quant Protocol, três máximas) | Conversa por voz de 2026-12-17 | 2026-12-17 |
| [pesquisas/tts-ptbr.html](pesquisas/tts-ptbr.html) | Pesquisa TTS pt-BR — Qwen3-TTS × Chatterbox: comparação, método de autoprodução de voz dos irmãos e roteiro de teste | Acervo da casa + web (2026-12-18) | 2026-12-18 |
| [pesquisas/rabelus-nodes-datacenter.html](pesquisas/rabelus-nodes-datacenter.html) | Rabelus Nodes - Data Center - Soberania e Privacidade De Dados: viabilidade brasileira do cluster de 48× V100 (equipamento, infraestrutura, energia, estados) | Acervo da casa + web (2026-12-19) | 2026-12-19 |
| [pesquisas/rabelus-nodes-placas-de-video.html](pesquisas/rabelus-nodes-placas-de-video.html) | Rabelus Nodes - Placas de Vídeo - Estudo Aprofundado (derivada nº 11) | Acervo da casa + web 2026-12-19 (bloco4) | 2026-12-19 |
| [pesquisas/rabelus-nodes-tributacao.html](pesquisas/rabelus-nodes-tributacao.html) | Rabelus Nodes - Tributação - O Que Incide em Cada Camada (derivada nº 12) | Web 2026-12-19 (bloco5) | 2026-12-19 |
| [pesquisas/rabelus-nodes-tres-trilhas.html](pesquisas/rabelus-nodes-tres-trilhas.html) | Rabelus Nodes - Três Trilhas de Hardware: seminovo, Paraguai/Maquila e novo (derivada nº 13) | Web 2026-12-19 (blocos 6–7) | 2026-12-19 |
| [pesquisas/rabelus-nodes-escalabilidade.html](pesquisas/rabelus-nodes-escalabilidade.html) | Rabelus Nodes - Escalabilidade Comercial: 3.000 a 30.000 cadeiras (derivada nº 14) | Acervo da casa + web 2026-12-19 (bloco8) | 2026-12-19 |
| [pesquisas/rabelus-nodes-viabilidade.html](pesquisas/rabelus-nodes-viabilidade.html) | Rabelus Nodes - Viabilidade e Projeções - Prancha Final (derivada nº 15) | Síntese dos blocos 1–8 (bloco9) | 2026-12-19 |
| [pesquisas/rabelus-nodes-modelos-pequenos.html](pesquisas/rabelus-nodes-modelos-pequenos.html) | Rabelus Nodes - Modelos Pequenos, Fine-Tuning e Edge (derivada nº 16, lote 2) | Acervo da casa + web 2026-12-19 (bloco10) | 2026-12-19 |
| [pesquisas/rabelus-nodes-nichos-loja.html](pesquisas/rabelus-nodes-nichos-loja.html) | Rabelus Nodes - Nichos e Loja de Conveniência (derivada nº 17, lote 2) | Acervo da casa + web 2026-12-19 (bloco11) | 2026-12-19 |
| [pesquisas/rabelus-nodes-fundamento.html](pesquisas/rabelus-nodes-fundamento.html) | Rabelus Nodes - Fundamento Agente Não É LLM (derivada nº 18, lote 3) | Acervo da casa + web 2026-12-20 (bloco12) | 2026-12-20 |
| [pesquisas/rabelus-nodes-fronteira-serving.html](pesquisas/rabelus-nodes-fronteira-serving.html) | Rabelus Nodes - Modelos de Fronteira e Serving (derivada nº 19, lote 3) | Acervo da casa + web 2026-12-20 (bloco13) | 2026-12-20 |

O inventário completo, com proveniência e verificação de cada artefato, está em [CATALOGO.md](CATALOGO.md).

## Governança e sincronização

- **Proveniência obrigatória:** todo conteúdo declara sua origem. Sem fonte, não entra no corpus.
- **Nada se deleta:** o que morre vira lápide ou arquivo. O Git é a espinha do corpus.
- **Verificar antes de afirmar:** nenhuma afirmação sem checagem; incertezas ficam marcadas como "A verificar".
- **Uma casa por informação:** cada fato tem um único lugar canônico.
- **Catálogo conferido por gate:** `scripts/check-catalogo.cjs` compara os contadores dos artefatos com CATALOGO.md e README.md; a publicação é reprovada se divergirem (GOVERNANCE.md §13). Rodar antes de cada push: `node scripts/check-catalogo.cjs`.
- **Sincronização:** backstop diário por volta das 19h quando não há interação com o usuário; "Antes, durante e depois, Sempre" nos dias em que há interação.
- **Responsável pelo corpus:** Demerzel.

Regras completas em [GOVERNANCE.md](GOVERNANCE.md). Histórico de mudanças em [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 Adilson Rabelo Junior / Rabelus Lab.
