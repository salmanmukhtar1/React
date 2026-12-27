import Link from "next/link";

// NESTED LAYOUT: only for /players and everything below. It is inside the root layout.
export default function PlayersLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <p>
        Filter: <Link href="/players">All</Link> | <Link href="/players?team=Town">Town</Link> |{" "}
        <Link href="/players?team=City">City</Link> | <Link href="/players?team=broken">Error</Link>
      </p>
      {children}
    </section>
  );
}
