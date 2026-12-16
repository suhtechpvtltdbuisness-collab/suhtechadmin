"use client";

import { Eye, EyeOff, ImageIcon, Plus, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Input, Select, Switch, TagInput, Textarea } from "../ui";
import { cn, toDateInput } from "../../utils/format";
import { assetUrl } from "../../services/config";
import { useToast } from "../../context/ToastContext";
import { UploadButton } from "./UploadButton";

// Full class names so Tailwind can see them (repeater sub-field widths on a 6-col grid).
const SPAN = { 1: "sm:col-span-1", 2: "sm:col-span-2", 3: "sm:col-span-3", 4: "sm:col-span-4", 6: "sm:col-span-6" };

const normOptions =(options = []) => options.map((o) => (typeof o === "object" ? o : { value: o, label: o }));

function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className="pr-10" />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

function RatingInput({ value = 0, onChange }) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} onClick={() => onChange(n)} className="p-0.5">
          <Star className={cn("size-6 transition-colors", n <= value ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40 hover:text-amber-300")} />
        </button>
      ))}
    </div>
  );
}

/** Repeating group of sub-fields, e.g. FAQs, metrics. */
function Repeater({ field, value, onChange }) {
  const rows = Array.isArray(value) ? value : [];
  const blank = (f) => f.default ?? (f.type === "number" ? 0 : f.type === "repeater" || f.type === "tags" ? [] : f.type === "switch" ? false : "");
  const empty = Object.fromEntries(field.fields.map((f) => [f.name, blank(f)]));
  const update = (i, name, v) => {
    const next = rows.map((r, idx) => (idx === i ? { ...r, [name]: v } : r));
    onChange(field.onRowChange ? next.map(field.onRowChange) : next);
  };

  return (
    <div className="space-y-3">
      {rows.map((row, i) => (
        <div key={i} className="relative rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              {field.itemLabel || "Item"} {i + 1}
            </span>
            <Button variant="danger-ghost" size="icon-sm" onClick={() => onChange(rows.filter((_, idx) => idx !== i))} aria-label="Remove item">
              <Trash2 />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
            {field.fields.map((sub) => (
              <div key={sub.name} className={SPAN[sub.span || 3]}>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">{sub.label}</label>
                <FieldControl field={{ ...sub, name: `${field.name}-${i}-${sub.name}` }} value={row[sub.name]} onChange={(v) => update(i, sub.name, v)} compact />
              </div>
            ))}
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...rows, { ...empty }])}>
        <Plus /> Add {field.itemLabel?.toLowerCase() || "item"}
      </Button>
    </div>
  );
}

/** URL input with an upload button (stores the uploaded file's URL) and preview. */
function ImageInput({ field, common, value, onChange }) {
  const toast = useToast();
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input {...common} type="text" placeholder={field.placeholder || "https://… or upload"} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
        <UploadButton multiple={false} label="Upload" onUploaded={([file]) => onChange(file.url)} onError={(e) => toast.error(e.message)} />
      </div>
      <div className="flex aspect-video max-h-44 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={assetUrl(value)} alt="Preview" className="size-full object-cover" />
        ) : (
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <ImageIcon className="size-4" /> Image preview
          </span>
        )}
      </div>
    </div>
  );
}

export function FieldControl({ field, value, onChange, error, compact }) {
  const common = {
    id: field.name,
    name: field.name,
    placeholder: field.placeholder,
    disabled: field.readOnly,
    "aria-invalid": error ? true : undefined,
    className: compact ? "h-9" : undefined,
  };

  switch (field.type) {
    case "textarea":
    case "richtext":
      return (
        <Textarea
          {...common}
          className={undefined}
          rows={field.rows || (field.type === "richtext" ? 10 : 4)}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "select":
      return (
        <Select {...common} value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder ?? "Select…"}>
          {normOptions(field.options).map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>
      );
    case "number":
    case "currency":
      return (
        <div className="relative">
          {field.type === "currency" && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span>}
          <Input
            {...common}
            type="number"
            inputMode="decimal"
            min={field.min}
            max={field.max}
            step={field.step || "any"}
            className={cn(compact && "h-9", field.type === "currency" && "pl-7", "tabular-nums")}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
      );
    case "date":
      return <Input {...common} type="date" value={toDateInput(value)} onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : "")} />;
    case "switch":
      return <Switch id={field.name} checked={!!value} onChange={onChange} label={field.switchLabel} description={field.switchDescription} />;
    case "tags":
      return <TagInput id={field.name} value={value} onChange={onChange} placeholder={field.placeholder} invalid={!!error} />;
    case "rating":
      return <RatingInput value={Number(value) || 0} onChange={onChange} />;
    case "password":
      return <PasswordInput {...common} value={value ?? ""} onChange={(e) => onChange(e.target.value)} autoComplete="new-password" />;
    case "asset":
      return <Input {...common} readOnly disabled={false} value={assetUrl(value) ?? ""} onFocus={(e) => e.target.select()} />;
    case "image":
      return <ImageInput field={field} common={common} value={value} onChange={onChange} />;
    case "repeater":
      return <Repeater field={field} value={value} onChange={onChange} />;
    default:
      return (
        <Input
          {...common}
          type={field.type || "text"}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
      );
  }
}
