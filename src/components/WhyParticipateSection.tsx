import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS, ORGANISATION_BENEFITS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function WhyParticipateSection() {
  return (
    <section
      id="why-participate"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Asymmetric Large Lifestyle Imagery */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageMaskReveal className="relative aspect-[4/3] lg:aspect-[5/6] overflow-hidden rounded-lg border border-[#10152E]/10 shadow-[0_24px_60px_-20px_rgba(16,21,46,0.16)]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.whyTeamCulture}
                alt="Corporate colleagues smiling together after a morning walk outside a modern office building"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Corporate teams walking together"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wider uppercase text-[#F2B544]">
                  {CAMPAIGN_FACTS.organisationsReach}
                </p>
                <p className="mt-1.5 max-w-md text-sm sm:text-base text-white">
                  Shared daily movement turns wellness from a solo resolution into collective team
                  energy across Indian workplaces.
                </p>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Right column: Editorial composition with 3 concise benefit statements */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
                04 · Why Participate
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                Built for workplace momentum, fairness, and pride across India.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#25283A]">
                Whether your teams work from one campus or multiple Indian cities, joining{' '}
                {CAMPAIGN_FACTS.organisationsReach} unites colleagues around a shared 30-day goal
                and fair, size-averaged leaderboards.
              </p>
            </RevealBlock>

            <div className="mt-10 divide-y divide-[#10152E]/15 border-y border-[#10152E]/15">
              {ORGANISATION_BENEFITS.map((benefit, idx) => (
                <RevealBlock
                  key={benefit.index}
                  delay={idx * 0.08}
                  className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="font-display text-sm font-black tracking-widest text-[#F47721] tabular-nums shrink-0">
                    {benefit.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#10152E]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#737787]">
                      {benefit.description}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
