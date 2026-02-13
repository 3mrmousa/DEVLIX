import { BASE_URL } from "./constants";

export async function getPostsByTagOrAll({
  page = 1,
  perPage = 12,
  tag,
}: {
  page?: number;
  perPage?: number;
  tag?: string;
}) {
  const url = new URL(`${BASE_URL}/articles?page=${page}&per_page=${perPage}`);

  if (tag) url.searchParams.set("tag", tag);

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch posts");

  return res.json();
}

export async function getTopPost(top: number, page: number, perPage: number) {
  const url = new URL(
    `${BASE_URL}/articles?top=${top}&page=${page}&per_page=${perPage}`,
  );

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch top posts");

  return res.json();
}

//important
export async function getAllPosts(
  top: number,
  page: number,
  perPage: number,
  state: string | undefined,
  tag: string | undefined,
) {
  const url = new URL(`${BASE_URL}/articles`);
  url.searchParams.set("top", String(top));
  url.searchParams.set("page", String(page));
  url.searchParams.set("per_page", String(perPage));
  if (state === "fresh" || state === "rising")
    url.searchParams.set("state", state);
  if (typeof tag === "string" && tag.length > 0) {
    url.searchParams.set("tag", tag);
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch top posts");

  return res.json();
}

export async function getLatestPost(per_page: number) {
  const url = new URL(`${BASE_URL}/articles?state=fresh`);
  if (per_page) url.searchParams.set("per_page", per_page.toString());

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch posts");

  return res.json();
}

//important
export async function getPostsById(id: string) {
  const url = new URL(`${BASE_URL}/articles/${id}`);

  const res = await fetch(url.toString(), {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error("Falied to fetch the blog");

  return res.json();
}

export async function getUserById(id: string) {
  const url = new URL(`${BASE_URL}/users/${id}`);

  const res = await fetch(url.toString(), {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error("Failed to fetch user");

  return res.json();
}

export async function getPostsByUsername(
  username: string,
  page = 1,
  per_page = 10,
) {
  const url = new URL(`${BASE_URL}/articles`);
  url.searchParams.set("username", username);
  url.searchParams.set("page", String(page));
  url.searchParams.set("per_page", String(per_page));

  const res = await fetch(url.toString(), {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error("Falied to fetch the blog");

  return res.json();
}


export async function getPostComments(id: string) {
  const url = new URL(`${BASE_URL}/comments?a_id=${id}`);

  const res = await fetch(url.toString(), {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error("Falied to fetch the comments");

  return res.json();
}
