---
description: Create a technical plan based on research
---

# Antigravity AI Dev Flow: Planning Phase

1. Verify that the primary context and scope from the _Research Phase_ have been satisfactorily grasped either in this or the previous step. If you have any doubts about the system architecture or topography, force a `view_file` reconnaissance back into your flow.
2. Force and maintain the `PLANNING` state in the `task_boundary` tab.
3. Initialize from scratch an `implementation_plan.md` artifact via `write_to_file` in your temporary `/brain/` logs associated with this session.
4. Writing these strategies and this internal plan must be rigorous and methodical:
   - Divide topics categorically (logically itemized using `[NEW]`, `[MODIFY]`, and `[DELETE]` tags).
   - Explicitly define a robust block named `## Verification Plan`. You must outline exactly which commands and directives will automatically test the anticipated scenarios via the CLI.
5. When you finish saving the contents to the local `implementation_plan.md` artifact, communicate via `notify_user` by immediately activating the `BlockedOnUser: true` condition, passing the static locations of these files in the `PathsToReview` array.
6. **FORBIDDEN TASK**: Absolutely no real-time code insertion or non-planning tools may operate until you have the authentic human stamp of approval to proceed.
