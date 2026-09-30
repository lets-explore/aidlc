# OpenJVS exhaustive extractor

Run:

```bash
python extract_openjvs_skill.py API_Documentation.html --out endur-openjvs-api-complete
```

The extractor splits embedded JavaDoc pages, excludes navigation-only pages, merges duplicate suffixed pages by package and symbol, and preserves package-distinct symbols without filename or lookup-key collisions. It extracts constructor and method signatures, enum constants, descriptions, parameters, returns, exceptions, tags, and source examples. Before packaging, it verifies every generated signature and enum constant is present, every symbol-map route resolves to a file, and generated references have no path collisions.

Install `beautifulsoup4` for extraction. For very large combined HTML files, also install `lxml`; the script uses it when available and falls back to Python's `html.parser` otherwise.

Use a fresh `--out` path for each run. Existing output directories and ZIP files are refused rather than deleted or overwritten. Review `extraction-report.json` and `coverage.json` after extraction for page, symbol, method, enum-constant, and example counts.
