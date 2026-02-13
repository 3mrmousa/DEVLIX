import Skeleton from "./Skeleton";

export default function BlogListSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col max-w-xs md:max-w-md lg:max-w-xl w-full gap-3
                     bg-white/50 dark:bg-black/50 shadow-lg
                     shadow-zinc-300 dark:shadow-zinc-700 p-3 rounded-2xl"
        >
          <Skeleton className="h-44 w-full rounded-2xl" />

          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>

          <Skeleton className="h-6 w-4/5" />
          <Skeleton className="h-4 w-2/3" />

          <div className="flex gap-2 flex-wrap">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-14" />
          </div>

          <div className="flex gap-3">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-8 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}
