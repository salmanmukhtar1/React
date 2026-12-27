import { connection } from "next/server";

export default async function DynamicPage() {
  await connection(); // wait for a real request: this page is never created during the build
  return (
    <>
      <h1>Dynamic (SSR)</h1>
      <p>Created at: {new Date().toISOString()}</p>
    </>
  );
}
