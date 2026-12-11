import {CAMPAIGN_ASSETS, PROCESS_STEPS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-white/10 bg-[#080E1C] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B35]">
            03 · How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
            Three clear stages from registration to collective impact.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left: 3 Numbered Editorial Steps */}
          <div className="flex flex-col divide-y divide-white/10 rounded-lg border border-white/10 bg-[#0B1222] lg:col-span-7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col gap-4 p-6 sm:p-8 sm:flex-row sm:items-start sm:gap-7"
              >
                <div className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#FF551A] tabular-nums shrink-0">
                  {step.number}.
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-slate-200">{step.summary}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.outcome}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Urban Walk Tracking Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-white/10">
              <MediaFrame
                src={CAMPAIGN_ASSETS.howWalkTracking}
                alt="Walker wearing a matte-black fitness wearable along an illuminated waterfront promenade at dusk"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Daily step tracking along an urban waterfront"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060A14]/90 via-[#060A14]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider uppercase text-amber-300">
                  10,000 Steps Daily · 30 Days
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-slate-200">
                  Designed so employees can walk anywhere—on campus, in neighbourhoods, or across
                  time zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
