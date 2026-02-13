/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { DevToArticle } from "@/app/types/devto";
import { usePathname, useSearchParams } from "next/navigation";

export default function UserArticlesList({
  articles,
  perPage,
}: {
  articles: DevToArticle[];
  perPage: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page") ?? "1"));

  const makeHref = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(Math.max(1, nextPage)));
    return `${pathname}?${params.toString()}`;
  };

  const disablePrev = page <= 1;
  const disableNext = articles.length < perPage;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 md:px-30 w">
        {articles.map((post) => (
          <div key={post.id} className="post flex flex-col items-center">
            <div className="flex flex-col max-w-xs md:max-w-md lg:max-w-xl w-full gap-2 bg-white/50 dark:bg-black/50 shadow-lg shadow-zinc-300 dark:shadow-zinc-700 p-2 rounded-2xl">
              {post.cover_image && (
                <div className="rounded-2xl">
                  <img src={post.cover_image} alt={post.title} loading="lazy" />
                </div>
              )}

              <div className="flex flex-col items-start gap-2">
                <div className="flex gap-2">
                  <div className="w-10 h-10">
                    <img
                      src={post.user.profile_image}
                      alt={post.user.name}
                      className="rounded-full"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p>{post.user.name}</p>
                    <p className="text-zinc-500 text-xs">
                      {post.readable_publish_date}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.id}`}
                  className="max-w-2xl text-2xl hover:text-indigo-800 dark:hover:text-indigo-300 duration-300"
                >
                  {post.title}
                </Link>

                <div className="flex gap-2 flex-wrap">
                  {post.tag_list.map((tag) => (
                    <p
                      className="cursor-pointer hover:text-zinc-500 duration-500"
                      key={tag}
                    >
                      #{tag}
                    </p>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="hover:bg-zinc-500 cursor-pointer duration-500 rounded-xl p-1 font-light">
                    {post.public_reactions_count} reaction
                  </button>
                  <button className="hover:bg-zinc-500 cursor-pointer duration-500 rounded-xl p-1 font-light">
                    {post.comments_count} comments
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 mt-8">
        <Link
          prefetch={false}
          href={makeHref(page - 1)}
          className={`px-4 py-2 rounded-2xl border ${
            disablePrev ? "pointer-events-none opacity-40" : ""
          }`}
        >
          Prev
        </Link>

        <span className="text-sm text-zinc-500">Page {page}</span>

        <Link
          prefetch={false}
          href={makeHref(page + 1)}
          className={`px-4 py-2 rounded-2xl border ${
            disableNext ? "pointer-events-none opacity-40" : ""
          }`}
        >
          Next
        </Link>
      </div>
    </div>
  );
}
