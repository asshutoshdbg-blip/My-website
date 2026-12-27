import { Link } from 'react-router-dom';
import { Clock, Eye, ListPlus, Play, Check } from 'lucide-react';
import type { Video } from '@/data/videos';
import { formatViews, youtubeUrl, yearOf } from '@/data/videos';
import { useWatchlist } from '@/hooks/useWatchlist';

interface Props {
  video: Video;
  className?: string;
}

export default function VideoCard({ video, className = '' }: Props) {
  const { has, toggle } = useWatchlist();
  const inList = has(video.id);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/15 ${className}`}
    >
      <Link to={`/video/${video.id}`} className="block" aria-label={video.title}>
        <div className="relative aspect-video overflow-hidden bg-blue-100">
          <img
            src={video.thumb}
            alt={video.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg">
              <Play className="ml-0.5 h-6 w-6 fill-primary" />
            </span>
          </div>
          {video.duration ? (
            <span className="absolute bottom-2 right-2 rounded-md bg-navy/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {video.duration}
            </span>
          ) : null}
          {video.trailer ? (
            <span className="absolute left-2 top-2 rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Trailer
            </span>
          ) : null}
        </div>

        <div className="p-3 sm:p-4">
          <h3 className="line-clamp-2 min-h-[2.4rem] text-[13px] font-bold leading-snug text-text-primary transition-colors group-hover:text-primary sm:min-h-[2.6rem] sm:text-sm">
            {video.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-text-secondary sm:text-xs">
            <span className="max-w-full truncate rounded-full bg-secondary px-2 py-0.5 font-semibold text-primary">
              {video.category}
            </span>
            <span>{yearOf(video)}</span>
            {video.views !== null && (
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {formatViews(video.views)}
              </span>
            )}
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary opacity-0 transition-all duration-300 group-hover:opacity-100">
            {video.description}
          </p>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-2 border-t border-blue-50 px-3 py-2.5 sm:px-4">
        <a
          href={youtubeUrl(video)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 truncate text-xs font-semibold text-text-secondary transition hover:text-primary"
        >
          <Clock className="h-3.5 w-3.5 shrink-0" />
          {video.publishedText}
        </a>
        <button
          onClick={() => toggle(video)}
          aria-label={inList ? 'Remove from watchlist' : 'Add to watchlist'}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
            inList
              ? 'bg-green-50 text-green-700 hover:bg-green-100'
              : 'bg-secondary text-primary hover:bg-blue-100'
          }`}
        >
          {inList ? <Check className="h-3.5 w-3.5" /> : <ListPlus className="h-3.5 w-3.5" />}
          {inList ? 'In Watchlist' : 'Watchlist'}
        </button>
      </div>
    </div>
  );
}
