"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "../../utils/format";

/** List-of-strings input: type and press Enter (or comma) to add. */
export function TagInput({ id, value = [], onChange, placeholder = "Type and press Enter", invalid }) {
  const [draft, setDraft] = useState("");
  const tags = Array.isArray(value) ? value : [];

  const add = (raw) => {
    const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return;
    onChange?.([...tags, ...parts.filter((p) => !tags.includes(p))]);
    setDraft("");
  };

  return (
    <div
      aria-invalid={invalid}
      className={cn(
        "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg border border-input bg-card px-2 py-1.5",
        "focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/40 aria-[invalid=true]:border-red-500"
      )}
    >
      {tags.map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
          {tag}
          <button
            type="button"
            onClick={() => onChange?.(tags.filter((t) => t !== tag))}
            className="opacity-60 hover:opacity-100"
            aria-label={`Remove ${tag}`}
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add(draft);
          } else if (e.key === "Backspace" && !draft && tags.length) {
            onChange?.(tags.slice(0, -1));
          }
        }}
        onBlur={() => add(draft)}
        placeholder={tags.length ? "" : placeholder}
        className="min-w-[120px] flex-1 bg-transparent px-1 py-1 text-sm outline-none placeholder:text-muted-foreground/70"
      />
    </div>
  );
}
