import {ArrowRight} from 'lucide-react';
import {REWARD_SHOWCASE} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function RewardsSection() {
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
              ₹50 lakh+ in rewards and global corporate recognition.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-[#737787]">
              Celebrating sustained daily commitment, standout corporate participation, and
              collective milestones across the 30-day campaign.
            </p>
          </RevealBlock>
        </div>

        {/* Light Product Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {REWARD_SHOWCASE.map((item, idx) => (
            <RevealBlock key={item.index} delay={idx * 0.08} className="flex flex-col">
              <ImageMaskReveal className="aspect-[4/3] overflow-hidden rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] shadow-[0_20px_50px_-18px_rgba(16,21,46,0.16)]">
                <MediaFrame
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  fallbackTitle={item.title}
                />
              </ImageMaskReveal>

              <div className="mt-6 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#F47721]">
                    {item.prizeLabel}
                  </span>
                  <span className="h-px flex-1 bg-[#F2B544]/40" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#10152E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#737787]">
                  {item.description}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Clean Summary Callout Strip on Warm Ivory */}
        <RevealBlock className="mt-14 flex flex-col justify-between gap-6 rounded-lg border border-[#F2B544]/40 bg-[#F7F5EF] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D92D27]">
              Campaign Incentive Pool · ₹50 Lakh+
            </p>
            <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[#25283A]">
              Exact category allocations, milestone structures, and official recognition terms are
              shared directly with registered corporate coordinators.
            </p>
          </div>
          <a
            href="#register"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#10152E] px-6 py-3 text-xs font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#182044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10152E]"
          >
            <span>Request Rewards Prospectus</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </RevealBlock>
      </div>
    </section>
  );
}
