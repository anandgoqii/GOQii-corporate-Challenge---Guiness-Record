export interface ChallengeMetric {
  value: string;
  label: string;
  detail: string;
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

export interface RecognitionTrack {
  index: string;
  title: string;
  description: string;
  highlight: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CAMPAIGN_ASSETS = {
  heroGlobal: '/src/assets/images/hero_global_movement_1796987112466.jpg',
  challengeWalkers: '/src/assets/images/challenge_city_walkers_1796987112361.jpg',
  guinnessAttempt: '/src/assets/images/guinness_record_attempt_1796987112240.jpg',
  howWalkTracking: '/src/assets/images/how_walk_tracking_1796987113056.jpg',
  whyTeamCulture: '/src/assets/images/why_team_culture_1796987112153.jpg',
} as const;

export const CHALLENGE_METRICS: ChallengeMetric[] = [
  {
    value: '30',
    label: 'Days of Movement',
    detail: 'One unified 30-day international corporate challenge window.',
  },
  {
    value: '10,000',
    label: 'Steps Per Day',
    detail: 'Daily movement benchmark built around an achievable everyday habit.',
  },
  {
    value: '1,00,000+',
    label: 'Employees',
    detail: 'Workplaces across regions walking toward a shared global milestone.',
  },
  {
    value: '₹50 Lakh+',
    label: 'Total Rewards Pool',
    detail: 'Substantial rewards and recognition across organisations and achievers.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Register',
    summary: 'Enrol your organisation and nominate a corporate challenge lead.',
    outcome:
      'Your workplace receives onboarding guidance, internal launch communication resources, and access details ahead of the 2027 campaign window.',
  },
  {
    number: '02',
    title: 'Walk',
    summary: 'Rally employees around 10,000 steps a day for 30 consecutive days.',
    outcome:
      'Teams across campuses, remote hubs, and international cities log daily movement through supported step-tracking workflows and shared progress boards.',
  },
  {
    number: '03',
    title: 'Make History',
    summary: 'Contribute verified collective movement to an official record attempt.',
    outcome:
      'Combined organisational activity powers the official Guinness World Records attempt and qualifies top teams and participants for rewards and recognition.',
  },
];

export const ORGANISATION_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Build a Daily Movement Habit',
    description:
      'Turn individual health intentions into a shared 30-day workplace rhythm centred on 10,000 accessible steps a day.',
  },
  {
    index: '02',
    title: 'Unite Distributed & Hybrid Teams',
    description:
      'Connect employees across offices, regions, and time zones around one common daily objective that everyone can join.',
  },
  {
    index: '03',
    title: 'Stand Behind a Historic Record Attempt',
    description:
      'Give your workforce the rare opportunity to participate together in an official Guinness World Records attempt with GOQii.',
  },
  {
    index: '04',
    title: 'Structured Corporate Onboarding',
    description:
      'Designed for organisations of scale with a straightforward registration pathway, clear milestone tracking, and coordinator support.',
  },
];

export const REWARD_TRACKS: RecognitionTrack[] = [
  {
    index: '01',
    title: '₹50 Lakh+ Rewards Pool',
    highlight: 'Campaign-Wide Incentive Pool',
    description:
      'A dedicated reward pool exceeding ₹50 lakh+ allocated across milestone recognition and challenge achievements throughout the 30-day programme.',
  },
  {
    index: '02',
    title: 'Top Participating Organisations',
    highlight: 'Corporate Leadership Honours',
    description:
      'Organisations demonstrating standout participation and sustained collective step momentum receive featured campaign recognition.',
  },
  {
    index: '03',
    title: 'Consistency & Milestone Achievers',
    highlight: 'Individual & Team Distinctions',
    description:
      'Recognition frameworks celebrating employees and internal teams who sustain their 10,000-step daily commitment across the 30-day journey.',
  },
  {
    index: '04',
    title: 'Official Record-Attempt Commemoration',
    highlight: 'Guinness World Records Partnership',
    description:
      'Participants and organisations joining the verified campaign window stand part of the official Guinness World Records attempt narrative, subject to official adjudication.',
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
