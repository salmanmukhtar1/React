// =====================================
// NEXT.JS FUNDAMENTALS
// =====================================

// WHAT YOU WILL LEARN
// - What a framework adds to React
// - File-based routing and special files
// - Server and Client Components
//
// WHAT IS IT?
// React is a library for UI. Next.js is a framework around it: routing, rendering on the server, data,
// caching, images, metadata and building. A framework makes many decisions for you.
//
// WHEN NEXT.JS, WHEN VITE?
// Next.js       public pages that need SEO and a fast first view, or full-stack apps
// Vite + React  apps behind a login, dashboards, learning. Simple hosting: only static files.
//
// HOW IT WORKS: FOLDERS ARE ADDRESSES
// app/page.tsx                    /
// app/players/page.tsx            /players
// app/players/[id]/page.tsx       /players/1       [id] is a variable
// app/(shop)/cart/page.tsx        /cart            (shop) is only for order, not in the address
//
// SPECIAL FILES
// layout.tsx      frame around pages            loading.tsx    while the page is loading
// page.tsx        the page itself               error.tsx      when something breaks
// not-found.tsx   404                           route.ts       an API without UI
//
// SERVER AND CLIENT COMPONENTS
// Server Component (the default)       Client Component ("use client" in the first line)
// runs only on the server              runs on the server for the first HTML, then in the browser
// can be async, can read a database    useState, useEffect, onClick, browser APIs
// its code is not sent to the user     its code is sent to the user
// Rule: stay on the server, and make only the small interactive part a Client Component.
// Props from server to client must be data (text, numbers, objects), not functions.
//
// WHY IT MATTERS
// Most job posts for React mention Next.js. And you learn where code runs, which is the most important
// question in modern front-end development.
//
// HOW TO RUN
// npm install, npm run dev, open http://localhost:3000
//
// READ IN THIS ORDER
// 1. app/layout.tsx                 layout, metadata
// 2. app/players/                   nested layout, loading, error, not found, dynamic routes
// 3. app/rendering/                 SSG, SSR, ISR, CSR and caching
// 4. app/notes/                     Server Actions
// 5. app/api/players/route.ts       Route Handlers
// 6. app/sitemap.ts, app/robots.ts  SEO

import Counter from "./Counter";

export default function HomePage() {
  // This runs on the server. You will see the text in the terminal, not in the browser console.
  console.log("HomePage renders on the server");

  return (
    <>
      <h1>Let&apos;s learn about Next.js</h1>
      <p>This text comes from a Server Component. No JavaScript is needed to show it.</p>
      <section className="demo">
        <h2>A Client Component inside a Server Component</h2>
        <Counter start={5} />
      </section>
    </>
  );
}

// =====================================
// DEPLOYMENT
// =====================================

// npm run build    creates the production version. The list at the end shows ○ static, ● SSG, ƒ dynamic.
// npm start        runs it. This is what a server does.
// Vercel           connect the GitHub repository, every push gets its own preview address.
// Own server       a Node.js server or a Docker container (output: "standalone").
// Static only      output: "export", but then without SSR, Server Actions and ISR.
// Environment variables: only names with NEXT_PUBLIC_ go to the browser. All others stay on the server.
// The full release list is in JavaScript ch59.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - "use client" at the top of every file. Then you lose the advantages of the server.
// - window is not defined: browser code runs on the server. Move it to an effect or an event.
// - Hydration error: the HTML from the server and the first render in the browser are different, for
//   example because of new Date() or Math.random().
// - Fetching your own /api route from a Server Component. Call the function directly.
// - Old tutorials with getServerSideProps and pages/. That is the older Pages Router.
// - Debugging: is the message in the terminal (server) or in the browser console (client)?

// =====================================
// EXERCISES
// =====================================

// 1. Add a page /about with its own title.
// 2. Move the console.log to Counter.tsx. Where do you see it now?
// 3. Try to use useState in this file and read the error.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can create a route with a folder
// [ ] I can explain Server and Client Components
// [ ] I know what each special file does
