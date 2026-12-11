import {ArrowRight, Trophy} from 'lucide-react';
import {REWARD_TRACKS} from '../data/campaignData';

export function RewardsSection() {
  return (
    <section
      id="rewards"
      className="border-t border-white/10 bg-[#080E1C] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FBBF24]">
              05 · Rewards &amp; Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              ₹50 lakh+ in rewards and global recognition.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-300">
            Designed to celebrate sustained daily commitment, standout corporate participation, and
            collective milestones across the 30-day campaign.
          </p>
        </div>

        {/* Highlight Banner + 2x2 Recognition Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Pool Card */}
          <div className="flex flex-col justify-between rounded-lg border border-amber-400/25 bg-gradient-to-br from-[#121A30] via-[#0B1222] to-[#1A1318] p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-amber-400/30 bg-amber-400/10 text-[#FBBF24]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-semibold tracking-wider uppercase text-amber-300">
                Campaign Reward Pool
              </p>
              <div className="mt-2 font-display text-5xl sm:text-6xl font-black tracking-tight text-white tabular-nums">
                ₹50 Lakh+
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Rewards and formal recognition across participating organisations and consistent
                step achievers throughout GOQii Corporate Challenge 2027.
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs leading-relaxed text-slate-400">
                Exact category allocations, milestone structures, and official recognition terms are
                shared directly with registered corporate coordinators.
              </p>
              <a
                href="#register"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FF6B35] transition-colors hover:text-[#FF8559]"
              >
                <span>Register to receive the corporate prospectus</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 Recognition Pillars */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {REWARD_TRACKS.map((track) => (
              <div
                key={track.index}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0B1222] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xs font-bold tracking-widest text-[#FF6B35] tabular-nums">
                      {track.index}
                    </span>
                    <span className="text-xs font-medium text-amber-300/90">
                      {track.highlight}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{track.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {track.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
