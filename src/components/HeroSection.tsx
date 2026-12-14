import {useEffect, useRef, useState} from 'react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {useReducedMotion} from 'motion/react';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS, CHALLENGE_METRICS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {HeroParallax} from './MotionPrimitives';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || prefersReducedMotion || videoFailed) {
      return;
    }
    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay policies may pause playback until interaction; poster stays visible.
      });
    }
  }, [prefersReducedMotion, videoFailed]);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#10152E]"
    >
      {/* Background looping video converted from hero visual with gentle parallax */}
      <HeroParallax className="absolute inset-0 z-0">
        {prefersReducedMotion || videoFailed ? (
          <MediaFrame
            src={CAMPAIGN_ASSETS.heroGlobal}
            alt="Illuminated Earth with connected orange movement trails above corporate professionals walking across an illuminated city bridge"
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center opacity-80"
            fallbackTitle="GOQii Corporate Challenge 2027 Global Movement"
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover object-center opacity-85"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={CAMPAIGN_ASSETS.heroGlobal}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={CAMPAIGN_ASSETS.heroGlobalVideo} type="video/mp4" />
          </video>
        )}
      </HeroParallax>

      {/* Measured scrims ensuring crisp >= 4.5:1 text contrast over video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#10152E] via-[#10152E]/65 to-[#10152E]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#10152E]/90 via-[#10152E]/50 to-transparent"
      />

      {/* Main editorial focal container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-14 lg:px-8 lg:pt-28 lg:pb-16">
        <div className="max-w-4xl">
          {/* Unboxed typographic campaign kicker with exact campaign window */}
          <p className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#F2B544]">
            <span>GOQii Corporate Challenge 2027</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="text-white/95">{CAMPAIGN_FACTS.challengeDates}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="text-white/90">In Partnership with Guinness World Records</span>
          </p>

          {/* Hero display headline: main visual focus in pure crisp white */}
          <h1 className="font-display text-[clamp(2.65rem,6vw,5.25rem)] font-black leading-[0.95] tracking-tight text-white [text-wrap:balance]">
            ONE WORLD.
            <br />
            ONE CHALLENGE.
            <br />
            ONE GIANT RECORD.
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-white/85">
            Bring organisations together through 30 days of movement, shared ambition and a historic
            Guinness World Records attempt.
          </p>

          {/* Pricing & Registration Cutoff Line */}
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-white/80">
            <span className="text-[#F2B544] font-semibold">
              {CAMPAIGN_FACTS.earlyBirdLabel} until {CAMPAIGN_FACTS.earlyBirdDeadlineText}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>
              {CAMPAIGN_FACTS.standardLabel} from {CAMPAIGN_FACTS.standardStartText}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>Registration closes {CAMPAIGN_FACTS.registrationCloseText}</span>
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F47721] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
            >
              <span>REGISTER YOUR ORGANISATION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#challenge"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/30 bg-[#10152E]/55 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DISCOVER THE CHALLENGE</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Smooth architectural transition bridge into Warm Ivory (#F7F5EF) Section 2 */}
      <div className="relative z-10 border-t border-white/10 bg-[#10152E]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {CHALLENGE_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 sm:px-6 lg:px-8">
              <div className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-white/70">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="h-10 w-full bg-gradient-to-b from-[#10152E] to-[#F7F5EF]"
        />
      </div>
    </section>
  );
}
