import { createSlice } from "@reduxjs/toolkit";

const settingsSlice = createSlice({
  name: "settings",
  initialState: { showGoals: true },
  reducers: {
    goalsToggled(state) {
      state.showGoals = !state.showGoals;
    },
  },
});

export const { goalsToggled } = settingsSlice.actions;
export default settingsSlice.reducer;
