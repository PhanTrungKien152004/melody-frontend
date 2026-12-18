import { ArrowRight } from 'lucide-react';

import Button from '@/components/ui/Button';

export interface HeroBannerProps {
  readonly displayName: string;
  readonly onExplore: () => void;
}

function HeroBanner({ displayName, onExplore }: HeroBannerProps) {
  return (
    <section
      className="relative isolate flex min-h-56 items-center overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:min-h-64 sm:p-8 lg:min-h-64"
      aria-labelledby="home-heading"
    >
      <img
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover object-[64%_center] sm:object-center"
        fetchPriority="high"
        loading="eager"
        src="/images/demo/home-hero.svg"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-surface)_0%,rgba(28,26,41,0.96)_40%,rgba(28,26,41,0.48)_72%,rgba(11,11,18,0.18)_100%)] sm:bg-[linear-gradient(90deg,var(--color-surface)_0%,rgba(28,26,41,0.92)_42%,rgba(11,11,18,0.08)_100%)]"
        aria-hidden="true"
      />
      <div className="max-w-[18rem] sm:max-w-md lg:max-w-xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-primary-light uppercase">
          Made for you
        </p>
        <h1
          className="mt-3 text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl xl:text-5xl"
          id="home-heading"
        >
          Good evening, {displayName}.
        </h1>
        <p className="mt-2 max-w-sm text-base text-foreground/75 sm:text-lg">
          Find your next favorite sound.
        </p>
        <Button
          className="mt-6"
          onClick={onExplore}
          size="lg"
          trailingIcon={<ArrowRight aria-hidden="true" className="size-4" />}
        >
          Explore music
        </Button>
      </div>
    </section>
  );
}

export default HeroBanner;
