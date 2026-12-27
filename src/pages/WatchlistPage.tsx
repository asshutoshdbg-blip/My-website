import { Link } from 'react-router-dom';
import { BookmarkX, History } from 'lucide-react';
import VideoCard from '@/components/VideoCard';
import { VIDEOS } from '@/data/videos';
import { useWatchlist } from '@/hooks/useWatchlist';

export default function WatchlistPage() {
  const { list, remove } = useWatchlist();

  if (!list.length) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary sm:h-20 sm:w-20">
          <History className="h-8 w-8 sm:h-10 sm:w-10" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-text-primary [text-wrap:balance] sm:mt-6 sm:text-3xl">
          Your Watchlist is empty
        </h1>
        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-text-secondary sm:text-base">
          Save the stories you want to watch later — add them from any video card or the video
          details page, and they'll be waiting for you here.
        </p>
        <Link
          to="/explore"
          className="mt-7 rounded-full bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:scale-[1.03] hover:bg-blue-600"
        >
          Browse Stories
        </Link>
      </div>
    );
  }

  const knownIds = new Set(VIDEOS.map((v) => v.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
            Your Watchlist
          </h1>
          <p className="mt-1 text-xs text-text-secondary sm:text-sm">
            {list.length} saved {list.length === 1 ? 'story' : 'stories'} — kept on this device.
          </p>
        </div>
        <Link
          to="/explore"
          className="shrink-0 rounded-full bg-secondary px-5 py-2 text-xs font-bold text-primary transition hover:bg-blue-100 sm:text-sm"
        >
          Find more stories
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 min-[430px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5">
        {list.map((v) => (
          <div key={v.id} className="group relative">
            <VideoCard video={v} />
            {knownIds.has(v.id) ? (
              <button
                onClick={() => remove(v.id)}
                className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-red-600 focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                aria-label={`Remove ${v.title} from watchlist`}
              >
                <BookmarkX className="h-3.5 w-3.5" />
                Remove
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
