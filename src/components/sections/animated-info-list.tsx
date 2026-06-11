'use client';

import { CalendarDays, ClipboardList, Compass, MapPin, MessageCircle, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  calendar: CalendarDays,
  clipboard: ClipboardList,
  compass: Compass,
  mapPin: MapPin,
  message: MessageCircle,
  shield: ShieldCheck,
  trending: TrendingUp,
};

type AnimatedInfoItem = {
  icon?: keyof typeof iconMap;
  title: string;
  copy: string;
  cta?: string;
  href?: string;
};

type AnimatedInfoListProps = {
  items: AnimatedInfoItem[];
  dark?: boolean;
};

export function AnimatedInfoList({ items, dark = false }: AnimatedInfoListProps) {
  return (
    <div className="grid content-center gap-2.5">
      {items.map((item, index) => {
        const Icon = item.icon ? iconMap[item.icon] : null;
        return (
          <motion.a
            key={item.title}
            href={item.href ?? '#consultation'}
            className={`group flex items-start gap-3 rounded-[1.05rem] border p-3 shadow-[0_12px_34px_rgba(6,35,58,0.08)] backdrop-blur transition ${
              dark
                ? 'border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.1]'
                : 'border-estate-ink/10 bg-white text-estate-ink hover:bg-estate-pearl'
            }`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ x: 6 }}
          >
            {Icon ? (
              <span className={`grid size-10 shrink-0 place-items-center rounded-full ${dark ? 'bg-estate-gold text-estate-ink' : 'bg-estate-ink text-estate-gold'}`}>
                <Icon size={18} aria-hidden />
              </span>
            ) : null}
            <span>
              <span className="block font-display text-[1.25rem] font-semibold leading-tight">{item.title}</span>
              <span className={`mt-1 block text-xs leading-5 ${dark ? 'text-white/68' : 'text-estate-slate'}`}>{item.copy}</span>
              {item.cta ? (
                <span className={`mt-2 inline-block text-xs font-bold ${dark ? 'text-estate-gold' : 'text-estate-copper'}`}>
                  {item.cta}
                </span>
              ) : null}
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
