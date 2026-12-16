import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_ASSETS, PROCESS_STEPS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function HowItWorksSection() {
  const [simulatedDay, setSimulatedDay] = useState(18);
  const simulatedSteps = Math.min(300000, simulatedDay * 10000);
  const progressPct = Math.round((simulatedSteps / 300000) * 100);

  return (
    <section
      id="how-it-works"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              03 · How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              Three Steps to Make History.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">Register · Walk · Make History</p>
        </RevealBlock>

        {/* Visual 3-Step Flow */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => (
            <RevealBlock
              key={step.number}
              delay={idx * 0.08}
              className="relative flex flex-col justify-between rounded-lg border border-[#10152E]/12 bg-[#F7F5EF]/60 p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-4xl font-black tracking-tight text-[#F47721] tabular-nums">
                    {step.number}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-5 w-5 text-[#10152E]/25 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#10152E]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#25283A]">
                  {step.summary}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Compact Visual Cumulative Progress Bar */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageMaskReveal className="aspect-[16/10] overflow-hidden rounded-md">
              <MediaFrame
                src={CAMPAIGN_ASSETS.howWalkTracking}
                alt="Participant walking outdoors tracking daily steps"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Daily step tracking"
              />
            </ImageMaskReveal>
          </div>

          <RevealBlock className="lg:col-span-7 lg:pl-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#10152E]">
                3,00,000 Steps in 30 Days
              </h3>
              <span className="text-xs font-bold tracking-wider uppercase text-[#F47721]">
                Missed days recoverable
              </span>
            </div>

            <div className="mt-4 rounded-lg border border-[#10152E]/12 bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-bold tracking-wider uppercase text-[#737787]">
                  Day {simulatedDay} of 30
                </span>
                <span className="font-display text-lg sm:text-2xl font-black text-[#10152E] tabular-nums">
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

              <input
                id="step-day-slider"
                aria-label="Preview 30-day cumulative step progress"
                type="range"
                min={0}
                max={30}
                value={simulatedDay}
                onChange={(e) => setSimulatedDay(Number(e.target.value))}
                className="mt-4 w-full accent-[#F47721] cursor-pointer"
              />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
