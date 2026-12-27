import Link from "next/link";

// for every address that does not exist. The status is a real 404.
export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <Link href="/">Go to the start page</Link>
    </>
  );
}
