import {PREVIOUS_EDITIONS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

export function PreviousEditionsSection() {
  return (
    <section
      id="editions"
      className="border-t border-[#10152E]/10 bg-white py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Previous Editions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Five Editions. One Growing Movement.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">Five-edition corporate wellbeing milestone</p>
        </RevealBlock>

        {/* Visual 5-Stage Horizontal Timeline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-[#10152E]/15"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PREVIOUS_EDITIONS.map((item, idx) => (
              <RevealBlock key={item.edition} delay={idx * 0.05} className="relative pt-0 lg:pt-8">
                <div
                  aria-hidden="true"
                  className={`hidden lg:block absolute top-3.5 left-0 h-3 w-3 rounded-full border-2 ${
                    item.isCurrent
                      ? 'border-[#F47721] bg-[#F47721]'
                      : 'border-[#10152E]/40 bg-white'
                  }`}
                />
                <div
                  className={`rounded-lg border p-4 ${
                    item.isCurrent
                      ? 'border-[#F47721] bg-[#10152E] text-white'
                      : 'border-[#10152E]/10 bg-[#F7F5EF] text-[#10152E]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold tracking-wider uppercase">
                    <span className={item.isCurrent ? 'text-[#F2B544]' : 'text-[#F47721]'}>
                      {item.edition}
                    </span>
                    <span className={item.isCurrent ? 'text-white/70' : 'text-[#737787]'}>
                      {item.yearLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm sm:text-base font-extrabold">
                    {item.title}
                  </h3>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
