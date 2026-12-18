import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '@/data/content';
import type { Project, ProjectCategory } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const textShadow = { textShadow: '0 2px 12px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.9)' };
interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project, onPlay }: { project: any; onPlay: (url: string) => void }) {
  const portrait = project.aspect === 'portrait';
  return (
    <a
      href={project.videoUrl ?? '#portfolio'}
              onClick={(e) => {
          if (project.videoUrl && project.videoUrl.includes('embed')) {
            e.preventDefault();
            onPlay(project.videoUrl);
          } else if (!project.videoUrl) {
            e.preventDefault();
          }
        }}
      className={`group relative block overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-800 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_60px_-20px_rgba(46,155,255,0.35)] ${
        portrait ? 'aspect-[9/14]' : 'aspect-video'
      }`}
      aria-label={project.title}
    >
      <img
        src={project.thumbnail}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-black/50 transition-all duration-300 group-hover:bg-black/60 group-hover:brightness-125" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-ink-950/50 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:opacity-100">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent p-5 pt-14"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="flex items-end justify-between gap-3">
          <h3
            className="font-display text-sm font-semibold leading-snug text-gray-200 sm:text-base"
            style={textShadow}
          >
            {project.title}
          </h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-white/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
      </div>
    </a>
  );
}

export function Portfolio() {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all');
  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === active);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            kicker="Портфолио"
            title="Работы, которые говорят сами за себя"
            description="Монтаж под задачу: длинные форматы, короткие видео и коммерческие проекты."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActive('all')}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                active === 'all'
                  ? 'bg-accent text-white shadow-[0_0_24px_rgba(46,155,255,0.35)]'
                  : 'border border-white/12 bg-white/[0.03] text-white/60 hover:border-accent/50 hover:text-white'
              }`}
            >
              Все
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  active === cat.id
                    ? 'bg-accent text-white shadow-[0_0_24px_rgba(46,155,255,0.35)]'
                    : 'border border-white/12 bg-white/[0.03] text-white/60 hover:border-accent/50 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 90}>
              <ProjectCard project={project} onPlay={(url) => setActiveVideo(url)} />
            </Reveal>
          ))}
        </div>
         {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setActiveVideo(null)}>
            <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setActiveVideo(null)} className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black transition">✕</button>
              <iframe src={`${activeVideo}?autoplay=1&rel=0`} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen title="Video player" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
