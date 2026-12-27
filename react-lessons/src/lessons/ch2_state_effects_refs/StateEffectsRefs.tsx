// =====================================
// STATE, EFFECTS, REFS AND THE RULES OF HOOKS
// =====================================

// WHAT YOU WILL LEARN
// - How state really works (snapshots and batching)
// - When you need an effect, and when not
// - Cleanup, refs and the rules of hooks
//
// WHAT IS IT?
// A hook is a function that starts with "use" and connects your component to React.
// useState    a value that React remembers. Changing it renders the component again.
// useEffect   connect with something OUTSIDE React: timer, browser API, connection.
// useRef      a value that React remembers, but changing it does NOT render again.
//
// THE RULES OF HOOKS
// 1. Call hooks only at the top level. Not in if, loops or after a return.
// 2. Call them only in components or in other hooks.
// Why? React does not know the names of your hooks. It only counts: first, second, third. If one is
// skipped, all others get the wrong value.
//
// HOW IT WORKS
// state changes -> React calls your component -> compares -> changes the DOM -> runs the effects
// In every render, state is a SNAPSHOT. It does not change in the middle of a render or a handler.
//
// WHY IT MATTERS
// Most React bugs are a wrong effect: an endless loop, a missing cleanup or an old value.

import { useEffect, useRef, useState } from "react";

// =====================================
// 1. STATE IS A SNAPSHOT
// =====================================

function Snapshot() {
  const [count, setCount] = useState(0);

  function addThreeWrong() {
    setCount(count + 1); // count is 0 in all three lines
    setCount(count + 1);
    setCount(count + 1);
  }

  function addThree() {
    setCount((old) => old + 1); // React gives you the newest value
    setCount((old) => old + 1);
    setCount((old) => old + 1);
  }

  return (
    <section className="demo">
      <h2>State: {count}</h2>
      <button onClick={addThreeWrong}>+3 (wrong, adds 1)</button>
      <button onClick={addThree}>+3 (right)</button>
    </section>
  );
}

// =====================================
// 2. AN EFFECT WITH CLEANUP
// =====================================

function Clock() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((old) => old + 1), 1000);
    return () => clearInterval(timer); // before the next effect, and when the component goes away
  }, [running]); // run again only when running changes

  return (
    <section className="demo">
      <h2>Effect: {seconds} seconds</h2>
      <button onClick={() => setRunning(!running)}>{running ? "Stop" : "Start"}</button>
    </section>
  );
}
// In development, StrictMode runs every effect two times: start, cleanup, start.
// If something is wrong then, your cleanup is missing. In production it runs one time.

// =====================================
// 3. LOAD DATA AND IGNORE OLD ANSWERS
// =====================================

const cities: Record<string, string> = { Kenya: "Nairobi", Japan: "Tokyo", Egypt: "Cairo" };

function loadCapital(country: string): Promise<string> {
  return new Promise((resolve) => setTimeout(() => resolve(cities[country]), 500));
}

function Capital() {
  const [country, setCountry] = useState("Kenya");
  const [answer, setAnswer] = useState<{ country: string; city: string } | null>(null);

  useEffect(() => {
    let ignore = false;
    loadCapital(country).then((city) => {
      if (!ignore) setAnswer({ country, city }); // a race condition is not possible (JavaScript ch25)
    });
    return () => {
      ignore = true;
    };
  }, [country]);

  // no extra "loading" state: we can calculate it
  const loading = answer?.country !== country;

  return (
    <section className="demo">
      <h2>Load data</h2>
      <label>
        Country{" "}
        <select value={country} onChange={(event) => setCountry(event.target.value)}>
          {Object.keys(cities).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <p role="status">{loading ? "Loading..." : answer?.city}</p>
    </section>
  );
}
// In a real app use a library for server data (ch10). It adds cache, errors and retries.

// =====================================
// 4. REFS
// =====================================

function FocusExample() {
  const input = useRef<HTMLInputElement>(null);
  return (
    <section className="demo">
      <h2>Ref</h2>
      <label>
        Search <input ref={input} />
      </label>
      <button onClick={() => input.current?.focus()}>Go to the input</button>
    </section>
  );
}

// =====================================
// 5. YOU MIGHT NOT NEED AN EFFECT
// =====================================

// Wrong:  const [fullName, setFullName] = useState("");
//         useEffect(() => setFullName(first + " " + last), [first, last]);
// Right:  const fullName = first + " " + last;
//
// - Can I calculate it from props or state?      calculate it in the render
// - Does it happen because the user clicked?     put it in the event handler
// - Reset the state when an id changes?          give the component key={id} (ch5)
// - Connect with something outside of React?     yes, this is an effect

function StateEffectsRefs() {
  return (
    <>
      <Snapshot />
      <Clock />
      <Capital />
      <FocusExample />
    </>
  );
}

export default StateEffectsRefs;

// =====================================
// EXPECTED RESULT
// =====================================

// - "wrong" adds 1, "right" adds 3.
// - The seconds start and stop. If you leave the lesson, the timer stops too (cleanup).
// - Change the country two times quickly: only the last city appears.
// - The button puts the cursor in the search input.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Endless loop: an effect changes state, and that state (or a new object) is in its dependencies.
// - Removing a dependency to make ESLint quiet. The effect then sees old values (stale closure).
// - state.items.push(x); setItems(state.items). It is the same array, so React does nothing.
// - Reading ref.current while rendering. Use refs in handlers and effects.
// - Debugging: put console.log in the effect AND in its cleanup, and read the order.

// =====================================
// EXERCISES
// =====================================

// 1. Remove the cleanup of the clock and watch the seconds in development.
// 2. Save the seconds in localStorage. Is this an effect or an event?
// 3. Show the width of the window. You need an event listener with a cleanup.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can explain why "+3 (wrong)" adds only 1
// [ ] Every effect that starts something also stops it
// [ ] I first ask if I need an effect at all
