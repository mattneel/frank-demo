import { describe, test, expect } from "bun:test";
import { extractLinks } from "../src/extractLinks";

/**
 * Invariant checker - run on every test output
 */
const assertInvariants = (output: string[]) => {
  // INV-1: All URLs are http(s)
  for (const url of output) {
    expect(url.startsWith("http://") || url.startsWith("https://")).toBe(true);
  }

  // INV-2: No duplicates
  expect(output.length).toBe(new Set(output).size);
};

describe("extractLinks", () => {
  test("extracts a single link", () => {
    const input = "Check out [Google](https://google.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://google.com"]);
    assertInvariants(output);
  });

  test("extracts multiple links", () => {
    const input = "[Google](https://google.com) and [GitHub](https://github.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://google.com", "https://github.com"]);
    assertInvariants(output);
  });

  test("returns empty array for empty input", () => {
    const output = extractLinks("");

    expect(output).toEqual([]);
    assertInvariants(output);
  });

  test("returns empty array when no links present", () => {
    const input = "Just some text without any links.";
    const output = extractLinks(input);

    expect(output).toEqual([]);
    assertInvariants(output);
  });

  test("filters out non-http(s) URLs", () => {
    const input = "[file](file:///etc/passwd) [good](https://safe.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://safe.com"]);
    assertInvariants(output);
  });

  test("handles both http and https", () => {
    const input = "[http](http://example.com) [https](https://example.org)";
    const output = extractLinks(input);

    expect(output).toEqual(["http://example.com", "https://example.org"]);
    assertInvariants(output);
  });

  test("removes duplicate URLs", () => {
    const input = "[first](https://x.com) [second](https://x.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://x.com"]);
    assertInvariants(output);
  });

  test("preserves order of first appearance", () => {
    const input = "[c](https://c.com) [a](https://a.com) [b](https://b.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://c.com", "https://a.com", "https://b.com"]);
    assertInvariants(output);
  });

  test("handles links with complex text", () => {
    const input = "[Click here for **bold** stuff](https://example.com)";
    const output = extractLinks(input);

    expect(output).toEqual(["https://example.com"]);
    assertInvariants(output);
  });

  test("handles multiline input", () => {
    const input = `
# Header

Check out [link1](https://one.com).

And also [link2](https://two.com).
    `;
    const output = extractLinks(input);

    expect(output).toEqual(["https://one.com", "https://two.com"]);
    assertInvariants(output);
  });
});
