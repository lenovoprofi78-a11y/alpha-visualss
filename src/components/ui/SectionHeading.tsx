interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ kicker, title, description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        {kicker}
        {centered && <span className="h-px w-8 bg-accent/60" aria-hidden="true" />}
      </p>
      <h2 className="font-display text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-[1.7] text-white/60 sm:text-lg">{description}</p>
      )}
    </div>
  );
}
