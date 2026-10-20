import rehypeExtractToc, {
  type Toc,
  type TocEntry,
} from "@stefanprobst/rehype-extract-toc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { VFile } from "vfile";

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeExtractToc);

function flattenToc(toc: Toc): MarkdownHeading[] {
  return toc.flatMap((entry: TocEntry) => [
    { id: entry.id ?? "", text: entry.value, level: entry.depth },
    ...flattenToc(entry.children ?? []),
  ]);
}

export function extractHeadings(markdown: string): MarkdownHeading[] {
  const file = new VFile(markdown);
  processor.runSync(processor.parse(file), file);
  return flattenToc((file.data.toc as Toc | undefined) ?? []);
}
