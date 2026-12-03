"use client";

import { cn } from "@/lib/utils";
import type { ContentLang } from "@/lib/content-lang";

type ContentLangToggleProps = {
  value: ContentLang;
  onChange: (lang: ContentLang) => void;
  className?: string;
};

export function ContentLangToggle({ value, onChange, className }: ContentLangToggleProps) {
  return (
    <div
      role="group"
      aria-label="Answer language"
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-[hsl(40,22%,94%)] p-0.5 text-[11px] font-semibold shadow-clay-sm",
        className
      )}
    >
      {(["en", "ru"] as const).map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              "min-w-[2.25rem] rounded-full px-2.5 py-1 transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
