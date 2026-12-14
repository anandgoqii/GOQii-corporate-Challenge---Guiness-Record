import {ArrowRight} from 'lucide-react';
import {ADDITIONAL_REWARDS, MARQUEE_REWARDS, REWARD_TERMS} from '../data/campaignData';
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
              ₹50 lakh+ prize pool across lucky draws, top winners, and milestones.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-[#737787]">
              Celebrate 30 days of 10,000 daily steps from 1 February – 2 March 2027 with headline
              prizes and milestone rewards across participating organisations.
            </p>
          </RevealBlock>
        </div>

        {/* Top 4 Marquee Rewards Product Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MARQUEE_REWARDS.map((item, idx) => (
            <RevealBlock key={item.index} delay={idx * 0.06} className="flex flex-col">
              <ImageMaskReveal className="aspect-[4/3] overflow-hidden rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] shadow-[0_20px_50px_-18px_rgba(16,21,46,0.16)]">
                <MediaFrame
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  fallbackTitle={item.name}
                />
              </ImageMaskReveal>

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
            </RevealBlock>
          ))}
        </div>

        {/* Additional Rewards Row: Marshall speaker, JBL speaker, Treadmill, Laptop */}
        <div className="mt-12 border-t border-[#10152E]/12 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#10152E]">
              Additional Campaign Rewards
            </h3>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#737787]">
              Part of the ₹50 Lakh+ Prize Pool
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_REWARDS.map((reward, idx) => (
              <RevealBlock
                key={reward.index}
                delay={idx * 0.05}
                className="rounded-lg border border-[#10152E]/12 bg-[#F7F5EF] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-black tracking-widest text-[#F47721] tabular-nums">
                    {reward.index}
                  </span>
                  <span className="text-xs font-semibold text-[#737787]">{reward.category}</span>
                </div>
                <h4 className="mt-3 font-display text-xl font-extrabold text-[#10152E]">
                  {reward.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#25283A]">
                  {reward.description}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Rewards Terms & Conditions + CTA Strip */}
        <RevealBlock className="mt-12 rounded-lg border border-[#F2B544]/40 bg-[#F7F5EF] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D92D27]">
                Rewards Terms &amp; Conditions · ₹50 Lakh+ Prize Pool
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
