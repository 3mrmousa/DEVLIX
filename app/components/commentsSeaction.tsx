/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";
import styles from "../css/commentsSection.module.css";

type DevtoUser = {
  name: string;
  username: string;
  profile_image_90: string;
};

type DevtoComment = {
  id_code: string;
  created_at: string;
  body_html: string;
  user: DevtoUser;
  children: DevtoComment[];
};

function CommentItem({ c, depth = 0 }: { c: DevtoComment; depth?: number }) {
  return (
    <div
      className={
        depth ? `border-l pl-3 sm:pl-4 ml-3 sm:ml-6 max-w-full` : "max-w-full"
      }
    >
      <div className="flex items-center gap-3 mb-2">
        <img
          src={c.user.profile_image_90}
          alt={c.user.name}
          className="w-8 h-8 rounded-full"
        />
        <div className="text-sm">
          <p className="font-medium">{c.user.name}</p>
          <p className="text-zinc-500">@{c.user.username}</p>
        </div>
        <span className="ml-auto text-xs text-zinc-500">
          {new Date(c.created_at).toLocaleDateString()}
        </span>
      </div>

      <div className="overflow-x-hidden max-w-full">
        <div
          className={`${styles.article} prose prose-zinc dark:prose-invert max-w-none wrap-break-word`}
          dangerouslySetInnerHTML={{ __html: c.body_html }}
        />
      </div>

      {c.children?.length > 4 && (
        <button className="text-sm text-indigo-500 hover:underline mt-2">
          View {c.children.length - 4} more replies
        </button>
      )}
    </div>
  );
}

export default function CommentsSection({
  comments,
}: {
  comments: DevtoComment[];
}) {
  const INITIAL = 5;
  const STEP = 10;

  const [visibleCount, setVisibleCount] = useState(INITIAL);

  const visibleComments = useMemo(
    () => comments.slice(0, visibleCount),
    [comments, visibleCount],
  );

  const hasMore = visibleCount < comments.length;

  return (
    <section className="mt-10 space-y-6">
      <h5 className="text-xl font-semibold">Top Comments</h5>

      <textarea
        className="w-full rounded-xl border p-3 bg-transparent"
        placeholder="Write a comment..."
      />

      <div className="space-y-6">
        {visibleComments.map((c) => (
          <section key={c.id_code}>
            <CommentItem c={c} />
            <hr className="my-5" />
          </section>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={() =>
              setVisibleCount((n) => Math.min(n + STEP, comments.length))
            }
            className="px-4 py-2 rounded-xl border hover:bg-zinc-100 dark:hover:bg-zinc-900 duration-300"
          >
            Load more ({Math.min(STEP, comments.length - visibleCount)})
          </button>
        </div>
      )}
    </section>
  );
}
