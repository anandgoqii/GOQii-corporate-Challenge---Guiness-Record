import {CAMPAIGN_ASSETS, CHALLENGE_METRICS} from '../data/campaignData';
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
                01 · The Challenge
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                One shared daily commitment across every city.
              </h2>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#25283A]">
                Over 30 consecutive days, organisations unite their people around 10,000 steps a
                day—mobilising 1,00,000+ employees worldwide in a collective movement fuelled by
                ₹50 lakh+ in rewards and recognition.
              </p>
            </RevealBlock>

            {/* 4 Large Editorial Statistic Blocks — warm ivory / clean white surface, dark typography, small orange highlights */}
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
                  <div className="mt-3 font-display text-4xl sm:text-5xl font-black tracking-tight text-[#10152E] tabular-nums">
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
                alt="Diverse corporate colleagues walking together across an architectural city plaza at sunrise"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Corporate teams walking together at sunrise"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E]/85 via-[#10152E]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wider uppercase text-[#F2B544]">
                  Collective Momentum · Global Workplaces
                </p>
                <p className="mt-1.5 max-w-md text-sm sm:text-base font-medium text-white">
                  Every step logged by an employee adds directly to your organisation’s total and
                  the collective global count.
                </p>
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
