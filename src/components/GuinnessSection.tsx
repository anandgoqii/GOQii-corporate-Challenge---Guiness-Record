import {Award, CheckCircle2, ShieldCheck} from 'lucide-react';
import {CAMPAIGN_ASSETS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

const VERIFICATION_POINTS = [
  {
    icon: Award,
    title: 'Official Partnership',
    detail:
      'Conducted in partnership with Guinness World Records as a structured, milestone-driven corporate attempt.',
  },
  {
    icon: ShieldCheck,
    title: 'Verification & Adjudication',
    detail:
      'All collective participation counts are subject to official campaign logging rules and Guinness World Records adjudication.',
  },
  {
    icon: CheckCircle2,
    title: 'Attempt in Progress for 2027',
    detail:
      'The record title is not pre-claimed—it will only be earned if participating organisations collectively meet official attempt criteria.',
  },
];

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
          {/* Left column: Guinness World Records Official Partnership Visual Reveal */}
          <div className="lg:col-span-5">
            <ImageMaskReveal className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-[#F2B544]/30 bg-[#182044] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.guinnessAttempt}
                alt="Official commemorative championship medallion illuminated with subtle gold lighting"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Guinness World Records Official Attempt"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10152E] via-[#10152E]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F2B544]">
                  GUINNESS WORLD RECORDS · OFFICIAL ATTEMPT
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  Built on verified participation across global organisations during the 2027
                  campaign window.
                </p>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Right column: Guinness World Records explanation */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
                02 · Guinness World Records
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                An official Guinness World Records attempt built together.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/80">
                In partnership with Guinness World Records, GOQii Corporate Challenge 2027 invites
                organisations worldwide to take part in an official record attempt. Rather than a
                finished claim, this is a live collective ambition—every verified corporate cohort
                helps build the attempt from the ground up.
              </p>
            </RevealBlock>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VERIFICATION_POINTS.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <RevealBlock
                    key={point.title}
                    delay={idx * 0.08}
                    className="rounded-lg border border-white/12 bg-[#182044]/75 p-5"
                  >
                    <Icon className="h-5 w-5 text-[#F2B544]" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{point.detail}</p>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
