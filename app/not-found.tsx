import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>We lost that title.</h1>
      <p>The movie you requested is not in our catalog.</p>
      <Link href="/" className="btn btn--primary">
        Return Home
      </Link>
    </div>
  );
}
