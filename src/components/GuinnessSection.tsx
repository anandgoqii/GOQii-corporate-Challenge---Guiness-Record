import {Award, CheckCircle2, ShieldCheck} from 'lucide-react';
import {
  CAMPAIGN_ASSETS,
  CAMPAIGN_FACTS,
  GWR_PARTICIPATION_BENEFITS,
  RECORD_ATTEMPT_TITLES,
} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function GuinnessSection() {
  return (
    <section
      id="world-record"
      className="relative overflow-hidden bg-[#10152E] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Subtle gold illumination behind the official artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#F2B544]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left column: Official Guinness World Records™ Artwork */}
          <div className="lg:col-span-5">
            <ImageMaskReveal className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-[#F2B544]/30 bg-[#182044] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.guinnessAttempt}
                alt="Official Guinness World Records™ Attempt medallion"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="An official Guinness World Records™ attempt"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E] via-[#10152E]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F2B544]">
                  GUINNESS WORLD RECORDS™ · OFFICIAL ATTEMPT
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  Subject to verified collective participation across {CAMPAIGN_FACTS.challengeDates}{' '}
                  and official adjudication.
                </p>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Right column: Two Official Record Attempt Titles & Participation Benefits */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
                02 · {CAMPAIGN_FACTS.guinnessName}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                {CAMPAIGN_FACTS.guinnessTagline}.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/80">
                {CAMPAIGN_FACTS.name} brings {CAMPAIGN_FACTS.organisationsReach} together for two
                official {CAMPAIGN_FACTS.guinnessName} record attempt categories. Record achievement
                is not pre-claimed—it depends on verified collective participation during the 30-day
                challenge window.
              </p>
            </RevealBlock>

            {/* Two Distinct Record Attempt Categories */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RECORD_ATTEMPT_TITLES.map((item, idx) => (
                <RevealBlock
                  key={item.index}
                  delay={idx * 0.08}
                  className="rounded-lg border border-[#F2B544]/25 bg-[#182044]/80 p-6"
                >
                  <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#F2B544]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Record Attempt {item.index}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                </RevealBlock>
              ))}
            </div>

            {/* Key Participation & Certificate Benefits */}
            <RevealBlock
              delay={0.14}
              className="mt-6 rounded-lg border border-white/12 bg-[#182044]/55 p-6"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F2B544]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Official Recognition &amp; Fairness Rules</span>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GWR_PARTICIPATION_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F47721]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
