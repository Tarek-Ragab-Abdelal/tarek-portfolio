import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-bg px-5">
      <div className="text-center">
        <p className="font-mono text-xs text-muted">404 · no signal on this route</p>
        <h1 className="mt-4 text-3xl font-medium tracking-[-0.02em] text-ink">Page not found</h1>
        <p className="mt-3 text-[15px] text-soft">The page you requested does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center rounded-[10px] bg-accent px-5 text-sm font-medium text-bg transition-[filter] hover:brightness-110"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
