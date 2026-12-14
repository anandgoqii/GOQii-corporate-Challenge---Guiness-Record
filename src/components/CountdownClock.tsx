import {useEffect, useState} from 'react';
import {CAMPAIGN_FACTS} from '../data/campaignData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phaseLabel: string;
  targetDateText: string;
}

function computeTimeLeft(nowMs: number): TimeLeft {
  const earlyBirdEnd = new Date(CAMPAIGN_FACTS.earlyBirdCutoffIso).getTime();
  const registrationClose = new Date(CAMPAIGN_FACTS.registrationCloseIso).getTime();
  const challengeStart = new Date(CAMPAIGN_FACTS.challengeStartIso).getTime();

  let targetMs = earlyBirdEnd;
  let phaseLabel = 'Early Bird ₹79 + GST ends in';
  let targetDateText: string = CAMPAIGN_FACTS.earlyBirdDeadlineText;

  if (nowMs >= earlyBirdEnd && nowMs < registrationClose) {
    targetMs = registrationClose;
    phaseLabel = 'Registration closes in';
    targetDateText = CAMPAIGN_FACTS.registrationCloseText;
  } else if (nowMs >= registrationClose) {
    targetMs = challengeStart;
    phaseLabel = 'Challenge starts in';
    targetDateText = '1 February 2027';
  }

  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {days, hours, minutes, seconds, phaseLabel, targetDateText};
}

interface CountdownClockProps {
  variant?: 'dark' | 'light';
}

export function CountdownClock({variant = 'light'}: CountdownClockProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(Date.now()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(Date.now()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    {label: 'Days', value: String(timeLeft.days).padStart(2, '0')},
    {label: 'Hours', value: String(timeLeft.hours).padStart(2, '0')},
    {label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0')},
    {label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0')},
  ];

  const isDark = variant === 'dark';

  return (
    <div
      className={`rounded-lg border p-5 sm:p-6 ${
        isDark
          ? 'border-white/15 bg-[#182044]/75 text-white'
          : 'border-[#10152E]/12 bg-white text-[#10152E]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#F47721]">
          {timeLeft.phaseLabel}
        </span>
        <span className={`text-xs font-medium ${isDark ? 'text-white/70' : 'text-[#737787]'}`}>
          Deadline: {timeLeft.targetDateText}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className={`rounded-md border px-2 py-3 text-center ${
              isDark ? 'border-white/10 bg-[#10152E]' : 'border-[#10152E]/10 bg-[#F7F5EF]'
            }`}
          >
            <div className="font-display text-2xl sm:text-3xl font-black tracking-tight tabular-nums">
              {unit.value}
            </div>
            <div
              className={`mt-1 text-[11px] font-semibold tracking-wider uppercase ${
                isDark ? 'text-white/65' : 'text-[#737787]'
              }`}
            >
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
