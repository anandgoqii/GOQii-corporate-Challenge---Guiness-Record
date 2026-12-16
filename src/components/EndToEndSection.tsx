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
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              End-to-End Management
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              We Run the Challenge. You Walk.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">Eight managed operational capabilities</p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {MANAGEMENT_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            return (
              <RevealBlock
                key={stage.index}
                delay={idx * 0.04}
                className="flex flex-col justify-between rounded-lg border border-[#10152E]/10 bg-[#F7F5EF]/65 p-5 sm:p-6 transition-colors hover:border-[#F47721]/40 hover:bg-[#F7F5EF]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-[#F47721] shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base sm:text-lg font-extrabold leading-snug text-[#10152E]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#737787]">{stage.caption}</p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
