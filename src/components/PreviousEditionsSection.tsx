import {PREVIOUS_EDITIONS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

export function PreviousEditionsSection() {
  return (
    <section
      id="editions"
      className="border-t border-[#10152E]/10 bg-white py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Previous Editions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Five Editions. One Growing Movement.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#737787]">
            2027 marks the fifth edition of the GOQii Corporate Challenge™ across Indian workplaces.
          </p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PREVIOUS_EDITIONS.map((item, idx) => (
            <RevealBlock
              key={item.edition}
              delay={idx * 0.05}
              className={`flex flex-col justify-between rounded-lg border p-5 ${
                item.isCurrent
                  ? 'border-[#F47721] bg-[#10152E] text-white'
                  : 'border-[#10152E]/12 bg-[#F7F5EF] text-[#10152E]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold tracking-wider uppercase">
                  <span className={item.isCurrent ? 'text-[#F2B544]' : 'text-[#F47721]'}>
                    {item.edition}
                  </span>
                  <span className={item.isCurrent ? 'text-white/70' : 'text-[#737787]'}>
                    {item.yearLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-extrabold leading-snug">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    item.isCurrent ? 'text-white/80' : 'text-[#737787]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#737787]">
          Historical edition photographs and verified past-edition participation metrics can be
          added to this timeline once archival assets are provided.
        </p>
      </div>
    </section>
  );
}
