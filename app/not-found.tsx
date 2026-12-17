import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap">
        <h1>This page isn’t here</h1>
        <p>The link may be old. Everything starts from the home page.</p>
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
      </div>
    </section>
  );
}
