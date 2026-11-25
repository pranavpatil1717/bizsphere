import React from "react";

interface MarkdownMessageProps {
  content: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.85em] font-medium text-indigo-700"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function MarkdownMessage({ content }: MarkdownMessageProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: { ordered: boolean; text: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    const isOrdered = listItems[0].ordered;
    if (isOrdered) {
      elements.push(
        <ol
          key={`${keyPrefix}-ol`}
          className="my-2 ml-5 list-decimal space-y-1.5 text-slate-700"
        >
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item.text)}
            </li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul
          key={`${keyPrefix}-ul`}
          className="my-2 ml-5 list-disc space-y-1.5 text-slate-700"
        >
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item.text)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      flushList(`head-${idx}`);
      elements.push(
        <h4
          key={`h-${idx}`}
          className="mt-3 mb-1 text-sm font-bold text-slate-900 first:mt-0"
        >
          {renderInlineFormatting(headingMatch[1])}
        </h4>
      );
      return;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (listItems.length > 0 && listItems[0].ordered) {
        flushList(`switch-${idx}`);
      }
      listItems.push({ ordered: false, text: bulletMatch[1] });
      return;
    }

    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) {
        flushList(`switch-${idx}`);
      }
      listItems.push({ ordered: true, text: orderedMatch[1] });
      return;
    }

    flushList(`para-${idx}`);
    elements.push(
      <p key={`p-${idx}`} className="my-1.5 leading-relaxed text-slate-700 first:mt-0 last:mb-0">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList("end");

  return <div className="space-y-1 text-[14.5px]">{elements}</div>;
}
