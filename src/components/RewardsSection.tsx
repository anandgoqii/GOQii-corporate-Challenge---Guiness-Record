import {useCallback, useEffect, useRef, useState} from 'react';
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Gift,
  Laptop,
  Speaker,
} from 'lucide-react';
import {useReducedMotion} from 'motion/react';
import {REWARD_CAROUSEL_ITEMS, REWARD_TERMS_SUMMARY} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {RevealBlock} from './MotionPrimitives';

const AUTO_ADVANCE_MS = 3500;
const TOTAL_ITEMS = REWARD_CAROUSEL_ITEMS.length;

export function RewardsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToSlide = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    const clamped = Math.max(0, Math.min(index, TOTAL_ITEMS - 1));
    setActiveSlide(clamped);

    if (!container) {
      return;
    }

    const targetCard = container.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      const maxScrollLeft = Math.max(0, container.scrollWidth - container.clientWidth);
      container.scrollTo({
        left: Math.min(targetCard.offsetLeft, maxScrollLeft),
        behavior: 'smooth',
      });
    }
  }, []);

  const handleNext = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) {
      scrollToSlide((activeSlide + 1) % TOTAL_ITEMS);
      return;
    }
    const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 8;
    if (atEnd || activeSlide >= TOTAL_ITEMS - 1) {
      scrollToSlide(0);
    } else {
      scrollToSlide(activeSlide + 1);
    }
  }, [activeSlide, scrollToSlide]);

  const handlePrev = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) {
      scrollToSlide(activeSlide <= 0 ? TOTAL_ITEMS - 1 : activeSlide - 1);
      return;
    }
    if (container.scrollLeft <= 8 || activeSlide <= 0) {
      scrollToSlide(TOTAL_ITEMS - 1);
    } else {
      scrollToSlide(activeSlide - 1);
    }
  }, [activeSlide, scrollToSlide]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      handleNext();
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, handleNext]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || container.children.length < 2) {
      return;
    }
    const first = container.children[0] as HTMLElement;
    const second = container.children[1] as HTMLElement;
    const stepWidth = second.offsetLeft - first.offsetLeft;
    if (stepWidth > 0) {
      const idx = Math.round(container.scrollLeft / stepWidth);
      setActiveSlide(Math.max(0, Math.min(idx, TOTAL_ITEMS - 1)));
    }
  };

  const renderGraphicVisual = (
    kind: 'photo' | 'speaker' | 'treadmill' | 'laptop' | 'more',
    name: string,
  ) => {
    const Icon =
      kind === 'speaker'
        ? Speaker
        : kind === 'treadmill'
          ? Activity
          : kind === 'laptop'
            ? Laptop
            : Gift;

    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F5EF] via-white to-[#EFECE3] p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#10152E]/10 bg-white text-[#F47721] shadow-xs">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="mt-4 font-display text-sm font-bold tracking-wider uppercase text-[#10152E]/70">
          {name}
        </span>
      </div>
    );
  };

  return (
    <section
      id="rewards"
      className="relative overflow-hidden border-t border-[#F2B544]/20 bg-[#182044] py-20 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-[380px] w-[380px] rounded-full bg-[#F2B544]/10 blur-3xl"
      />

      <div
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <RevealBlock>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
              05 · Rewards
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              ₹50L+ in Rewards.
            </h2>
          </RevealBlock>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reward"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#10152E]/60 text-white transition-colors hover:border-[#F47721] hover:bg-[#F47721]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reward"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#10152E]/60 text-white transition-colors hover:border-[#F47721] hover:bg-[#F47721]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Auto-Advancing Carousel: Slides through the last image, then smoothly returns to the first */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="mt-10 flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          role="region"
          aria-label="Campaign rewards carousel"
        >
          {REWARD_CAROUSEL_ITEMS.map((item) => (
            <article
              key={item.index}
              className="group flex w-[82%] shrink-0 snap-start flex-col sm:w-[44%] lg:w-[30%]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#F2B544]/25 bg-[#F7F5EF] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                {item.imageSrc && item.imageAlt ? (
                  <MediaFrame
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackTitle={item.name}
                  />
                ) : (
                  renderGraphicVisual(item.accentKind, item.name)
                )}
              </div>

              <div className="mt-4">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#F2B544]">
                  {item.label}
                </span>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {item.name}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/70">{REWARD_TERMS_SUMMARY}</p>
      </div>
    </section>
  );
}
