import {CAMPAIGN_ASSETS, PROCESS_STEPS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

export function HowItWorksSection() {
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
              Three stages from corporate onboarding to collective history.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#737787]">
              Built for workplaces across campuses and remote hubs—simple to launch, intuitive to
              walk daily, and structured for official verification.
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

        {/* Genuine Human Movement Feature Strip */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ImageMaskReveal className="aspect-[16/9] overflow-hidden rounded-md">
              <MediaFrame
                src={CAMPAIGN_ASSETS.howWalkTracking}
                alt="Walker wearing a matte-black fitness wearable along an illuminated waterfront promenade at dusk"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Daily step tracking along an urban waterfront"
              />
            </ImageMaskReveal>
          </div>
          <RevealBlock className="lg:col-span-5 lg:pl-4">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
              10,000 Steps Daily · 30 Days
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#10152E]">
              Walk anywhere, sync seamlessly.
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#25283A]">
              Designed so employees can walk anywhere—on campus, in neighbourhoods, or across time
              zones—contributing every verified step toward your organisation’s collective 2027
              total.
            </p>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
