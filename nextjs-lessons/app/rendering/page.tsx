// =====================================
// RENDERING STRATEGIES AND CACHING
// =====================================

// WHAT YOU WILL LEARN
// - SSG, SSR, ISR and CSR
// - How to choose for each page
// - What Next.js caches
//
// WHAT IS IT?
// Rendering means: who creates the HTML, and when?
// SSG  static site generation          at build time       blog, documentation, landing page
// ISR  incremental static regeneration at build, then again after some time    shop, news
// SSR  server-side rendering           for every request   personal pages, search results
// CSR  client-side rendering           in the browser      dashboards, parts after a login
//
// HOW IT WORKS
// Next.js makes a page static if it can. It becomes dynamic when you use something that is only known at
// the request: cookies(), headers(), searchParams, connection().
// One page can mix them: a static frame, a dynamic part in Suspense and a small client part.
//
// CACHING
// fetch(url)                                    not cached by default
// fetch(url, { next: { revalidate: 60 } })      keep the answer for 60 seconds
// fetch(url, { next: { tags: ["players"] } })   and then revalidateTag("players", "max") after a change
// revalidatePath("/notes")                      create this page new
// Newer versions also have cacheComponents with the directive "use cache". You turn it on in
// next.config.ts. This project uses the default without it. Read the documentation of YOUR version,
// because caching changed several times.
//
// HOW TO SEE IT
// npm run build && npm start. (npm run dev renders everything for every request, so you cannot see the
// difference there.) Open the four pages and reload them.

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Rendering" };

export default function RenderingPage() {
  return (
    <>
      <h1>Rendering strategies</h1>
      <ul>
        <li>
          <Link href="/rendering/static">SSG</Link>: the time never changes, it is from the build
        </li>
        <li>
          <Link href="/rendering/isr">ISR</Link>: the time is at most about 10 seconds old
        </li>
        <li>
          {/* prefetch={false}: do not load it before the click */}
          <Link href="/rendering/dynamic" prefetch={false}>
            SSR
          </Link>
          : a new time for every request
        </li>
        <li>
          <Link href="/rendering/client">CSR</Link>: the time comes from your browser
        </li>
      </ul>
    </>
  );
}

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Reading cookies() in the root layout. Then every page is dynamic.
// - "My change is not visible": the page is cached. Which revalidate do you need after the change?
// - SSR for a page that is the same for everybody. ISR is faster and cheaper.
// - Debugging: look at the symbols in the output of npm run build.

// =====================================
// EXERCISES
// =====================================

// 1. Change revalidate to 30 and test it.
// 2. Choose a strategy for: a blog post, a bank account, a product page, a chat.
// 3. View the source of all four pages (Ctrl+U). In which one is the time missing?

// =====================================
// CHECKLIST
// =====================================

// [ ] I can explain SSG, ISR, SSR and CSR
// [ ] I know what makes a page dynamic
// [ ] I can read the build output
