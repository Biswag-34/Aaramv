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
      <h2 className="mt-2 font-display text-[2rem] font-semibold leading-[1.02] text-estate-ink sm:mt-3 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-6 text-estate-slate sm:mt-4 sm:text-lg sm:leading-7">{description}</p>
      ) : null}
    </div>
  );
}
