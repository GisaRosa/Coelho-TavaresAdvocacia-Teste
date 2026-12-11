import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { SpecialtyFAQ } from '@/data/specialties';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

interface FaqAccordionProps {
  items: SpecialtyFAQ[];
  idPrefix: string;
  defaultOpenIndex?: number | null;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  idPrefix,
  defaultOpenIndex = 0,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setOpenIndex(defaultOpenIndex);
  }, [idPrefix, defaultOpenIndex]);

  return (
    <div className="space-y-2.5">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `faq-btn-${idPrefix}-${idx}`;
        const panelId = `faq-panel-${idPrefix}-${idx}`;
        const paragraphs = faq.answer.split('\n\n').filter(Boolean);

        return (
          <div
            key={`${idPrefix}-${idx}`}
            className={`transition-colors duration-200 ${
              isOpen
                ? 'bg-navy text-white'
                : 'bg-white text-navy hover:bg-gold-soft/75'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex min-h-[64px] w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
              >
                <span className="font-sans text-[0.98rem] font-semibold leading-snug sm:text-[1.08rem]">
                  {faq.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-200 ${
                    isOpen
                      ? 'bg-gold text-navy'
                      : 'bg-paper text-navy group-hover:bg-navy group-hover:text-gold'
                  }`}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-7 pt-1 sm:px-7 sm:pb-8">
                    <div className="max-w-[65ch] space-y-3.5 text-sm leading-[1.8] text-white/88 sm:text-[0.96rem]">
                      {paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
