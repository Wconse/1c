import { useState } from "react";
import { Highlight } from "./Highlight";
import { Icon } from "./icons";
import { cn } from "../utils/cn";

interface CodeBlockProps {
  code: string;
  title?: string;
  compact?: boolean;
}

export function CodeBlock({ code, title, compact = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure className="my-6 overflow-hidden rounded-lg bg-code ring-1 ring-white/10 shadow-[0_10px_30px_-18px_rgba(22,23,28,0.7)]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 bg-coal-2 px-4 py-2">
        <span className="flex items-center gap-2 min-w-0">
          <span className="flex gap-1.5 shrink-0">
            <i className="h-2.5 w-2.5 rounded-[2px] bg-ember" />
            <i className="h-2.5 w-2.5 rounded-[2px] bg-brand" />
            <i className="h-2.5 w-2.5 rounded-[2px] bg-leaf" />
          </span>
          <span className="truncate font-mono text-[11px] tracking-wide text-[#8b90a0]">
            {title ?? "Встроенный язык 1С"}
          </span>
        </span>
        <button
          onClick={copy}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-all",
            copied
              ? "bg-leaf/20 text-[#8fd6ae]"
              : "text-[#8b90a0] hover:bg-white/5 hover:text-brand"
          )}
        >
          <Icon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
          {copied ? "Скопировано" : "Копировать"}
        </button>
      </figcaption>
      <pre
        className={cn(
          "overflow-x-auto px-4 py-4 font-mono leading-[1.7] text-[#d8d5cc]",
          compact ? "text-[12.5px]" : "text-[13.5px]"
        )}
      >
        <code>
          <Highlight code={code} />
        </code>
      </pre>
    </figure>
  );
}
