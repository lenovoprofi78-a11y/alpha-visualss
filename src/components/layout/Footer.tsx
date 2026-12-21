import { TELEGRAM_URL } from '@/data/content';

const FOOTER_LINKS = [
  { href: '#portfolio', label: 'Работы' },
  { href: '#services', label: 'Услуги' },
  { href: '#about', label: 'Обо мне' },
  { href: '#process', label: 'Процесс' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950 py-12">
      <div className="container-site flex flex-col items-center justify-between gap-8 sm:flex-row">
        <a href="#top" className="flex items-center gap-3">
          <img 
  src="/favicon_av2.png" 
  alt="Alpha Visual Logo" 
  className="h-8 w-auto object-contain" 
/>
          <span className="font-display text-sm font-bold tracking-[0.18em]">ALPHA VISUAL</span>
        </a>

        <nav className="flex flex-wrap justify-center gap-6" aria-label="Навигация в подвале">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/50 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-accent transition-colors hover:text-accent-soft"
        >
          Telegram
        </a>
      </div>
      <p className="container-site mt-8 text-center text-xs text-white/30">
        © {new Date().getFullYear()} ALPHA VISUAL. Все права защищены.
      </p>
    </footer>
  );
}
