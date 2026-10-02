---
name: endur-openjvs-api
description: "Use for any work involving Endur/OpenJVS Java (JVS), including authoring, reviewing, debugging, or explaining the code, even when the request does not explicitly ask for API signatures. Consult this skill for vendor classes, methods, signatures, enums, exceptions, callbacks, metadata, and examples. Not for general Java or database-schema work unrelated to JVS."
---
# Endur OpenJVS API

Use this skill as exact OpenJVS vendor documentation, not as a general Java guide.

## Progressive lookup

1. For a known type or member, search `references/symbol-map.json` for `Type` or `Type.member` and follow its `reference` path.
2. If the symbol is unknown or ambiguous, use `references/index.md` to choose one domain, then search that domain file for candidate names and resolve the chosen symbol in the map.
3. If the same type name exists in multiple packages, use the package-qualified map key `package.Type` or `package.Type.member`.
4. Open only the routed file under `references/apis/` or `references/enums/`. Do not load the full symbol map, all domains, or all API pages into context.

## Use the reference

- Match the exact overload using its full signature, ordered parameters, and return type; do not merge overloads or invent members.
- For enums, use the enum reference for documented constants and methods.
- Preserve documented exceptions, version/privilege/ownership/deprecation tags, and source examples. Distinguish undocumented details from verified API facts.
- If a symbol is not indexed, report that limitation instead of guessing; search a nearby documented type only when it directly clarifies the request.
