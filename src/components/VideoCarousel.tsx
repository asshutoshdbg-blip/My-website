import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import VideoCard from '@/components/VideoCard';
import type { Video } from '@/data/videos';

interface Props {
  title: string;
  subtitle?: string;
  videos: Video[];
  sectionId?: string;
}

export default function VideoCarousel({ title, subtitle, videos, sectionId }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.85, 280), behavior: 'smooth' });
  };

  if (!videos.length) return null;

  return (
    <section id={sectionId} className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold tracking-tight text-text-primary sm:text-2xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-xs text-text-secondary sm:text-sm">{subtitle}</p>
            ) : null}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-text-primary shadow-md ring-1 ring-navy/10 transition hover:bg-primary hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-text-primary shadow-md ring-1 ring-navy/10 transition hover:bg-primary hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

      <div
        ref={trackRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-4 sm:gap-4 sm:px-6 lg:px-8"
      >
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            className="w-[232px] shrink-0 snap-start sm:w-[290px]"
          />
        ))}
      </div>
      </div>
    </section>
  );
}
