type Props = {
  className?: string;
};

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Skeleton({ className }: Props) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-zinc-400/70 dark:bg-zinc-600/70",
        className,
      )}
    />
  );
}
