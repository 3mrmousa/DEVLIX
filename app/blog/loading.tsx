import Skeleton from "../components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 mt-30 mb-10">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
        <aside className="hidden md:block lg:w-full">
          <div className="sticky p-5 top-20 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-black/70 text-black dark:text-white">
            <div>
              <Skeleton className="w-20 h-10" />
              <hr className="my-5" />
              <Skeleton className="w-20 h-10" />
              <hr className="my-5" />
              <Skeleton className="w-20 h-10" />
            </div>
          </div>
        </aside>
        <main className="flex flex-col gap-4">
          <Skeleton className="h-10 w-100 mx-auto" />
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="post flex flex-col items-center">
              <div className="flex flex-col max-w-xs md:max-w-md lg:max-w-xl w-full gap-2 bg-white/50 dark:bg-black/50 shadow-lg shadow-zinc-300 dark:shadow-zinc-700 p-2 rounded-2xl">
                <div className="rounded-2xl">
                  <Skeleton className="w-full h-50 rounded-2xl" />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <div className="flex gap-2">
                    <div className="w-10 h-10">
                      <Skeleton className="w-10 h-10 rounded-full" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <Skeleton className="h-5 w-14" />
                      <Skeleton className="h-5 w-10" />
                    </div>
                  </div>
                  <Skeleton className="max-w-2xl text-2xl" />
                  <div className="flex gap-2 flex-wrap">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-5 w-10" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
