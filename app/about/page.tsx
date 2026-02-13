import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "DEVLIX About Page"
}

export default function AboutPage() {
  return (
    <section className="min-h-screen max-w-5xl mx-auto px-5 mt-30 mb-20">
      <div className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-black/50 backdrop-blur shadow-lg">
        <div className="p-6 sm:p-10 border-b border-zinc-200/60 dark:border-zinc-800/60">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            About
          </p>
          <h2 className="font-bold mt-2">
            About This Blog
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 mt-4 leading-7 max-w-2xl">
            A developer-focused blog built to explore and share technical
            articles from the community — with fast browsing, filters, and clean
            reading experience.
          </p>
        </div>

        <div className="p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-black/40 p-5">
                <h3 className="font-semibold mb-2">What powers it?</h3>
                <p className="text-zinc-700 dark:text-zinc-300 leading-7">
                  The content is powered by the{" "}
                  <span className="font-semibold">DEV.to Public API</span>,
                  which provides access to articles, authors, tags, and
                  discussions shared by developers worldwide.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-black/40 p-5">
                <h3 className="text-lg font-semibold mb-2">Why I built it</h3>
                <p className="text-zinc-700 dark:text-zinc-300 leading-7">
                  This project is built for learning and practice — focusing on
                  Next.js App Router, Server Components, URL-based filtering,
                  pagination, and performance-friendly UI.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Next.js (App Router)",
                  "Server Components",
                  "URL Filters",
                  "Pagination",
                  "DEV.to API",
                  "Tailwind CSS",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-sm px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-black/40 text-zinc-700 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-black/40 p-5">
                <h4 className="font-semibold mb-3">What you can do</h4>
                <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
                  <li className="flex gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      •
                    </span>
                    Browse top and fresh posts
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      •
                    </span>
                    Filter by tags and state
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      •
                    </span>
                    Read articles with a clean layout
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      •
                    </span>
                    Visit author profiles
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-black/40 p-5">
                <h4 className="font-semibold mb-2">Helpful links</h4>
                <div className="flex flex-col gap-2">
                  <Link
                    href="https://developers.forem.com/api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    DEV.to API Docs
                  </Link>
                  <Link
                    href="/blog"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Go to Blog
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
