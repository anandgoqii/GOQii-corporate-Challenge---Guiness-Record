import {CAMPAIGN_ASSETS, ORGANISATION_BENEFITS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';

export function WhyParticipateSection() {
  return (
    <section
      id="why-participate"
      className="border-t border-white/10 bg-[#060A14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left column: Authentic Team Culture Photography */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-white/10">
              <MediaFrame
                src={CAMPAIGN_ASSETS.whyTeamCulture}
                alt="Multicultural corporate colleagues smiling together after a morning walk outside a modern glass office"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Corporate teams walking together outside modern workplace"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060A14]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#FF6B35]">
                  Workplace Culture in Motion
                </p>
                <p className="mt-1.5 text-sm text-slate-200">
                  Shared daily movement turns wellness from a solo resolution into collective team
                  energy.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Organisational Value Propositions */}
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B35]">
              04 · Why Organisations Participate
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Built for workplace momentum, unity, and international pride.
            </h2>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              Whether your teams operate from a single headquarters or across international offices,
              a unified 30-day step commitment creates visible camaraderie without barriers to entry.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ORGANISATION_BENEFITS.map((benefit) => (
                <div
                  key={benefit.index}
                  className="rounded-lg border border-white/10 bg-[#0B1222] p-6"
                >
                  <span className="font-display text-xs font-bold tracking-widest text-[#FBBF24] tabular-nums">
                    {benefit.index}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
