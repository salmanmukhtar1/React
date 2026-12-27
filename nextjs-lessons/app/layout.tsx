// =====================================
// ROOT LAYOUT AND METADATA
// =====================================

// layout.tsx is the frame around all pages. It stays on the screen when you go to another page: it does
// not render again and keeps its state. The root layout must have <html> and <body>.
//
// metadata creates the tags in the <head> (HTML ch15). A page can replace every part of it.

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Next.js Lessons", template: "%s | Next.js Lessons" },
  description: "Small examples of routing, rendering and server features",
  openGraph: { type: "website", siteName: "Next.js Lessons" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav aria-label="Main">
          {/* Link changes the page without a reload, and loads the next page before you click */}
          <Link href="/">Start</Link>
          <Link href="/players">Players</Link>
          <Link href="/rendering">Rendering</Link>
          <Link href="/notes">Notes</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
