import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SearchX, Search, X } from 'lucide-react';
import VideoCard from '@/components/VideoCard';
import type { Video } from '@/data/videos';

interface Props {
  videos: Video[];
  title: string;
  subtitle?: string;
  initialQuery?: string;
  initialGenre?: string;
}

export default function VideoGrid({
  videos,
  title,
  subtitle,
  initialQuery = '',
  initialGenre = '',
}: Props) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? initialQuery;
  const genre = params.get('genre') ?? initialGenre;
  const sort = params.get('sort') ?? 'popular';

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const genres = useMemo(() => [...new Set(videos.map((v) => v.category))], [videos]);

  const filtered = useMemo(() => {
    let list = videos;
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q) ||
          v.language.toLowerCase().includes(q)
      );
    }
    if (genre) list = list.filter((v) => v.category === genre);

    const sorted = [...list];
    if (sort === 'latest') {
      sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    } else {
      sorted.sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
    }
    return sorted;
  }, [videos, query, genre, sort]);

  const hasFilters = Boolean(query || genre || params.get('sort'));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold tracking-tight text-text-primary [text-wrap:balance] sm:text-3xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 text-xs text-text-secondary sm:text-sm">{subtitle}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2 text-sm">
          <label htmlFor="sort" className="hidden items-center gap-1.5 text-text-secondary sm:flex">
            <Filter className="h-4 w-4" />
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setParam('sort', e.target.value)}
            className="max-w-[55vw] rounded-full border border-navy/10 bg-white px-3.5 py-2 text-xs font-semibold text-text-primary shadow-sm outline-none transition focus:border-primary sm:px-4 sm:text-sm"
          >
            <option value="popular">Most popular</option>
            <option value="latest">Newest first</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Search stories..."
            aria-label="Search videos"
            className="w-full rounded-2xl border border-navy/10 bg-white py-3 pl-11 pr-4 text-base text-text-primary placeholder-text-secondary/70 shadow-sm outline-none transition focus:border-primary sm:text-sm"
          />
        </div>

        <div className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button
            onClick={() => setParam('genre', '')}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              !genre
                ? 'bg-primary text-white shadow-md shadow-primary/30'
                : 'bg-white text-text-secondary ring-1 ring-navy/10 hover:text-primary'
            }`}
          >
            All
          </button>
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setParam('genre', genre === g ? '' : g)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                genre === g
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-white text-text-secondary ring-1 ring-navy/10 hover:text-primary'
              }`}
            >
              {g}
            </button>
          ))}
          {hasFilters ? (
            <button
              onClick={() => setParams({}, { replace: true })}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-text-secondary">
        {filtered.length} {filtered.length === 1 ? 'story' : 'stories'} found
      </p>

      {filtered.length ? (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl bg-white py-16 text-center shadow-sm ring-1 ring-navy/5">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
            {query ? <SearchX className="h-8 w-8" /> : <Search className="h-8 w-8" />}
          </span>
          <h3 className="mt-4 text-lg font-extrabold text-text-primary">
            {query ? `No stories match “${query}”` : 'No stories found'}
          </h3>
          <p className="mt-2 max-w-sm text-sm text-text-secondary">
            Try a different search term, or clear the filters to browse the full library.
          </p>
          <button
            onClick={() => setParams({}, { replace: true })}
            className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/30 transition hover:bg-blue-600"
          >
            Clear search & filters
          </button>
        </div>
      )}
    </div>
  );
}
