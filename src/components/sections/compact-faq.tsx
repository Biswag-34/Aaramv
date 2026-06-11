'use client';

import { motion } from 'framer-motion';

type FaqItem = {
  question: string;
  answer: string;
};

type CompactFaqProps = {
  items: FaqItem[];
};

export function CompactFaq({ items }: CompactFaqProps) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-estate-ink/10 bg-white shadow-[0_14px_40px_rgba(6,35,58,0.08)]">
      {items.map((item, index) => (
        <motion.details
          key={item.question}
          className="group border-b border-estate-ink/10 last:border-b-0"
          open={index === 0}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-bold text-estate-ink">
            {item.question}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-estate-mist text-estate-bronze transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="px-4 pb-3 text-xs leading-5 text-estate-slate sm:text-sm sm:leading-6">
            {item.answer}
          </p>
        </motion.details>
      ))}
    </div>
  );
}
