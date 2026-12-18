import { useScrolled } from '@/hooks/useScrolled';
import { TELEGRAM_URL } from '@/data/content';

const NAV_LINKS = [
  { href: '#portfolio', label: 'Работы' },
  { href: '#services', label: 'Услуги' },
  { href: '#about', label: 'Обо мне' },
  { href: '#process', label: 'Процесс' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  const scrolled = useScrolled(32);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-ink-900/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="ALPHA VISUAL — на главную"
        >
          {/* Ваш новый логотип */}
  <img 
    src="/финал_прототип3_black.jpg" 
    alt="Alpha Visual Logo" 
    className="h-10 w-auto object-contain" 
  />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/60 transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={"https://t.me/danils_78"}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-accent/40 bg-accent/10 px-6 py-2.5 text-sm font-bold text-accent transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-[0_0_30px_rgba(46,155,255,0.4)] sm:inline-flex"
        >
          Обсудить проект
        </a>

        <a
          href={"https://t.me/danils_78"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-xs font-bold uppercase tracking-wider text-accent sm:hidden"
        >
          Telegram
        </a>
      </div>
    </header>
  );
}
