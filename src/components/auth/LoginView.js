"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, TrendingUp, Zap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { MOCK_CREDENTIALS, USE_MOCK } from "../../services/config";
import { Avatar, Button, FormField, Input, Logo } from "../ui";
import { FieldControl } from "../resource/FieldControl";

/* ------------------------------------------------------------------ */
/* Left showcase: decorative "live preview" of the panel (sample data) */
/* ------------------------------------------------------------------ */

const BARS = [38, 52, 44, 63, 58, 76, 70, 92];

function GlassCard({ className, style, children }) {
  return (
    <div
      style={style}
      className={`absolute rounded-2xl border border-white/10 bg-white/[0.07] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

function Showcase() {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[580px]" aria-hidden="true">
      {/* Enquiries card */}
      <GlassCard className="left-0 top-12 w-[300px] animate-[login-float_7s_ease-in-out_infinite]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/60">Website enquiries · this month</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            <TrendingUp className="size-3" /> 18%
          </span>
        </div>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-white">48</p>
        <div className="mt-4 flex h-20 items-end gap-1.5">
          {BARS.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-blue-500/40 to-blue-400"
              style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }}
            />
          ))}
        </div>
      </GlassCard>

      {/* New lead notification */}
      <GlassCard className="right-0 top-0 w-[250px] animate-[login-float_8s_ease-in-out_infinite_1s]">
        <div className="flex items-center gap-3">
          <Avatar name="Rohan Nair" size="sm" />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-sm font-medium text-white">
              New lead <span className="size-1.5 rounded-full bg-violet-400" />
            </p>
            <p className="truncate text-xs text-white/60">Rohan Nair · E-commerce website</p>
          </div>
        </div>
      </GlassCard>

      {/* Blog published */}
      <GlassCard className="bottom-8 right-0 w-[260px] animate-[login-float_9s_ease-in-out_infinite_2s]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
            <CheckCircle2 className="size-5" />
          </span>
          <div>
            <p className="text-sm font-medium text-white">Blog published</p>
            <p className="text-xs text-white/60">CI/CD Pipelines Explained</p>
          </div>
        </div>
      </GlassCard>

      {/* Subscribers pill */}
      <GlassCard className="bottom-0 left-8 w-[210px] animate-[login-float_6s_ease-in-out_infinite_0.5s] py-3">
        <p className="text-xs text-white/60">New subscribers</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-xl font-semibold text-white">12</span>
          <div className="flex -space-x-1.5">
            {["Aarav Sharma", "Priya Iyer", "Karan Mehta"].map((n) => (
              <Avatar key={n} name={n} size="sm" className="size-7 text-[10px] ring-2 ring-white/20" />
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-slate-950 lg:flex lg:flex-col">
      {/* Gradient mesh + grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 size-[520px] rounded-full bg-blue-600/40 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 size-[420px] rounded-full bg-violet-600/30 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/4 size-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative flex flex-1 flex-col justify-between p-10 xl:p-14">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <p className="font-semibold text-white">SUH Tech</p>
            <p className="text-xs text-white/50">Admin Console</p>
          </div>
        </div>

        <div className="space-y-10">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <Sparkles className="size-3.5 text-amber-300" /> Everything in one place
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-white xl:text-5xl">
              Your website,{" "}
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                one dashboard.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Leads, blogs, portfolio and website content — managed from a single command center.
            </p>
          </div>
          <Showcase />
        </div>

        <div className="flex items-center justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} SUH Tech Private Limited</span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5" /> Secure admin access
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Right: sign-in form                                                 */
/* ------------------------------------------------------------------ */

export function LoginView() {
  const { login, user, loading } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace(safeNext);
  }, [loading, user, router, safeNext]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) return setError("Please enter your email and password.");
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.replace(safeNext);
    } catch (err) {
      setError(err.message || "Login failed");
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[1.15fr_1fr]">
      <style>{`@keyframes login-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @media (prefers-reduced-motion: reduce){[class*="login-float"]{animation:none!important}}`}</style>

      <BrandPanel />

      <div className="relative flex flex-col">
        {/* Soft background accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-violet-500/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-40 dark:opacity-20"
            style={{
              backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "linear-gradient(to bottom, black, transparent 70%)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
            }}
          />
        </div>

        {/* Mobile brand header */}
        <div className="relative flex items-center gap-3 px-6 pt-8 lg:hidden">
          <Logo />
          <div className="leading-tight">
            <p className="font-semibold text-foreground">SUH Tech</p>
            <p className="text-xs text-muted-foreground">Admin Console</p>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-[420px]">
            <div className="rounded-3xl border border-border bg-card/80 p-6 shadow-xl shadow-primary/5 backdrop-blur-sm sm:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-violet-500 text-white shadow-lg shadow-primary/30">
                <Lock className="size-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">Welcome back</h2>
              <p className="mt-1 text-sm text-muted-foreground">Sign in to manage SUH Tech.</p>

              {USE_MOCK && (
                <button
                  type="button"
                  onClick={() => {
                    setEmail(MOCK_CREDENTIALS.email);
                    setPassword(MOCK_CREDENTIALS.password);
                    setError("");
                  }}
                  className="group mt-6 flex w-full items-center gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-3 text-left transition-colors hover:bg-primary/10"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Zap className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-foreground">Use demo account</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {MOCK_CREDENTIALS.email} · {MOCK_CREDENTIALS.password}
                    </span>
                  </span>
                  <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5" />
                </button>
              )}

              <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-300/60 bg-red-50 p-3 text-sm text-red-700 animate-in fade-in slide-in-from-top-1 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
                  </div>
                )}
                <FormField label="Email address" htmlFor="email">
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 rounded-xl pl-10"
                      placeholder="you@suhtech.in"
                    />
                  </div>
                </FormField>
                <FormField label="Password" htmlFor="password">
                  <div className="[&_input]:h-11 [&_input]:rounded-xl">
                    <FieldControl field={{ name: "password", type: "password", placeholder: "Enter your password" }} value={password} onChange={setPassword} />
                  </div>
                </FormField>
                <Button
                  type="submit"
                  size="lg"
                  loading={submitting}
                  className="group h-12 w-full rounded-xl bg-gradient-to-r from-primary to-violet-600 text-base shadow-lg shadow-primary/25 hover:opacity-95"
                >
                  {submitting ? "Signing in…" : "Sign in"}
                  {!submitting && <ArrowRight className="transition-transform group-hover:translate-x-0.5" />}
                </Button>
              </form>
            </div>

            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mr-1 inline size-3.5 align-[-2px]" />
              Restricted area. Forgot password? Contact the super admin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
