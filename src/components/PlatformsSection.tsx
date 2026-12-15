import {RevealBlock} from './MotionPrimitives';

interface PlatformItem {
  name: string;
  renderIcon: () => React.ReactNode;
}

const PLATFORMS: PlatformItem[] = [
  {
    name: 'Apple Health',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
        <path
          d="M23.8 11.4c-2.2 0-3.7 1.3-4.3 2.5-.6-1.2-2.1-2.5-4.3-2.5-3 0-5.2 2.4-5.2 5.4 0 4.5 5.4 8.5 9.5 11.5 4.1-3 9.5-7 9.5-11.5 0-3-2.2-5.4-5.2-5.4z"
          fill="#FF2D55"
        />
      </svg>
    ),
  },
  {
    name: 'Google Fit',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
        <path
          d="M18 28.2l-7.2-7.1a5.2 5.2 0 0 1 0-7.4 5.2 5.2 0 0 1 7.4 0l1.9 1.9-2.2 2.2-1.9-1.9a2.1 2.1 0 0 0-3 3l5 4.9 6.9-6.9a2.1 2.1 0 0 0-3-3l-.8.8-2.2-2.2.8-.8a5.2 5.2 0 0 1 7.4 7.4L18 28.2z"
          fill="#4285F4"
        />
        <path d="M13 13.7a5.2 5.2 0 0 1 5.2 0l-2.6 2.6-2.6-2.6z" fill="#EA4335" />
        <path d="M18 28.2l-3.6-3.5 3.6-3.6 3.6 3.6-3.6 3.5z" fill="#34A853" />
      </svg>
    ),
  },
  {
    name: 'Health Connect',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
        <path
          d="M11 18a7 7 0 0 1 11.9-5l-2.2 2.2A3.9 3.9 0 0 0 14.1 18c0 1.1.4 2.1 1.2 2.8l2.7 2.7-2.2 2.2-2.7-2.7A7 7 0 0 1 11 18z"
          fill="#1A73E8"
        />
        <path
          d="M25 18a7 7 0 0 1-11.9 5l2.2-2.2A3.9 3.9 0 0 0 21.9 18c0-1.1-.4-2.1-1.2-2.8L18 12.5l2.2-2.2 2.7 2.7A7 7 0 0 1 25 18z"
          fill="#34A853"
        />
      </svg>
    ),
  },
  {
    name: 'Samsung Health',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#18B87A" />
        <circle cx="20.5" cy="11.2" r="2.1" fill="#FFFFFF" />
        <path
          d="M15 24.8l2.5-5.6-2.8-1.4 2.2-3.4c.5-.8 1.5-1.1 2.4-.7l3.4 1.6-1.2 2.4-2-.9-1.5 2.4 3.1 1.6-1.6 4H15z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Fitbit',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#00B0B9" />
        <circle cx="11" cy="18" r="1.4" fill="#FFFFFF" />
        <circle cx="15" cy="15" r="1.5" fill="#FFFFFF" />
        <circle cx="15" cy="21" r="1.5" fill="#FFFFFF" />
        <circle cx="19.5" cy="12" r="1.6" fill="#FFFFFF" />
        <circle cx="19.5" cy="18" r="1.7" fill="#FFFFFF" />
        <circle cx="19.5" cy="24" r="1.6" fill="#FFFFFF" />
        <circle cx="24" cy="15" r="1.9" fill="#FFFFFF" />
        <circle cx="24" cy="21" r="1.9" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'GOQii',
    renderIcon: () => (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
        <rect x="7" y="7" width="10" height="10" rx="1.5" fill="#F47721" />
        <rect x="19" y="7" width="10" height="10" rx="1.5" fill="#D92D27" />
        <rect x="7" y="19" width="10" height="10" rx="1.5" fill="#3B9E3F" />
        <rect x="19" y="19" width="10" height="10" rx="1.5" fill="#2A6FB4" />
      </svg>
    ),
  },
];

export function PlatformsSection() {
  return (
    <section
      id="platforms"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Supported Step-Sync Platforms
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Your Steps. Your Device. One Challenge.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#737787]">
            Sync daily steps seamlessly across supported health and wearable ecosystems—no extra
            hardware required.
          </p>
        </RevealBlock>

        {/* Horizontal logo strip on desktop, swipeable row on mobile */}
        <div
          className="mt-8 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0"
          role="list"
          aria-label="Supported step tracking platforms"
        >
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              role="listitem"
              className="flex min-w-[168px] snap-start items-center gap-3.5 rounded-lg border border-[#10152E]/10 bg-white px-4 py-4 shadow-[0_10px_28px_-16px_rgba(16,21,46,0.14)] lg:min-w-0"
            >
              <div className="shrink-0">{platform.renderIcon()}</div>
              <span className="font-display text-sm font-bold text-[#10152E] whitespace-nowrap">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
