import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap page-hero pb-16">
      <p className="eyebrow">Not found</p>
      <h1 className="serif mt-2 text-4xl md:text-5xl">That page is not in the calculator.</h1>
      <p className="mt-3 max-w-xl text-muted">
        Try the room-size guides, a model page, or the main CADR calculator.
      </p>
      <Link href="/" className="btn btn-primary mt-6">
        Back to the calculator
      </Link>
    </main>
  );
}
