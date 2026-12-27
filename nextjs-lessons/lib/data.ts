import "server-only"; // the build fails if a Client Component imports this file
import { cache } from "react";

export interface Player {
  id: string;
  name: string;
  team: string;
  goals: number;
}

const players: Player[] = [
  { id: "1", name: "Ali", team: "Town", goals: 3 },
  { id: "2", name: "Omar", team: "City", goals: 9 },
  { id: "3", name: "Salman", team: "Town", goals: 7 },
];

// Here a real app asks the database. No API is needed, because this code runs only on the server.
export async function getPlayers(team?: string): Promise<Player[]> {
  await new Promise((resolve) => setTimeout(resolve, 700)); // slow on purpose, to see loading.tsx
  return team ? players.filter((player) => player.team === team) : players;
}

// cache() from React: if two components ask in the SAME request, the work is done one time
export const getPlayer = cache(async (id: string): Promise<Player | undefined> => {
  return players.find((player) => player.id === id);
});
