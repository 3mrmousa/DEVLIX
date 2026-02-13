import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 mt-5">
      <div className="max-w-md w-full text-center rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-black/50 backdrop-blur shadow-lg p-8">
        <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
          404
        </p>

        <h2 className="font-bold mt-2 mb-4">Page Not Found</h2>

        <p className="text-zinc-600 dark:text-zinc-300 mb-6 leading-6">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>

        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Go Home
          </Link>

          <Link
            href="/blog"
            className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            Browse Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
