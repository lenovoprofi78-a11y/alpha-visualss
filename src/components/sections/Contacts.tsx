import { ArrowUpRight, Send } from 'lucide-react';
import { SOCIALS, TELEGRAM_URL } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Contacts() {
  return (
    <section id="contacts" className="relative overflow-hidden py-24 sm:py-36">
      <div
        className="glow-accent absolute left-1/2 top-1/2 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-60"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Контакты"
            title="Есть видео? Давайте сделаем его сильным"
            description="Напишите в Telegram — обсудим задачу, формат и сроки. Обычно отвечаю в течение часа."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex justify-center">
            <a
              href={"https://t.me/danils_78"}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-4 text-center rounded-full bg-accent px-10 py-5 font-display text-base font-bold uppercase tracking-wider text-white shadow-[0_0_50px_rgba(46,155,255,0.4)] transition-all duration-300 hover:scale-[1.03] hover:bg-accent-soft hover:shadow-[0_0_70px_rgba(46,155,255,0.55)] sm:px-14 sm:py-6 sm:text-lg"
            >
              <Send className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              Написать в Telegram
            </a>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <ul className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex items-center justify-between gap-2 px-5 py-4 transition-all duration-300 hover:border-accent/50 hover:bg-accent/[0.06]"
                >
                  <span>
                    <span className="block text-sm font-bold">{social.label}</span>
                    <span className="block text-xs text-white/45">{social.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
