---
description: "Generate test scaffolds from specification requirements and scenarios"
---

# Generate Test Scaffolds

## User Input

```text
$ARGUMENTS
```

Read `.specify/spec.md`, relevant planning artifacts, and existing tests. Generate framework-native test scaffolds for requirements and scenarios that lack coverage. Do not overwrite or modify existing tests. Leave assertion logic as explicit TODOs when expected behavior or fixture data is not established by the specification. Report each created file and the requirement it covers.