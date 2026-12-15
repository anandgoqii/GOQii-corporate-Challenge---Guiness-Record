import {
  Activity,
  Award,
  BarChart3,
  Building2,
  Headphones,
  Megaphone,
  Trophy,
  Users,
} from 'lucide-react';
import {MANAGEMENT_STAGES} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

const STAGE_ICONS = [
  Building2,
  Users,
  Headphones,
  Megaphone,
  Trophy,
  BarChart3,
  Award,
  Activity,
];

export function EndToEndSection() {
  return (
    <section
      id="management"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 lg:py-28 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              End-to-End Challenge Operations
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              We Manage the Challenge. Your People Make History.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-[#737787]">
              GOQii handles the technology, employee onboarding, engagement creatives, and
              challenge operations end to end—so HR teams stay focused on participation.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MANAGEMENT_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            return (
              <RevealBlock
                key={stage.index}
                delay={idx * 0.04}
                className="flex flex-col justify-between rounded-lg border border-[#10152E]/10 bg-[#F7F5EF]/75 p-6 transition-colors hover:border-[#F47721]/40 hover:bg-[#F7F5EF]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-black tracking-widest text-[#F47721] tabular-nums">
                      {stage.index}
                    </span>
                    <Icon className="h-5 w-5 text-[#10152E]/75" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-[#10152E]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#737787]">{stage.description}</p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
