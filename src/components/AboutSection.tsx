import { Brain, Clapperboard, Film, Pencil, Sparkles } from 'lucide-react';
import { CHANNEL_URL } from '@/data/videos';

const STEPS = [
  {
    n: '01',
    title: 'Story Concept',
    desc: 'Every world starts as a question: what if? We pick stories worth telling — classics, folk tales or original ideas — and shape them into a screenplay.',
    icon: Pencil,
  },
  {
    n: '02',
    title: 'AI Image Generation',
    desc: 'We design the look of the world frame by frame, using AI image tools to explore lighting, mood, costume and landscape before anything moves.',
    icon: Brain,
  },
  {
    n: '03',
    title: 'AI Video Production',
    desc: 'With tools like Google Flow and Grok, stills become living shots. Scenes are generated, refined and re-imagined until the world feels real.',
    icon: Film,
  },
  {
    n: '04',
    title: 'Cinematic Editing',
    desc: 'Generated footage is cut like a real film — pacing, sound design, music and colour are tuned until the story breathes on its own.',
    icon: Clapperboard,
  },
  {
    n: '05',
    title: 'Final Storytelling',
    desc: 'The finished film is shared on our channel — a classic story reborn, proof that technology and imagination work best together.',
    icon: Sparkles,
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-secondary blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-secondary blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            About the Studio
          </span>
          <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-text-primary [text-wrap:balance] sm:text-4xl lg:text-5xl">
            WE DON'T JUST CREATE VIDEOS.{' '}
            <span className="text-primary">WE CREATE WORLDS.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
            EDUINS AI STUDIO is a creative storytelling platform exploring the future of filmmaking
            through artificial intelligence. We combine imagination, AI technology and cinematic
            storytelling to create unique visual experiences — from Bengali classics to original
            thrillers.
          </p>
        </div>

        <div className="mt-10 space-y-4 sm:mt-16 lg:space-y-0">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const alignRight = i % 2 === 1;
            return (
              <div
                key={step.n}
                className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 ${
                  alignRight ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`flex min-w-0 flex-1 items-center gap-3 sm:gap-4 lg:w-1/2 ${
                    alignRight ? 'lg:justify-start lg:pl-12' : 'lg:justify-end lg:pr-12'
                  }`}
                >
                  <span className="hidden text-4xl font-extrabold text-secondary sm:block sm:text-5xl">
                    {step.n}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary lg:hidden">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-text-primary sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary sm:max-w-md sm:text-sm">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {i < STEPS.length - 1 ? (
                  <div className="hidden lg:flex lg:w-1/2 lg:justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary shadow-sm">
                      <Icon className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                  </div>
                ) : (
                  <div className="hidden lg:flex lg:w-1/2 lg:justify-center">
                    <a
                      href={CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:scale-[1.03] hover:bg-blue-600"
                    >
                      <Sparkles className="h-4 w-4" />
                      Experience a World on YouTube
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
