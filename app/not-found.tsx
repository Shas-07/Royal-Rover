import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-deep-black px-4 text-center">
      <h1 className="font-display text-6xl font-extrabold text-royal-gold">404</h1>
      <p className="mt-4 text-white/50">Page not found</p>
      <Link href="/" className="mt-8 rounded-full bg-royal-purple px-6 py-3 text-sm font-semibold text-white">
        Back Home
      </Link>
    </div>
  );
}
