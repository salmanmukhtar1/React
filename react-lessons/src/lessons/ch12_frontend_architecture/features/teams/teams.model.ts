// The rules of the business. No React, no fetch, so it is very easy to test.
export interface Team {
  id: number;
  name: string;
  wins: number;
  draws: number;
}

export function getPoints(team: Team): number {
  return team.wins * 3 + team.draws;
}

export function sortByPoints(teams: Team[]): Team[] {
  return teams.toSorted((a, b) => getPoints(b) - getPoints(a));
}
