import { Fragment, type ReactNode } from "react";

/**
 * Renders content strings with two tiny formatting rules, so text can live in plain data files:
 *   **bold text**   and   [link text](https://url or #anchor)
 */
export function RichText({ text }: { text: string }) {
  return <>{parse(text)}</>;
}

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function parse(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-inherit">{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:\/\//.test(href);
      return (
        <a key={i} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
