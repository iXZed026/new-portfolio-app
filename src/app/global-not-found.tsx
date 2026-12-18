import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/globals.css";
import { bricolage, vazirmatn } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Page not found | Danyal Lotfi · صفحه پیدا نشد",
  robots: { index: false, follow: false },
};

/** Rendered for URLs that match no language prefix (for example /unknown). Returns HTTP 404. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${bricolage.variable} ${vazirmatn.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <main className="hero">
          <div className="wrap">
            <h1 className="h-section">Page not found</h1>
            <p className="mt-4 max-w-md text-ink-2">
              This page doesn&apos;t exist. Choose a language to continue to Danyal Lotfi&apos;s portfolio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/en" className="btn btn-primary" hrefLang="en">
                English
              </Link>
              <Link href="/fa" className="btn btn-ghost" hrefLang="fa" lang="fa">
                فارسی
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
