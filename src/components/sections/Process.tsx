import { ChevronDown, ChevronRight } from 'lucide-react';
import { STEPS } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Process() {
  return (
    <section id="process" className="relative bg-ink-850 py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            kicker="Процесс"
            title="Как мы работаем"
            description="Простой и понятный путь от идеи до готового видео."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop connector line */}
          <div
            className="absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block"
            aria-hidden="true"
          />
          {/* Mobile vertical connector */}
          <div
            className="absolute left-[calc(2rem+1px)] top-4 bottom-4 w-px bg-gradient-to-b from-accent/40 via-accent/25 to-transparent lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isLast = i === STEPS.length - 1;
              return (
                <li key={step.number} className="relative h-full">
                  <Reveal delay={i * 100} className="h-full">
                    <article className="card-surface group relative flex h-full flex-col bg-ink-850 p-6 transition-all duration-500 hover:border-accent/40">
                      <span
                        className="pointer-events-none absolute right-5 top-4 font-display text-4xl font-extrabold text-white/[0.06] transition-colors duration-500 group-hover:text-accent/25"
                        aria-hidden="true"
                      >
                        {step.number}
                      </span>
                      <span className="relative z-10 mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25 transition-all duration-500 group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-base font-semibold">{step.title}</h3>
                      <p className="mt-3 text-base leading-[1.7] text-white/55">
                        {step.description}
                      </p>
                    </article>
                  </Reveal>

                  {/* Arrow between steps */}
                  {!isLast && (
                    <>
                      <ChevronRight
                        className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-accent lg:block"
                        aria-hidden="true"
                      />
                      <ChevronDown
                        className="absolute -bottom-6 left-8 h-5 w-5 text-accent lg:hidden"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
