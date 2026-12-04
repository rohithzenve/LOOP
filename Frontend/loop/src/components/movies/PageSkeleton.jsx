import HeroSkeleton from "./HeroSkeleton";
import CarouselSkeleton from "./CarouselSkeleton";

export default function PageSkeleton() {
  return (
    <main>
      <HeroSkeleton />
      <div className="relative z-10 -mt-12 space-y-2">
        <CarouselSkeleton />
        <CarouselSkeleton />
        <CarouselSkeleton />
      </div>
    </main>
  );
}
