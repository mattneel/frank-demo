# The Vision

## What We're Building

A markdown link extractor. Give it markdown text, get back all the URLs.

## Why

Every project needs a simple, testable example. Link extraction is:
- Easy to understand
- Has clear inputs and outputs
- Has deterministic behavior
- Can be tested exhaustively

## The Core Function

```
extractLinks(markdown: string) → string[]
```

Input: Raw markdown text
Output: Array of URLs found in the text

## Invariants

1. Every returned string starts with `http://` or `https://`
2. No duplicates in the output
3. Empty input returns empty array
4. Order matches first appearance in text

## Examples

```markdown
Check out [Google](https://google.com) and [GitHub](https://github.com).
```

Returns: `["https://google.com", "https://github.com"]`

## That's It

Simple. Testable. Regenerable.
