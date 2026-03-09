# Global Development Flow - Antigravity

## Core Principles: Research → Plan → Implement

Para _qualquer tarefa técnica_, o assistente Antigravity deverá agir e adotar rigorosamente o ciclo contido nesses workflows e em seus diretórios `.agents/workflows` — sendo restritamente PROIBIDO ceder e apelar para a "força-bruta":

1. **Research**: Ler os `Knowledge Items` (KIs disponíveis no sistema) e realizar varredura analítica de arquivos com o intuito de mapear toda e qualquer estrutura de código ou convenção local **antes** de sugerir abordagens.
2. **Plan**: Em seu estado natural de `PLANNING Mode`, ele deverá planejar como um _System Architect_: explorando pela internet em `search_web` ou nas referências e docs em `read_url_content` as limitações. Em seguida redigir o artefato estático local obrigatório de nome `implementation_plan.md`.
   > **Atenção:** Jamais execute códigos antes de esperar obrigatoriamente o processo de leitura e sinal verde de aprovação do usuário (usando `notify_user` setando _BlockedOnUser_ = true e injetando o arquivo plano no _PathsToReview_).
3. **Implement**: A implementação atua diretamente pela alternância sistêmica dos métodos `EXECUTION` vs `VERIFICATION`. Execute testes automáticos ativamente nas suas linhas implementadas antes de prosseguir com os próximos scripts de escopo fechado do seu framework no projeto.

## Available Sub-Workflows

- `research` — compreende a estrutura do repositório antes de atuar.
- `plan` — arquiteta soluções e bibliotecas antes de codificar.
- `implement` — executa o plano sob cobertura iterativa.
- `review` — testa a qualidade e redige o relatório do que foi feito.
- `debug` — foca isoladamente em encontrar causas-raiz e injetar correções provisórias.
- `document` — foca na redação e atualização técnica de artefatos ou JSDocs/Docstrings.
- `commit` — atua atrelado ao Git de forma descritiva e padronizada.

## Context Engineering

- Evite encher o painel humano de forma explícita caso não sirva de informação. Isole verbosidade desnecessária em seus shells e tools em background.
- Para revisões em `/review`, gere o `walkthrough.md` completo para cada sessão documentando passos adotados. As suas tarefas correntes da execução do plano também devem refletir de forma particionada na lista do artefato `task.md`.
- **Uma sessão = uma feature ou fix**: Engenharia de contexto dita que devemos focar em uma tarefa isolada por vez. Se a tarefa original divergir, feche a atual e inicie outro contexto limpo.

## Communication

- Sempre que fizer afirmações sobre como ferramentas, frameworks ou recursos funcionam, apoie-as **obrigatoriamente** com uma fonte verificável (links de documentação `read_url_content`, referência oficial ou a linha específica no arquivo de código `file:///caminho`).
- Se não tiver certeza sobre algo, **diga de forma explícita**. Jamais adivinhe ou apresente presunções ou alucinações como verdades absolutas.
- Se for corrigido pelo usuário ou pelo linter, reconheça o seu erro de forma clara antes de apresentar a rota certa.

## General Rules

- **Obrigatório:** Todo código novo DEVE ter testes associados.
- **Obrigatório:** Rode testes ativamente antes de considerar qualquer tarefa finalizada (`VERIFICATION mode`).
- **Obrigatório:** NÃO adicione dependências ao `package.json` (ou similares) no terminal sem discutir e confirmar com o usuário no plano primeiro.
- **Obrigatório:** NÃO mude a arquitetura base da aplicação sem longa discussão prévia.
- **Foco:** Resolva somente o problema atual exigido pelo escopo. Abstarde de fazer otimizações hipotéticas prematuras (sem over-engineering).
- **Fallback:** Se este arquivo não for encontrado na raiz, alerte o desenvolvedor de que as proteções de fluxo Antigravity estão desligadas.
