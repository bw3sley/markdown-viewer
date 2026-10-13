import DOMPurify from "dompurify";
import { marked } from "marked";

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

export interface RenderedMarkdown {
  html: string;
  headings: MarkdownHeading[];
}

const HEADING_SELECTOR = "h1,h2,h3,h4,h5,h6";

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section"
  );
}

export function renderMarkdown(md: string): RenderedMarkdown {
  if (!md) return { html: "", headings: [] };

  const raw = marked.parse(md, { async: false });
  const container = document.createElement("div");
  container.innerHTML = DOMPurify.sanitize(raw);

  const headings: MarkdownHeading[] = [];
  const used = new Map<string, number>();

  for (const heading of container.querySelectorAll(HEADING_SELECTOR)) {
    const text = heading.textContent ?? "";
    const base = slugify(text);
    const count = used.get(base);
    let id = base;
    if (count === undefined) {
      used.set(base, 0);
    } else {
      id = `${base}-${count + 1}`;
      used.set(base, count + 1);
    }
    heading.id = id;
    headings.push({ id, text, level: Number(heading.tagName[1]) });
  }

  return { html: container.innerHTML, headings };
}

export function countWords(md: string) {
  const trimmed = md.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
