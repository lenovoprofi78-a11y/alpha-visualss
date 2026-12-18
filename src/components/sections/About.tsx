import { Clapperboard, Smartphone, Award } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const FACTS = [
  { icon: Clapperboard, label: '2+ года' , detail: 'профессионального монтажа' },
  { icon: Smartphone, label: 'Все платформы', detail: 'YouTube, Reels, Shorts, реклама' },
  { icon: Award, label: 'Под ключ', detail: 'от исходников до готового ролика' },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="glow-accent absolute -left-40 top-1/3 h-[36rem] w-[36rem] opacity-50"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/25 via-transparent to-transparent blur-2xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="/photo_2026-07-24_16-34-29.jpg"
                  alt="Данил - CEO ALPHA VISUAL"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-ink-950/70 px-4 py-2 font-display text-[9px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur">
                  Данил - CEO ALPHA VISUAL
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                kicker="Обо мне"
                title="Монтаж — это не склейка кадров, а история, которая работает"
                description="Более двух лет занимаюсь видеомонтажом и помогаю экспертам, предпринимателям и создателям контента говорить со своей аудиторией через видео. Беру на себя весь путь: от сырых исходников до готового ролика, который не стыдно опубликовать."
              />
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-white/60">
                Работаю на результат: понимаю, как удержать внимание в первые секунды и не потерять
                его в середине. Никаких шаблонов — только монтаж под вашу задачу, стиль и платформу.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FACTS.map((fact, i) => {
                const Icon = fact.icon;
                return (
                  <Reveal key={fact.label} delay={150 + i * 90}>
                    <div className="card-surface h-full p-5 transition-colors duration-300 hover:border-accent/40">
                      <Icon className="mb-4 h-5 w-5 text-accent" />
                      <p className="font-display text-base font-bold">{fact.label}</p>
                      <p className="mt-1 text-sm leading-[1.7] text-white/50">{fact.detail}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
