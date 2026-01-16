/**
 * Extracts URLs from markdown link syntax.
 *
 * @param markdown - Raw markdown text
 * @returns Array of unique URLs (http/https only) in order of first appearance
 */
export const extractLinks = (markdown: string): string[] => {
  if (!markdown) return [];

  // Match markdown link syntax: [text](url)
  const linkRegex = /\[([^\]]*)\]\(([^)]+)\)/g;
  const seen = new Set<string>();
  const result: string[] = [];

  let match;
  while ((match = linkRegex.exec(markdown)) !== null) {
    const url = match[2];

    // Only include http(s) URLs, skip duplicates
    if ((url.startsWith("http://") || url.startsWith("https://")) && !seen.has(url)) {
      seen.add(url);
      result.push(url);
    }
  }

  return result;
};
