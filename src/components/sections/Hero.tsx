import { useRef, useState } from 'react';
import { ArrowDown, Clock, Play } from 'lucide-react';

export function Hero() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play();
    setPlaying(true);
  };

  const RESULTS = [
    {
      metric: '900К+ просмотров',
      label: 'Reels на игровую тематику',
      href: 'https://www.instagram.com/reel/Dauke9vNBdP/?cnvx=Y3I0d2Q1bWN6bWY3',
      thumbnail:
        '/1.jpg',
    },
    {
      metric: '500K+ просмотров',
      label: 'Reels с динамичными субтитрами',
      href: 'https://www.instagram.com/reel/DX1CnMrtfy-/?knvt=MTMzbGUxZXpjcHJmdA==',
      thumbnail:
        '/2.jpg',
    },
    {
      metric: '260К+ просмотров',
      label: 'Вирусный выпуск для спортивного канала',
      href: 'https://youtu.be/tbOMyXsMpKU?si=IeyPkcZjtTI3G4Yx',
      thumbnail:
        '/3 copy.jpg',
    },
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div
        className="glow-accent absolute -top-40 left-1/2 h-[42rem] w-[72rem] -translate-x-1/2 opacity-70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-900 to-transparent"
        aria-hidden="true"
      />
      <div className="container-site relative z-10 pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-12">
          <div className="relative max-w-4xl">
            <p className="reveal reveal-visible mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70 backdrop-blur sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              ALPHA VISUAL — Видеомонтаж
            </p>

            <h1 className="font-display text-[1.75rem] font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.2rem] xl:text-[3.8rem] lg:leading-[1.08] break-words">
              Превращаю обычные видео
              <br />
              в <span className="text-gradient">контент, который хочется смотреть</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-[1.7] text-white/60 sm:text-lg sm:text-xl">
              Видеомонтаж для экспертов, предпринимателей и создателей контента.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-4 animate-fade-up delay-300">
              <a href="#showreel" className="btn-showreel w-full sm:w-auto" >
                <Play className="h-4 w-4 fill-current" />
                Смотреть шоурил
              </a>
              <a href="#portfolio" className="btn-primary w-full sm:w-auto">
                Смотреть работы
              </a>
              <a href="#contacts" className="btn-ghost w-full sm:w-auto">
                Обсудить проект
              </a>
            </div>
            <div className="absolute -right-[45%] bottom-[10%] z-0 hidden xl:block pointer-events-none">
      <img 
        src="/Милыи_3D-персонаж_в_задумчивои_позе.png" 
        alt="Маскот Alpha Visual" 
        className="w-56 lg:w-64 object-contain drop-shadow-[0_0_30px_rgba(139,92,246,0.3)]"
      />
    </div>
          </div>
          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {RESULTS.map((result, i) => (
              <a
                key={result.metric}
                href={result.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:scale-105 hover:border-violet-500/50 ${i === 2 ? 'sm:col-span-2 sm:max-w-md sm:justify-self-end' : ''}`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div className="relative mb-5 h-40 w-full overflow-hidden rounded-lg bg-ink-900">
                   {/* Размытый фон */}
      <img 
        src={result.thumbnail} 
        alt="" 
        className="absolute inset-0 h-full w-full object-cover blur-md opacity-50" 
        aria-hidden="true" 
      />
                  <img
                    src={result.thumbnail}
                    alt={result.label}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className="absolute inset-0 z-20 flex items-center justify-center bg-black/40"
                    aria-hidden="true"
                  >
                    <Play className="h-8 w-8 fill-current text-white" />
                  </span>
                </div>
                <p className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text font-display text-2xl font-extrabold text-transparent sm:text-3xl">
                  {result.metric}
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-white/60 sm:text-base">
                  {result.label}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Showreel preview */}
        <div className="relative mx-auto mt-8 sm:mt-10 w-full max-w-6xl sm:mt-4">
          <div
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-accent/20 via-accent/5 to-transparent blur-2xl"
            aria-hidden="true"
          />
          <div id="showreel" className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-ink-850 shadow-[0_20px_60px_-20px_rgba(46,155,255,0.25)]">
            <video
              ref={videoRef}
              src="/timeline_animation_final_compross.mp4"
              muted
              loop
              playsInline
              preload="metadata"
              controls={playing}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {!playing && (
              <button
                type="button"
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center"
                aria-label="Смотреть шоурил"
              >
                <span className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-ink-950/40 text-white backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:shadow-[0_0_40px_rgba(46,155,255,0.5)] sm:h-20 sm:w-20">
                  <Play className="ml-1 h-7 w-7 fill-current transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8" />
                </span>
              </button>
            )}

          </div>
        </div>
         <div className="mt-3 flex justify-center sm:mt-4">
      <span className="rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 font-display text-[8px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.3em]">
        Showreel 2026
      </span>
    </div>
      </div>

      <a
        href="#portfolio"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-accent md:flex"
        aria-label="Прокрутить к работам"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Скролл</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
