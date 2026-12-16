import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_FACTS, CHALLENGE_METRICS} from '../data/campaignData';
import {CountdownClock} from './CountdownClock';
import {AnimatedStatValue, RevealBlock} from './MotionPrimitives';

export function ChallengeSection() {
  return (
    <section id="challenge" className="bg-[#F7F5EF] py-20 sm:py-24 text-[#25283A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              01 · The Challenge
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              Four Numbers. One Shared Stride.
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#737787]">
            {CAMPAIGN_FACTS.challengeDates} · Across India
          </p>
        </RevealBlock>

        {/* Four Large Animated Figures */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-y border-[#10152E]/15 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#10152E]/12">
          {CHALLENGE_METRICS.map((item, idx) => (
            <RevealBlock
              key={item.unit}
              delay={idx * 0.06}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="font-display text-[clamp(2.75rem,4.5vw,4rem)] font-black leading-none tracking-tight text-[#10152E] tabular-nums">
                <AnimatedStatValue
                  targetNumber={item.targetNumber}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  format={item.format}
                  fallbackValue={item.value}
                />
              </div>
              <div className="mt-3 text-sm font-extrabold tracking-[0.14em] uppercase text-[#F47721]">
                {item.unit}
              </div>
              <p className="mt-1 text-sm text-[#737787]">{item.sublabel}</p>
            </RevealBlock>
          ))}
        </div>

        {/* Unified Pricing Line + Primary Countdown */}
        <RevealBlock className="mt-10 grid grid-cols-1 items-center gap-8 rounded-lg border border-[#10152E]/12 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
              Register before {CAMPAIGN_FACTS.registrationCloseShort}
            </p>
            <p className="font-display text-xl sm:text-3xl font-black tracking-tight text-[#10152E]">
              <span className="text-[#F47721]">{CAMPAIGN_FACTS.priceLabel}</span>
              <span className="mx-2 text-[#10152E]/25">·</span>
              <span>Registrations close {CAMPAIGN_FACTS.registrationCloseShort}</span>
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
