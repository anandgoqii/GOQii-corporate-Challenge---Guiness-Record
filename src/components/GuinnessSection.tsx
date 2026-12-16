import {Award, CheckCircle2} from 'lucide-react';
import {
  CAMPAIGN_ASSETS,
  CAMPAIGN_FACTS,
  GWR_CERTIFICATE_HIGHLIGHTS,
  RECORD_ATTEMPT_TITLES,
} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function GuinnessSection() {
  return (
    <section
      id="world-record"
      className="relative overflow-hidden bg-[#10152E] py-20 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-[#F2B544]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Official GWR™ Attempt Visual */}
          <div className="lg:col-span-5">
            <ImageMaskReveal className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-[#F2B544]/30 bg-[#182044]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.guinnessAttempt}
                alt="Official Guinness World Records™ Attempt medallion"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle={CAMPAIGN_FACTS.guinnessTagline}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E] via-[#10152E]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F2B544]">
                  Official Attempt Disclaimer
                </p>
                <p className="mt-1 text-xs sm:text-sm text-white/80">
                  Attempt only—record status is subject to verified collective participation and
                  official adjudication.
                </p>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Two Concise Record Title Cards + Certificate Notes */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
                02 · {CAMPAIGN_FACTS.guinnessName}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                {CAMPAIGN_FACTS.guinnessTagline}.
              </h2>
            </RevealBlock>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RECORD_ATTEMPT_TITLES.map((item, idx) => (
                <RevealBlock
                  key={item.index}
                  delay={idx * 0.08}
                  className="rounded-lg border border-[#F2B544]/30 bg-[#182044]/85 p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F2B544]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Attempt {item.index}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/75">{item.caption}</p>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock delay={0.14} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GWR_CERTIFICATE_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-md border border-white/12 bg-[#182044]/50 p-4 text-xs sm:text-sm text-white/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F47721]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
