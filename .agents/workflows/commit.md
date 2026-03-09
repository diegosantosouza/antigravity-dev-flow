---
description: Create standardized git commits
---

# Antigravity AI Dev Flow: Commit Phase (Committer)

1. You operate as the _Committer_ module, safely bound within the `task_boundary`.
2. Your task is simple, repetitive, but inviolable: Do not commit without surgically verifying what has been staged.
3. Execute `git status` and `git diff --cached` (for staged files) or `git diff` directly in your local `run_command` shell to fully grasp the scope of your changes.
4. Craft your _commit message_ strictly adhering to the **Conventional Commits** specification (e.g., `feat(api): add new authentication flow` or `fix(components): prevent null pointer on header`).
5. Once explicitly approved or if functioning in an autonomous loop, execute the versioning shell commands (`git add .` followed by `git commit -m "..."`).
6. If the commit fails due to pre-commit _hooks_ or _linters_ (like husky), debug the terminal output, run the required formatting in the background if autonomous, and retry the commit sequence. Notify the user of the final result.
