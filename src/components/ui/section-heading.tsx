type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-estate-bronze">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-estate-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-estate-slate sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
