import {useEffect, useRef, useState} from 'react';
import {ArrowRight, Play} from 'lucide-react';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {HeroParallax} from './MotionPrimitives';

const HERO_VIDEO_PATH = '/assets/aistudio/Create_a_premium__cinematic_4K_b_43035171_VAl_f5a261fe.mp4';

export function HeroSection() {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const attemptPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed) {
      return;
    }
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Poster remains visible if browser blocks autoplay prior to user interaction.
      });
    }
  };

  useEffect(() => {
    attemptPlay();
  }, [videoFailed]);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#10152E]"
    >
      {/* Looping campaign video in homepage banner background */}
      <HeroParallax className="absolute inset-0 z-0">
        {videoFailed ? (
          <MediaFrame
            src={CAMPAIGN_ASSETS.heroGlobal}
            alt="Corporate colleagues walking together at sunrise during GOQii Corporate Challenge™ 2027"
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center opacity-85"
            fallbackTitle={CAMPAIGN_FACTS.name}
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover object-center"
            src={HERO_VIDEO_PATH}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={CAMPAIGN_ASSETS.heroGlobal}
            onCanPlay={attemptPlay}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={HERO_VIDEO_PATH} type="video/mp4" />
          </video>
        )}
      </HeroParallax>

      {/* Measured contrast scrims keeping video bright while ensuring crisp >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#10152E]/85 via-[#10152E]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#10152E]/75 via-[#10152E]/25 to-transparent"
      />

      {/* Focused Editorial Hero Focal Point */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-20 pb-14 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#F2B544]">
            {CAMPAIGN_FACTS.name} · {CAMPAIGN_FACTS.challengeDates}
          </p>

          <h1 className="font-display text-[clamp(1.65rem,3.85vw,3.3rem)] font-black leading-[1.02] tracking-tight text-white [text-wrap:balance]">
            ONE WORLD.
            <br />
            ONE CHALLENGE.
            <br />
            ONE GIANT RECORD.
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-xl leading-relaxed text-white/90">
            Unite Indian workplaces in a 30-day wellness movement and an official Guinness World
            Records™ attempt.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F47721] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
            >
              <span>Register Organisation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#campaign-film"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-white/35 bg-[#10152E]/55 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-white/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Watch Campaign Film</span>
            </a>
          </div>
        </div>
      </div>

      {/* Smooth architectural fade into Warm Ivory (#F7F5EF) */}
      <div
        aria-hidden="true"
        className="relative z-10 h-14 w-full bg-gradient-to-b from-transparent to-[#F7F5EF]"
      />
    </section>
  );
}
