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

export interface RewardShowcaseItem {
  index: string;
  title: string;
  prizeLabel: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CAMPAIGN_ASSETS = {
  heroGlobal: '/src/assets/images/hero_global_movement_1796987112466.jpg',
  heroGlobalVideo: '/assets/hero_global_movement.mp4',
  challengeWalkers: '/src/assets/images/challenge_city_walkers_1796987112361.jpg',
  guinnessAttempt: '/src/assets/images/guinness_record_attempt_1796987112240.jpg',
  howWalkTracking: '/src/assets/images/how_walk_tracking_1796987113056.jpg',
  whyTeamCulture: '/src/assets/images/why_team_culture_1796987112153.jpg',
  rewardsTrophy: '/src/assets/images/rewards_championship_trophy_1796987948372.jpg',
  rewardsWellnessKit: '/src/assets/images/rewards_wellness_kit_1796987948459.jpg',
  rewardsMilestonePlaque: '/src/assets/images/rewards_milestone_plaque_1796987949920.jpg',
} as const;

export const CHALLENGE_METRICS: ChallengeMetric[] = [
  {
    value: '30',
    label: 'Days',
    detail: 'One unified 30-day international corporate challenge window.',
    targetNumber: 30,
    format: 'plain',
  },
  {
    value: '10,000',
    label: 'Steps a Day',
    detail: 'Daily movement benchmark built around an achievable everyday habit.',
    targetNumber: 10000,
    format: 'en-US',
  },
  {
    value: '1,00,000+',
    label: 'Employees',
    detail: 'Workplaces across regions walking toward a shared global milestone.',
    targetNumber: 100000,
    suffix: '+',
    format: 'en-IN',
  },
  {
    value: '₹50 LAKH+',
    label: 'Rewards',
    detail: 'Substantial rewards and recognition across organisations and achievers.',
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
    summary: 'Enrol your organisation and nominate a corporate challenge lead.',
    outcome:
      'Your workplace receives onboarding guidance, internal launch communication resources, and access details ahead of the 2027 campaign window.',
  },
  {
    number: '02',
    title: 'WALK',
    summary: 'Rally employees around 10,000 steps a day for 30 consecutive days.',
    outcome:
      'Teams across campuses, remote hubs, and international cities log daily movement through supported step-tracking workflows and shared progress boards.',
  },
  {
    number: '03',
    title: 'MAKE HISTORY',
    summary: 'Contribute verified collective movement to an official record attempt.',
    outcome:
      'Combined organisational activity powers the official Guinness World Records attempt and qualifies top teams and participants for rewards and recognition.',
  },
];

export const ORGANISATION_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Build a Daily Workplace Movement Habit',
    description:
      'Turn individual health intentions into a shared 30-day workplace rhythm centred on 10,000 accessible steps a day.',
  },
  {
    index: '02',
    title: 'Unite Distributed & Multi-City Teams',
    description:
      'Connect employees across offices, regions, and time zones around one common daily objective that every colleague can join.',
  },
  {
    index: '03',
    title: 'Stand Behind a Historic Record Attempt',
    description:
      'Give your workforce the shared pride of participating together in an official Guinness World Records attempt with GOQii.',
  },
];

export const REWARD_SHOWCASE: RewardShowcaseItem[] = [
  {
    index: '01',
    title: 'Corporate Leadership Honours',
    prizeLabel: 'Top Participating Organisations',
    description:
      'Organisations demonstrating standout workforce participation and sustained collective step momentum earn marquee recognition and championship honours.',
    imageSrc: CAMPAIGN_ASSETS.rewardsTrophy,
    imageAlt: 'Brushed gold and midnight navy corporate championship trophy on warm travertine stone',
  },
  {
    index: '02',
    title: 'Consistency & Milestone Rewards',
    prizeLabel: '₹50 Lakh+ Total Rewards Pool',
    description:
      'Employee achievers and internal cohorts who sustain their 10,000-step daily commitment across the 30-day journey qualify for rewards from the ₹50 lakh+ campaign pool.',
    imageSrc: CAMPAIGN_ASSETS.rewardsWellnessKit,
    imageAlt: 'Matte black fitness wearable band with brushed aluminium bottle and performance towel on warm stone',
  },
  {
    index: '03',
    title: 'Official Attempt Commemoration',
    prizeLabel: 'Guinness World Records Partnership',
    description:
      'Organisations and employees joining the verified 30-day window stand part of the official Guinness World Records attempt narrative, subject to official adjudication.',
    imageSrc: CAMPAIGN_ASSETS.rewardsMilestonePlaque,
    imageAlt: 'Brushed gold medallion and dark navy glass monolith award in a linen presentation tray',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is the GOQii Corporate Challenge 2027?',
    answer:
      'GOQii Corporate Challenge 2027 is an international 30-day corporate movement campaign bringing together 1,00,000+ employees across organisations to aim for 10,000 steps a day, backed by ₹50 lakh+ in rewards and an official Guinness World Records attempt.',
  },
  {
    id: 'faq-2',
    question: 'Has the Guinness World Records title already been achieved?',
    answer:
      'No. The 2027 edition is an official Guinness World Records attempt conducted in partnership with Guinness World Records. Any record title outcome depends on collective verified participation during the campaign window and formal adjudication.',
  },
  {
    id: 'faq-3',
    question: 'How does the 30-day, 10,000-steps-a-day format work?',
    answer:
      'Once an organisation is registered and onboarded for the 2027 campaign window, participating employees walk daily and log their steps toward a 10,000-steps-a-day goal over 30 days. Detailed step-syncing instructions and official campaign dates are shared with registered coordinators.',
  },
  {
    id: 'faq-4',
    question: 'Can organisations with offices in multiple cities or countries participate?',
    answer:
      'Yes. The challenge is designed as an international corporate movement experience so distributed, hybrid, and multi-city workforces can participate together under one organisational banner.',
  },
  {
    id: 'faq-5',
    question: 'What happens after we submit the organisation registration form?',
    answer:
      'In this design preview, submitting the form validates and previews your organisation registration summary locally without sending data to a live backend. In the full production release, submissions will connect directly to the GOQii corporate onboarding team with official 2027 dates and participation terms.',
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
