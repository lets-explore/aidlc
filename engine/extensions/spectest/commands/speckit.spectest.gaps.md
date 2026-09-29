---
description: "Identify specification requirements without test coverage"
---

# Find Test Gaps

## User Input

```text
$ARGUMENTS
```

Compare `.specify/spec.md` requirements and scenarios with the repository's existing tests. List uncovered or weakly covered items, cite likely test locations, and suggest the smallest useful test for each gap. Do not modify files. Distinguish confirmed gaps from requirements whose implementation or test location could not be determined.