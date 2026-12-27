import { HttpError } from "../../shared/errors";
import type { Team } from "./teams.model";

// What the backend sends. Its names stay in this file.
interface TeamDto {
  team_id: number;
  team_name: string;
  w: number;
  d: number;
}

// ADAPTER PATTERN: translate the shape of the backend into OUR shape
function toTeam(dto: TeamDto): Team {
  return { id: dto.team_id, name: dto.team_name, wins: dto.w, draws: dto.d };
}

export async function fetchTeams(shouldFail: boolean): Promise<Team[]> {
  await new Promise((resolve) => setTimeout(resolve, 400)); // a fake request
  if (shouldFail) throw new HttpError(503);
  const answer: TeamDto[] = [
    { team_id: 1, team_name: "Town", w: 5, d: 2 },
    { team_id: 2, team_name: "City", w: 6, d: 0 },
  ];
  return answer.map(toTeam);
}
