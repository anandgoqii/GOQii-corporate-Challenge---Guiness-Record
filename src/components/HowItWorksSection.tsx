import {useState} from 'react';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS, PROCESS_STEPS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function HowItWorksSection() {
  const [simulatedDay, setSimulatedDay] = useState(18);
  const simulatedSteps = Math.min(300000, simulatedDay * 10000);
  const progressPct = Math.round((simulatedSteps / 300000) * 100);

  return (
    <section
      id="how-it-works"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 lg:py-28 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              03 · How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              Three stages from registration to collective history.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#737787]">
              Built for {CAMPAIGN_FACTS.organisationsReach}—straightforward onboarding, flexible
              30-day step accumulation, and fair averaged scoring.
            </p>
          </RevealBlock>
        </div>

        {/* 3 Clean White Step Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => (
            <RevealBlock
              key={step.number}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-lg border border-[#10152E]/12 bg-white p-8 shadow-[0_14px_40px_-18px_rgba(16,21,46,0.12)]"
            >
              <div>
                <div className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#F47721] tabular-nums">
                  {step.number}
                </div>
                <div className="mt-2 h-px w-12 bg-[#F47721]/40" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#10152E]">
                  {step.number} — {step.title}
                </h3>
                <p className="mt-3 text-base font-semibold text-[#25283A]">{step.summary}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#737787]">{step.outcome}</p>
            </RevealBlock>
          ))}
        </div>

        {/* Interactive 3,00,000-Step Cumulative Progress Tracker + Walking Visual */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageMaskReveal className="aspect-[4/3] overflow-hidden rounded-md">
              <MediaFrame
                src={CAMPAIGN_ASSETS.howWalkTracking}
                alt="Participant walking briskly along an urban waterfront wearing a fitness tracker"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Daily step tracking"
              />
            </ImageMaskReveal>
          </div>

          <RevealBlock className="lg:col-span-7 lg:pl-4 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
                0 → 3,00,000 Cumulative Step Target
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#10152E]">
                Complete 3,00,000 steps in 30 days. Missed days can be made up.
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#25283A]">
                The target is cumulative across {CAMPAIGN_FACTS.challengeDates}. Whether you walk
                10,000 steps every day or make up a quiet weekday over the weekend, every synced
                step counts toward 3,00,000.
              </p>
            </div>

            {/* Interactive Day Progress Preview */}
            <div className="rounded-lg border border-[#10152E]/12 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-bold tracking-wider uppercase text-[#737787]">
                  Day {simulatedDay} of 30 · Cumulative Pace
                </span>
                <span className="font-display text-xl sm:text-2xl font-black text-[#10152E] tabular-nums">
                  {simulatedSteps.toLocaleString('en-IN')} / 3,00,000 steps ({progressPct}%)
                </span>
              </div>

              <div
                className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#10152E]/10"
                role="progressbar"
                aria-valuenow={simulatedSteps}
                aria-valuemin={0}
                aria-valuemax={300000}
                aria-label="3,00,000-step cumulative challenge progress"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F47721] to-[#F2B544] transition-all duration-300"
                  style={{width: `${progressPct}%`}}
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="step-day-slider"
                  className="flex items-center justify-between text-xs font-semibold text-[#25283A]"
                >
                  <span>Drag to preview 30-day cumulative progress</span>
                  <span className="text-[#F47721] tabular-nums">Day {simulatedDay}</span>
                </label>
                <input
                  id="step-day-slider"
                  type="range"
                  min={0}
                  max={30}
                  value={simulatedDay}
                  onChange={(e) => setSimulatedDay(Number(e.target.value))}
                  className="mt-2 w-full accent-[#F47721] cursor-pointer"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#10152E]/10 pt-4 text-xs sm:grid-cols-4">
                <div>
                  <span className="block text-[#737787]">Total Target</span>
                  <span className="mt-0.5 block font-bold text-[#10152E] tabular-nums">
                    3,00,000 steps
                  </span>
                </div>
                <div>
                  <span className="block text-[#737787]">Duration</span>
                  <span className="mt-0.5 block font-bold text-[#10152E] tabular-nums">
                    30 days
                  </span>
                </div>
                <div>
                  <span className="block text-[#737787]">Avg. Daily Target</span>
                  <span className="mt-0.5 block font-bold text-[#10152E] tabular-nums">
                    10,000 steps
                  </span>
                </div>
                <div>
                  <span className="block text-[#737787]">Catch-Up Rule</span>
                  <span className="mt-0.5 block font-bold text-[#F47721]">
                    Missed days made up
                  </span>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
