export const revalidate = 10; // seconds

// ISR: after 10 seconds the next visitor still gets the old page, and a new one is created behind it
export default function IsrPage() {
  return (
    <>
      <h1>Static with an update (ISR)</h1>
      <p>Created at: {new Date().toISOString()}</p>
    </>
  );
}
