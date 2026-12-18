import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { DemoBanner } from "@/components/DemoBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: SITE_NAME,
  description: "Porównywarka partnerów flotowych dla kierowców aplikacji przewozowych.",
  // Closed test: keep out of search engines.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DemoBanner />
        <Suspense fallback={<div className="h-[53px] border-b border-zinc-200 dark:border-zinc-800" />}>
          <SiteHeader />
        </Suspense>
        {children}
        <footer className="border-t border-zinc-200 px-4 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800">
          <Link href="/prywatnosc" className="underline">
            Polityka prywatności · Privacy · Конфіденційність
          </Link>
        </footer>
      </body>
    </html>
  );
}
