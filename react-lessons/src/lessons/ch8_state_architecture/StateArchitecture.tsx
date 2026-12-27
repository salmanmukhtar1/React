// =====================================
// STATE ARCHITECTURE
// =====================================

// WHAT YOU WILL LEARN
// - The different kinds of state
// - Where every piece of state should live
// - Context or Redux? Client state or server state?
//
// WHAT IS IT?
// State architecture is one question, asked again and again: WHO owns this data?
//
// THE KINDS OF STATE
// Local UI      is the menu open?                        useState in the component
// Shared UI     the chosen filter of two components      lift it to the closest parent
// Global        theme, user, cart                        context or a store
// Server        players from the API                     RTK Query or TanStack Query
// URL           page, search, filter                     the address (JavaScript ch39)
// Form          text while typing                        the form (uncontrolled) or useState
//
// HOW IT WORKS: COLOCATION
// Put state as CLOSE as possible to where it is used. Move it up only when a second component needs it.
// Move it back down when only one component uses it. State at the top renders everything below.
//
// SERVER STATE IS DIFFERENT
// Client state is yours. Server state is a COPY of data that others can change too. It can be old.
// So it needs other things: cache, loading, errors, reload. Do not put it by hand in useState or Redux.
//
// CONTEXT OR REDUX TOOLKIT?
// Context         a way to pass a value. No tools, all readers render again.
//                 Good for values that change rarely.
// Redux Toolkit   a store with selectors (only the changed parts render), DevTools with history,
//                 middleware. Good for big client state that many parts change.
// Many apps need only: useState + context for theme and user + RTK Query for the server.
//
// WHY IT MATTERS
// If two places own the same data, one day they will not agree. One source of truth.

import { useState } from "react";

const players = [
  { id: 1, name: "Ali", team: "Town" },
  { id: 2, name: "Omar", team: "City" },
  { id: 3, name: "Salman", team: "Town" },
];

// =====================================
// 1. LOCAL STATE STAYS DOWN
// =====================================

function Details({ text }: { text: string }) {
  const [open, setOpen] = useState(false); // nobody else needs this
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
      </button>
      {open && <span> {text}</span>}
    </>
  );
}

// =====================================
// 2. LIFTED STATE
// =====================================

// Filter and List both need the team, so the parent owns it
function Filter({ team, onChange }: { team: string; onChange: (team: string) => void }) {
  return (
    <label>
      Team{" "}
      <select value={team} onChange={(event) => onChange(event.target.value)}>
        <option>All</option>
        <option>Town</option>
        <option>City</option>
      </select>
    </label>
  );
}

function List({ team, selectedId, onSelect }: { team: string; selectedId: number | null; onSelect: (id: number) => void }) {
  const visible = players.filter((player) => team === "All" || player.team === team);
  return (
    <ul>
      {visible.map((player) => (
        <li key={player.id}>
          <button aria-pressed={player.id === selectedId} onClick={() => onSelect(player.id)}>
            {player.name}
          </button>
          <Details text={`Plays for ${player.team}`} />
        </li>
      ))}
    </ul>
  );
}

function StateArchitecture() {
  const [team, setTeam] = useState("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // 3. DERIVED STATE
  // Save the smallest thing (the id) and calculate the rest. With a copy of the player in the state
  // you would see old data after a change.
  const selected = players.find((player) => player.id === selectedId);

  return (
    <section className="demo">
      <h2>Lifted, local and derived state</h2>
      <Filter team={team} onChange={setTeam} />
      <List team={team} selectedId={selectedId} onSelect={setSelectedId} />
      <p role="status">Selected: {selected ? `${selected.name} (${selected.team})` : "nobody"}</p>
    </section>
  );
}

export default StateArchitecture;

// =====================================
// EXPECTED RESULT
// =====================================

// - Choose a player, then another team filter. The selected player is still shown, because this state
//   lives in the parent.
// - Every "details" part opens alone, because that state is local.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Copying props into state: useState(props.name). It does not follow new props.
// - isLoading, isError and isSuccess as three booleans. Use one status (TypeScript narrowing).
// - Everything in Redux, also "is this dropdown open".
// - An effect that keeps two states equal. Remove one of them.
// - Debugging: ask "which component owns this?" If you find two answers, you have found the bug.

// =====================================
// EXERCISES
// =====================================

// 1. Move the team filter to the URL, so you can share the link.
// 2. List all state of your visa-app-redux project and write its kind next to it.
// 3. Move "open" from Details up to List. What becomes worse?

// =====================================
// CHECKLIST
// =====================================

// [ ] I can name the kinds of state
// [ ] I keep state close to where it is used
// [ ] I calculate what I can, and save only the rest
