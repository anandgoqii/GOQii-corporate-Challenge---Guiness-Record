import {CAMPAIGN_ASSETS, CHALLENGE_METRICS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';

export function ChallengeSection() {
  return (
    <section id="challenge" className="border-t border-white/10 bg-[#080E1C] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Narrative & Core Numbers */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B35]">
                01 · The Challenge
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                One shared daily commitment across every city.
              </h2>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
                Over 30 consecutive days, organisations unite their people around 10,000 steps a
                day—mobilising 1,00,000+ employees worldwide in a collective movement fuelled by
                ₹50 lakh+ in rewards and recognition.
              </p>
            </div>

            {/* 2x2 structured metric grid with clean hairline dividers */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
              {CHALLENGE_METRICS.map((item) => (
                <div key={item.label} className="bg-[#0B1222] p-6">
                  <div className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#FBBF24]">{item.label}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Full-height editorial photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-lg border border-white/10">
              <MediaFrame
                src={CAMPAIGN_ASSETS.challengeWalkers}
                alt="Diverse corporate colleagues walking together across an architectural city plaza at sunrise"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Corporate teams walking together at sunrise"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060A14]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-medium tracking-wide text-amber-300">
                  Collective Momentum · Global Workplaces
                </p>
                <p className="mt-1.5 max-w-md text-sm sm:text-base font-medium text-white">
                  Every step logged by an employee adds directly to your organisation’s total and
                  the collective global count.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
