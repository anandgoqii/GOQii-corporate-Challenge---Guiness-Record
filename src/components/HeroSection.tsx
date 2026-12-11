import {ArrowRight, ChevronDown} from 'lucide-react';
import {CAMPAIGN_ASSETS, CHALLENGE_METRICS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#060A14]"
    >
      {/* Background cinematic photography */}
      <div className="absolute inset-0 z-0">
        <MediaFrame
          src={CAMPAIGN_ASSETS.heroGlobal}
          alt="Illuminated Earth with connected movement arcs above corporate professionals walking across an illuminated city bridge"
          loading="eager"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center opacity-80"
          fallbackTitle="GOQii Corporate Challenge 2027 Global Movement"
        />
        {/* Measured scrims ensuring >= 4.5:1 text contrast over imagery */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060A14] via-[#060A14]/65 to-[#060A14]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060A14]/90 via-[#060A14]/50 to-transparent"
        />
      </div>

      {/* Main editorial focal container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-16 pb-10 sm:px-6 sm:pt-24 sm:pb-12 lg:px-8 lg:pt-28 lg:pb-14">
        <div className="max-w-4xl">
          {/* Unboxed typographic campaign kicker */}
          <p className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-amber-300/95">
            <span>GOQii Corporate Challenge 2027</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="text-slate-200">In Partnership with Guinness World Records</span>
          </p>

          {/* Hero display headline */}
          <h1 className="font-display text-[clamp(2.5rem,5.8vw,5rem)] font-black leading-[0.96] tracking-tight text-white [text-wrap:balance]">
            ONE WORLD.
            <br />
            ONE CHALLENGE.
            <br />
            <span className="bg-gradient-to-r from-[#FF551A] via-[#FF7A2F] to-[#FBBF24] bg-clip-text text-transparent">
              ONE GIANT RECORD.
            </span>
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-200">
            Bring organisations together through 30 days of movement, shared ambition and a historic
            Guinness World Records attempt.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#FF551A] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
            >
              <span>REGISTER YOUR ORGANISATION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#challenge"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 bg-[#060A14]/60 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DISCOVER THE CHALLENGE</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-width 4-column headline strip anchored below hero split */}
      <div className="relative z-10 border-t border-white/10 bg-[#060A14]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {CHALLENGE_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 sm:px-6 lg:px-8">
              <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-300">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
