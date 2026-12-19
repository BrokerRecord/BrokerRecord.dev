import Link from "next/link";
export default function NotFound() {
  return (
    <main className="w notfound">
      <p className="mono muted">Error 404 · page not found</p>
      <h1>404</h1>
      <Link className="btn btn-primary" href="/">cd ~</Link>
    </main>
  );
}
