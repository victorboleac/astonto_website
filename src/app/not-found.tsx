import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page section">
      <h1 className="h1">This page does not exist</h1>
      <p className="lead mt-5">
        Go to the <Link href="/" className="link">homepage</Link> to see what Astonto does.
      </p>
    </div>
  );
}
