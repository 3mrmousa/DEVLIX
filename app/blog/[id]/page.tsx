import {
  getAllPosts,
  getPostComments,
  getPostsById,
  getPostsByUsername,
  getUserById,
} from "@/app/lib/devto";
import styles from "./article.module.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faComment } from "@fortawesome/free-solid-svg-icons";
import { DevToArticle } from "@/app/types/devto";
import CommentsSeaction from "@/app/components/commentsSeaction";
import Image from "next/image";

type PageProps = {
  params: Promise<{ id: string }>;
};

// export async function generateStaticParams() {
//   const posts = await getAllPosts(30, 1, 10, undefined, undefined)

//   return posts.map((p: DevToArticle) => ({id: String(p.id)}));
// }

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const article = await getPostsById(id);

  return {
    title: article.title,
    description: article.title,
  };
}

async function ArticleById({ params }: PageProps) {
  const { id } = await params;

  const article = await getPostsById(id);

  const [user, articleComments, userArticles] = await Promise.all([
    getUserById(article.user.user_id),
    getPostComments(id),
    getPostsByUsername(article.user.username),
  ]);

  const moreArticlesByUser = userArticles.slice(0, 4);

  console.log(moreArticlesByUser);

  return (
    <section
      className="
  px-2 sm:px-6 md:px-8 lg:px-10
  mt-20 lg:mt-30
  mb-12 lg:mb-15
  grid grid-cols-1 lg:grid-cols-3
  gap-6 lg:gap-10
"
    >
      <div
        className="
      h-fit
      lg:col-span-2
      rounded-2xl
      border border-zinc-200 dark:border-zinc-800
      bg-white/70 dark:bg-black/50
      backdrop-blur
      shadow-lg
      p-4 sm:p-6
      flex gap-6 lg:gap-10
      items-start
      w-full
    "
      >
        {/* Sticky reactions (desktop only) */}
        <div className="hidden sticky top-24 w-14 self-start lg:flex flex-col gap-5">
          <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-full flex flex-col items-center gap-1 hover:scale-105 duration-500 cursor-pointer">
            <FontAwesomeIcon icon={faComment} className="text-indigo-500" />
            <p className="text-lg">{article.comments_count}</p>
          </div>
          <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-full flex flex-col items-center gap-1 hover:scale-105 duration-500 cursor-pointer">
            <FontAwesomeIcon icon={faHeart} className="text-red-500" />
            <p className="text-lg">{article.public_reactions_count}</p>
          </div>
        </div>

        {/* Article content */}
        <div className="flex flex-col gap-2 w-full">
          <div className="max-w-3xl w-full">
            <h3 className="hidden lg:block text-3xl font-bold mb-4">
              {article.title}
            </h3>
            <p className="text-zinc-500 mb-6 hidden lg:block">
              {article.readable_publish_date}
            </p>

            {article.cover_image && (
              <div className="relative w-full overflow-hidden rounded-xl mb-6 aspect-1000/420">
                <Image
                  src={article.cover_image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="flex lg:hidden justify-start items-center gap-2">
              <Link href={`/authors/${user.id}`}>
                <div className="relative w-12 h-12 overflow-hidden rounded-full">
                  <Image
                    src={user.profile_image}
                    alt={user.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </Link>
              <div>
                <Link
                  href={`/authors/${user.id}`}
                  className="font-bold text-lg"
                >
                  {user.name}
                </Link>
                <p className="text-zinc-500 lg:hidden">
                  {article.readable_publish_date}
                </p>
              </div>
            </div>

            <h4 className=" lg:hidden text-3xl font-bold my-4">
              {article.title}
            </h4>

            <div
              className={`${styles.article} prose prose-zinc dark:prose-invert max-w-none wrap-break-word`}
              dangerouslySetInnerHTML={{ __html: article.body_html }}
            />
          </div>
          <hr className="my-10 border-4" />
          <CommentsSeaction comments={articleComments} />
        </div>
      </div>

      <div className="right-side hidden lg:flex flex-col gap-10">
        <div
          className="top-part flex flex-col gap-5 rounded-2xl border border-zinc-200 dark:border-zinc-800
                bg-white/70 dark:bg-black/50 backdrop-blur shadow-lg p-6"
        >
          <div className="flex justify-start items-center gap-2">
            <Link href={`/authors/${user.id}`}>
              <div className="relative h-20 w-20">
                <Image
                  src={user.profile_image}
                  alt={user.name}
                  className="rounded-full"
                  fill
                />
              </div>
            </Link>
            <Link href={`/authors/${user.id}`} className="font-bold text-2xl">
              {user.name}
            </Link>
          </div>
          <p className="leading-6 text-lg">{user.summary}</p>
          <div className="location">
            <p className="text-xs font-bold">LOCATION</p>
            <p>{user.location}</p>
          </div>
          <div className="joined">
            <p className="text-xs font-bold">JOINED</p>
            <p>{user.joined_at}</p>
          </div>
        </div>
        <div
          className="bottom-part flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800
                bg-white/70 dark:bg-black/50 backdrop-blur shadow-lg p-6"
        >
          <h5 className="text-center">
            More From{" "}
            <Link href="#" className="text-indigo-600 font-semibold">
              {user.name}
            </Link>
          </h5>
          <hr className="border border-zinc-200 dark:border-zinc-800 mt-2 mb-5" />
          <div className="articles">
            {moreArticlesByUser.map((a: DevToArticle, index: number) => (
              <div key={a.id}>
                <Link
                  href={`/blog/${a.id}`}
                  className="block cursor-pointer leading-6 tracking-wide mb-2 hover:text-indigo-800 dark:hover:text-indigo-300 duration-300"
                >
                  {a.title}
                </Link>

                <div className="tags flex gap-2 text-sm ">
                  {a.tag_list.slice(0, 3).map((tag: string) => (
                    <p className="text-zinc-700 dark:text-zinc-300" key={tag}>
                      #{tag}
                    </p>
                  ))}
                </div>
                {index !== userArticles.slice(0, 4).length - 1 && (
                  <hr className="my-5 border border-zinc-400 dark:border-zinc-600" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArticleById;
