import {useRef, useState} from 'react';
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Laptop,
  Speaker,
} from 'lucide-react';
import {CAMPAIGN_FACTS, REWARD_CAROUSEL_ITEMS, REWARD_TERMS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {RevealBlock} from './MotionPrimitives';

export function RewardsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(index, REWARD_CAROUSEL_ITEMS.length - 1));
    setActiveSlide(clamped);
    const container = scrollContainerRef.current;
    if (!container) {
      return;
    }
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || container.children.length === 0) {
      return;
    }
    const firstChild = container.children[0] as HTMLElement;
    const stepWidth = firstChild.offsetWidth + 24;
    if (stepWidth > 0) {
      const idx = Math.round(container.scrollLeft / stepWidth);
      setActiveSlide(Math.max(0, Math.min(idx, REWARD_CAROUSEL_ITEMS.length - 1)));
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
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#10152E]/10 bg-white text-[#F47721] shadow-sm">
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
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 lg:py-28 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              05 · Rewards &amp; Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              ₹50L+ rewards pool across bumper wins, top prizes, and milestones.
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous reward"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#10152E]/15 bg-white text-[#10152E] transition-colors hover:border-[#F47721] hover:text-[#F47721] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide >= REWARD_CAROUSEL_ITEMS.length - 1}
              aria-label="Next reward"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#10152E]/15 bg-white text-[#10152E] transition-colors hover:border-[#F47721] hover:text-[#F47721] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </RevealBlock>
        </div>

        {/* Swipeable Rewards Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          role="region"
          aria-label="Campaign rewards carousel"
        >
          {REWARD_CAROUSEL_ITEMS.map((item) => (
            <article
              key={item.index}
              className="group flex w-[84%] shrink-0 snap-start flex-col sm:w-[46%] lg:w-[31%]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] shadow-[0_20px_50px_-18px_rgba(16,21,46,0.16)] transition-transform duration-300 group-hover:-translate-y-1">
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

              <div className="mt-5 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#F47721]">
                    {item.label}
                  </span>
                  <span className="h-px flex-1 bg-[#F2B544]/45" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#10152E]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#737787]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Slide Selector Dots */}
        <div className="mt-4 flex items-center justify-center gap-2" aria-label="Reward slides">
          {REWARD_CAROUSEL_ITEMS.map((item, idx) => (
            <button
              key={item.index}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View ${item.name}`}
              aria-current={activeSlide === idx ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${
                activeSlide === idx ? 'w-7 bg-[#F47721]' : 'w-2 bg-[#10152E]/20 hover:bg-[#10152E]/40'
              }`}
            />
          ))}
        </div>

        {/* Rewards Terms & Conditions + CTA Strip */}
        <RevealBlock className="mt-10 rounded-lg border border-[#F2B544]/40 bg-[#F7F5EF] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D92D27]">
                Rewards Terms &amp; Conditions · {CAMPAIGN_FACTS.prizePool}
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-[#25283A]">
                {REWARD_TERMS.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
            <a
              href="#register"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#10152E] px-6 py-3 text-xs font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#182044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10152E]"
            >
              <span>Register Organisation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
