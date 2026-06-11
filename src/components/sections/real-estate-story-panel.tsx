type StoryVariant = 'consult' | 'touchpoints' | 'micromarket';

type RealEstateStoryPanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  variant: StoryVariant;
};

const storyLabels: Record<StoryVariant, string> = {
  consult: 'Home to key',
  touchpoints: 'Brochure, visit, call',
  micromarket: 'Area route',
};

function DrawPath({ d, delay = '0s', className = '' }: { d: string; delay?: string; className?: string }) {
  return (
    <path
      className={`story-draw-path ${className}`}
      d={d}
      pathLength={1}
      style={{ animationDelay: delay }}
    />
  );
}

function ConsultArt() {
  return (
    <>
      <DrawPath d="M42 210 C84 188 118 190 144 206" />
      <DrawPath d="M144 206 L144 166 L188 130 L232 166 L232 220 L202 220 L202 190 L174 190 L174 220 L232 220" delay="0.25s" />
      <DrawPath d="M232 220 C302 220 340 196 392 198 C440 200 462 214 498 204" delay="0.8s" />
      <DrawPath d="M498 204 C480 190 482 164 500 150 C524 132 560 148 560 178 C560 204 536 222 512 214 C492 208 482 190 490 172 C500 196 530 200 548 184 L624 184 L624 202 L644 202 L644 184 L666 184 L666 172 L694 172" delay="1.15s" />
    </>
  );
}

function TouchpointArt() {
  return (
    <>
      <DrawPath d="M64 214 C98 196 124 196 148 212" />
      <DrawPath d="M148 212 L148 138 L212 138 L234 160 L234 222 L148 222 L148 162 L212 162 M166 182 L212 182 M166 202 L198 202" delay="0.2s" />
      <DrawPath d="M234 212 C278 224 306 196 340 186" delay="0.75s" />
      <DrawPath d="M340 186 L340 142 L436 142 L436 222 L340 222 L340 166 L436 166 M364 126 L364 152 M412 126 L412 152 M362 188 L384 188 M402 188 L420 188 M362 206 L384 206 M402 206 L420 206" delay="1s" />
      <DrawPath d="M436 186 C476 176 500 198 530 206" delay="1.65s" />
      <DrawPath d="M530 206 C514 206 504 196 504 182 L504 166 C504 152 514 142 530 142 L642 142 C658 142 668 152 668 166 L668 182 C668 196 658 206 642 206 Z" delay="1.9s" />
      <DrawPath d="M574 166 C566 174 566 188 578 196 C590 204 606 202 614 192 L604 182 C600 186 594 186 588 182 C582 178 580 172 584 168 Z" delay="2.2s" />
    </>
  );
}

function MicroMarketArt() {
  return (
    <>
      <DrawPath d="M48 214 C112 150 178 220 228 168 C214 142 232 116 260 118 C290 120 306 150 288 174 C276 190 260 208 260 208 C260 208 244 190 228 168" />
      <DrawPath d="M260 202 C320 214 362 174 410 162" delay="0.65s" />
      <DrawPath d="M410 222 L410 154 L446 154 L446 222 M446 222 L446 128 L488 128 L488 222 M488 222 L488 168 L524 168 L524 222" delay="1s" />
      <DrawPath d="M524 172 C560 160 586 166 618 194 C606 170 624 142 654 144 C684 146 698 176 680 200 C668 216 654 230 654 230 C654 230 638 212 618 194" delay="1.55s" />
    </>
  );
}

export function RealEstateStoryPanel({ eyebrow, title, description, variant }: RealEstateStoryPanelProps) {
  return (
    <div className="relative isolate min-h-[320px] overflow-hidden rounded-[1.6rem] border border-estate-ink/10 bg-estate-ink p-5 text-white shadow-[0_24px_70px_rgba(6,35,58,0.14)] sm:min-h-[340px] sm:rounded-[2rem] sm:p-6">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_18%,rgba(217,244,255,0.16),transparent_32%),radial-gradient(circle_at_86%_18%,rgba(255,138,91,0.14),transparent_30%),linear-gradient(135deg,#06233A_0%,#0B4D5F_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[56%] bg-gradient-to-t from-estate-bronze/12 to-transparent" />
      <svg
        className="absolute bottom-3 left-0 -z-10 h-[42%] w-full text-estate-gold"
        viewBox="0 0 720 270"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {variant === 'consult' ? <ConsultArt /> : null}
        {variant === 'touchpoints' ? <TouchpointArt /> : null}
        {variant === 'micromarket' ? <MicroMarketArt /> : null}
      </svg>
      <div className="relative max-w-xl">
        <p className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-estate-gold">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-white/72">{description}</p>
        <p className="mt-4 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-estate-gold/90">
          {storyLabels[variant]}
        </p>
      </div>
    </div>
  );
}
