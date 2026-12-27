import { Link, useParams } from 'react-router-dom';
import { Calendar, Check, Clock, Eye, ListPlus, Play, ArrowLeft } from 'lucide-react';
import VideoCard from '@/components/VideoCard';
import type { Video } from '@/data/videos';
import { formatViews, VIDEOS, youtubeUrl } from '@/data/videos';
import { useWatchlist } from '@/hooks/useWatchlist';

interface Props {
  video: Video;
  related: Video[];
}

export default function VideoDetails({ video, related }: Props) {
  const { has, toggle } = useWatchlist();
  const inList = has(video.id);

  return (
    <div className="pb-12">
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10">
          <img src={video.thumbHq} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/85 to-[#F5F8FF]" />
        </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-5 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div className="min-w-0">
              <h1 className="text-xl font-extrabold leading-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                {video.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold sm:mt-4 sm:gap-2 sm:text-xs">
                <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                  {video.category}
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                  {video.language}
                </span>
                {video.views !== null ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                    <Eye className="h-3.5 w-3.5" />
                    {formatViews(video.views)}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                  <Calendar className="h-3.5 w-3.5" />
                  {video.publishedText}
                </span>
                {video.duration ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
                    <Clock className="h-3.5 w-3.5" />
                    {video.duration}
                  </span>
                ) : null}
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
                {video.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={youtubeUrl(video)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-center text-sm font-bold text-navy shadow-xl transition hover:scale-[1.03] hover:bg-blue-50 sm:flex-none"
                >
                  <Play className="h-5 w-5 shrink-0 fill-primary text-primary" />
                  Watch Now
                </a>
                <button
                  onClick={() => toggle(video)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center text-sm font-bold shadow-xl backdrop-blur transition hover:scale-[1.03] sm:flex-none ${
                    inList
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {inList ? <Check className="h-5 w-5" /> : <ListPlus className="h-5 w-5" />}
                  {inList ? 'In Watchlist' : 'Add to Watchlist'}
                </button>
              </div>

              {video.trailer ? (
                <p className="mt-5 inline-block rounded-xl bg-amber-500/20 px-4 py-2 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/30">
                  This is a trailer. Watch it for a preview of the full film on our channel.
                </p>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-navy/30 ring-1 ring-white/40">
              <div className="aspect-video">
                <img
                  src={video.thumb}
                  alt={video.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-text-secondary">
                  About this story
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {video.description}
                </p>
                <dl className="mt-4 space-y-2 border-t border-blue-50 pt-4 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Genre</dt>
                    <dd className="font-semibold text-text-primary">{video.category}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Language</dt>
                    <dd className="font-semibold text-text-primary">{video.language}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Published</dt>
                    <dd className="font-semibold text-text-primary">{video.publishedText}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Views</dt>
                    <dd className="font-semibold text-text-primary">
                      {video.views !== null ? formatViews(video.views) : '—'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl bg-black shadow-2xl">
            <div className="relative aspect-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                title={`${video.title} — player`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-text-secondary">
            Player not loading?{' '}
            <a
              href={youtubeUrl(video)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Watch directly on YouTube
            </a>
          </p>
        </div>
      </div>

      {related.length ? (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold tracking-tight text-text-primary sm:text-2xl">
            More Stories Like This
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {related.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
