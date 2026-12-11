"use client";

import { AuthProvider } from "../../context/AuthContext";
import { ToastProvider } from "../../context/ToastContext";

export function AdminProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>{children}</AuthProvider>
    </ToastProvider>
  );
}
