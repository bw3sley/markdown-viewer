import type { CSSProperties } from "react";

export interface MarkdownProseProps {
  html: string;
  fontSize: number;
  measure: number;
}

export function MarkdownProse({ html, fontSize, measure }: MarkdownProseProps) {
  return (
    <article
      id="mv-prose"
      className="prose-mv mx-auto w-full animate-rise px-7 pt-16 pb-36 print:max-w-full! print:p-0"
      style={
        {
          maxWidth: `calc(${measure}px + 3.5rem)`,
          "--prose-size": `${fontSize}px`,
        } as CSSProperties
      }
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
