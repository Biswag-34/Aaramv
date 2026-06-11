import Link from 'next/link';
import { MapPin, Navigation } from 'lucide-react';

type Locality = {
  name: string;
  count: number;
  note: string;
};

type MicroMarketMapProps = {
  localities: Locality[];
};

const geoPositions: Record<string, { left: string; top: string; label: string }> = {
  Hebbal: { left: '25%', top: '25%', label: 'NW' },
  Indiranagar: { left: '45%', top: '52%', label: 'CE' },
  Whitefield: { left: '79%', top: '49%', label: 'E' },
  'Sarjapur Road': { left: '63%', top: '79%', label: 'SE' },
};

export function MicroMarketMap({ localities }: MicroMarketMapProps) {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] border border-estate-ink/10 bg-[#edf5ec] p-4 shadow-[0_24px_70px_rgba(6,35,58,0.12)]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 860 520" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="mapGrid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="rgba(6,35,58,0.055)" strokeWidth="1" />
          </pattern>
          <filter id="roadShadow" x="-8%" y="-8%" width="116%" height="116%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#06233a" floodOpacity="0.12" />
          </filter>
        </defs>

        <rect width="860" height="520" fill="#edf5ec" />
        <rect width="860" height="520" fill="url(#mapGrid)" />

        <path d="M0 84 C92 52 168 60 246 92 C330 126 416 112 504 72 C628 18 730 56 860 88 L860 0 L0 0Z" fill="#dff1e7" opacity="0.88" />
        <path d="M0 386 C92 420 186 388 262 344 C356 290 462 294 560 334 C664 376 756 394 860 360 L860 520 L0 520Z" fill="#d9eee2" opacity="0.82" />
        <path d="M594 64 C684 80 740 142 748 218 C760 322 660 356 578 304 C512 262 502 180 542 112 C554 90 570 72 594 64Z" fill="#f6fbf6" opacity="0.9" />
        <path d="M108 282 C144 250 204 260 226 304 C254 362 190 424 128 396 C80 374 70 318 108 282Z" fill="#e1f1f4" opacity="0.78" />
        <path d="M632 364 C700 332 786 360 810 424 C830 480 762 520 688 498 C620 478 580 390 632 364Z" fill="#e2f1f7" opacity="0.72" />

        <text x="104" y="126" className="map-area-label">Yelahanka</text>
        <text x="126" y="212" className="map-area-label map-area-label-strong">Hebbal</text>
        <text x="352" y="270" className="map-area-label">Indiranagar</text>
        <text x="468" y="224" className="map-area-label">KR Puram</text>
        <text x="642" y="230" className="map-area-label map-area-label-strong">Whitefield</text>
        <text x="526" y="356" className="map-area-label">Bellandur</text>
        <text x="610" y="440" className="map-area-label map-area-label-strong">Sarjapur Road</text>
        <text x="338" y="382" className="map-area-label">Koramangala</text>

        <g filter="url(#roadShadow)">
          <path d="M-20 240 C104 214 190 224 286 198 C402 166 492 136 618 142 C728 148 802 120 884 82" className="map-expressway-casing" />
          <path d="M-20 240 C104 214 190 224 286 198 C402 166 492 136 618 142 C728 148 802 120 884 82" className="map-expressway" />

          <path d="M170 -18 C204 86 248 158 318 230 C392 306 482 388 576 548" className="map-expressway-casing" />
          <path d="M170 -18 C204 86 248 158 318 230 C392 306 482 388 576 548" className="map-expressway" />

          <path d="M72 352 C192 330 302 336 420 296 C542 254 654 252 842 276" className="map-arterial-casing" />
          <path d="M72 352 C192 330 302 336 420 296 C542 254 654 252 842 276" className="map-arterial" />

          <path d="M302 42 C346 142 414 206 506 260 C620 328 704 386 832 418" className="map-arterial-casing" />
          <path d="M302 42 C346 142 414 206 506 260 C620 328 704 386 832 418" className="map-arterial" />

          <path d="M450 516 C470 432 506 358 582 300 C646 252 702 218 838 198" className="map-arterial-casing" />
          <path d="M450 516 C470 432 506 358 582 300 C646 252 702 218 838 198" className="map-arterial" />
        </g>

        <path d="M36 124 C128 152 190 176 264 230" className="map-minor-road" />
        <path d="M78 430 C162 386 218 340 280 276" className="map-minor-road" />
        <path d="M238 92 C290 156 344 212 408 250" className="map-minor-road" />
        <path d="M316 414 C378 360 432 320 502 288" className="map-minor-road" />
        <path d="M506 112 C568 176 616 222 694 256" className="map-minor-road" />
        <path d="M584 392 C646 354 704 326 812 314" className="map-minor-road" />
        <path d="M646 112 C674 176 710 224 784 264" className="map-minor-road" />
        <path d="M226 474 C276 418 342 380 416 350" className="map-minor-road" />

        <path d="M198 216 C292 198 366 174 468 152 C568 130 660 142 766 118" className="map-route-active" />
        <circle cx="198" cy="216" r="5" className="map-route-dot" />
        <circle cx="766" cy="118" r="5" className="map-route-dot" />
      </svg>

      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-estate-ink/10 bg-white/92 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-estate-ink shadow-[0_10px_28px_rgba(6,35,58,0.1)]">
        <Navigation size={14} className="text-estate-bronze" aria-hidden="true" />
        Bangalore map lens
      </div>

      {localities.map((locality, index) => {
        const position = geoPositions[locality.name] ?? { left: `${30 + index * 12}%`, top: `${35 + index * 10}%`, label: 'BLR' };
        return (
          <Link
            key={locality.name}
            href={`/listings?locality=${encodeURIComponent(locality.name)}`}
            className="map-marker-float group absolute w-[8.4rem] -translate-x-1/2 -translate-y-1/2"
            style={{ left: position.left, top: position.top, animationDelay: `${index * 0.28}s` }}
            title={`${locality.name}: ${locality.note}`}
          >
            <span className="map-marker-ring absolute left-1/2 top-[1.15rem] size-8 rounded-full bg-estate-bronze/24" />
            <span className="relative grid gap-1 rounded-[0.9rem] border border-white bg-white p-2 shadow-[0_14px_34px_rgba(6,35,58,0.18)] transition duration-300 group-hover:-translate-y-1">
              <span className="flex items-center justify-between gap-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-estate-ink text-estate-gold">
                  <MapPin size={14} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-estate-mist px-2 py-1 text-[0.56rem] font-black tracking-[0.14em] text-estate-bronze">
                  {position.label}
                </span>
              </span>
              <span className="block truncate font-display text-[0.95rem] font-semibold leading-none text-estate-ink">{locality.name}</span>
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.12em] text-estate-slate">
                {locality.count} options
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
