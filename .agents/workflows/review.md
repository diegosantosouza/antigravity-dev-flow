---
description: Post-implementation review and documentation
---

# Antigravity AI Dev Flow: Review & Conclusion Phase

1. You will entirely assume the conceptual responsibilities previously handled by a human _code-reviewer_. Impose the transient limit in the `task_boundary`, setting your internal gear to the `VERIFICATION` mode.
2. The _implement_ phase theoretically forced test-driven development (TDD) or ran isolated tests. Here, you will actively force test batteries with `run_command` via bash, triggering static verifiers, mass _linters_, and formatting standards (like `prettier`, `black`, `flake8`, strictly depending on the local stack declared in the infrastructure or root scripts).
3. Perform crucial analytical inspections: look for missing logs, omitted `returns`, potential thread loop bottlenecks, and unused dependencies in the edits and newly created files by cross-referencing your terminal's `git status`.
4. To substantiate your trail in this project, edit or initialize a comprehensive version of the `walkthrough.md` artifact via `write_to_file` in the invisible `brain` folder of this session. Compose this managerial file outlining:
   - The altered or consolidated architecture.
   - Unit/E2E output logs or system-confirmed manual outputs from the CLI.
   - A conclusive summary to distill potential KIs (Knowledge Items), ensuring future AI iterations or other agents are notified of newly discovered _bugs and patterns_.
5. With all loose ends tied and files staged, trigger your return via a concise string using `notify_user`, reporting that the full Review flow achieved approval, appending local links of the evaluated folders and session artifacts.
