// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { countWords, renderMarkdown } from "./markdown";

describe("renderMarkdown", () => {
  it("should be able to render markdown to html", () => {
    const { html } = renderMarkdown("Hello **world**");
    expect(html).toContain("<strong>world</strong>");
  });

  it("should be able to add ids to headings and collect them", () => {
    const { html, headings } = renderMarkdown("# Getting Started\n\n## Usage");
    expect(headings).toEqual([
      { id: "getting-started", text: "Getting Started", level: 1 },
      { id: "usage", text: "Usage", level: 2 },
    ]);
    expect(html).toContain('id="getting-started"');
  });

  it("should be able to disambiguate duplicate headings", () => {
    const { headings } = renderMarkdown("## FAQ\n\n## FAQ\n\n## FAQ");
    expect(headings.map((h) => h.id)).toEqual(["faq", "faq-1", "faq-2"]);
  });

  it("should be able to strip scripts and event handlers", () => {
    const { html } = renderMarkdown(
      '<script>alert(1)</script><img src="x" onerror="alert(1)">',
    );
    expect(html).not.toContain("<script");
    expect(html).not.toContain("onerror");
  });

  it("should be able to return empty output for empty input", () => {
    expect(renderMarkdown("")).toEqual({ html: "", headings: [] });
  });
});

describe("countWords", () => {
  it("should be able to count words", () => {
    expect(countWords("  one two\nthree  ")).toBe(3);
  });

  it("should be able to return zero for blank input", () => {
    expect(countWords("   ")).toBe(0);
  });
});
