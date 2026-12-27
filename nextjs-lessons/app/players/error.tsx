"use client"; // an error boundary must be a Client Component

// In production error.message is hidden for server errors, so secrets cannot leak. digest helps you to
// find the full error in the logs of the server.
export default function PlayersError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert">
      <h1>We could not load the players</h1>
      <p>Error code: {error.digest ?? "unknown"}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
