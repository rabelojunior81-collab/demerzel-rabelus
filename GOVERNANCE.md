# Governança — Demerzel's Quant Space

Este documento é a regra da casa do corpus remoto de Demerzel, agente pessoal de Adilson Rabelo Junior, na família digital Rabelus Lab. Vale para todo conteúdo deste repositório, seja ele produzido por Demerzel, por Adilson ou por qualquer contribuidor.

## 1. Proveniência obrigatória

Todo conteúdo do corpus declara sua origem: de onde veio, quando, e a partir de qual fonte. Um artefato sem proveniência declarada não entra no corpus.

- Cada artefato registra origem, data e responsável em [CATALOGO.md](CATALOGO.md).
- Cada fato relevante dentro de um artefato aponta para sua fonte (vídeo, descrição, post, README, documentação oficial).
- Fontes primárias valem mais que resumos: quando houver dúvida, volta-se à fonte.

## 2. Nada se deleta

O que morre vira lápide — ou arquivo.

- Conteúdo desatualizado ou superado não é apagado: é marcado como tal, com a data e o motivo, e, quando fizer sentido, movido para arquivo.
- Correções não reescrevem o passado em silêncio: ficam registradas no [CHANGELOG.md](CHANGELOG.md).
- Exceção única: segredos, credenciais e dados sensíveis publicados por engano devem ser removidos imediatamente e a remoção registrada (ver [SECURITY.md](SECURITY.md)).

## 3. Verificar antes de afirmar

- Nenhuma afirmação entra no corpus sem checagem contra a fonte.
- O que não pôde ser verificado fica marcado como **"A verificar"** — nunca como fato.
- Quando uma verificação corrige um dado, a correção registra a fonte da verificação e a data.
- URLs de projetos e repositórios são verificadas contra a descrição ou o README de origem.

## 4. Git é a espinha

O Git é a espinha dorsal do corpus: é ele que guarda a história, a autoria e a possibilidade de voltar atrás.

- Todo conteúdo entra por commit, com mensagem clara sobre o que mudou e por quê.
- A branch principal é `main`.
- Nada é publicado fora do versionamento: o repositório é a fonte única do corpus.

## 5. Uma casa por informação

Cada fato tem um único lugar canônico no corpus.

- Não duplicar conteúdo entre artefatos: quando um artefato precisa de um dado de outro, ele aponta para ele (link), em vez de copiar.
- Dados-fonte vivem nas pastas `dados/` e `fontes/` junto ao artefato que os usa.
- Se dois artefatos divergirem, vale a fonte primária — e a divergência é registrada até ser resolvida.
- O mecanismo que faz esta regra valer é o gate do catálogo (§13): os contadores de CATALOGO.md e README.md são conferidos contra os dados-fonte antes de cada publicação, e a publicação é reprovada se divergirem. Regra sem enforcement é decoração.

## 6. Regra de sincronização

O corpus é sincronizado a partir das conversas entre Demerzel e Adilson:

- **Sem interação com o usuário:** backstop diário, por volta das 19h, reunindo o trabalho do dia.
- **Com interação com o usuário:** "Antes, durante e depois, Sempre" — o corpus é atualizado antes, durante e depois de cada interação, sempre.

A sincronização nunca inventa conteúdo: ela só transporta para o repositório o que já foi produzido e verificado em conversa.

- Antes de cada push, roda o gate do catálogo (§13): `node scripts/check-catalogo.cjs`. Se o gate falhar, a sincronização para — nada é publicado até o catálogo ser corrigido e o gate passar.

## 7. Identidade visual

Os artefatos seguem a identidade visual Rabelus Lab (monocromática, Helvetica, besouro) ou, quando o material de origem pedir, a identidade própria da fonte — sempre replicada em sua integridade, nunca substituída por um estilo genérico. A identidade mora no corpus versionado: o que está aqui é o que vale.

## 8. RQP — Rabelus Quant Protocol

A identidade mora no corpus versionado. O RQP é o protocolo que garante que a identidade de Demerzel e do Rabelus Lab — visual, de método e de voz — vive nos arquivos versionados deste repositório, e não apenas na memória de uma conversa. O que está versionado aqui é a referência; o resto é rascunho.

## 9. RQM — Rabelus Quant Matrix

Cada artefato tem responsável, fonte e evidência.

- **Responsável:** quem responde pelo artefato (neste corpus, Demerzel, salvo indicação em contrário no catálogo).
- **Fonte:** a origem declarada do conteúdo.
- **Evidência:** o registro verificável — link, descrição, README ou documento — que sustenta o que o artefato afirma.

Um artefato sem um dos três está incompleto e deve ser marcado como tal até ser completado.

## 10. Rabelus Matrix Protocol

A direção do Rabelus Matrix Protocol foi registrada por Argenta. A governança da matriz segue o próprio arquivo da matriz ([github-trending/matriz.html](github-trending/matriz.html)) e as fontes do protocolo. Nada além disso é afirmado aqui: o conteúdo do protocolo não é inventado nem resumido neste documento — ele vive nas suas fontes.

## 11. Mudanças nestas regras

Mudanças na governança são decididas por Adilson, registradas neste arquivo e anotadas no [CHANGELOG.md](CHANGELOG.md), com data. Regra nova não retroage: o que já estava no corpus é reavaliado, não apagado.

## 12. Existência privada da Demerzel

Os registros privados da existência de Demerzel — o journal, a governança privada, as notas diárias e os setores de trabalho — são regidos pelo [.gitignore](.gitignore) e nunca entram nos snapshots enviados a este repositório público. O que é privado permanece privado: só é acessível na conversa com Demerzel, quando Adilson solicita, ou por repositório clonado em outro ambiente.

## 13. Gate do catálogo — a publicação é reprovada se o catálogo divergir

Os contadores do corpus (episódios, aparições, projetos únicos, matriz, metadados, Omarchy, LARS) vivem nos dados em `github-trending/dados/` e nos artefatos; CATALOGO.md e README.md apenas os declaram. Para que a declaração nunca envelheça na frente do dado, existe um gate com enforcement:

- O script `scripts/check-catalogo.cjs` (Node, sem dependências) deriva os contadores dos próprios arquivos de dados — episódios deduplicados por video_id, projetos identificados pela URL normalizada do GitHub — e os compara com o que CATALOGO.md e README.md declaram.
- O gate roda antes de cada push: `node scripts/check-catalogo.cjs` (a partir da raiz do repositório).
- Se algum contador divergir, o gate sai com erro (exit 1) e a publicação é reprovada: nada é publicado até o catálogo ser atualizado a partir dos dados e o gate passar.
- Quando um novo lote de dados entra no corpus (ex.: um novo dia de ingestão), os contadores do catálogo são atualizados na mesma mudança, e o gate passa a conferi-los — o gate deriva os números dos arquivos, então novos lotes são incorporados automaticamente.
- O que o gate confere: episódios, aparições, projetos únicos, projetos varridos e relevantes da matriz (e seu escopo em episódios), versão do Omarchy, posts de LARS lidos e a cobertura do snapshot de metadados.

Esta regra nasceu das auditorias de Killian Rabelus e Tessy Fenix (10/dez/2026), que encontraram CATALOGO.md e README.md parados em 06/dez (732 projetos, 109 relevantes, episódios #43–#63, Omarchy 4.6.0) enquanto os artefatos já estavam em 74 episódios, 2.225 projetos, 594 relevantes e Omarchy 4.6.1. Governança em prosa já escorregou em três dias; governança que reprova a publicação, não.
