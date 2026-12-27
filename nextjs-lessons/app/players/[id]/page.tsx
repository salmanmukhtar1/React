import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPlayer } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

// SSG: these pages are created during the build. Other ids are created on the first visit.
export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

// metadata that depends on the data. getPlayer uses cache(), so the work is not done two times.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const player = await getPlayer((await params).id);
  if (!player) return { title: "Player not found" };
  return {
    title: player.name,
    description: `${player.name} plays for ${player.team}`,
    alternates: { canonical: `/players/${player.id}` },
  };
}

export default async function PlayerPage({ params }: Props) {
  const player = await getPlayer((await params).id);
  if (!player) notFound(); // shows not-found.tsx

  return (
    <article>
      <h1>{player.name}</h1>
      <p>
        {player.team}, {player.goals} goals
      </p>
    </article>
  );
}
