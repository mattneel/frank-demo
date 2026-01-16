# Requirements

## REQ-001: Extract Markdown Links

**Function:** `extractLinks(markdown: string): string[]`

### Input
- `markdown`: A string containing markdown-formatted text

### Output
- An array of URL strings extracted from markdown links

### Behavior

1. Parse markdown link syntax: `[text](url)`
2. Extract the `url` portion from each match
3. Only include URLs starting with `http://` or `https://`
4. Remove duplicate URLs (keep first occurrence)
5. Preserve order of first appearance

### Edge Cases

| Input | Output | Reason |
|-------|--------|--------|
| `""` | `[]` | Empty input |
| `"no links here"` | `[]` | No markdown links |
| `"[foo](not-a-url)"` | `[]` | Not http(s) |
| `"[a](https://x.com) [b](https://x.com)"` | `["https://x.com"]` | Dedupe |

### Invariants

```
INV-1: ∀ url ∈ output: url.startsWith("http://") ∨ url.startsWith("https://")
INV-2: output.length === new Set(output).size  (no duplicates)
INV-3: input === "" → output === []
```

## REQ-002: Module Exports

The module shall export:
- `extractLinks` function as named export
- No default export
