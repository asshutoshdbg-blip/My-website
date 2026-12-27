import { Link } from 'react-router-dom';
import { ArrowRight, Youtube } from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';
import VideoCarousel from '@/components/VideoCarousel';
import AboutSection from '@/components/AboutSection';
import { CHANNEL_URL, VIDEOS } from '@/data/videos';

export default function HomePage() {
  const byNewest = [...VIDEOS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const byViews = [...VIDEOS].sort((a, b) => (b.views ?? -1) - (a.views ?? -1));

  const hero = byViews.find((v) => !v.trailer && !v.short) ?? byViews[0];
  const heroId = hero.id;
  const excludeHero = (v: typeof hero) => v.id !== heroId;

  const trending = byViews.filter(excludeHero).slice(0, 10);
  const latest = byNewest.filter((v) => !v.trailer).slice(0, 10);
  const originals = VIDEOS.filter((v) => v.original && !v.trailer).slice(0, 10);
  const mostWatched = byViews.filter(excludeHero).slice(0, 10);
  const latestOnYoutube = byNewest.slice(0, 4);

  return (
    <div>
      <HeroBanner video={hero} />

      <div className="relative z-10 -mt-6 space-y-12 pb-4">
        <VideoCarousel
          title="Trending Now"
          subtitle="The stories audiences are watching most"
          videos={trending}
          sectionId="trending"
        />
        <VideoCarousel
          title="Latest Releases"
          subtitle="Fresh from the studio"
          videos={latest}
          sectionId="latest"
        />
        <VideoCarousel
          title="EDUINS Originals"
          subtitle="Selected AI-generated cinematic productions"
          videos={originals}
          sectionId="originals"
        />
        <VideoCarousel
          title="Most Watched"
          subtitle="All-time audience favourites"
          videos={mostWatched}
          sectionId="most-watched"
        />
      </div>

      <section className="mt-16 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold tracking-tight text-text-primary sm:text-2xl">
            Explore by Genre
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Find your next story by the kind of world you want to enter.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {[
              'Horror & Thriller',
              'Mythology',
              'Historical Stories',
              'Science Fiction',
              'Action & Adventure',
              'Fantasy',
              'Mystery',
              'Cinematic Stories',
            ].map((label) => (
              <Link
                key={label}
                to={`/explore?genre=${encodeURIComponent(label)}`}
                className="group flex min-w-0 items-center justify-between gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-lg hover:shadow-primary/25 sm:p-5"
              >
                <span className="truncate text-xs font-bold text-text-primary transition-colors group-hover:text-white sm:text-sm">
                  {label}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-all group-hover:translate-x-1 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/25">
          <div className="grid gap-8 p-5 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Youtube className="h-4 w-4" />
                Our Home on YouTube
              </span>
              <h2 className="mt-4 text-xl font-extrabold leading-tight text-white [text-wrap:balance] sm:text-3xl">
                Every world we build premieres on our channel
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-200 sm:text-base">
                Subscribe to EDUINS AI Studio on YouTube for new AI short films, trailers and
                story experiments — and be part of the journey from the very first frame.
              </p>
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-white shadow-lg shadow-primary/40 transition hover:scale-[1.03] hover:bg-blue-600"
              >
                <Youtube className="h-5 w-5" />
                Subscribe on YouTube
              </a>
            </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-3">
              {latestOnYoutube.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 transition hover:ring-sky-300/50"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={v.thumb}
                      alt={v.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="line-clamp-2 px-2.5 py-2 text-[11px] font-semibold leading-snug text-blue-100 group-hover:text-white sm:px-3 sm:text-xs">
                    {v.title}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
