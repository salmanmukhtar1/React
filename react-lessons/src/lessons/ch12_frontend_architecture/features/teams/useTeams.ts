import { useState } from "react";
import { getUserMessage } from "../../shared/errors";
import { fetchTeams } from "./teams.api";
import { sortByPoints } from "./teams.model";
import type { Team } from "./teams.model";

type State = { status: "idle" } | { status: "loading" } | { status: "error"; message: string } | { status: "ready"; teams: Team[] };

// connects the API and the model with React
export function useTeams() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function load(shouldFail = false) {
    setState({ status: "loading" });
    try {
      setState({ status: "ready", teams: sortByPoints(await fetchTeams(shouldFail)) });
    } catch (error) {
      setState({ status: "error", message: getUserMessage(error) });
    }
  }

  return { state, load };
}
