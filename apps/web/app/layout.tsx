import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/components/session";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "MiniShop", template: "%s · MiniShop" },
  description: "Demo store used as the system under test for a web automation testing seminar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SessionProvider>
          <SiteHeader />
          <main className="container-page flex-1 py-8 sm:py-10">{children}</main>
          <SiteFooter />
        </SessionProvider>
      </body>
    </html>
  );
}
