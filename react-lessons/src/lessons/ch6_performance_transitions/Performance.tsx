// =====================================
// PERFORMANCE: MEMO, TRANSITIONS AND PROFILING
// =====================================

// WHAT YOU WILL LEARN
// - memo, useMemo and useCallback, and when they help
// - useTransition and useDeferredValue for a page that stays responsive
// - How to find a slow component with the Profiler
//
// WHAT IS IT?
// memo(Component)       skip the render when all props are the same
// useMemo(fn, deps)     remember a calculated VALUE
// useCallback(fn, deps) remember a FUNCTION
// useTransition         mark an update as "not urgent"
// useDeferredValue      a copy of a value that may come a little later
//
// HOW IT WORKS
// memo compares props with ===. A new object or function is never equal to the old one. So memo only
// helps when the props are stable. That is the job of useMemo and useCallback.
// A transition can be interrupted: when you type again, React stops the old work and starts new.
//
// THE REACT COMPILER
// It is a build tool that adds this memoization for you. With it you write much less by hand. It is not
// turned on in this project, so you can see the difference yourself.
//
// WHY IT MATTERS
// A slow list makes typing slow. The user feels every key.

import { memo, Profiler, useCallback, useDeferredValue, useMemo, useState, useTransition } from "react";
import type { ProfilerOnRenderCallback } from "react";

const allNames = Array.from({ length: 5000 }, (_, index) => `Player ${index + 1}`);

// =====================================
// 1. MEMO AND USECALLBACK
// =====================================

const SaveButton = memo(function SaveButton({ onSave }: { onSave: () => void }) {
  console.log("SaveButton renders"); // open the console and type in the input
  return <button onClick={onSave}>Save</button>;
});

function MemoExample() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(0);
  const save = useCallback(() => setSaved((old) => old + 1), []); // always the same function

  return (
    <section className="demo">
      <h2>memo + useCallback</h2>
      <label>
        Text <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <SaveButton onSave={save} />
      <p role="status">Saved {saved} times. The button does not render while you type.</p>
    </section>
  );
}

// =====================================
// 2. USEMEMO AND USEDEFERREDVALUE
// =====================================

// slow on purpose
function heavyWork(text: string): string {
  let sum = 0;
  for (let i = 0; i < 300_000; i++) sum += Math.sqrt(i);
  return sum > 0 ? text : "";
}

const SlowItem = memo(function SlowItem({ name }: { name: string }) {
  return <li>{heavyWork(name)}</li>;
});

const SlowList = memo(function SlowList({ search }: { search: string }) {
  const found = useMemo(() => allNames.filter((name) => name.includes(search)).slice(0, 200), [search]);
  return (
    <ul style={{ height: 150, overflow: "auto" }} tabIndex={0} aria-label="Players">
      {found.map((name) => (
        <SlowItem key={name} name={name} />
      ))}
    </ul>
  );
});

function DeferredExample() {
  const [search, setSearch] = useState("");
  const deferred = useDeferredValue(search); // the input is urgent, the list can wait
  const isOld = search !== deferred;

  return (
    <section className="demo">
      <h2>useDeferredValue</h2>
      <label>
        Search a number <input value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      <div style={{ opacity: isOld ? 0.5 : 1 }}>
        <SlowList search={deferred} />
      </div>
    </section>
  );
}

// =====================================
// 3. USETRANSITION
// =====================================

function TransitionExample() {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();

  return (
    <section className="demo">
      <h2>useTransition</h2>
      <button onClick={() => startTransition(() => setTab("home"))}>Home</button>
      <button onClick={() => startTransition(() => setTab("players"))}>Players (slow)</button>
      {isPending && <span role="status"> Loading...</span>}
      {tab === "home" ? <p>Welcome! You can click Home again while Players is loading.</p> : <SlowList search="1" />}
    </section>
  );
}

// =====================================
// 4. PROFILING
// =====================================

const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
  if (actualDuration > 16) console.log(`${id} (${phase}): ${actualDuration.toFixed(1)}ms, slower than one frame`);
};

function Performance() {
  return (
    <Profiler id="performance lesson" onRender={onRender}>
      <MemoExample />
      <DeferredExample />
      <TransitionExample />
    </Profiler>
  );
}

export default Performance;

// React Developer Tools > Profiler:
// 1. Press record, type three letters, stop.
// 2. The flame graph shows every component. Yellow is slow, gray did not render.
// 3. Turn on "Record why each component rendered" in the settings.
// Test with a production build (npm run build, npm run preview). Development is always slower.

// =====================================
// FASTER WITHOUT MEMO
// =====================================

// - Move state down: put the input and its state in their own small component.
// - Pass heavy parts as children. They do not render when the state of the wrapper changes.
// - Show less: pages, or a virtual list (only the visible rows) for thousands of items.
// - Load less: code splitting (ch7).

// =====================================
// EXPECTED RESULT
// =====================================

// - Type in the first input: the console does not write "SaveButton renders".
// - In the search the input is fast, and the list follows a moment later.
// - While Players is loading, the old tab stays visible and you can still click Home.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - useMemo for a + b. Remembering costs more than calculating.
// - memo with style={{ color: "red" }} or onClick={() => ...}. The props are always new, so memo
//   does nothing.
// - The value of the input inside a transition. Typing then feels slow. The input must be urgent.
// - useMemo as a guarantee. React may forget the value. Your code must also work without it.

// =====================================
// EXERCISES
// =====================================

// 1. Remove useCallback in MemoExample and look at the console.
// 2. Use search instead of deferred in SlowList and type fast.
// 3. Record DeferredExample with the Profiler. Which component is the slowest?

// =====================================
// CHECKLIST
// =====================================

// [ ] I measure before I use memo
// [ ] I can explain why useCallback and memo belong together
// [ ] I know which updates are urgent
