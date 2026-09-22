# OpenJVS exhaustive extractor

Run:

```bash
python extract_openjvs_skill.py API_Documentation.html --out endur-openjvs-api-complete
```

The extractor splits embedded JavaDoc pages, excludes navigation-only pages, merges duplicate suffixed pages by package and symbol, preserves distinct constructor/method signatures, extracts descriptions, parameters, returns, exceptions, tags, enum constants, and source examples, and fails validation if generated declaration/example counts are below extracted source counts.
