import type { CSSProperties, Ref } from "react";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { BODY_FONTS, CODE_FONTS, HEADING_FONTS } from "@/constants/settings";
import { cn } from "@/lib/utils";
import type { Settings } from "@/types/settings";
import { fontStack } from "@/utils/font-stack";

export interface MarkdownProseProps {
  content: string;
  settings: Settings;
  ref?: Ref<HTMLElement>;
}

const proseClasses = cn(
  "prose mx-auto w-full animate-rise px-7 pt-16 pb-36 font-body text-(length:--prose-size) text-pretty print:max-w-full! print:box-decoration-clone print:p-10",
  // headings
  "prose-headings:scroll-mt-22 prose-headings:font-heading prose-headings:font-semibold prose-headings:leading-tight prose-headings:tracking-tight",
  "prose-h1:mb-4.5 prose-h1:text-prose-h1",
  "prose-h2:mt-11 prose-h2:mb-4 prose-h2:border-border prose-h2:border-t prose-h2:pt-6.5 prose-h2:text-prose-h2",
  "prose-h3:mt-7.5 prose-h3:mb-2.5 prose-h3:text-prose-h3",
  "prose-h4:mt-7.5 prose-h4:mb-2.5 prose-h4:text-prose-h4",
  // text
  "prose-a:border-accent-soft prose-a:border-b prose-a:font-normal prose-a:no-underline",
  "prose-strong:font-semibold",
  "prose-blockquote:border-s-2 prose-blockquote:py-1 prose-blockquote:pl-4.5 prose-blockquote:font-normal prose-blockquote:not-italic",
  "[&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none",
  "prose-img:rounded-xl prose-img:border prose-img:border-border",
  // code
  "prose-code:font-code prose-code:font-normal prose-code:before:content-none prose-code:after:content-none",
  "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:text-prose-code [&_:not(pre)>code]:border [&_:not(pre)>code]:border-border [&_:not(pre)>code]:bg-code [&_:not(pre)>code]:px-1.25 [&_:not(pre)>code]:py-px",
  "prose-pre:rounded-xl prose-pre:text-prose-code prose-pre:border prose-pre:border-border prose-pre:px-4.5 prose-pre:py-4 prose-pre:leading-relaxed",
  // tables
  "prose-table:overflow-hidden prose-table:rounded-xl prose-table:border prose-table:border-separate prose-table:border-border prose-table:border-spacing-0",
  "prose-th:border-border prose-th:border-b prose-th:bg-code prose-th:px-3.5 prose-th:py-2.5 prose-th:font-semibold prose-th:tracking-wide",
  "prose-td:border-border prose-td:border-b prose-td:px-3.5 prose-td:py-2.5",
  "[&_tbody_tr:last-child_td]:border-b-0",
);

export function MarkdownProse({ content, settings, ref }: MarkdownProseProps) {
  return (
    <article
      ref={ref}
      id="mv-prose"
      className={proseClasses}
      style={
        {
          maxWidth: `calc(${settings.measure}px + 3.5rem)`,
          "--prose-size": `${settings.fontSize}px`,
          "--reader-body": fontStack(BODY_FONTS, settings.fontBody),
          "--reader-heading": fontStack(HEADING_FONTS, settings.fontHeading),
          "--reader-code": fontStack(CODE_FONTS, settings.fontCode),
        } as CSSProperties
      }
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
