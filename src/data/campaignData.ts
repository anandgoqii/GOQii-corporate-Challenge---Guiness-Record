export interface ChallengeMetric {
  value: string;
  label: string;
  detail: string;
  targetNumber: number;
  prefix?: string;
  suffix?: string;
  format?: 'plain' | 'en-US' | 'en-IN';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
}

export interface MarqueeReward {
  index: string;
  name: string;
  label: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SecondaryReward {
  index: string;
  name: string;
  category: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CAMPAIGN_ASSETS = {
  brandLogo: '/assets/goqii_challenge_logo.webp',
  heroGlobal: '/src/assets/images/hero_global_movement_1796987112466.jpg',
  heroGlobalVideo: '/assets/aistudio/Create_a_premium__cinematic_4K_b_43035171_VAl_f5a261fe.mp4',
  challengeWalkers: '/src/assets/images/challenge_city_walkers_1796987112361.jpg',
  guinnessAttempt: '/assets/guinness_world_records_attempt.png',
  howWalkTracking: '/src/assets/images/how_walk_tracking_1796987113056.jpg',
  whyTeamCulture: '/src/assets/images/why_team_culture_1796987112153.jpg',
  rewardSuv: '/src/assets/images/reward_suv_showcase_1797230737545.jpg',
  rewardBullet: '/src/assets/images/reward_motorcycle_showcase_1797230737772.jpg',
  rewardIphoneDuo: '/src/assets/images/reward_smartphone_duo_1797230739831.jpg',
  rewardGold: '/src/assets/images/reward_gold_bullion_1797230737011.jpg',
} as const;

export const CAMPAIGN_FACTS = {
  name: 'GOQii Corporate Challenge 2027',
  durationDays: 30,
  challengeDates: '1 February – 2 March 2027',
  dailyStepTarget: '10,000 steps',
  employeeTarget: '1,00,000+',
  prizePool: '₹50 lakh+',
  earlyBirdPrice: 79,
  earlyBirdLabel: '₹79 per employee + GST',
  earlyBirdDeadlineText: '20 December 2026',
  earlyBirdCutoffIso: '2026-12-20T23:59:59+05:30',
  standardPrice: 149,
  standardLabel: '₹149 per employee + GST',
  standardStartText: '21 December 2026',
  registrationCloseText: '20 January 2027',
  registrationCloseIso: '2027-01-20T23:59:59+05:30',
  challengeStartIso: '2027-02-01T00:00:00+05:30',
} as const;

export const CHALLENGE_METRICS: ChallengeMetric[] = [
  {
    value: '30 DAYS',
    label: '1 Feb – 2 Mar 2027',
    detail: '30-day international corporate challenge running 1 February – 2 March 2027.',
    targetNumber: 30,
    suffix: ' DAYS',
    format: 'plain',
  },
  {
    value: '10,000',
    label: 'Steps a Day',
    detail: 'Daily 10,000-step target designed around a sustainable everyday walking habit.',
    targetNumber: 10000,
    format: 'en-US',
  },
  {
    value: '1,00,000+',
    label: 'Employees',
    detail: 'Organisations uniting 1,00,000+ employees in one collective movement.',
    targetNumber: 100000,
    suffix: '+',
    format: 'en-IN',
  },
  {
    value: '₹50 LAKH+',
    label: 'Prize Pool',
    detail: 'Over ₹50 lakh+ in rewards across lucky draws, top prizes, and milestones.',
    targetNumber: 50,
    prefix: '₹',
    suffix: ' LAKH+',
    format: 'plain',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'REGISTER',
    summary:
      'Enrol your organisation before registration closes on 20 January 2027.',
    outcome:
      'Lock in ₹79 per employee + GST until 20 December 2026 (₹149 per employee + GST from 21 December 2026) and appoint your workplace coordinator.',
  },
  {
    number: '02',
    title: 'WALK',
    summary:
      'Complete 10,000 steps a day across the 30-day window from 1 February – 2 March 2027.',
    outcome:
      'Employees across offices, campuses, and remote locations walk daily and sync verified steps throughout the official challenge window.',
  },
  {
    number: '03',
    title: 'MAKE HISTORY',
    summary:
      'Contribute verified collective steps to the official Guinness World Records attempt.',
    outcome:
      'Combined organisational activity powers the official record attempt and qualifies eligible participants for the ₹50 lakh+ prize pool.',
  },
];

export const ORGANISATION_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Build a Daily Workplace Movement Habit',
    description:
      'Turn individual wellness goals into a shared 30-day corporate rhythm centred on 10,000 steps a day from 1 February – 2 March 2027.',
  },
  {
    index: '02',
    title: 'Unite Distributed & Multi-City Teams',
    description:
      'Connect employees across offices, regions, and time zones around one common daily objective with accessible corporate pricing.',
  },
  {
    index: '03',
    title: 'Stand Behind a Historic Record Attempt',
    description:
      'Give your workforce the shared pride of taking part together in an official Guinness World Records attempt with GOQii.',
  },
];

export const MARQUEE_REWARDS: MarqueeReward[] = [
  {
    index: '01',
    name: 'SUV',
    label: 'Lucky Draw',
    description:
      'Grand lucky draw headline reward for eligible participants completing the challenge criteria.',
    imageSrc: CAMPAIGN_ASSETS.rewardSuv,
    imageAlt: 'Midnight navy luxury SUV parked on warm ivory stone studio floor',
  },
  {
    index: '02',
    name: 'Royal Enfield Bullet',
    label: 'First Prize',
    description:
      'First prize reward recognising top individual performance during the 30-day challenge.',
    imageSrc: CAMPAIGN_ASSETS.rewardBullet,
    imageAlt: 'Classic black and chrome cruiser motorcycle on warm ivory studio floor',
  },
  {
    index: '03',
    name: 'iPhone Duo',
    label: 'Second Prize',
    description:
      'Second prize dual flagship smartphone reward for standout challenge achievers.',
    imageSrc: CAMPAIGN_ASSETS.rewardIphoneDuo,
    imageAlt: 'Two titanium flagship smartphones resting on a warm travertine stone plinth',
  },
  {
    index: '04',
    name: '10g Gold',
    label: 'Third Prize',
    description:
      'Third prize 10g gold reward celebrating sustained daily step consistency.',
    imageSrc: CAMPAIGN_ASSETS.rewardGold,
    imageAlt: 'Gleaming 10g 24K gold bar resting on a midnight navy linen presentation tray',
  },
];

export const ADDITIONAL_REWARDS: SecondaryReward[] = [
  {
    index: '05',
    name: 'Marshall Speaker',
    category: 'Challenge Reward',
    description: 'Featured audio prize from the ₹50 lakh+ campaign reward pool.',
  },
  {
    index: '06',
    name: 'JBL Speaker',
    category: 'Challenge Reward',
    description: 'Portable audio prize awarded across campaign milestone winners.',
  },
  {
    index: '07',
    name: 'Treadmill',
    category: 'Fitness Reward',
    description: 'Home fitness hardware reward supporting year-round daily movement.',
  },
  {
    index: '08',
    name: 'Laptop',
    category: 'Productivity Reward',
    description: 'Workstation reward featured among the campaign’s ₹50 lakh+ prize pool.',
  },
];

export const REWARD_TERMS: string[] = [
  'All rewards form part of the ₹50 lakh+ prize pool for GOQii Corporate Challenge 2027 (1 February – 2 March 2027).',
  'Eligibility for lucky draw (SUV), ranked prizes (Royal Enfield Bullet – First Prize, iPhone Duo – Second Prize, 10g Gold – Third Prize), and additional rewards (Marshall speaker, JBL speaker, Treadmill, Laptop) is governed by verified 10,000 daily step compliance and official challenge rules.',
  'Product visuals are representational; exact reward specifications, tax deductions (TDS where applicable), and official adjudication criteria are subject to GOQii Corporate Challenge 2027 terms and conditions.',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'When does GOQii Corporate Challenge 2027 take place and what is the daily target?',
    answer:
      'The challenge runs for 30 days from 1 February – 2 March 2027. Participating employees aim for 10,000 steps a day as part of a collective global corporate target of 1,00,000+ employees.',
  },
  {
    id: 'faq-2',
    question: 'What is the registration pricing and when do registrations close?',
    answer:
      'Corporate registration is priced at ₹79 per employee + GST until 20 December 2026, and ₹149 per employee + GST from 21 December 2026 onwards. All organisation registrations close on 20 January 2027.',
  },
  {
    id: 'faq-3',
    question: 'Has the Guinness World Records title already been achieved?',
    answer:
      'No. GOQii Corporate Challenge 2027 features an official Guinness World Records attempt in partnership with Guinness World Records. Any record outcome depends on verified collective participation during the 1 February – 2 March 2027 window and formal adjudication.',
  },
  {
    id: 'faq-4',
    question: 'What rewards are included in the ₹50 lakh+ prize pool?',
    answer:
      'The ₹50 lakh+ prize pool includes an SUV (Lucky draw), Royal Enfield Bullet (First prize), iPhone Duo (Second prize), 10g gold (Third prize), plus Marshall speaker, JBL speaker, Treadmill, Laptop, and additional campaign rewards subject to official terms and conditions.',
  },
  {
    id: 'faq-5',
    question: 'Does submitting the registration form here confirm or save our organisation’s entry?',
    answer:
      'No. This website currently runs in preview mode with no live registration backend endpoint configured. Submitting the form validates your details locally for preview only—no registration data is saved and no confirmation emails are sent.',
  },
];

export const ORGANISATION_SIZE_OPTIONS = [
  '100 – 499 employees',
  '500 – 1,999 employees',
  '2,000 – 9,999 employees',
  '10,000+ employees',
] as const;

export const INDUSTRY_OPTIONS = [
  'Technology & Software',
  'Banking, Financial Services & Insurance',
  'Healthcare & Life Sciences',
  'Manufacturing & Engineering',
  'Consulting & Professional Services',
  'Retail, Consumer & Logistics',
  'Energy, Infrastructure & Telecom',
  'Other Corporate / Public Sector',
] as const;
