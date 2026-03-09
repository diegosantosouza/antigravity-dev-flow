# Antigravity Agentic Development Flow

A rigorous AI-assisted development workflow, adapting consolidated software engineering methods to the natural architecture of Antigravity's **Agentic** process.

---

## 0. Setup: Environment and Context

Before initiating heavy development, establish the rules of engagement for your repository:

1. **Bootstrap the Rules**: When entering an empty repository, create a rules file that instructs Antigravity on naming conventions, architecture patterns, and testing guidelines.
   ```bash
   cp /path/to/ANTIGRAVITY.md.template ./ANTIGRAVITY.md
   ```
2. **Contextualize**: Define your Tech Stack, Testing Rules, and Current Focus. Treat this file as a "living" artifact. As you transition between sprints or tasks, continually update the _"Current Focus"_.

---

## 1. Development Cycle (The Trinity)

Due to Antigravity's agentic architecture, NEVER push complex requests all at once in a single zero-shot prompt. Redirect its objectives by following this structured pipeline:

### Phase 1: Research (Research and Map)
_Objective: Understand the codebase, dependencies, and Knowledge Items (KIs) before writing any code._

- **How to trigger**: Request the model to use the `/research` workflow or simply ask it to map the context.
- **Behavior**: The assistant will traverse directory trees, query existing KIs (`brain/knowledge`), and bring into context only the relevant scopes without hallucinating data.
> _Example: "Map how authentication is handled in this project using the /research directive."_

### Phase 2: Plan (Architectural Design)
_Objective: Establish a detailed, static specification before execution._

- **How to trigger**: Use the `/plan` slash command or explicitly request a rigorous technical plan.
- **Behavior**: The agent acts as an architect. It may search the web for dependency validations, draft an imperative `implementation_plan.md` artifact, and halt execution (`BlockedOnUser`) to mandate your review and authorization before proceeding.

### Phase 3: Implement (Build and Verify)
_Objective: Execute the atomic steps proposed and approved in Phase 2._

- **How to trigger**: Use the `/implement` command or state "Execute Phase 1 of the implementation plan."
- **Behavior**: The agent relies on internal TDD and iterative checklist tracking (via the `task.md` artifact). It writes code in chunks, switches to `VERIFICATION` mode to run terminal verifications (linters and test frameworks), fixes any breakages, and systematically proceeds to the next steps.

---

## 2. Post-Build and Optimization

"Done" software is a myth. Maintain and reinforce the development loop through these specialized phases:

- **Review Phase (`/review`)**: The agent acts strictly as a reviewer. It checks linters, removes console logs or dead code, inspects loose typings, and generates a `walkthrough.md` to enrich the AI Knowledge Base.
- **Documentation Phase (`/document`)**: Synchronizes your codebase state with your documentation. The agent reads the current context and writes or updates comprehensive documentation.
- **Diagnostic Phase (`/debug`)**: When a production exception occurs, force the agent into this state. It isolates the _traceback_ (e.g., from server logs), performs direct reads on the corrupted lines, and systematically resolves the root cause without fabricating unnecessary architectural "workarounds".
- **Commit Phase (`/commit`)**: Uses local shells to validate staged files, verify Git hooks, and package the changes into a standard _Conventional Commit_ (e.g., "feat: ...", "fix: ...").

---

## 3. Anti-Patterns (What NOT to do with AI)

| Anti-Pattern | Danger to AI Agents |
| :--- | :--- |
| **Massive one-shot prompts** | Overloads the Large Language Model (LLM) and quickly exhausts the context window, leading to forgotten constraints and dropped features. |
| **Skipping Research and Plan** | Blindly writing code ignores existing architecture, duplicates effort, and breaks established project contracts. |
| **Blind Trust (No Verification)** | Assuming script success by "brute force" just because the AI says the code is right. The `VERIFICATION` cycle must always trigger real terminal runners. |
| **Demanding massive refactoring** | Asking the AI to rewrite hundreds of files at once causes context overflow. **Solution:** Divide the plan into smaller, manageable phases. |

---

> _Strict adoption of this cycle forces the AI to safely evaluate step A before committing flawed algorithms in step C. There are no shortcuts to excellence._
