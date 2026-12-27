// =====================================
// CUSTOM HOOKS
// =====================================

// WHAT YOU WILL LEARN
// - How to move logic out of a component
// - What is shared and what is not
// - How to design a good hook
//
// WHAT IS IT?
// A custom hook is a function that starts with "use" and calls other hooks. Read the three small
// files in this folder: useDebouncedValue.ts, useLocalStorage.ts and useOnline.ts.
//
// HOW IT WORKS
// A hook shares LOGIC, not state. If two components call useLocalStorage, each has its own state.
// To share state, lift it up, or use context or a store (ch8).
//
// WHY IT MATTERS
// The component says WHAT it shows, the hook knows HOW. Both are shorter, and you can test the hook
// alone.

import { useState } from "react";
import { useDebouncedValue } from "./useDebouncedValue";
import { useLocalStorage } from "./useLocalStorage";
import { useOnline } from "./useOnline";

const players = ["Ali", "Ahmed", "Omar", "Salman", "Yusuf"];

function CustomHooks() {
  const [search, setSearch] = useState("");
  const debounced = useDebouncedValue(search, 400);
  const [favorite, setFavorite] = useLocalStorage("react-lessons:favorite", "Ali");
  const online = useOnline();

  const found = players.filter((name) => name.toLowerCase().includes(debounced.toLowerCase()));

  return (
    <>
      <section className="demo">
        <h2>useDebouncedValue</h2>
        <label>
          Search <input value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <p>
          You type: "{search}". We search for: "{debounced}"
        </p>
        <ul>
          {found.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className="demo">
        <h2>useLocalStorage</h2>
        <label>
          Favorite player{" "}
          <select value={favorite} onChange={(event) => setFavorite(event.target.value)}>
            {players.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <p>Reload the page. The choice is still there.</p>
      </section>

      <section className="demo">
        <h2>useOnline</h2>
        <p role="status">You are {online ? "online" : "offline"}</p>
      </section>
    </>
  );
}

export default CustomHooks;

// =====================================
// HOW TO DESIGN A HOOK
// =====================================

// - Name it after the goal: useOnline, not useEffectListener.
// - Return one value, or [value, setter], or an object when there are three or more.
// - Clean up inside the hook. The component should not think about it.
// - useMount and useUpdateEffect are not good hooks. They hide the dependencies.
// - A function without any hook inside is a normal function. Do not call it use...

// =====================================
// EXPECTED RESULT
// =====================================

// - The debounced text changes only after you stop typing.
// - The favorite is still there after a reload.
// - DevTools > Network > Offline changes the last text to "offline".

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Thinking two components share the state of the hook. They do not.
// - Returning a new object or function in every render, and using it as a dependency somewhere.
// - One hook that does everything: useApp().
// - Debugging: useDebugValue(value) shows a value next to the hook in React Developer Tools.

// =====================================
// EXERCISES
// =====================================

// 1. Write useToggle(start) that returns [value, toggle].
// 2. Write useWindowWidth with useSyncExternalStore.
// 3. Open the page in two tabs. Change the favorite in one. Why does the other not change? Improve
//    the hook with the "storage" event.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can move logic into a hook
// [ ] I know that hooks share logic, not state
// [ ] My hook cleans up after itself
