import {useState} from 'react';
import {Building2, User, Users} from 'lucide-react';
import {RevealBlock} from './MotionPrimitives';

type LeaderboardTab = 'individual' | 'team' | 'organisation';

interface DemoEntry {
  rank: number;
  name: string;
  subLabel: string;
  metricValue: string;
}

const DEMO_LEADERBOARDS: Record<LeaderboardTab, DemoEntry[]> = {
  individual: [
    {rank: 1, name: 'Participant A', subLabel: 'Bengaluru', metricValue: '3,18,450'},
    {rank: 2, name: 'Participant B', subLabel: 'Mumbai', metricValue: '3,09,120'},
    {rank: 3, name: 'Participant C', subLabel: 'Pune', metricValue: '3,02,880'},
  ],
  team: [
    {rank: 1, name: 'Team Stride North', subLabel: '12 Members', metricValue: '2,86,400'},
    {rank: 2, name: 'Team Pace Makers', subLabel: '10 Members', metricValue: '2,74,950'},
    {rank: 3, name: 'Team Momentum West', subLabel: '15 Members', metricValue: '2,68,210'},
  ],
  organisation: [
    {rank: 1, name: 'Organisation Alpha', subLabel: '250 Employees', metricValue: '2,78,600'},
    {rank: 2, name: 'Organisation Beta', subLabel: '1,400 Employees', metricValue: '2,71,340'},
    {rank: 3, name: 'Organisation Gamma', subLabel: '620 Employees', metricValue: '2,64,980'},
  ],
};

const TABS: {id: LeaderboardTab; label: string; icon: typeof User}[] = [
  {id: 'individual', label: 'Individual', icon: User},
  {id: 'team', label: 'Team', icon: Users},
  {id: 'organisation', label: 'Organisation', icon: Building2},
];

export function LeaderboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('organisation');
  const entries = DEMO_LEADERBOARDS[activeTab];

  return (
    <section
      id="leaderboard-preview"
      className="border-t border-[#10152E]/10 bg-white py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Leaderboard Preview
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Fair Across Every Workplace Size
            </h2>
          </div>
          <p className="text-xs font-semibold tracking-wider uppercase text-[#737787]">
            Sample Demo View
          </p>
        </RevealBlock>

        <div
          role="tablist"
          aria-label="Leaderboard preview categories"
          className="mt-6 flex flex-wrap gap-2 rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-1.5"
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
                className={`flex flex-1 min-w-[120px] min-h-[42px] items-center justify-center gap-2 rounded-md px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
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

        <p className="mt-3 text-xs sm:text-sm font-medium text-[#25283A]">
          Organisation leaderboard scores are averaged by employee count for fair competition.
        </p>

        <div
          role="tabpanel"
          className="mt-4 divide-y divide-[#10152E]/10 rounded-lg border border-[#10152E]/12 bg-white"
        >
          {entries.map((entry) => (
            <div
              key={`${activeTab}-${entry.rank}`}
              className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-display text-xs font-black tabular-nums ${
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
                <p className="text-[11px] text-[#737787]">Avg Steps</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
