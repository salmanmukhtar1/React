import Button from "../../shared/ui/Button";
import { getPoints } from "./teams.model";
import { useTeams } from "./useTeams";

// only UI: what does every state look like?
function TeamTable() {
  const { state, load } = useTeams();

  return (
    <div>
      <Button onClick={() => load()}>Load the teams</Button>
      <Button onClick={() => load(true)}>Load with an error</Button>
      {state.status === "loading" && <p role="status">Loading...</p>}
      {state.status === "error" && <p role="alert">{state.message}</p>}
      {state.status === "ready" && (
        <table border={1}>
          <caption>Table</caption>
          <thead>
            <tr>
              <th scope="col">Team</th>
              <th scope="col">Points</th>
            </tr>
          </thead>
          <tbody>
            {state.teams.map((team) => (
              <tr key={team.id}>
                <td>{team.name}</td>
                <td>{getPoints(team)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TeamTable;
