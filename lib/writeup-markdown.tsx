import Link from "next/link";
import { createElement, Fragment, type ReactNode } from "react";
import { marked, type MarkedToken, type Token } from "marked";
import CodeBlock from "@/components/writeups/CodeBlock";
import WriteupImage from "@/components/writeups/WriteupImage";
import { safeExternalHref } from "@/lib/external-url";
import type { Article } from "@/lib/writeups";

const entities = new Map([
  ["amp", "&"], ["lt", "<"], ["gt", ">"], ["quot", '"'], ["apos", "'"], ["nbsp", "\u00a0"],
]);

function displayText(text: string) {
  return text.replace(/&(#(?:x[0-9a-f]+|[0-9]+)|[a-z]+);/gi, (raw, name: string) => {
    if (!name.startsWith("#")) return entities.get(name) ?? raw;
    const point = name[1].toLowerCase() === "x"
      ? Number.parseInt(name.slice(2), 16)
      : Number.parseInt(name.slice(1), 10);
    return point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff)
      ? String.fromCodePoint(point)
      : "\uFFFD";
  });
}

function inlineText(tokens: Token[]): string {
  return tokens.map((part) => {
    const token = part as MarkedToken;
    switch (token.type) {
      case "text":
      case "strong":
      case "em":
      case "del":
      case "link":
      case "image":
        return token.tokens ? inlineText(token.tokens) : displayText(token.text);
      case "codespan":
      case "escape":
        return token.text;
      case "br":
        return " ";
      default:
        return "";
    }
  }).join("");
}

export function renderArticle(article: Article) {
  const tokens = marked.lexer(article.markdown, { gfm: true });
  const headings = new Map<Token, { id: string; label: string; depth: number }>();
  const ids = new Set<string>();
  const images = new Map([...article.images, ...(article.cover ? [article.cover] : [])].map((image) => [image.src, image]));

  marked.walkTokens(tokens, (part) => {
    const token = part as MarkedToken;
    if (token.type === "heading") {
      const label = inlineText(token.tokens).trim();
      const base = label.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
      const stem = `section-${base || "heading"}`;
      let id = stem;
      for (let suffix = 2; ids.has(id); suffix++) id = `${stem}-${suffix}`;
      ids.add(id);
      headings.set(part, { id, label: label || "Section", depth: token.depth });
    }
    if (token.type === "image" && (!images.has(token.href) || !inlineText(token.tokens).trim())) {
      throw new Error(`content/${article.section}/${article.slug}.md: image "${token.href}" requires a validated local asset in metadata and Markdown alt text`);
    }
  });

  function renderTokens(parts: Token[], insideLink = false): ReactNode {
    return parts.map((part, index) => (
      <Fragment key={index}>{renderToken(part, insideLink)}</Fragment>
    ));
  }

  function renderToken(part: Token, insideLink: boolean): ReactNode {
    const token = part as MarkedToken;
    switch (token.type) {
      case "heading": {
        const heading = headings.get(part);
        const depth = Math.max(2, token.depth);
        return createElement(`h${depth}`, {
          id: heading?.id,
          className: "mt-8 scroll-mt-4 font-semibold tracking-tight text-foreground " + (depth === 2 ? "text-2xl" : "text-xl"),
        }, renderTokens(token.tokens, insideLink));
      }
      case "paragraph":
        return <p>{renderTokens(token.tokens, insideLink)}</p>;
      case "text":
        return token.tokens ? renderTokens(token.tokens, insideLink) : displayText(token.text);
      case "escape":
        return token.text;
      case "strong":
        return <strong className="text-foreground">{renderTokens(token.tokens, insideLink)}</strong>;
      case "em":
        return <em>{renderTokens(token.tokens, insideLink)}</em>;
      case "del":
        return <del>{renderTokens(token.tokens, insideLink)}</del>;
      case "codespan":
        return <code className="rounded bg-surface px-1 font-mono text-sm wrap-anywhere">{token.text}</code>;
      case "code":
        return <CodeBlock code={token.text} language={token.lang?.split(/\s+/)[0]?.slice(0, 40)} />;
      case "blockquote":
        return <blockquote className="space-y-3 border-l-2 border-accent pl-4">{renderTokens(token.tokens, insideLink)}</blockquote>;
      case "list": {
        const List = token.ordered ? "ol" : "ul";
        return (
          <List start={token.ordered && token.start !== "" ? token.start : undefined} className={`space-y-2 pl-6 ${token.ordered ? "list-decimal" : "list-disc"}`}>
            {token.items.map((item, index) => <li key={index} className="space-y-2">{renderTokens(item.tokens, insideLink)}</li>)}
          </List>
        );
      }
      case "checkbox":
        return <span>{token.checked ? "Complete: " : "Incomplete: "}</span>;
      case "link": {
        const fragment = token.href.startsWith("#") && ids.has(token.href.slice(1)) ? token.href : undefined;
        const safeInternal = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*(?:#[\p{L}\p{N}-]+)?$/u.test(token.href);
        const href = safeInternal ? token.href : safeExternalHref(token.href);
        const children = renderTokens(token.tokens, true);
        if (fragment && !insideLink) {
          return <Link href={fragment} prefetch={false} className="rounded-sm text-accent underline underline-offset-4">{children}</Link>;
        }
        return href && !insideLink ? <a href={href} className="rounded-sm text-accent underline underline-offset-4">{children}</a> : children;
      }
      case "image": {
        const image = images.get(token.href);
        return image ? <WriteupImage image={image} alt={inlineText(token.tokens).trim()} /> : null;
      }
      case "table":
        return (
          <div role="region" aria-label="Article table" tabIndex={0} className="max-w-full overflow-x-auto rounded-panel border border-border">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-surface text-foreground">
                <tr>{token.header.map((cell, index) => <th key={index} scope="col" className="min-w-28 border-b border-border p-3">{renderTokens(cell.tokens, insideLink)}</th>)}</tr>
              </thead>
              <tbody>{token.rows.map((row, index) => (
                <tr key={index}>{row.map((cell, column) => <td key={column} className="border-b border-border p-3">{renderTokens(cell.tokens, insideLink)}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        );
      case "hr":
        return <hr className="border-border" />;
      case "br":
        return <br />;
      default:
        return null;
    }
  }

  return {
    body: renderTokens(tokens),
    toc: [...headings.values()].filter(({ depth }) => depth === 2 || depth === 3),
  };
}
