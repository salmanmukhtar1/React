import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export interface Player {
  id: number;
  name: string;
  goals: number;
}

// a fake API, so the lesson works without internet
let shouldFail = false;
export const failNextRequest = () => {
  shouldFail = true;
};

async function fetchPlayersFromApi(): Promise<Player[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (shouldFail) {
    shouldFail = false;
    throw new Error("The server is busy");
  }
  return [
    { id: 1, name: "Ali", goals: 3 },
    { id: 2, name: "Omar", goals: 9 },
    { id: 3, name: "Salman", goals: 7 },
  ];
}

// NORMALIZATION: { ids: [1, 2], entities: { 1: {...}, 2: {...} } }
// Every player is saved one time, and you find it by id without a loop.
const adapter = createEntityAdapter<Player>({
  sortComparer: (a, b) => b.goals - a.goals,
});

// A THUNK does async work and sends three actions: pending, then fulfilled or rejected
export const loadPlayers = createAsyncThunk("players/load", fetchPlayersFromApi, {
  // do not start a second time while the first one is running
  condition: (_, { getState }) => (getState() as RootState).players.status !== "loading",
});

const playersSlice = createSlice({
  name: "players",
  initialState: adapter.getInitialState({
    status: "idle" as "idle" | "loading" | "failed",
    error: "",
  }),
  reducers: {
    goalScored(state, action: PayloadAction<number>) {
      // This looks like a mutation, but Immer creates a new state for you
      const player = state.entities[action.payload];
      if (player) adapter.updateOne(state, { id: player.id, changes: { goals: player.goals + 1 } });
    },
    playerRemoved: adapter.removeOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPlayers.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(loadPlayers.fulfilled, (state, action) => {
        state.status = "idle";
        adapter.setAll(state, action.payload);
      })
      .addCase(loadPlayers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const { goalScored, playerRemoved } = playersSlice.actions;
export default playersSlice.reducer;

// SELECTORS: components do not need to know the shape of the state
export const { selectAll: selectPlayers, selectById: selectPlayerById } = adapter.getSelectors(
  (state: RootState) => state.players
);

// createSelector calculates again only when the players change
export const selectTotalGoals = createSelector([selectPlayers], (players) =>
  players.reduce((sum, player) => sum + player.goals, 0)
);
