import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clapperboard, Eye, Play } from 'lucide-react';
import type { Video } from '@/data/videos';
import { formatViews } from '@/data/videos';

interface Props {
  videos: Video[];
}

export default function OriginalsPage({ videos }: Props) {
  const byViews = [...videos].sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
  const spotlights = byViews.slice(0, 2);
  const rest = byViews.slice(2);

  return (
    <div className="pb-8">
      <section className="relative overflow-hidden bg-navy py-12 sm:py-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-300 sm:text-xs">
            <Clapperboard className="h-4 w-4" />
            EDUINS Originals
          </span>
          <h1 className="mt-5 max-w-2xl text-2xl font-extrabold leading-tight text-white [text-wrap:balance] sm:text-5xl">
            Stories born in our studio,
            <span className="text-sky-300"> told frame by frame</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-blue-200 sm:mt-5 sm:text-base">
            Every Original here was written, generated and edited in-house — adaptations of beloved
            authors and original thrillers, produced end-to-end with AI filmmaking tools.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {spotlights.map((v) => (
            <Link
              key={v.id}
              to={`/video/${v.id}`}
              className="group relative overflow-hidden rounded-3xl shadow-xl shadow-navy/20 ring-1 ring-navy/5"
            >
              <div className="aspect-[16/9]">
                <img
                  src={v.thumbHq}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:text-[11px]">
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  Spotlight Original
                </span>
                <h2 className="mt-2.5 line-clamp-2 text-base font-extrabold text-white [text-wrap:balance] sm:mt-3 sm:text-2xl">
                  {v.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 max-w-lg text-[11px] leading-relaxed text-blue-100 sm:mt-2 sm:text-sm">
                  {v.description}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-blue-200 sm:mt-3 sm:text-xs">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    {formatViews(v.views)}
                  </span>
                  <span className="truncate">{v.language}</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-navy transition group-hover:bg-blue-50 sm:mt-4 sm:px-5 sm:py-2.5 sm:text-xs">
                  <Play className="h-3.5 w-3.5 shrink-0 fill-primary text-primary sm:h-4 sm:w-4" />
                  Watch Now
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold tracking-tight text-text-primary sm:text-2xl">
            The Originals Collection
          </h2>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition hover:gap-2.5"
          >
            Explore all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {rest.map((v) => (
            <Link
              key={v.id}
              to={`/video/${v.id}`}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/15"
            >
              <div className="relative aspect-[2/3] bg-blue-100">
                <img
                  src={v.thumbHq}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg">
                    <Play className="ml-0.5 h-5 w-5 fill-primary" />
                  </span>
                </div>
                <span className="absolute bottom-2 left-2 rounded-md bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white sm:left-2 sm:px-2 sm:text-[10px]">
                  Original
                </span>
              </div>
              <div className="p-2.5 sm:p-3">
                <h3 className="line-clamp-2 text-[11px] font-bold leading-snug text-text-primary sm:text-sm">
                  {v.title}
                </h3>
                <p className="mt-1 text-[10px] font-semibold text-text-secondary sm:mt-1.5 sm:text-[11px]">
                  {v.language} · {formatViews(v.views)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
