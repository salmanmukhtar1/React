import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import playersReducer from "./playersSlice";
import settingsReducer from "./settingsSlice";

const STORAGE_KEY = "react-lessons:settings:v1"; // v1: change it when the shape changes

const rootReducer = combineReducers({
  players: playersReducer,
  settings: settingsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// REHYDRATION: read the saved part when the app starts. Never trust it: it can be old or broken.
function loadSettings(): RootState["settings"] | undefined {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (typeof saved === "object" && saved && "showGoals" in saved && typeof saved.showGoals === "boolean") {
      return { showGoals: saved.showGoals };
    }
  } catch {
    // use the default
  }
  return undefined;
}

export function createStore() {
  const settings = loadSettings();
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: settings && { settings },
  });

  // PERSISTENCE: save only the settings. The players belong to the server.
  let last = store.getState().settings;
  store.subscribe(() => {
    const { settings } = store.getState();
    if (settings === last) return; // immutable state: === is enough to see a change
    last = settings;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  });

  return store;
}

export type AppDispatch = ReturnType<typeof createStore>["dispatch"];

// typed hooks: use them everywhere instead of useDispatch and useSelector
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
