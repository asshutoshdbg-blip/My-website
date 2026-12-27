import { Link } from 'react-router-dom';
import { Clapperboard, Instagram, Mail, Youtube } from 'lucide-react';
import { CHANNEL_URL } from '@/data/videos';

/**
 * Edit these two values to update the footer's
 * Instagram link and contact email.
 */
const INSTAGRAM_URL = '';
const CONTACT_EMAIL = '';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-navy text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Clapperboard className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="text-[15px] font-extrabold tracking-wide text-white">
                EDUINS <span className="text-sky-300">AI</span> STUDIO
              </span>
            </div>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-blue-200 sm:text-sm">
              A creative storytelling studio exploring the future of filmmaking through artificial
              intelligence. We combine imagination, AI technology and cinematic craft to turn
              classic stories into visual worlds.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary"
              >
                <Youtube className="h-5 w-5" />
              </a>
              {INSTAGRAM_URL ? (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              ) : null}
              {CONTACT_EMAIL ? (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  aria-label="Contact email"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary"
                >
                  <Mail className="h-5 w-5" />
                </a>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="transition hover:text-white">Home</Link></li>
              <li><Link to="/explore" className="transition hover:text-white">Explore</Link></li>
              <li><Link to="/originals" className="transition hover:text-white">Originals</Link></li>
              <li><Link to="/categories" className="transition hover:text-white">Categories</Link></li>
              <li><Link to="/watchlist" className="transition hover:text-white">Watchlist</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Channel</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  EDUINS AI Studio on YouTube
                </a>
              </li>
              <li>
                <a
                  href={`${CHANNEL_URL}/videos`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  All videos
                </a>
              </li>
              <li>
                <a
                  href={`${CHANNEL_URL}/about`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  About the channel
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-blue-300">
          <p>
            © {year} EDUINS AI Studio. All stories are produced by the studio unless attributed to
            their original authors.
          </p>
          {(!INSTAGRAM_URL || !CONTACT_EMAIL) && (
            <p className="mt-2 text-blue-300/70">
              Instagram link and contact details are intentionally left blank — they can be added
              once official handles are available.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
