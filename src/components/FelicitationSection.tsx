import {Award, Globe, Sparkles, Trophy} from 'lucide-react';
import {FELICITATION_HIGHLIGHTS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

const FELICITATION_ICONS = [Trophy, Globe, Award, Sparkles];

export function FelicitationSection() {
  return (
    <section
      id="felicitation"
      className="relative overflow-hidden bg-[#10152E] py-20 sm:py-24 lg:py-28 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[380px] w-[380px] rounded-full bg-[#F2B544]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
              Post-Challenge Felicitation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              The Challenge Ends. Recognition Begins.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-white/75">
              Once the 30-day step count closes on 2 March 2027, winning workplaces and champions
              step onto the recognition stage.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FELICITATION_HIGHLIGHTS.map((item, idx) => {
            const Icon = FELICITATION_ICONS[idx % FELICITATION_ICONS.length];
            return (
              <RevealBlock
                key={item.index}
                delay={idx * 0.06}
                className="rounded-lg border border-[#F2B544]/25 bg-[#182044]/80 p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-xs font-black tracking-widest text-[#F2B544] tabular-nums">
                    {item.index}
                  </span>
                  <Icon className="h-5 w-5 text-[#F2B544]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.detail}</p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
