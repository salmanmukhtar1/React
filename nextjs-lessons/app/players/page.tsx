import type { Metadata } from "next";
import Link from "next/link";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = { title: "Players" };

// =====================================
// DATA FETCHING IN A SERVER COMPONENT
// =====================================

// The component is async and waits for the data. No useEffect, no loading state in the component, and the
// user never sees the code of getPlayers.
// searchParams (?team=Town) is only known when somebody asks for the page, so this page is dynamic (SSR).

export default async function PlayersPage({ searchParams }: { searchParams: Promise<{ team?: string | string[] }> }) {
  const { team } = await searchParams;
  if (team === "broken") throw new Error("Example error"); // goes to error.tsx

  const players = await getPlayers(typeof team === "string" ? team : undefined);

  return (
    <>
      <h1>Players</h1>
      <ul>
        {players.map((player) => (
          <li key={player.id}>
            <Link href={`/players/${player.id}`}>{player.name}</Link>
          </li>
        ))}
      </ul>
      {players.length === 0 && <p>No players in this team.</p>}
      <p>
        <Link href="/players/99">A player that does not exist</Link>
      </p>
    </>
  );
}

// WATERFALLS
// Slow:   const a = await getA(); const b = await getB();
// Fast:   const [a, b] = await Promise.all([getA(), getB()]);
// Best for one slow part: put it in its own component with its own <Suspense>.
