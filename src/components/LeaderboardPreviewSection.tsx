import {useState} from 'react';
import {Building2, User, Users} from 'lucide-react';
import {RevealBlock} from './MotionPrimitives';

type LeaderboardTab = 'individual' | 'team' | 'organisation';

interface DemoEntry {
  rank: number;
  name: string;
  subLabel: string;
  metricLabel: string;
  metricValue: string;
}

const DEMO_LEADERBOARDS: Record<LeaderboardTab, DemoEntry[]> = {
  individual: [
    {
      rank: 1,
      name: 'Participant A (Sample)',
      subLabel: 'Bengaluru · Operations',
      metricLabel: 'Cumulative Steps',
      metricValue: '3,18,450',
    },
    {
      rank: 2,
      name: 'Participant B (Sample)',
      subLabel: 'Mumbai · Product',
      metricLabel: 'Cumulative Steps',
      metricValue: '3,09,120',
    },
    {
      rank: 3,
      name: 'Participant C (Sample)',
      subLabel: 'Pune · Engineering',
      metricLabel: 'Cumulative Steps',
      metricValue: '3,02,880',
    },
    {
      rank: 4,
      name: 'Participant D (Sample)',
      subLabel: 'Gurugram · Finance',
      metricLabel: 'Cumulative Steps',
      metricValue: '2,94,310',
    },
  ],
  team: [
    {
      rank: 1,
      name: 'Team Stride North (Sample)',
      subLabel: '12 Members · Tech Division',
      metricLabel: 'Team Avg Steps',
      metricValue: '2,86,400',
    },
    {
      rank: 2,
      name: 'Team Pace Makers (Sample)',
      subLabel: '10 Members · Client Delivery',
      metricLabel: 'Team Avg Steps',
      metricValue: '2,74,950',
    },
    {
      rank: 3,
      name: 'Team Momentum West (Sample)',
      subLabel: '15 Members · Corporate HQ',
      metricLabel: 'Team Avg Steps',
      metricValue: '2,68,210',
    },
    {
      rank: 4,
      name: 'Team Morning Walkers (Sample)',
      subLabel: '8 Members · People & Culture',
      metricLabel: 'Team Avg Steps',
      metricValue: '2,59,740',
    },
  ],
  organisation: [
    {
      rank: 1,
      name: 'Sample Organisation Alpha',
      subLabel: '250 Employees · Averaged Score',
      metricLabel: 'Avg Steps / Employee',
      metricValue: '2,78,600',
    },
    {
      rank: 2,
      name: 'Sample Organisation Beta',
      subLabel: '1,400 Employees · Averaged Score',
      metricLabel: 'Avg Steps / Employee',
      metricValue: '2,71,340',
    },
    {
      rank: 3,
      name: 'Sample Organisation Gamma',
      subLabel: '620 Employees · Averaged Score',
      metricLabel: 'Avg Steps / Employee',
      metricValue: '2,64,980',
    },
    {
      rank: 4,
      name: 'Sample Organisation Delta',
      subLabel: '3,200 Employees · Averaged Score',
      metricLabel: 'Avg Steps / Employee',
      metricValue: '2,52,190',
    },
  ],
};

const TABS: {id: LeaderboardTab; label: string; icon: typeof User}[] = [
  {id: 'individual', label: 'Individual Leaderboard', icon: User},
  {id: 'team', label: 'Team Leaderboard', icon: Users},
  {id: 'organisation', label: 'Organisation Leaderboard', icon: Building2},
];

export function LeaderboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('organisation');
  const entries = DEMO_LEADERBOARDS[activeTab];

  return (
    <section
      id="leaderboard-preview"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Interactive Preview · Demo Data Only
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Live Leaderboard Experience
            </h2>
          </div>
          <p className="text-xs font-semibold tracking-wider uppercase text-[#737787]">
            Sample Demo Preview (Not Real Participant Data)
          </p>
        </RevealBlock>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Leaderboard preview categories"
          className="mt-8 flex flex-wrap gap-2 rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-1.5"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 min-w-[180px] min-h-[44px] items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#10152E] text-white shadow-sm'
                    : 'text-[#25283A] hover:bg-white/80'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Fair Competition Rule Callout */}
        <div className="mt-4 rounded-md border border-[#F2B544]/50 bg-[#F7F5EF] px-4 py-3 text-xs sm:text-sm text-[#10152E]">
          {activeTab === 'organisation' ? (
            <strong>
              Scores are averaged by employee count to ensure fair competition across organisation
              sizes.
            </strong>
          ) : (
            <span>
              Organisation rankings use averaged scores by employee count to ensure fair competition
              across organisation sizes.
            </span>
          )}
        </div>

        {/* Leaderboard Rows */}
        <div
          role="tabpanel"
          className="mt-4 divide-y divide-[#10152E]/10 rounded-lg border border-[#10152E]/12 bg-white"
        >
          {entries.map((entry) => (
            <div
              key={`${activeTab}-${entry.rank}`}
              className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md font-display text-sm font-black tabular-nums ${
                    entry.rank === 1
                      ? 'bg-[#F2B544]/20 text-[#10152E] border border-[#F2B544]'
                      : 'bg-[#F7F5EF] text-[#10152E]'
                  }`}
                >
                  #{entry.rank}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm sm:text-base font-bold text-[#10152E]">
                    {entry.name}
                  </p>
                  <p className="truncate text-xs text-[#737787]">{entry.subLabel}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="font-display text-base sm:text-lg font-black text-[#10152E] tabular-nums">
                  {entry.metricValue}
                </p>
                <p className="text-[11px] font-medium text-[#737787]">{entry.metricLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
