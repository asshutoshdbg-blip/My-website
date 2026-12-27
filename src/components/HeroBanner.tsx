import { Link } from 'react-router-dom';
import { Flame, Info, Play, Star } from 'lucide-react';
import type { Video } from '@/data/videos';
import { formatViews, youtubeUrl } from '@/data/videos';

interface Props {
  video: Video;
}

export default function HeroBanner({ video }: Props) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={video.thumbHq}
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F8FF] via-transparent to-navy/40" />
      </div>

      <div className="mx-auto flex min-h-[68vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-24 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-primary/40">
              <Flame className="h-3.5 w-3.5" />
              Trending
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <Star className="h-3.5 w-3.5" />
              Featured Story
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight text-white [text-wrap:balance] sm:mt-5 sm:text-4xl lg:text-5xl">
            {video.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold sm:mt-4 sm:gap-2 sm:text-xs">
            <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
              {video.category}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
              {video.language}
            </span>
            {video.duration ? (
              <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                {video.duration}
              </span>
            ) : null}
            {video.views !== null ? (
              <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                {formatViews(video.views)}
              </span>
            ) : null}
          </div>

          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-blue-100 sm:mt-4 sm:text-base">
            {video.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
            <a
              href={youtubeUrl(video)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy shadow-lg transition hover:scale-[1.03] hover:bg-blue-50 sm:flex-none sm:px-7"
            >
              <Play className="h-5 w-5 fill-primary text-primary" />
              Watch Now
            </a>
            <Link
              to={`/video/${video.id}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/25 sm:flex-none sm:px-7"
            >
              <Info className="h-5 w-5" />
              More Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
