import {useEffect, useRef, useState} from 'react';
import {Pause, Play, Volume2, VolumeX} from 'lucide-react';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {RevealBlock} from './MotionPrimitives';

export function VideoStorySection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const attemptPlay = () => {
    const el = videoRef.current;
    if (!el || videoFailed) {
      return;
    }
    el.defaultMuted = isMuted;
    el.muted = isMuted;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  };

  useEffect(() => {
    attemptPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoFailed]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    const nextMuted = !isMuted;
    el.defaultMuted = nextMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="campaign-film"
      className="border-t border-[#10152E]/10 bg-white py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Campaign Film
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Feel the Collective Stride.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">{CAMPAIGN_FACTS.organisationsReach}</p>
        </RevealBlock>

        <RevealBlock
          delay={0.08}
          className="mt-8 overflow-hidden rounded-lg border border-[#10152E]/12 bg-[#10152E] shadow-[0_24px_60px_-22px_rgba(16,21,46,0.22)]"
        >
          <div className="aspect-video w-full">
            {videoFailed ? (
              <MediaFrame
                src={CAMPAIGN_ASSETS.challengeWalkers}
                alt="Corporate teams walking together at sunrise"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="GOQii Corporate Challenge™ 2027"
              />
            ) : (
              <video
                ref={videoRef}
                className="h-full w-full object-contain bg-[#10152E]"
                src={CAMPAIGN_ASSETS.campaignTeaserVideo}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                controls
                preload="auto"
                poster={CAMPAIGN_ASSETS.challengeWalkers}
                onCanPlay={attemptPlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onVolumeChange={() => {
                  if (videoRef.current) {
                    setIsMuted(videoRef.current.muted);
                  }
                }}
                onError={() => setVideoFailed(true)}
                aria-label="GOQii Corporate Challenge™ 2027 official campaign teaser film"
              >
                <source src={CAMPAIGN_ASSETS.campaignTeaserVideo} type="video/mp4" />
              </video>
            )}
          </div>

          {!videoFailed && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#10152E] px-4 py-3 sm:px-6">
              <p className="text-xs font-medium text-white/75">
                {CAMPAIGN_FACTS.name} · Official Campaign Film
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/20 bg-[#182044] px-3 py-1.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:border-[#F47721] hover:bg-[#F47721]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/20 bg-[#182044] px-3 py-1.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:border-[#F47721] hover:bg-[#F47721]"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mute</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </RevealBlock>
      </div>
    </section>
  );
}
