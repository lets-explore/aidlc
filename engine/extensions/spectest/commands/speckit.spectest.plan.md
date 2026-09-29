---
description: "Generate a structured test plan from specification artifacts"
---

# Generate Test Plan

## User Input

```text
$ARGUMENTS
```

Read `.specify/spec.md`, and use `.specify/plan.md` and `.specify/tasks.md` when present. Create `.specify/test-plan.md` with test scope, strategy by level, prioritized cases mapped to requirement/scenario IDs, expected results, environment needs, and material risks. Base cases only on stated requirements and repository conventions; call out missing details instead of inventing behavior. Preserve unrelated files and existing test code.