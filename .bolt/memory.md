# Project memory

## Product intent & audience

- EDUINS AI STUDIO — premium OTT-style streaming site showcasing the studio's real AI-generated cinematic stories from its YouTube channel (https://youtube.com/@eduinsaistudio).
- Audience: AI cinematic storytelling viewers; owner is a beginner developer needing simple run/edit/deploy instructions.
- Multi-page product: Home, Explore, Originals, Categories, Video details, Watchlist, About/Studio story, YouTube integration, Footer.

## Brand personality & voice

- Premium, cinematic, professional — should feel built by a real streaming design team.
- Editorial/dramatic on Originals/About ("WE DON'T JUST CREATE VIDEOS. WE CREATE WORLDS.").
- Truthful content stance: never fabricate video metadata or label non-studio videos as Originals.

## Visual design & UX direction

- Blue-and-white palette: primary `#155EEF`, deep navy `#102A56`, light `#F5F8FF`; navy navbar, blue-tinted hero overlay.
- Typography: Manrope (loaded in HTML head).
- Netflix-style horizontal carousels with desktop arrows and touch scroll on mobile; card hover = thumbnail zoom, elevation, play icon, short description.
- Modern typographic logo, Lucide icons only (per `.bolt/prompt`).
- Mobile-first responsive; sticky navbar with hamburger menu; lazy-loaded thumbnails, fixed aspect ratios, loading/empty/error states throughout.
- Mobile responsiveness (completed): global horizontal-overflow guard; logo truncates and tagline hides on small screens; hero text/buttons scale down with full-width paired CTAs; carousel cards narrower on phones so a card + peek of next always fits; genre pills truncate to avoid stretching cards; search/sort/filter chips scroll horizontally in a row; genre tiles, YouTube section, footer reflow to two columns on small phones; tap targets sized for touch; larger input font on mobile to prevent iOS zoom. Verified at 320/375/390/430px; desktop design unchanged.

## Decisions, constraints & rationale

- Stack: React + Vite + Tailwind + JavaScript + React Router + Lucide React; `@/` path alias; reusable components (Navbar, HeroBanner, VideoCard, VideoCarousel, VideoDetails, VideoPlayer, ExplorePage, WatchlistPage, OriginalsPage, AboutSection, Footer).
- Real channel data: 24 public videos with IDs, titles, thumbnails, view counts, dates; hero features most-watched full film (Monihara Part 2, ~4.5K views). Shorts/trailers/early uploads labeled truthfully.
- All video data centralized in `src/data/videos.ts` as a manually editable database; adding a video = copying a block and changing fields; data flows everywhere automatically.
- Watch Now uses real YouTube links; details page has embedded player plus external link.
- Watchlist persisted via localStorage; no auth in v1 (no credentials exist to store).
- Touch-friendly fix: Watchlist card button and Watchlist "Remove" are always visible (was hover-only, invisible on mobile).
- Footer Instagram/contact intentionally blank/configurable — do not invent handles or details.
- Production build passes; font-import warning fixed via HTML head font load; unused imports cleaned.

## Open questions & assumptions

- Instagram URL and contact details still needed from owner (placeholders left blank).
- If YouTube Data API is adopted later, key must be env-configurable, never frontend-exposed; static data file is currently the source of truth.
- New videos require manual entry into `src/data/videos.ts` until automated fetch exists.
- Genre labels assigned only where content supports them; taxonomy may need tuning as videos are added.
- Mobile fixes verified via style audit; worth re-checking on a real device if any layout edge cases appear.