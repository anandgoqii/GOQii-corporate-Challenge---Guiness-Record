import {Award, Globe, Sparkles, Trophy} from 'lucide-react';
import {FELICITATION_HIGHLIGHTS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

const FELICITATION_ICONS = [Trophy, Globe, Award, Sparkles];

export function FelicitationSection() {
  return (
    <section
      id="felicitation"
      className="relative overflow-hidden bg-[#10152E] py-20 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[360px] w-[360px] rounded-full bg-[#F2B544]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
              Post-Challenge Recognition
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              The Challenge Ends. Recognition Begins.
            </h2>
          </div>
          <p className="text-sm text-white/70">Grand Finale &amp; Workplace Honours</p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FELICITATION_HIGHLIGHTS.map((item, idx) => {
            const Icon = FELICITATION_ICONS[idx % FELICITATION_ICONS.length];
            return (
              <RevealBlock
                key={item.index}
                delay={idx * 0.06}
                className="rounded-lg border border-[#F2B544]/25 bg-[#182044]/85 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#F2B544]/15 text-[#F2B544]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/75">{item.detail}</p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
