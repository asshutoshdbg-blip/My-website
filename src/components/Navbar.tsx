import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Clapperboard, Menu, Search, X, Youtube, User } from 'lucide-react';
import { CHANNEL_URL } from '@/data/videos';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/originals', label: 'Originals' },
  { to: '/categories', label: 'Categories' },
  { to: '/watchlist', label: 'Watchlist' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
    setSearchOpen(false);
    setOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'bg-white text-navy'
        : 'text-blue-100 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-navy shadow-lg shadow-navy/30' : 'bg-navy/95 backdrop-blur'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/40">
            <Clapperboard className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block truncate text-[13px] font-extrabold tracking-wide text-white sm:text-[15px]">
              EDUINS <span className="text-sky-300">AI</span> STUDIO
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.28em] text-blue-200/80 sm:block">
              Streaming Stories
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <form onSubmit={submitSearch} className="hidden md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-200" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories..."
                aria-label="Search stories"
                className="w-44 rounded-full border border-white/15 bg-white/10 py-2 pl-9 pr-4 text-sm text-white placeholder-blue-200/80 outline-none transition-all duration-200 focus:w-56 focus:border-sky-300/60 focus:bg-white/15"
              />
            </div>
          </form>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full text-blue-100 transition hover:bg-white/10 hover:text-white md:hidden"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:bg-blue-600 sm:flex"
          >
            <Youtube className="h-4 w-4" />
            YouTube
          </a>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-blue-100 transition hover:bg-white/20 hover:text-white"
            aria-label="Profile"
            title="Guest profile"
          >
            <User className="h-5 w-5" />
          </button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={submitSearch} className="border-t border-white/10 px-3 py-3 sm:px-4 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-200" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stories..."
              aria-label="Search stories"
              className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pl-9 pr-4 text-base text-white placeholder-blue-200/80 outline-none focus:border-sky-300/60 sm:text-sm"
            />
          </div>
        </form>
      )}

      {open && (
        <nav className="border-t border-white/10 bg-navy px-3 pb-4 pt-2 sm:px-4 lg:hidden" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-primary text-white' : 'text-blue-100 hover:bg-white/10'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white"
          >
            <Youtube className="h-4 w-4" />
            Visit our YouTube channel
          </a>
        </nav>
      )}
    </header>
  );
}
