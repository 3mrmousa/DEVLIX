import UserArticlesList from "@/app/components/UserArticlesList";
import { getPostsByUsername, getUserById } from "@/app/lib/devto";
import { faXTwitter, faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faCakeCandles,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ page?: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const { id } = await params;
  const user = await getUserById(id);

  return {
    title: user.name,
    description: `${user.name} profile page`,
  };
}

async function UserProfile({ params, searchParams }: PageProps) {
  const { id } = await params;

  // await new Promise<void>((resolve) => setTimeout(resolve, 3000));


  const sp = searchParams ? await searchParams : {};
  const page = Math.max(1, Number(sp.page ?? "1"));
  const perPage = 10;

  const user = await getUserById(id);
  const userArticles = await getPostsByUsername(user.username, page, perPage);

  return (
    <section
      className="my-20 border border-zinc-200 dark:border-zinc-800
                bg-white/70 dark:bg-black/50 backdrop-blur shadow-lg p-4 mx-5 md:mx-15"
    >
      <div className="flex flex-col gap-5 md:w-1/2 mx-auto mb-15">
        <div className="relative lg:h-30 bg-zinc-400 dark:bg-zinc-600 py-10 w-full">
          <div className="absolute -bottom-15 lg:-bottom-25 px-4">
            <div className="relative w-16 h-16 lg:h-35 lg:w-35">
              <Image
                src={user.profile_image}
                alt={user.name}
                className="rounded-full"
                fill
                priority
              />
            </div>
            <p className="text-xl lg:text-3xl font-bold mt-2">{user.name}</p>
          </div>
        </div>
        <div className="flex flex-col px-5 md:mt-15">
          <p className="mt-10">
            <span className="font-bold">Summary - </span> {user.summary}
          </p>
        </div>
        <div className="grid grid-cols-2 lg:flex lg:items-center lg:text-lg gap-5">
          <div className="location lg:flex gap-1 items-center">
            <FontAwesomeIcon icon={faLocationDot} />
            <p>{user.location}</p>
          </div>
          <div className="joined-at lg:flex gap-1 items-center">
            <FontAwesomeIcon icon={faCakeCandles} />
            <p>{user.joined_at}</p>
          </div>
          <div className="accounts">
            <Link
              href={`https://twitter.com/${user.twitter_username}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter profile"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </Link>

            <Link
              href={`https://github.com/${user.github_username}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FontAwesomeIcon icon={faGithub} />
            </Link>
          </div>
        </div>
      </div>
      <UserArticlesList articles={userArticles} perPage={perPage} />
    </section>
  );
}

export default UserProfile;
