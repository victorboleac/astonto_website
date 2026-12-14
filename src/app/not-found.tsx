import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page section">
      <h1 className="h1">This page does not exist</h1>
      <p className="lead mt-5">
        Go to the <Link href="/" className="link">homepage</Link>, or straight to the page for{" "}
        <Link href="/construction-recruitment" className="link">construction recruitment agencies</Link> or{" "}
        <Link href="/accountants" className="link">accounting and bookkeeping firms</Link>.
      </p>
    </div>
  );
}
