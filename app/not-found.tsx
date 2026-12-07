import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-extrabold text-warm-gold">404</h1>
      <p className="mt-4 text-off-white/75">Page not found.</p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-warm-gold px-6 py-3 font-semibold text-obsidian"
      >
        Go Home
      </Link>
    </main>
  );
}