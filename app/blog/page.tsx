import Link from "next/link";
import AsideFilter from "../components/shared/AsideFilter";
import { getAllPosts } from "../lib/devto";
import { DevToArticle } from "../types/devto";
import SearchBar from "../components/shared/SearchBar";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Blog",
  description: "DEVLIX Blog Page",
};

async function Page({
  searchParams,
}: {
  searchParams: {
    page?: string;
    top?: string;
    state?: string;
    tag?: string | string[];
    q?: string;
  };
}) {
  const perPage = 10;
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page || "1"));
  const top = Number(sp.top ?? "30");
  const q = sp.q;

  const tag =
    typeof sp.tag === "string"
      ? sp.tag
      : Array.isArray(sp.tag)
        ? sp.tag.join(", ")
        : undefined;

  const posts = await getAllPosts(top, page, perPage, sp.state, tag);
  const visiblePosts = q
    ? posts.filter((p: DevToArticle) =>
        p.title.toLowerCase().includes(q.toLowerCase()),
      )
    : posts;

  function makeHref(nextPage: number) {
    const params = new URLSearchParams();

    for (const [k, v] of Object.entries(sp)) {
      if (typeof v === "string") params.set(k, v);
    }

    params.set("page", String(nextPage));

    return `/blog?${params.toString()}`;
  }

  return (
    <>
      <div className="min-h-screen max-w-7xl mx-auto px-4 mt-30 mb-10">
        {/* <hr className="mb-5 border-2 border-zinc-500" /> */}
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
          <AsideFilter />
          <main className="flex flex-col gap-4">
            <SearchBar />
            {visiblePosts.map((post: DevToArticle) => (
              <div key={post.id} className="post flex flex-col items-center">
                <div className="flex flex-col max-w-xs md:max-w-md lg:max-w-xl w-full gap-2 bg-white/50 dark:bg-black/50 shadow-lg shadow-zinc-300 dark:shadow-zinc-700 p-2 rounded-2xl">
                  {post.cover_image && (
                    <div className="relative w-full aspect-20/9 rounded-2xl">
                      <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-col items-start gap-2">
                    <div className="flex gap-2">
                      <div className="overflow-hidden">
                        <Link href={`/authors/${post.user.user_id}`}>
                          <Image
                            src={post.user.profile_image}
                            alt={post.user.name}
                            width={40}
                            height={40}
                            className="rounded-full"
                          />
                        </Link>
                      </div>
                      <div className="flex flex-col">
                        <Link href={`/authors/${post.user.user_id}`}>
                          {post.user.name}
                        </Link>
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

            <div className="flex items-center justify-center gap-3 mt-8">
              <Link
                href={makeHref(page - 1)}
                className={`px-4 py-2 rounded-2xl border ${page <= 1 ? "pointer-events-none opacity-40" : ""}`}
              >
                Prev
              </Link>

              <span className="text-sm text-zinc-500">Page {page}</span>

              <Link
                href={makeHref(page + 1)}
                className={`px-4 py-2 rounded-2xl border ${visiblePosts.length < perPage ? "pointer-events-none opacity-40" : ""}`}
              >
                Next
              </Link>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default Page;
