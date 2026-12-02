import { Film } from "lucide-react";

export default function MovieCardSkeleton({ fluid = false }) {
  return (
    <div className={fluid ? "w-full" : "w-36 shrink-0 sm:w-40 md:w-44"}>
      <div className="grid aspect-[2/3] animate-pulse place-items-center rounded-xl bg-card ring-1 ring-line">
        <Film size={28} className="text-foreground/15" />
      </div>
    </div>
  );
}
