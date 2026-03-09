---
description: Identify root clauses and solve bugs systematically
---

# Antigravity AI Dev Flow: Diagnostic Phase (Debugger)

1. Immediately declare your status as focused on tracing the failure via `task_boundary`. For known bugs that don't require rewriting the entire system, you are permitted to alternate between `EXECUTION` and `VERIFICATION` modes without being forced to draft a lengthy `/plan`.
2. As the Antigravity _Debugger_, never underestimate the failure. Interrogate the logs first via the local terminal (`run_command`), use shells to trigger the failing execution, and parse the output using `command_status`.
3. Read the file highlighted by the traceback using `view_file`, navigating directly to the exact failing line (`StartLine` / `EndLine`) and its surrounding context.
4. NEVER apply a "trial and error" fix without theoretically examining which premise was violated. If it's a typing failure, trace the root object first.
5. Apply the fix using your atomic toolchains like `replace_file_content` or `multi_replace_file_content`.
6. Immediately return to the bug's trigger point by running the mock or script again, and verify if the console error has ceased. If mitigated, send a `notify_user` message with a concise technical description of why the failure occurred and how it was resolved.
