# Rabelus Lab — Resumo de estudo, mapa mental e revisão

**Fonte:** `Rabelus_Lab_Pranchas_Didaticas_0_d07r.pdf` — 6 pranchas didáticas, Desenvolvimento e Infraestrutura
**Pedido:** transformar a análise das pranchas em resumo de estudo, mapa mental ligando as 6 pranchas e perguntas de revisão por prancha.
**Natureza do material:** as pranchas são um mapa conceitual, não um tutorial com comandos. Este resumo mantém esse nível: o que cada camada faz, quem é responsável por ela e onde ficam os dados e as decisões.

---

## 1. Resumo de estudo — o arco completo

Um projeto percorre seis camadas, nesta ordem:

**Escrever e versionar (Git) → colaborar e revisar (GitHub) → verificar e publicar automaticamente (CI/CD) → empacotar para rodar em qualquer lugar (Docker) → chegar com segurança (SSH + Tailscale) → hospedar num servidor próprio (VPS na Hostinger).**

Cada prancha responde a uma pergunta-guia. Se você lembrar da pergunta, lembra da prancha.

### 01/06 — Git: controle de versão distribuído
**Pergunta-guia:** como uma edição vira parte do histórico?

- Uma cópia local completa guarda o histórico e permite registrar e comparar mudanças mesmo sem conexão.
- **Fluxo:** árvore de trabalho (arquivos que você vê e edita) → índice / área de preparação (o conteúdo escolhido para o próximo commit) → commit (registra a versão preparada, com autoria, mensagem e vínculo com o histórico anterior).
- **Branch** acompanha uma linha de desenvolvimento e avança quando recebe commits. **Tag** dá um nome a um ponto específico do histórico — é um marcador fixo, não uma linha que avança.
- **Merge** integra linhas de desenvolvimento. Há **conflito** quando o Git precisa que alguém decida como conciliar alterações incompatíveis.
- **Local e remoto:** `push` envia referências e os objetos necessários a outro repositório; `fetch` busca as atualizações do remoto. Um commit local só chega ao remoto quando é transmitido.
- **Referências:** Pro Git · Fundamentos Git · Glossário.

### 02/06 — GitHub: hospedagem e colaboração
**Pergunta-guia:** o que acontece entre propor e integrar uma mudança?

- O GitHub hospeda repositórios Git e associa ao histórico do código as discussões, permissões, revisões e verificações do projeto.
- **Fluxo:** proposta — um pull request (PR) propõe incorporar as mudanças de uma branch de origem a uma branch de destino → revisão — o diff mostra o que mudou; revisores podem comentar, aprovar ou solicitar ajustes → integração — o merge incorpora a mudança à branch de destino conforme as regras do repositório.
- **Issue × PR:** uma issue registra uma questão, tarefa ou problema. O PR reúne uma alteração concreta, sua discussão e as condições para integrá-la.
- **Push × PR:** o push envia atualizações ao repositório remoto. Abrir um PR inicia a revisão de uma proposta. É possível atualizar o código de um PR já aberto.
- **Verificação e bloqueio:** um check informa o resultado de uma verificação. Para condicionar o merge a esse resultado, o repositório precisa exigir o check. Os recursos disponíveis variam por plano e visibilidade.
- **Referências:** GitHub · Plataforma · Pull requests · Branches protegidas.

### 03/06 — CI/CD no GitHub
**Pergunta-guia:** o que uma automação verifica e o que ela publica?

- **CI** é a prática de integrar alterações com frequência e verificá-las automaticamente. **GitHub Actions** é o serviço que executa as instruções de automação definidas pelo projeto.
- **Anatomia do workflow:** workflow é o fluxo escrito em YAML, em `.github/workflows/`, e começa por evento, horário ou acionamento manual. **Job** é uma tarefa do fluxo; **runner** é a máquina que a executa, hospedada pelo GitHub ou administrada pela equipe. Cada **step** é uma etapa do job e pode executar um comando ou chamar uma **action**, componente reutilizável da automação.
- **Teste e resultado:** a suíte é o conjunto de testes do projeto. O runner a executa, registra a saída nos logs e informa o resultado. A aprovação diz respeito às verificações executadas naquela versão.
- **Entrega × implantação:** CD pode indicar **entrega contínua** — manter uma versão pronta para publicação — ou **implantação contínua** — colocá-la automaticamente em produção após as verificações.
- **Artefato e destino:** artefato é um resultado da construção do software. Deploy é implantar uma versão no destino. No GitHub, um **environment** representa esse destino e pode ter credenciais e regras de aprovação próprias.
- **Referências:** GitHub Actions · Integração contínua · Implantação contínua.

### 04/06 — Docker e Docker Desktop
**Pergunta-guia:** o que é construído, o que roda e onde ficam os dados?

- O Docker permite distribuir uma aplicação com os arquivos e dependências de que ela precisa. O Docker Engine gerencia imagens, contêineres, redes e volumes no computador que os hospeda.
- **Fluxo:** Dockerfile (arquivo de texto com as instruções de construção) → build (executa essas instruções para produzir a imagem) → imagem (pacote usado como base para criar contêineres; pode ser armazenado e distribuído num registry) → contêiner (instância criada a partir da imagem, com estado e ciclo de vida próprios; pode ser iniciada, parada e removida).
- **Camada gravável × volume:** a camada gravável pertence ao contêiner — sobrevive a uma parada, mas é excluída com a remoção do contêiner. Um volume tem ciclo de vida próprio e pode ser ligado a outro contêiner.
- **Compose:** descreve num arquivo YAML os serviços, as redes e os volumes de uma aplicação. Serviço é a definição que informa qual imagem executar e com quais configurações.
- **Desktop × Engine:** Docker Desktop reúne interface gráfica, Engine, linha de comando e Compose na estação de trabalho. Em servidores Linux sem interface gráfica, o Engine pode operar com o plugin Compose.
- **Referências:** Docker · Contêineres · Docker Desktop · Docker Compose.

### 05/06 — SSH e Tailscale
**Pergunta-guia:** conseguir chegar à máquina já permite entrar nela?

- **Não.** São duas decisões distintas: a rede precisa permitir a comunicação com o dispositivo, e o serviço de acesso remoto precisa verificar quem está entrando e qual conta essa pessoa pode usar.
- **As camadas:** Tailscale forma uma rede privada, a **tailnet**, entre dispositivos autorizados — usa WireGuard para criptografar o tráfego e políticas para controlar a comunicação. **SSH** (Secure Shell) é o protocolo para abrir uma sessão remota criptografada; o cliente inicia a conexão e o servidor recebe o pedido de acesso. Depois da autenticação e da autorização, a sessão assume as permissões da **conta de destino** no sistema remoto.
- **Chave de usuário × chave de host:** no acesso por chave pública, a chave privada do usuário comprova sua identidade **sem ser enviada** ao servidor. A chave de host identifica o servidor perante o cliente.
- **OpenSSH pela tailnet × Tailscale SSH:** OpenSSH é uma implementação do protocolo SSH — a conexão passa pela rede privada do Tailscale e o servidor OpenSSH aplica seus próprios métodos de autenticação. O Tailscale SSH é um recurso específico que integra o login à identidade da tailnet; a política precisa permitir a conexão de rede **e também** autorizar o acesso SSH à conta indicada.
- **Referências:** OpenSSH · Tailscale — Conceitos · Tailscale SSH.

### 06/06 — VPS na Hostinger
**Pergunta-guia:** o que o provedor administra e o que fica sob seu controle?

- **VPS** (Virtual Private Server) é uma máquina virtual com sistema operacional próprio. Na Hostinger, a virtualização **KVM** permite executar essas máquinas sobre servidores físicos.
- **As camadas:** infraestrutura — o provedor opera o equipamento físico e a virtualização; o plano define os recursos atribuídos à VPS. Sistema — na VPS autogerenciada, o cliente administra o sistema operacional, as contas, as atualizações e os serviços instalados. Aplicação — o cliente também administra o software que publica, suas configurações, seus dados e as permissões de acesso.
- **Recursos do plano:** vCPU é a unidade virtual de processamento; RAM é a memória de trabalho dos processos; o disco mantém os arquivos após o desligamento; o tráfego mede o volume de dados transferidos.
- **hPanel e SSH:** o hPanel é o painel de controle da Hostinger para gerenciar a instância e consultar métricas. O SSH dá acesso ao sistema dentro dela. O Docker Manager permite administrar projetos quando o template Docker está instalado.
- **Backup × snapshot:** backup é a cópia feita conforme a agenda de proteção. Snapshot é uma captura manual do estado da VPS — a Hostinger informa que permite um snapshot por vez e que ele expira em um dia.
- **Referências:** Hostinger · VPS · Painel da VPS · Backup e snapshot.

---

## 2. Mapa mental — as 6 pranchas ligadas

```
                    PROJETO: DO CÓDIGO AO SERVIDOR
                                   │
        ┌──────────────┬───────────┼───────────┬──────────────┐
        │              │           │           │              │
     1. GIT         2. GITHUB   3. CI/CD    4. DOCKER     5. SSH +       6. VPS
   versionar      colaborar    verificar   empacotar    TAILSCALE    hospedar
   no local       no remoto   e publicar  e executar    chegar e     na Hostinger
                                              entrar
```

**O fluxo, prancha a prancha:**

```
Árvore de trabalho → índice → commit (Git)
        │  branch avança · tag marca um ponto · merge integra
        ▼
push → GitHub → PR (origem → destino) → revisão (diff) → merge
        │  issue = a tarefa · PR = a alteração · check só bloqueia se exigido
        ▼
PR / evento dispara workflow (.github/workflows/)
        │  job no runner → steps → testes (suíte, logs) → artefato
        │  entrega contínua = pronto para publicar
        │  implantação contínua = publica sozinho após verificar
        ▼
Dockerfile → build → imagem → registry → contêiner
        │  camada gravável morre com o contêiner
        │  volume sobrevive e pode ir para outro contêiner
        │  Compose (YAML) descreve serviços, redes e volumes
        ▼
Tailscale (tailnet, WireGuard) permite CHEGAR
        │  SSH permite ENTRAR — autentica e assume a conta de destino
        │  chave de usuário prova quem você é · chave de host identifica o servidor
        ▼
VPS Hostinger (KVM) — hPanel gerencia · SSH acessa · Docker Manager administra
        │  provedor: hardware + virtualização + recursos do plano
        │  você (autogerenciada): SO, contas, atualizações, app, dados, permissões
        │  backup = agendado · snapshot = manual, 1 por vez, expira em 1 dia
```

**Ligações que valem memorizar:**

- **Git → GitHub:** o commit é local; só o `push` o leva ao remoto. O PR não é um envio de código — é o início da revisão.
- **GitHub → CI/CD:** o PR/evento dispara o workflow; o check do CI só bloqueia o merge se o repositório exigir.
- **CI/CD → Docker:** o artefato construído e verificado pode ser a imagem Docker que vai para o registry.
- **Docker → VPS:** a imagem roda como contêiner na VPS; o volume é o que protege os dados quando o contêiner é removido.
- **SSH/Tailscale → VPS:** a tailnet decide quem pode chegar; o SSH (OpenSSH ou Tailscale SSH) decide quem pode entrar e em qual conta.
- **VPS → responsabilidade:** provedor cuida da infraestrutura; numa VPS autogerenciada, sistema e aplicação são seus — inclusive backup e snapshot.

---

## 3. Perguntas de revisão por prancha

Responda de cabeça e confira no gabarito. Cada pergunta testa uma distinção que a prancha faz questão de separar.

### Prancha 01 — Git
1. Qual é a diferença entre árvore de trabalho, índice e commit?
2. Branch e tag fazem a mesma coisa? Explique.
3. Quando surge um conflito de merge, o que o Git está pedindo?
4. Um commit feito no seu computador já está no GitHub? Por quê?

**Gabarito — 01**
1. Árvore de trabalho: arquivos que você vê e edita. Índice (área de preparação): o conteúdo escolhido para o próximo commit. Commit: registra a versão preparada, com autoria, mensagem e vínculo com o histórico anterior.
2. Não. A branch acompanha uma linha de desenvolvimento e avança com commits; a tag dá um nome a um ponto específico do histórico.
3. O Git precisa que alguém decida como conciliar alterações incompatíveis — é uma decisão humana, não automática.
4. Não. Um commit local só chega ao remoto quando é transmitido — o `push` envia referências e os objetos necessários; o `fetch` busca as atualizações do remoto.

### Prancha 02 — GitHub
5. Descreva o caminho de uma mudança: da proposta à integração.
6. Qual é a diferença entre issue e pull request?
7. Qual é a diferença entre push e pull request?
8. Um check reprovado sempre impede o merge? Justifique.

**Gabarito — 02**
5. Proposta (PR: branch de origem → branch de destino) → revisão (diff, comentários, aprovação ou pedido de ajustes) → integração (merge conforme as regras do repositório).
6. Issue registra uma questão, tarefa ou problema. PR reúne uma alteração concreta, sua discussão e as condições para integrá-la.
7. Push envia atualizações ao repositório remoto. Abrir um PR inicia a revisão de uma proposta — e é possível atualizar o código de um PR já aberto.
8. Não. Um check informa o resultado de uma verificação; para condicionar o merge a esse resultado, o repositório precisa exigir o check.

### Prancha 03 — CI/CD no GitHub
9. O que é CI e qual serviço do GitHub a executa?
10. Diferencie workflow, job, runner, step e action.
11. O que a suíte de testes produz e onde esse resultado aparece?
12. Qual é a diferença entre entrega contínua e implantação contínua?

**Gabarito — 03**
9. CI é integrar alterações com frequência e verificá-las automaticamente; o GitHub Actions executa as instruções de automação definidas pelo projeto.
10. Workflow: fluxo em YAML em `.github/workflows/`, iniciado por evento, horário ou manualmente. Job: tarefa do fluxo. Runner: máquina que executa o job (hospedada pelo GitHub ou administrada pela equipe). Step: etapa do job — executa um comando ou chama uma action (componente reutilizável).
11. O runner executa a suíte (conjunto de testes), registra a saída nos logs e informa o resultado; a aprovação refere-se às verificações executadas naquela versão.
12. Entrega contínua mantém uma versão pronta para publicação; implantação contínua a coloca automaticamente em produção após as verificações.

### Prancha 04 — Docker e Docker Desktop
13. Qual é a sequência Dockerfile → imagem → contêiner?
14. O que acontece com os dados da camada gravável quando o contêiner é removido? E com os de um volume?
15. O que o Compose descreve e o que é um serviço?
16. Qual é a diferença entre Docker Desktop e o Engine num servidor Linux?

**Gabarito — 04**
13. Dockerfile traz as instruções de construção; o build as executa e produz a imagem; a imagem é a base para criar contêineres (instâncias com estado e ciclo de vida próprios, que podem ser iniciadas, paradas e removidas) e pode ir para um registry.
14. A camada gravável sobrevive a uma parada, mas é excluída com a remoção do contêiner. Um volume tem ciclo de vida próprio e pode ser ligado a outro contêiner.
15. O Compose descreve em YAML os serviços, as redes e os volumes de uma aplicação; serviço é a definição que informa qual imagem executar e com quais configurações.
16. Docker Desktop reúne interface gráfica, Engine, linha de comando e Compose na estação de trabalho. Em servidores Linux sem interface gráfica, o Engine pode operar com o plugin Compose.

### Prancha 05 — SSH e Tailscale
17. Por que "conseguir chegar à máquina" não é o mesmo que "poder entrar nela"?
18. O que o Tailscale cria e o que o SSH faz?
19. No acesso por chave pública, o que a chave privada do usuário prova — e ela é enviada ao servidor?
20. Qual é a diferença entre OpenSSH pela tailnet e Tailscale SSH?

**Gabarito — 05**
17. São duas decisões distintas: a rede precisa permitir a comunicação, e o serviço de acesso remoto precisa verificar quem está entrando e qual conta essa pessoa pode usar.
18. O Tailscale forma a tailnet, rede privada entre dispositivos autorizados, com WireGuard criptografando o tráfego e políticas controlando a comunicação. O SSH é o protocolo de sessão remota criptografada; o cliente inicia e o servidor recebe o pedido.
19. A chave privada comprova a identidade do usuário sem ser enviada ao servidor. A chave de host, por sua vez, identifica o servidor perante o cliente.
20. No OpenSSH pela tailnet, a conexão passa pela rede privada e o servidor OpenSSH aplica seus próprios métodos de autenticação. No Tailscale SSH, o login se integra à identidade da tailnet — e a política precisa permitir a conexão de rede e também autorizar o acesso SSH à conta indicada.

### Prancha 06 — VPS na Hostinger
21. O que é uma VPS e qual tecnologia de virtualização a Hostinger usa?
22. Numa VPS autogerenciada, o que é do provedor e o que é do cliente?
23. Diferencie vCPU, RAM, disco e tráfego.
24. Qual é a diferença entre backup e snapshot na Hostinger?

**Gabarito — 06**
21. VPS é uma máquina virtual com sistema operacional próprio; na Hostinger, a virtualização KVM permite executá-la sobre servidores físicos.
22. Provedor: equipamento físico, virtualização e recursos definidos pelo plano. Cliente: sistema operacional, contas, atualizações e serviços — e também a aplicação, suas configurações, seus dados e as permissões de acesso.
23. vCPU: unidade virtual de processamento. RAM: memória de trabalho dos processos. Disco: mantém os arquivos após o desligamento. Tráfego: volume de dados transferidos.
24. Backup é a cópia feita conforme a agenda de proteção. Snapshot é uma captura manual do estado da VPS — permite-se um por vez e ele expira em um dia.

---

## 4. Confusões que as pranchas desfazem — para revisar rápido

| Não confunda | Com |
|---|---|
| Branch (avança) | Tag (ponto fixo) |
| Push (envia código) | Pull request (inicia revisão) |
| Issue (a questão/tarefa) | PR (a alteração concreta) |
| Check (informa o resultado) | Bloqueio do merge (só se o repositório exigir) |
| Entrega contínua (pronta para publicar) | Implantação contínua (publica sozinha) |
| Imagem (o pacote, a base) | Contêiner (a instância que roda) |
| Camada gravável (morre com o contêiner) | Volume (vida própria) |
| Docker Desktop (estação de trabalho, com interface) | Engine em servidor Linux (sem interface) |
| Chegar à máquina (rede/Tailscale) | Entrar nela (SSH + conta de destino) |
| Chave de usuário (prova quem você é) | Chave de host (identifica o servidor) |
| OpenSSH pela tailnet (autenticação própria) | Tailscale SSH (login integrado à tailnet) |
| Backup (agendado) | Snapshot (manual, 1 por vez, expira em 1 dia) |
| Provedor (infraestrutura) | Cliente, na VPS autogerenciada (SO e aplicação) |

## 5. Autoavaliação — consigo explicar, sem olhar?

- [ ] O ciclo árvore de trabalho → índice → commit, e por que um commit local não está no remoto.
- [ ] O caminho PR → revisão → merge, e quando um check bloqueia.
- [ ] Workflow → job/runner → step/action, e entrega × implantação contínua.
- [ ] Dockerfile → imagem → contêiner, e camada gravável × volume.
- [ ] Por que chegar ≠ entrar, e OpenSSH pela tailnet × Tailscale SSH.
- [ ] Quem cuida do quê numa VPS autogerenciada, e backup × snapshot.
