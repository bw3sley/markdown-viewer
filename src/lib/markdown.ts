import GithubSlugger from "github-slugger";

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const ATX_HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/;
const BLOCKQUOTE_PREFIX = /^(?: {0,3}>[ \t]?)+/;

function stripInlineMarkdown(source: string) {
  return source
    .replace(/!\[[^\]]*\](?:\([^)]*\)|\[[^\]]*\])/g, "")
    .replace(/\[([^\]]*)\](?:\([^)]*\)|\[[^\]]*\])/g, "$1")
    .replace(/<(https?:\/\/[^>\s]+)>/g, "$1")
    .replace(/<\/?[a-zA-Z][^>]*>/g, "")
    .replace(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g, "$2")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(\*|_)(.+?)\1/g, "$2")
    .replace(/~~(.+?)~~/g, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!~>|])/g, "$1")
    .trim();
}

/**
 * Collects ATX headings outside fenced code blocks. Ids follow rehype-slug,
 * which uses a single github-slugger per document, so duplicates become
 * `-1`, `-2`.
 */
export function extractHeadings(markdown: string): MarkdownHeading[] {
  const slugger = new GithubSlugger();
  const headings: MarkdownHeading[] = [];
  let fence: string | null = null;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.replace(BLOCKQUOTE_PREFIX, "");
    const fenceMatch = FENCE.exec(line);

    if (fence) {
      const closes =
        fenceMatch !== null &&
        fenceMatch[1][0] === fence[0] &&
        fenceMatch[1].length >= fence.length;
      if (closes) {
        fence = null;
      }
      continue;
    }

    if (fenceMatch) {
      fence = fenceMatch[1];
      continue;
    }

    const match = ATX_HEADING.exec(line);
    if (!match) {
      continue;
    }

    const text = stripInlineMarkdown(match[2] ?? "");
    headings.push({ id: slugger.slug(text), text, level: match[1].length });
  }

  return headings;
}

export function countWords(markdown: string) {
  const trimmed = markdown.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
