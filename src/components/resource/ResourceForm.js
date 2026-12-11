"use client";

import { useState } from "react";
import { FieldControl } from "./FieldControl";
import { FormField } from "../ui";
import { cn, getPath, setPath } from "../../utils/format";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmpty(v) {
  return v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
}

/** Build initial form values from a record (edit) or the config defaults (create). */
export function initialValues(resource, record) {
  let values = record ? structuredClone(record) : structuredClone(resource.defaults || {});
  if (!record) {
    resource.fields.forEach((f) => {
      if (f.type === "section" || getPath(values, f.name) !== undefined) return;
      const empty = f.type === "switch" ? false : f.type === "tags" || f.type === "repeater" ? [] : "";
      values = setPath(values, f.name, empty);
    });
  }
  return values;
}

export function validate(resource, values) {
  const errors = {};
  resource.fields.forEach((f) => {
    if (f.type === "section" || (f.showIf && !f.showIf(values))) return;
    const v = getPath(values, f.name);
    if (f.required && isEmpty(v)) errors[f.name] = `${f.label} is required`;
    else if (f.type === "email" && v && !EMAIL_RE.test(v)) errors[f.name] = "Enter a valid email";
    else if (f.type === "url" && v && !/^(https?:\/\/|\/)/.test(v)) errors[f.name] = "URL must start with http(s):// or /";
    else if (f.minLength && v && String(v).length < f.minLength) errors[f.name] = `Must be at least ${f.minLength} characters`;
  });
  return { ...errors, ...(resource.validate?.(values) || {}) };
}

/**
 * Config-driven form. Fields come from resource.fields; resource.compute(values)
 * can derive values live (e.g. invoice totals, salary net, slug from title).
 */
export function ResourceForm({ resource, initial, formId, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const change = (name, v) => {
    setValues((prev) => {
      let next = setPath(prev, name, v);
      if (resource.compute) next = resource.compute(next, prev);
      return next;
    });
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(resource, values);
    const clean = Object.fromEntries(Object.entries(errs).filter(([, v]) => v));
    setErrors(clean);
    if (Object.keys(clean).length) {
      document.getElementById(Object.keys(clean)[0])?.focus();
      return;
    }
    onSubmit(values);
  };

  return (
    <form id={formId} onSubmit={submit} noValidate className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
      {resource.fields.map((field, idx) => {
        if (field.showIf && !field.showIf(values)) return null;
        if (field.type === "section") {
          return (
            <div key={`s-${idx}`} className={cn("sm:col-span-2", idx > 0 && "mt-3 border-t border-border pt-5")}>
              <h3 className="text-sm font-semibold text-foreground">{field.label}</h3>
              {field.description && <p className="mt-0.5 text-xs text-muted-foreground">{field.description}</p>}
            </div>
          );
        }
        const full = field.full || ["textarea", "richtext", "tags", "repeater", "image", "switch"].includes(field.type);
        return (
          <FormField
            key={field.name}
            label={field.type === "switch" ? undefined : field.label}
            htmlFor={field.name}
            required={field.required}
            hint={field.type === "switch" ? undefined : field.hint}
            error={errors[field.name]}
            className={full ? "sm:col-span-2" : undefined}
          >
            {field.type === "switch" ? (
              <div className="rounded-xl border border-border p-3.5">
                <FieldControl
                  field={{ ...field, switchLabel: field.label, switchDescription: field.hint }}
                  value={getPath(values, field.name)}
                  onChange={(v) => change(field.name, v)}
                />
              </div>
            ) : (
              <FieldControl field={field} value={getPath(values, field.name)} onChange={(v) => change(field.name, v)} error={errors[field.name]} />
            )}
          </FormField>
        );
      })}
    </form>
  );
}
