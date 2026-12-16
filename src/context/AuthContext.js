"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth.service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = authService.getStoredUser();
      if (!stored) {
        if (!cancelled) setLoading(false);
        return;
      }
      try {
        const fresh = await authService.me();
        if (!cancelled) setUser(fresh);
      } catch (e) {
        // Keep the session through network hiccups; only a rejected token ends it.
        if (e.status === 401) authService.clear();
        else if (!cancelled) setUser(stored);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toLogin = useCallback(() => {
    setUser(null);
    router.replace("/login");
  }, [router]);

  const logout = useCallback(async () => {
    await authService.logout().catch(() => {});
    toLogin();
  }, [toLogin]);

  // Any 401 from the API (expired or revoked token) ends the session.
  useEffect(() => {
    const onUnauthorized = () => {
      authService.clear();
      toLogin();
    };
    window.addEventListener("admin:unauthorized", onUnauthorized);
    return () => window.removeEventListener("admin:unauthorized", onUnauthorized);
  }, [toLogin]);

  const login = useCallback(async (email, password) => {
    const u = await authService.login(email, password);
    setUser(u);
    return u;
  }, []);

  const value = useMemo(() => ({ user, setUser, loading, login, logout }), [user, loading, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
