# The Trials

## Testing Strategy

### Unit Tests

Test `extractLinks` against all specified behaviors:

1. **Happy path**: Standard markdown links
2. **Empty input**: Returns empty array
3. **No links**: Text without markdown links
4. **Mixed protocols**: http and https
5. **Invalid URLs**: Non-http(s) links filtered
6. **Duplicates**: Same URL appears multiple times
7. **Order preservation**: First appearance order maintained

### Invariant Tests

Every test output must satisfy:

```typescript
function assertInvariants(output: string[]) {
  // INV-1: All URLs are http(s)
  for (const url of output) {
    assert(url.startsWith("http://") || url.startsWith("https://"));
  }

  // INV-2: No duplicates
  assert(output.length === new Set(output).size);
}
```

### Test File Structure

```
tests/
└── extractLinks.test.ts
```

Single test file. Simple project, simple structure.
