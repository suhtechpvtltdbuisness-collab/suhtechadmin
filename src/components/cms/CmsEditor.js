"use client";

import { useCallback, useEffect, useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import { cmsPages } from "../../config/cms";
import { cmsService } from "../../services/cms.service";
import { WEBSITE_URL } from "../../services/config";
import { useToast } from "../../context/ToastContext";
import { FieldControl } from "../resource/FieldControl";
import { validate } from "../resource/ResourceForm";
import { Button, Card, CardBody, CardHeader, FormField, PageHeader } from "../ui";
import { cn, getPath, setPath } from "../../utils/format";

// The public site serves its About page at /industries.
const SITE_PATH = { sections: "/", home: "/", about: "/industries", contact: "/contact", navigation: "/", seo: "/" };

/** Unpublished edits by page key. Module-level so they survive switching tabs or admin screens. */
const drafts = new Map();

function PageForm({ page, dirty, onDraftChange }) {
  const toast = useToast();
  const [form, setForm] = useState(() => drafts.get(page.key) || null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [current, setCurrent] = useState(0);

  const load = useCallback(() => {
    if (drafts.has(page.key)) return;
    setForm(null);
    cmsService.get(page.key).then(setForm).catch((e) => toast.error(e.message));
  }, [page.key, toast]);

  useEffect(load, [load]);

  if (!form) {
    return (
      <Card className="grid h-64 place-items-center">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </Card>
    );
  }

  const sections = page.generate ? page.generate(form) : page.sections;

  // One section is shown at a time; the chips above switch between them.
  const shown = Math.min(current, Math.max(sections.length - 1, 0));

  const change = (name, v) => {
    const next = setPath(drafts.get(page.key) || form, name, v);
    drafts.set(page.key, next);
    setForm(next);
    onDraftChange();
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const discard = () => {
    drafts.delete(page.key);
    setErrors({});
    onDraftChange();
    load();
  };

  const save = async (e) => {
    e.preventDefault();
    const errs = validate({ fields: sections.flatMap((s) => s.fields) }, form);
    setErrors(errs);
    const firstError = Object.keys(errs)[0];
    if (firstError) {
      // Open the section holding the error before focusing the field.
      setCurrent(sections.findIndex((s) => s.fields.some((f) => f.name === firstError)));
      setTimeout(() => document.getElementById(firstError)?.focus(), 0);
      return;
    }
    setSaving(true);
    try {
      await cmsService.save(page.key, form, page.label);
      // Keep the draft if it was edited again while saving.
      if (drafts.get(page.key) === form) drafts.delete(page.key);
      onDraftChange();
      toast.success(`${page.label} content published`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} noValidate className="space-y-4">
      {!sections.length && (
        <Card className="p-6 text-sm text-muted-foreground">
          Nothing here yet. Run the website content import once to load these sections.
        </Card>
      )}
      {sections.length > 1 && (
        <nav className="sticky top-16 z-10 flex flex-wrap gap-2 bg-background py-2" aria-label="Sections">
          {sections.map((section, i) => (
            <button
              key={section.title}
              type="button"
              onClick={() => setCurrent(i)}
              aria-current={i === shown ? "true" : undefined}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                i === shown
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {section.title}
            </button>
          ))}
        </nav>
      )}
      {sections.slice(shown, shown + 1).map((section) => (
        <Card key={section.title}>
          <CardHeader title={section.title} description={section.description} />
          <CardBody>
            <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
              {section.fields.map((f) => {
                const wide = f.full || ["textarea", "repeater", "tags", "switch", "image"].includes(f.type);
                const isSwitch = f.type === "switch";
                return (
                  <FormField
                    key={f.name}
                    label={isSwitch ? undefined : f.label}
                    htmlFor={f.name}
                    hint={isSwitch ? undefined : f.hint}
                    error={errors[f.name]}
                    className={wide ? "sm:col-span-2" : undefined}
                  >
                    <FieldControl
                      field={isSwitch ? { ...f, switchLabel: f.label, switchDescription: f.hint } : f}
                      value={getPath(form, f.name)}
                      onChange={(v) => change(f.name, v)}
                      error={errors[f.name]}
                    />
                  </FormField>
                );
              })}
            </div>
          </CardBody>
        </Card>
      ))}
      <div className="sticky bottom-4 z-10 flex items-center justify-end gap-3 rounded-xl border border-border bg-card p-3 shadow-lg">
        {dirty && <span className="mr-auto text-xs text-muted-foreground">Unsaved changes</span>}
        <Button type="button" variant="outline" size="lg" onClick={discard} disabled={!dirty || saving}>Discard</Button>
        <Button type="submit" size="lg" loading={saving} disabled={!dirty}>Publish changes</Button>
      </div>
    </form>
  );
}

export function CmsEditor() {
  const [active, setActive] = useState(cmsPages[0].key);
  const [dirtyKeys, setDirtyKeys] = useState(() => [...drafts.keys()]);
  const syncDrafts = useCallback(() => setDirtyKeys([...drafts.keys()]), []);
  const page = cmsPages.find((p) => p.key === active);
  const hasDrafts = dirtyKeys.length > 0;

  // Drafts live in memory only, so warn before a reload or tab close drops them.
  useEffect(() => {
    if (!hasDrafts) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasDrafts]);

  return (
    <>
      <PageHeader
        title="Page content"
        description="Edit the text, images and links shown on suhtech.top."
        actions={
          <a href={`${WEBSITE_URL}${SITE_PATH[active] || "/"}`} target="_blank" rel="noreferrer">
            <Button variant="outline">View live <ExternalLink /></Button>
          </a>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0" aria-label="Pages">
          {cmsPages.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              aria-current={active === key ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active === key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4" /> {label}
              {dirtyKeys.includes(key) && (
                <span className="ml-auto size-1.5 rounded-full bg-amber-500" role="img" aria-label="Unsaved changes" />
              )}
            </button>
          ))}
        </nav>
        <div className="min-w-0">
          <p className="mb-4 text-sm text-muted-foreground">{page.description}</p>
          <PageForm key={active} page={page} dirty={dirtyKeys.includes(active)} onDraftChange={syncDrafts} />
        </div>
      </div>
    </>
  );
}
