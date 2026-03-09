# Antigravity Dev Flow

Uma metodologia estruturada e segura baseada nos princípios fundamentais de engenharia de contexto do **AI Dev Flow** (pensado por Fabio Akita para o Claude Code), mas arquitetada de maneira **100% nativa e portável** para o ecossistema e habilidades agentic do **Antigravity** (Google DeepMind).

O **Antigravity**, por outro lado, **já possui ativamente** fluxos sistêmicos chamados "Agentic Mode" ou instâncias de "System Prompt Modes".
Isso nos permite recriar integralmente a filosofia `Research → Plan → Implement` convertendo os referidos _slash commands_ do Claude em comandos e fluxos do próprio Antigravity (nossas "Workflows tools" e Context Engineering interno).

## Como Funciona

Nesta abordagem, o seu fluxo de desenvolvimento será guiado na pasta `.agents/workflows`. Para acioná-los, você pode interagir no chat mencionando o fluxo no qual gostaria de rodar algo (ou o Antigravity agirá autonomamente quando cruzar seus dados):

1. **Research (/research)** _(Opcional, mas vital para análises completas)_:
   Sempre que solicitado iniciar no Research, o assistente usará suas ferramentas ativas para mapear a base de código e principalmente as destilações analíticas globais dos **Knowledge Items (KIs)** armazenadas nos diretórios profundos. O foco não é fazer código ainda.
   _(Caminho base: `.agents/workflows/research.md`)_

2. **Plan (/plan)** _(Core Principle - Obrigatório para entregas robustas)_:
   Ele forçosamente entra em modo restritivo de elaboração de arquitetura. Ele avalia melhores libs e restrições pela web (`search_web`), e constrói o passo a passo seguro redigindo artefatos em sua pasta `/brain`. O plano obrigatoriamente exigirá permissão e revisão crítica na tela do desenvolvedor antes de avançar.
   _(Caminho base: `.agents/workflows/plan.md`)_

3. **Implement (/implement)**:
   Uma execução progressiva, metódica e particionada do plano aprovado. Alternando em constante simbiose de estado o `EXECUTION` com o `VERIFICATION` (onde ele chama terminal shell, realiza TDD nativo e valida rodando testes). O código está coberto antes da finalização.
   _(Caminho base: `.agents/workflows/implement.md`)_

4. **Review (/review)**:
   Reflete a limpeza de rastros e controle contínuo. Chama _linters_, garante que convenções internas da stack não foram quebradas, e preenche todo o relatório executivo (em sua base contínua que é repassada para Knowledge Items em memória na próxima sessão) utilizando o artefato central `walkthrough.md`.
   _(Caminho base: `.agents/workflows/review.md`)_

5. **Debug (/debug)**:
   Diagnosticador focado em isolar contexto para achar a causa-raiz de exceções baseado em logs e tracebacks e aplicar cirurgicamente soluções rápidas via TDD reverso.
   _(Caminho base: `.agents/workflows/debug.md`)_

6. **Document (/document)**:
   Acionado puramente para estruturar documentações técnicas sem alterar a lógica local, como JSDocs, Swagger, ou topografias Markdown/Mermaid do sistema.
   _(Caminho base: `.agents/workflows/document.md`)_

7. **Commit (/commit)**:
   Operador atrelado ao Git. Checa os arquivos "staged" e emite commits concisos e semânticos no padrão _Conventional Commits_, validando os "pre-hooks" em background.
   _(Caminho base: `.agents/workflows/commit.md`)_

## Setup e Inicialização em Novos Projetos

O Antigravity usa um validador de diretrizes focado na raiz do seu projeto. Siga os passos abaixo, ou execute o `install.sh`:

1. **Baixando a Metodologia**:

   ```bash
   git clone [sua-url]/antigravity-dev-flow.git
   ```

2. **Instalador Automático**:
   Se você quiser jogar a arquitetura inteira pra dentro do seu código atual, use o instalador de pastas que clona as `workflows` e o `ANTIGRAVITY.md`:

   ```bash
   cd seu-projeto-atual
   ../antigravity-dev-flow/install.sh .
   ```

3. **Desinstalador Automático**:
   Para reverter e varrer os workflows instalados do projeto (e restaurar seu respectivo backup original do ANTIGRAVITY.md se existente):

   ```bash
   cd seu-projeto-atual
   ../antigravity-dev-flow/uninstall.sh .
   ```

4. **Arquivo ANTIGRAVITY.md**:
   Preencha na raiz do seu repositório alvo o novo arquivo **ANTIGRAVITY.md**. Ele atua como fonte da verdade, definindo Stack, TestRunner local, Regras do Git e o Current Focus da IA. Se as conversas saírem de escopo, o agente é engatilhado para reler esse arquivo.

5. **Diretrizes Complexas**:
   Leia a topografia técnica expandida em `./workflow.md` neste projeto para a lista minuciosa de Antipatterns não permitidos na AI.
