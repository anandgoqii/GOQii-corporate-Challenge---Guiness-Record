import {Award, CheckCircle2, ShieldCheck} from 'lucide-react';
import {CAMPAIGN_ASSETS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';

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
      className="border-t border-white/10 bg-[#060A14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left column: Commemorative imagery */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-amber-400/20 bg-[#0B1222]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.guinnessAttempt}
                alt="Brushed gold and dark slate commemorative medallion illuminated by warm studio spotlight"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Guinness World Records Official Attempt"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060A14]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#FBBF24]">
                  Official Record Attempt · 2027
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Built on verified participation across global organisations.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Guinness World Records explanation */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FBBF24]">
              02 · Guinness World Records
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              An official Guinness World Records attempt built together.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
              In partnership with Guinness World Records, GOQii Corporate Challenge 2027 invites
              organisations worldwide to take part in an official record attempt. Rather than a
              finished claim, this is a live collective ambition—every verified corporate cohort
              helps build the attempt from the ground up.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VERIFICATION_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-lg border border-white/10 bg-[#0B1222] p-5"
                  >
                    <Icon className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{point.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
