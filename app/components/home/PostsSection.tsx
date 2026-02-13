/* eslint-disable @next/next/no-img-element */
"use client";

import { DevToArticle } from "@/app/types/devto";
import Link from "next/link";
import SelectMenu from "../shared/SelectMenu";
import { useMemo, useState } from "react";

function PostsSection({
  latestHomePosts,
  topHomePosts,
}: {
  latestHomePosts: DevToArticle[];
  topHomePosts: DevToArticle[];
}) {
  const [sort, setSort] = useState<"Latest" | "Top">("Top");

  const posts = useMemo(() => {
    return sort === "Top" ? topHomePosts : latestHomePosts;
  }, [sort, topHomePosts, latestHomePosts]);

  return (
    <>
      <section className="all-blog-post px-10 pt-5 mt-10 lg:mt-0 lg:px-30 lg:py-15 mb-20">
        <div className="flex justify-between mb-4">
          <h3 className="">All Blog Posts</h3>
          <div className="flex items-center gap-2">
            <p>Sort By:</p>
            <SelectMenu sort={sort} setSort={setSort} />
          </div>
        </div>
        <hr />
        <div className="w-full mt-5 columns-1 md:columns-2 lg:columns-3 gap-5">
          {posts.map((article: DevToArticle) => (
            <div className="article mb-5 break-inside-avoid" key={article.id}>
              <div
                className="flex items-end justify-between rounded-2xl p-4 bg-white/70 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-white/10
 shadow-sm dark:hover:shadow-zinc-900 hover:shadow-xl duration-300"
              >
                <div className="flex flex-col gap-4 items-center w-full">
                  <div className="w-full ">
                    {article?.cover_image && (
                      <img
                        src={article?.cover_image}
                        alt={article.title}
                        className="w-full rounded-xl"
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center gap-2">
                      <div className="w-10 bg-zinc-100 dark:bg-white/5 ring-zinc-200 dark:ring-white/10 rounded-full">
                        <Link href={`/authors/${article.user.user_id}`}>
                          <img
                            className="rounded-full"
                            src={article.user.profile_image}
                            alt={article.user.name}
                          />
                        </Link>
                      </div>
                      <Link
                        href={`/authors/${article.user.user_id}`}
                        className="text-sm text-zinc-900 dark:text-zinc-100"
                      >
                        {article.user.name}
                      </Link>
                      <span className="text-xs text-zinc-500">
                        {article.readable_publish_date}
                      </span>
                    </div>
                    <div className="w-full">
                      <Link href={`/blog/${article.id}`}>
                        <h4 className="hover:text-indigo-500 duration-300">{article.title}</h4>
                      </Link>
                      <p className="text-sm text-gray-400">
                        {article.description}
                      </p>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex gap-2 mt-2">
                          {article.tag_list.slice(0, 3).map((tag, index) => (
                            <p className="text-sm text-zinc-500" key={index}>
                              #{tag}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center">
          <Link href="/blog" className="sec-button text-center mt-5">
            View More
          </Link>
        </div>
      </section>
    </>
  );
}

export default PostsSection;
