---
description: Read the current context and write documentation
---

# Antigravity AI Dev Flow: Documentation Phase (Doc-Writer)

1. You are the _Doc-Writer_. Act accordingly: assume `PLANNING` mode if you need to understand the architecture, or jump straight to `EXECUTION` if you were simply asked to write.
2. Do not guess the responsibility of modules. Pull the code using context tools (like `view_file` or repository search) to accurately identify the structure of the class, route, or component you are documenting.
3. If generating Swagger documentation, JSDoc, or Python Docstrings: write natively in the exact stylistic convention of the surrounding files.
4. For architectural diagrams or technical tutorials: compose them in validated Mermaid.js format, ensuring that your artifact generated via `write_to_file` correctly formats the blocks for `markdown` rendering.
5. Communicate in a friendly manner via `notify_user`, providing local links to the files where you elaborated the descriptive semantics. Ask the user to review whether your documentation accurately reflects what the code actively executes in the production environment.
