import { ThemeProvider } from "next-themes";
import { AdminProviders } from "@/components/providers/AdminProviders";
import "./globals.css";

export const metadata = {
  title: { default: "SUH Tech Admin", template: "%s · SUH Tech Admin" },
  description: "SUH Tech admin console",
  robots: { index: false, follow: false },
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AdminProviders>{children}</AdminProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
