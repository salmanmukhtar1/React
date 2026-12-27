// =====================================
// RENDERING, RECONCILIATION AND COMPONENT IDENTITY
// =====================================

// WHAT YOU WILL LEARN
// - What "render" means
// - How React decides to keep or to throw away state
// - What key really does
//
// WHAT IS IT?
// Render: React calls your component. Reconciliation: React compares the new result with the old one.
// Commit: React changes only the different parts of the real DOM.
// A render is not a DOM change. If nothing is different, the DOM is not touched.
//
// HOW IT WORKS
// A component renders when: its state changes, its parent renders, or its context changes.
// React compares by POSITION and TYPE:
// - same place, same type       -> keep the state, update the props
// - same place, different type  -> remove the old one with all its state, create a new one
// - in a list                   -> compare by key, not by position
//
// WHY IT MATTERS
// "Why is my input empty now?" and "Why is the old text still there?" are the same question.

import { useState } from "react";

// =====================================
// 1. THE SAME POSITION KEEPS THE STATE
// =====================================

function Score({ player }: { player: string }) {
  const [goals, setGoals] = useState(0);
  return (
    <p>
      {player}: {goals} goals <button onClick={() => setGoals(goals + 1)}>Goal!</button>
    </p>
  );
}

function SameOrNew() {
  const [player, setPlayer] = useState("Ali");
  return (
    <section className="demo">
      <h2>key gives a component its identity</h2>
      <button onClick={() => setPlayer(player === "Ali" ? "Omar" : "Ali")}>Change the player</button>
      <h3>Without key: Omar gets the goals of Ali</h3>
      <Score player={player} />
      <h3>With key: every player starts new</h3>
      <Score key={player} player={player} />
    </section>
  );
}

// =====================================
// 2. KEYS IN A LIST
// =====================================

const start = [
  { id: "a", name: "Ali" },
  { id: "b", name: "Omar" },
];

function Lists() {
  const [players, setPlayers] = useState(start);
  const addFirst = () => setPlayers([{ id: crypto.randomUUID(), name: "New player" }, ...players]);

  return (
    <section className="demo">
      <h2>Lists</h2>
      <p>Write a note for Ali in both lists. Then add a player at the top.</p>
      <button onClick={addFirst}>Add a player at the top</button>

      <h3>key = index (wrong): the notes stay in the first row</h3>
      <ul>
        {players.map((player, index) => (
          <li key={index}>
            {player.name} <input aria-label={`Note for ${player.name} (wrong list)`} />
          </li>
        ))}
      </ul>

      <h3>key = id (right): the notes move with the player</h3>
      <ul>
        {players.map((player) => (
          <li key={player.id}>
            {player.name} <input aria-label={`Note for ${player.name}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reconciliation() {
  return (
    <>
      <SameOrNew />
      <Lists />
    </>
  );
}

export default Reconciliation;

// =====================================
// EXPECTED RESULT
// =====================================

// - Without key: Omar has the goals of Ali. With key: Omar starts with 0 goals.
// - With the index as key, the note stays in the first row and now belongs to the wrong player.
//   With the id, it moves down together with Ali.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - key={Math.random()}. Everything is new in every render: slow, and all state is lost.
// - key={index} for a list that can be sorted, filtered or changed at the start. It is only fine for
//   a list that never changes.
// - {count && <List />} shows a 0 when count is 0. Write {count > 0 && <List />}.
// - Trying to stop every render. A render is usually very fast. Measure first (ch6).
// - Debugging: React Developer Tools > settings > "Highlight updates when components render".

// =====================================
// EXERCISES
// =====================================

// 1. Write a form that is empty again when you change the player, without an effect.
// 2. Add a button that sorts the list by name. Which list is wrong?
// 3. Explain in your own words: render, reconciliation, commit.

// =====================================
// CHECKLIST
// =====================================

// [ ] I know the three reasons for a render
// [ ] I can reset state with key
// [ ] I use a stable id as key
