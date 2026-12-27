// =====================================
// REDUX TOOLKIT
// =====================================

// WHAT YOU WILL LEARN
// - Store, slice, action, selector and thunk
// - Normalized data with createEntityAdapter
// - Persistence and rehydration
//
// WHAT IS IT?
// Redux keeps shared state in one store. Redux Toolkit (RTK) is the official way to write it.
// You know the basics from visa-app-redux: configureStore, createSlice, PayloadAction. Here we add
// async work, normalization and saving. Read the files in this order:
// playersSlice.ts, settingsSlice.ts, store.ts, then this file.
//
// HOW IT WORKS
// component -- dispatch(goalScored(1)) --> reducer --> new state --> selector --> component renders
// 1. The component says what happened.
// 2. The reducer creates the new state. It is pure: no fetch, no random numbers.
// 3. Every useAppSelector runs. Only components with a different result render again.
//
// WHY IT MATTERS
// All changes go through one door. In Redux DevTools you see every action and can go back in time.

import { useState } from "react";
import { Provider } from "react-redux";
import { failNextRequest, goalScored, loadPlayers, playerRemoved, selectPlayerById, selectPlayers, selectTotalGoals } from "./playersSlice";
import { goalsToggled } from "./settingsSlice";
import { createStore, useAppDispatch, useAppSelector } from "./store";

// This component reads only one player. A goal of Omar does not render Ali.
function PlayerRow({ id }: { id: number }) {
  const dispatch = useAppDispatch();
  const player = useAppSelector((state) => selectPlayerById(state, id));
  const showGoals = useAppSelector((state) => state.settings.showGoals);
  if (!player) return null;

  return (
    <li>
      {player.name} {showGoals && `(${player.goals})`}
      <button onClick={() => dispatch(goalScored(id))} aria-label={`Goal for ${player.name}`}>
        Goal
      </button>
      <button onClick={() => dispatch(playerRemoved(id))} aria-label={`Remove ${player.name}`}>
        Remove
      </button>
    </li>
  );
}

function Team() {
  const dispatch = useAppDispatch();
  const players = useAppSelector(selectPlayers);
  const total = useAppSelector(selectTotalGoals);
  const { status, error } = useAppSelector((state) => state.players);

  return (
    <section className="demo">
      <h2>Team: {total} goals</h2>
      <button onClick={() => dispatch(loadPlayers())} disabled={status === "loading"}>
        {status === "loading" ? "Loading..." : "Load the players"}
      </button>
      <button
        onClick={() => {
          failNextRequest();
          dispatch(loadPlayers());
        }}
      >
        Load with an error
      </button>
      <button onClick={() => dispatch(goalsToggled())}>Show or hide goals (saved)</button>
      {status === "failed" && <p role="alert">{error}</p>}
      <ul>
        {players.map((player) => (
          <PlayerRow key={player.id} id={player.id} />
        ))}
      </ul>
    </section>
  );
}

function ReduxLesson() {
  // A real app creates one store in its own file. Here the lesson creates it when you open it.
  const [store] = useState(createStore);
  return (
    <Provider store={store}>
      <Team />
    </Provider>
  );
}

export default ReduxLesson;

// =====================================
// WHY NORMALIZE?
// =====================================

// Not normalized: every post has a full copy of its author. The author changes the name, and you must
// find all copies. Normalized: the post has authorId, and the author is saved one time.

// =====================================
// EXPECTED RESULT
// =====================================

// - Load the players shows "Team: 19 goals". A goal for Ali makes it 20.
// - Load with an error shows "The server is busy".
// - Hide the goals and reload the page: they are still hidden. The players are not saved.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - useAppSelector((state) => state.players.filter(...)). A new array every time, so it always renders.
//   Use createSelector.
// - In a reducer: change the state OR return a new one, never both.
// - Things that are not plain data in the store: Date, Map, functions, promises.
// - Saving the complete store in localStorage. After an update, old data has a wrong shape.
// - Tokens in localStorage (JavaScript ch51).
// - Debugging: Redux DevTools > choose an action > Diff.

// =====================================
// EXERCISES
// =====================================

// 1. Add an action playerAdded with adapter.addOne.
// 2. Write a selector for players with more than 5 goals.
// 3. Hide the goals, reload the page. Then find the saved value in the Application panel.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can draw the way from dispatch to render
// [ ] I can write a thunk with loading and error
// [ ] I can explain normalization
// [ ] I save only what the client owns
