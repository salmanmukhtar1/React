// SSG: this function runs one time, in npm run build
export default function StaticPage() {
  return (
    <>
      <h1>Static (SSG)</h1>
      <p>Created at: {new Date().toISOString()}</p>
    </>
  );
}
