// =====================================
// SUSPENSE, LAZY LOADING AND ERROR BOUNDARIES
// =====================================

// WHAT YOU WILL LEARN
// - How to load code only when it is needed
// - How Suspense shows a loading state
// - How an error boundary stops one broken part from breaking the full page
//
// WHAT IS IT?
// lazy()          a component that is loaded later. The bundler makes a separate file (code splitting).
// <Suspense>      shows a fallback while something inside is not ready.
// Error boundary  catches errors while rendering. Read ErrorBoundary.tsx.
//
// HOW IT WORKS
// A component that is not ready "suspends". React looks up the tree for the closest Suspense and shows
// its fallback. A component that throws an error does the same with the closest error boundary.
// So loading and errors are handled in the tree, not in every component.
//
// WHY IT MATTERS
// Without a boundary, one error in a small widget removes the complete page: a white screen.
// Look at App.tsx: every lesson of this project is lazy and has its own boundary.

import { lazy, Suspense, use, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";

// =====================================
// 1. CODE SPLITTING
// =====================================

const HeavyChart = lazy(() => import("./HeavyChart")); // outside of the component!

function ChartExample() {
  const [open, setOpen] = useState(false);
  return (
    <section className="demo">
      <h2>lazy + Suspense</h2>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} the chart</button>
      {open && (
        <Suspense fallback={<p role="status">Loading the chart...</p>}>
          <HeavyChart />
        </Suspense>
      )}
    </section>
  );
}

// =====================================
// 2. AN ERROR WHILE RENDERING
// =====================================

function Widget({ broken }: { broken: boolean }) {
  if (broken) throw new Error("The widget is broken");
  return <p>The widget works.</p>;
}

function ErrorExample() {
  const [broken, setBroken] = useState(false);
  return (
    <section className="demo">
      <h2>Error boundary</h2>
      <button onClick={() => setBroken(true)}>Break the widget</button>
      <ErrorBoundary onRetry={() => setBroken(false)}>
        <Widget broken={broken} />
      </ErrorBoundary>
      <p>This text is outside of the boundary, so it stays.</p>
    </section>
  );
}

// =====================================
// 3. DATA WITH USE()
// =====================================

let tries = 0;

function loadPlayers(): Promise<string[]> {
  tries++;
  const works = tries % 2 === 0; // the first try always fails
  return new Promise((resolve, reject) => {
    setTimeout(() => (works ? resolve(["Ali", "Omar"]) : reject(new Error("The server is busy"))), 800);
  });
}

function Players({ promise }: { promise: Promise<string[]> }) {
  const players = use(promise); // waits (Suspense) or throws (error boundary)
  return <p>{players.join(", ")}</p>;
}

function DataExample() {
  // The promise must be created outside of the render that reads it: in an event, a framework or a library
  const [promise, setPromise] = useState<Promise<string[]> | null>(null);
  return (
    <section className="demo">
      <h2>use() with a promise</h2>
      {!promise && <button onClick={() => setPromise(loadPlayers())}>Load the players</button>}
      {promise && (
        <ErrorBoundary onRetry={() => setPromise(loadPlayers())}>
          <Suspense fallback={<p role="status">Loading the players...</p>}>
            <Players promise={promise} />
          </Suspense>
        </ErrorBoundary>
      )}
    </section>
  );
}

function SuspenseLesson() {
  return (
    <>
      <ChartExample />
      <ErrorExample />
      <DataExample />
    </>
  );
}

export default SuspenseLesson;

// =====================================
// WHAT A BOUNDARY DOES NOT CATCH
// =====================================

// - errors in event handlers: use try/catch and state
// - errors in setTimeout or in a normal promise
// - errors in the boundary itself

// =====================================
// EXPECTED RESULT
// =====================================

// - "Loading the chart..." for a moment, then the chart. In the Network panel a new file appears.
// - The broken widget shows an error with a button. The rest of the page still works.
// - The first try to load the players fails on purpose. "Try again" shows them.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - lazy() inside a component. It loads again and loses its state in every render.
// - One Suspense around the full app. A small part makes everything disappear. Use several.
// - use(fetch(...)) directly in a Client Component. Every render creates a new promise: endless loading.
// - A fallback with another size. The page jumps (CLS). Use a skeleton with the same height.
// - Debugging: Network panel. Click "Show the chart" and look for the new file.

// =====================================
// EXERCISES
// =====================================

// 1. Run npm run build and find the file of HeavyChart in dist/assets.
// 2. Put the chart and the widget under one Suspense. What changes?
// 3. Start loading the chart when the mouse is over the button: onMouseEnter={() => import("./HeavyChart")}.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can split code with lazy
// [ ] I can place Suspense and error boundaries in a useful way
// [ ] I know what a boundary does not catch
