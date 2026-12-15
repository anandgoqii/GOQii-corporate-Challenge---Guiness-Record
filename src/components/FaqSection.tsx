import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {FAQ_ITEMS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => ({
    [FAQ_ITEMS[0]?.id ?? '']: true,
  }));

  const handleToggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="faqs"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 lg:py-28 text-[#25283A]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="text-left sm:text-center">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
            07 · Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
            Essential campaign answers.
          </h2>
        </RevealBlock>

        <RevealBlock
          delay={0.08}
          className="mt-12 divide-y divide-[#10152E]/10 border-y border-[#10152E]/10"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full min-h-[60px] items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#F47721] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F47721]"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#10152E]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#737787] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F47721]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${item.id}-panel`}
                      initial={prefersReducedMotion ? false : {opacity: 0, y: -4}}
                      animate={{opacity: 1, y: 0}}
                      exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                      transition={{duration: 0.18}}
                      className="pb-6 pr-8 pt-1"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-[#25283A]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </RevealBlock>
      </div>
    </section>
  );
}
