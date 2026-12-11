"use client";

import { useEffect, useState } from "react";
import { Building2, KeyRound, Loader2, TriangleAlert, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { authService } from "../../services/auth.service";
import { USE_MOCK } from "../../services/config";
import { settingsService } from "../../services/settings.service";
import { resetMockDb } from "../../mock/db";
import { FieldControl } from "../resource/FieldControl";
import { Avatar, Button, Card, CardBody, CardHeader, ConfirmDialog, FormField, PageHeader } from "../ui";
import { cn } from "../../utils/format";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: KeyRound },
  { id: "company", label: "Company & website", icon: Building2 },
  ...(USE_MOCK ? [{ id: "danger", label: "Demo data", icon: TriangleAlert }] : []),
];

function Grid({ children }) {
  return <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">{children}</div>;
}

function Field({ field, value, onChange, error, className }) {
  return (
    <FormField label={field.type === "switch" ? undefined : field.label} htmlFor={field.name} required={field.required} hint={field.type === "switch" ? undefined : field.hint} error={error} className={className}>
      <FieldControl
        field={field.type === "switch" ? { ...field, switchLabel: field.label, switchDescription: field.hint } : field}
        value={value}
        onChange={onChange}
        error={error}
      />
    </FormField>
  );
}

function ProfileTab() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error("Name is required");
    setSaving(true);
    try {
      setUser(await authService.updateProfile(form));
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader title="Profile" description="Your name and email shown in the panel." />
      <form onSubmit={save}>
        <CardBody className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar name={form.name} size="lg" />
            <div>
              <p className="font-medium text-foreground">{form.name || "—"}</p>
              <p className="text-sm capitalize text-muted-foreground">{user?.role}</p>
            </div>
          </div>
          <Grid>
            <Field field={{ name: "name", label: "Full name", required: true }} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field field={{ name: "email", label: "Email", type: "email" }} value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          </Grid>
        </CardBody>
        <div className="flex justify-end border-t border-border px-4 py-3 sm:px-5">
          <Button type="submit" loading={saving}>Save profile</Button>
        </div>
      </form>
    </Card>
  );
}

function SecurityTab() {
  const toast = useToast();
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.current) errs.current = "Enter your current password";
    if (form.next.length < 8) errs.next = "Use at least 8 characters";
    if (form.next !== form.confirm) errs.confirm = "Passwords don't match";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    try {
      await authService.changePassword(form.current, form.next);
      toast.success("Password changed");
      setForm({ current: "", next: "", confirm: "" });
    } catch (err) {
      setErrors({ current: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader title="Change password" description="Use a strong password you don't use anywhere else." />
      <form onSubmit={save} noValidate>
        <CardBody>
          <div className="grid max-w-md gap-5">
            <Field field={{ name: "current", label: "Current password", type: "password" }} value={form.current} onChange={(v) => setForm({ ...form, current: v })} error={errors.current} />
            <Field field={{ name: "next", label: "New password", type: "password", hint: "At least 8 characters." }} value={form.next} onChange={(v) => setForm({ ...form, next: v })} error={errors.next} />
            <Field field={{ name: "confirm", label: "Confirm new password", type: "password" }} value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} error={errors.confirm} />
          </div>
        </CardBody>
        <div className="flex justify-end border-t border-border px-4 py-3 sm:px-5">
          <Button type="submit" loading={saving}>Update password</Button>
        </div>
      </form>
    </Card>
  );
}

const COMPANY_SECTIONS = [
  {
    title: "Company",
    fields: [
      { name: "companyName", label: "Company name" },
      { name: "tagline", label: "Tagline" },
      { name: "supportEmail", label: "Support email", type: "email" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "whatsapp", label: "WhatsApp number", type: "tel" },
      { name: "gstNumber", label: "GST number" },
      { name: "address", label: "Address", type: "textarea", rows: 2, full: true },
    ],
  },
  {
    title: "Social links",
    fields: [
      { name: "linkedin", label: "LinkedIn", type: "url" },
      { name: "twitter", label: "X / Twitter", type: "url" },
      { name: "facebook", label: "Facebook", type: "url" },
      { name: "instagram", label: "Instagram", type: "url" },
    ],
  },
  {
    title: "SEO defaults",
    fields: [
      { name: "metaTitle", label: "Default meta title", full: true },
      { name: "metaDescription", label: "Default meta description", type: "textarea", rows: 2, full: true },
    ],
  },
  {
    title: "Preferences",
    fields: [
      { name: "leadEmailAlerts", label: "Email me when a new lead arrives", type: "switch", hint: "Sent to the support email above." },
      { name: "maintenanceMode", label: "Maintenance mode", type: "switch", hint: "Show a maintenance page to website visitors." },
    ],
  },
];

function CompanyTab() {
  const toast = useToast();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService.get().then(setForm).catch((e) => toast.error(e.message));
  }, [toast]);

  if (!form) {
    return (
      <Card className="grid h-64 place-items-center">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </Card>
    );
  }

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await settingsService.save(form);
      toast.success("Settings saved");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-4">
      {COMPANY_SECTIONS.map((section) => (
        <Card key={section.title}>
          <CardHeader title={section.title} />
          <CardBody>
            <Grid>
              {section.fields.map((f) => (
                <Field
                  key={f.name}
                  field={f}
                  value={form[f.name]}
                  onChange={(v) => setForm({ ...form, [f.name]: v })}
                  className={f.full || f.type === "switch" || f.type === "textarea" ? "sm:col-span-2" : undefined}
                />
              ))}
            </Grid>
          </CardBody>
        </Card>
      ))}
      <div className="sticky bottom-4 flex justify-end">
        <Button type="submit" size="lg" loading={saving} className="shadow-lg">Save settings</Button>
      </div>
    </form>
  );
}

function DangerTab() {
  const [confirm, setConfirm] = useState(false);
  return (
    <Card className="border-red-300/60 dark:border-red-500/30">
      <CardHeader title="Reset demo data" description="Restore every module to the original sample data. Changes you made in demo mode will be lost." />
      <CardBody>
        <Button variant="danger" onClick={() => setConfirm(true)}>Reset demo data</Button>
      </CardBody>
      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          resetMockDb();
          window.location.href = "/";
        }}
        title="Reset all demo data?"
        message="All records you created or edited in demo mode will be replaced with the sample data."
        confirmLabel="Reset"
      />
    </Card>
  );
}

export function SettingsView() {
  const [tab, setTab] = useState("profile");
  return (
    <>
      <PageHeader title="Settings" description="Manage your account and website settings." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0" aria-label="Settings sections">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                tab === id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </nav>
        <div className="min-w-0">
          {tab === "profile" && <ProfileTab />}
          {tab === "security" && <SecurityTab />}
          {tab === "company" && <CompanyTab />}
          {tab === "danger" && <DangerTab />}
        </div>
      </div>
    </>
  );
}
