import { SERVICES } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Services() {
  return (
    <section id="services" className="relative bg-ink-850 py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            kicker="Услуги"
            title="Что я делаю для вашего контента"
            description="Полный цикл видеомонтажа: от первого среза до финального звука и цвета."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 90} className="h-full">
                <div className="group h-full rounded-2xl bg-gradient-to-br from-violet-500/40 to-blue-500/20 p-[1px] transition-all duration-500 hover:from-violet-500/70 hover:to-blue-500/40">
                <article className="flex h-full flex-col rounded-2xl bg-[#0f0f17] p-6 transition-all duration-500 group-hover:-translate-y-1.5">
                  <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25 transition-all duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-4 flex-1 text-base leading-[1.7] text-white/55">
                    {service.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold text-white/50"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
