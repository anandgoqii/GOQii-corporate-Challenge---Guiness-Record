import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS, CHALLENGE_METRICS} from '../data/campaignData';
import {CountdownClock} from './CountdownClock';
import {MediaFrame} from './MediaFrame';
import {AnimatedStatValue, ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function ChallengeSection() {
  return (
    <section id="challenge" className="bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 text-[#25283A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Editorial Narrative & Oversized Light Stat Blocks */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
                01 · The Challenge · {CAMPAIGN_FACTS.challengeDates}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                One shared step goal across workplaces in India.
              </h2>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#25283A]">
                Running from {CAMPAIGN_FACTS.challengeDates}, {CAMPAIGN_FACTS.name} unites{' '}
                {CAMPAIGN_FACTS.organisationsReach} for 30 days to complete{' '}
                {CAMPAIGN_FACTS.cumulativeStepTarget} (averaging {CAMPAIGN_FACTS.dailyStepTarget} a
                day), backed by a ₹50L+ rewards pool.
              </p>
            </RevealBlock>

            {/* 4 Large Editorial Statistic Blocks with count-up animation */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-[#10152E]/15 pt-8">
              {CHALLENGE_METRICS.map((item, idx) => (
                <RevealBlock
                  key={item.label}
                  delay={idx * 0.06}
                  className="border-b border-[#10152E]/10 pb-6"
                >
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
                    <span className="inline-block h-1.5 w-5 bg-[#F47721]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <div className="mt-3 font-display text-3xl sm:text-4xl font-black tracking-tight text-[#10152E] tabular-nums">
                    <AnimatedStatValue
                      targetNumber={item.targetNumber}
                      prefix={item.prefix}
                      suffix={item.suffix}
                      format={item.format}
                      fallbackValue={item.value}
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#737787]">{item.detail}</p>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Right column: Full-height editorial photography with mask reveal */}
          <div className="lg:col-span-6">
            <ImageMaskReveal className="relative h-full min-h-[360px] sm:min-h-[460px] overflow-hidden rounded-lg border border-[#10152E]/10 shadow-[0_24px_60px_-20px_rgba(16,21,46,0.18)]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.challengeWalkers}
                alt="Corporate colleagues walking together across an architectural city plaza at sunrise"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Corporate teams walking together across India"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E]/85 via-[#10152E]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wider uppercase text-[#F2B544]">
                  {CAMPAIGN_FACTS.challengeDates} · {CAMPAIGN_FACTS.organisationsReach}
                </p>
                <p className="mt-1.5 max-w-md text-sm sm:text-base font-medium text-white">
                  Complete 3,00,000 steps in 30 days. Missed days can be made up across the
                  challenge month.
                </p>
              </div>
            </ImageMaskReveal>
          </div>
        </div>

        {/* Clean Unified Pricing & Countdown Strip */}
        <RevealBlock className="mt-14 grid grid-cols-1 items-center gap-8 rounded-lg border border-[#10152E]/12 bg-white p-6 sm:p-8 lg:grid-cols-12 shadow-[0_18px_48px_-22px_rgba(16,21,46,0.14)]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
              Corporate Registration Pricing
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#10152E]">
              Register before {CAMPAIGN_FACTS.registrationCloseShort}
            </h3>
            <p className="font-display text-lg sm:text-2xl font-black tracking-tight text-[#10152E]">
              <span className="text-[#F47721]">{CAMPAIGN_FACTS.priceLabel}</span>
              <span className="mx-2 text-[#10152E]/30">·</span>
              <span>Registrations close {CAMPAIGN_FACTS.registrationCloseShort}</span>
            </p>
            <p className="text-sm text-[#737787]">
              Challenge window: {CAMPAIGN_FACTS.challengeDates} · Averaged organisation leaderboard
              scores ensure fair competition across workplaces of all sizes.
            </p>
            <div className="pt-1">
              <a
                href="#register"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F47721] px-6 py-3 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
              >
                <span>Register Your Organisation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CountdownClock variant="light" />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
