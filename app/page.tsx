import { getLatestPost, getTopPost } from "./lib/devto";
import PostsSection from "./components/home/PostsSection";
import Link from "next/link";
import Image from "next/image";
// import Link from "next/link";
// import CTA_bg_img from "../public/grid-Photoroom.png";

export default async function Home() {
  const [topPost] = await getTopPost(356, 1, 1);
  const topHomePosts = await getTopPost(356, 1, 6);
  const latestHomePosts = await getLatestPost(6);

  return (
    <>
      <div className="min-h-screen text-black  dark:text-white">
        <section className="hero min-h-screen text-center flex flex-col justify-center items-center">
          <h1 className="font-bold">Devlix</h1>
          <p>Your Best Choice Ever</p>
          <div className="flex gap-5 mt-10">
            <Link href="/blog">
              <button className="primary-button">Read Our Blog</button>
            </Link>
            <button className="sec-button">Get Started</button>
          </div>
        </section>

        <section className="insights min-h-screen flex flex-col justify-center items-center px-3 lg:px-0">
          <h3 className="font-bold mb-2 text-center">Discover our insights</h3>
          <p>Stay-up-to-date with our latest blog posts</p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-10 shadow-2xl rounded-2xl px-8 lg:p-4 dark:bg-zinc-950">
            <Link href={`/blog/${topPost.id}`}>
              <div className="relative w-full aspect-video h-40 md:h-56 rounded-xl shadow-lg overflow-hidden">
                <Image
                  src={topPost.cover_image}
                  alt={topPost.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  priority
                />
              </div>
            </Link>

            <div className="flex flex-col gap-2 text-center md:text-left">
              <Link href={`/blog/${topPost.id}`} className="max-w-md font-bold">
                {topPost.title}
              </Link>
              <p className="max-w-md">{topPost.description}</p>
              <hr className="w-3/4 mx-auto" />
              <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3">
                <div className="relative w-12 h-12">
                  <Link href={`/authors/${topPost.user.user_id}`}>
                    <Image
                      src={topPost.user?.profile_image}
                      alt=""
                      fill
                      className="rounded-full"
                    />
                  </Link>
                </div>
                <Link href={`/authors/${topPost.user.user_id}`}>
                  <p className="text-sm font-semibold">{topPost.user?.name}</p>
                </Link>
                <p className="text-sm opacity-50">
                  {new Date(topPost.published_timestamp).toDateString()}
                </p>
              </div>
            </div>
          </div>
        </section>

        <PostsSection
          topHomePosts={topHomePosts}
          latestHomePosts={latestHomePosts}
        />

        <section className="cta flex justify-center items-center my-5 px-5 lg:px-0 mb-30">
          <div className="card flex flex-col items-center gap-4 text-white dark:text-black bg-zinc-900 dark:bg-zinc-100 rounded-2xl p-10 shadow-xl shadow-black dark:shadow-white">
            <h3 className="text-center font-bold">
              Stay Updated With Our Newslatter
            </h3>
            <p className="text-zinc-500 max-w-lg text-center">
              Subscribe to our newslatter for the latest updates and insights
              and no-code/low-code development
            </p>
            <form
              action=""
              className="flex flex-col md:flex-row justify-center items-center gap-5"
            >
              <input
                type="email"
                className="border border-zinc-500 p-3 rounded-2xl text-white dark:text-black"
                placeholder="Enter Your Email"
              />
              <button
                type="submit"
                className="rounded-2xl text-sm bg-white text-black dark:bg-black dark:text-white font-bold p-2 shadow-lg shadow-white dark:shadow-black cursor-pointer hover:scale-105 duration-500"
              >
                Join Now
              </button>
            </form>
            <p className="text-indigo-500 text-sm text-center">
              By joining you agree to out Terms and Conditions
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
