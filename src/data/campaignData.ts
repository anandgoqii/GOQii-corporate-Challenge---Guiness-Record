export interface ChallengeMetric {
  value: string;
  unit: string;
  sublabel: string;
  targetNumber: number;
  prefix?: string;
  suffix?: string;
  format?: 'plain' | 'en-US' | 'en-IN';
}

export interface RecordAttemptTitle {
  index: string;
  title: string;
  caption: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
}

export interface RewardCarouselItem {
  index: string;
  name: string;
  label: string;
  imageSrc?: string;
  imageAlt?: string;
  accentKind: 'photo' | 'speaker' | 'treadmill' | 'laptop' | 'more';
}

export interface ManagementStage {
  index: string;
  title: string;
  caption: string;
}

export interface SecurityCredential {
  code: string;
  title: string;
  description: string;
}

export interface EditionMilestone {
  edition: string;
  yearLabel: string;
  title: string;
  isCurrent?: boolean;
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
  campaignTeaserVideo: '/assets/aistudio/gcc-teaser_e7a910d7.mp4',
  challengeWalkers: '/src/assets/images/challenge_city_walkers_1796987112361.jpg',
  guinnessAttempt: '/assets/guinness_world_records_attempt.png',
  howWalkTracking: '/src/assets/images/how_walk_tracking_1796987113056.jpg',
  whyTeamCulture: '/src/assets/images/why_team_culture_1796987112153.jpg',
  rewardSuv: '/src/assets/images/reward_suv_showcase_1797230737545.jpg',
  rewardBullet: '/src/assets/images/reward_motorcycle_showcase_1797230737772.jpg',
  rewardIphoneDuo: '/src/assets/images/reward_smartphone_duo_1797230739831.jpg',
  rewardGold: '/src/assets/images/reward_gold_bullion_1797230737011.jpg',
  rewardSpeakers: '/src/assets/images/reward_speakers_showcase_1797344043359.jpg',
  rewardTreadmill: '/src/assets/images/reward_treadmill_showcase_1797344044704.jpg',
  rewardLaptop: '/src/assets/images/reward_laptop_showcase_1797344042408.jpg',
  rewardMore: '/src/assets/images/reward_milestone_collection_1797344044847.jpg',
} as const;

export const CAMPAIGN_FACTS = {
  name: 'GOQii Corporate Challenge™ 2027',
  shortName: 'GOQii Corporate Challenge™',
  guinnessName: 'Guinness World Records™',
  guinnessTagline: 'An official Guinness World Records™ attempt',
  durationDays: 30,
  challengeDates: '1 February – 2 March 2027',
  dailyStepTarget: '10,000 steps',
  cumulativeStepTarget: '3,00,000 steps',
  organisationsReach: '150+ organisations across India',
  prizePool: '₹50L+ Rewards',
  pricePerEmployee: 79,
  pricingLine: '₹79 per employee + GST · Registrations close 20 Jan 2027',
  priceLabel: '₹79 per employee + GST',
  registrationCloseText: '20 January 2027',
  registrationCloseShort: '20 Jan 2027',
  registrationCloseDetail: '20 January 2027, 11:59 PM IST',
  // Asia/Kolkata (IST, UTC+05:30)
  registrationCloseIso: '2027-01-20T23:59:59+05:30',
} as const;

export const CHALLENGE_METRICS: ChallengeMetric[] = [
  {
    value: '30',
    unit: 'Days',
    sublabel: '1 Feb – 2 Mar 2027',
    targetNumber: 30,
    format: 'plain',
  },
  {
    value: '10,000',
    unit: 'Steps / Day',
    sublabel: '3,00,000 steps · catch-up allowed',
    targetNumber: 10000,
    format: 'en-US',
  },
  {
    value: '150+',
    unit: 'Organisations',
    sublabel: 'Across India',
    targetNumber: 150,
    suffix: '+',
    format: 'plain',
  },
  {
    value: '₹50L+',
    unit: 'Rewards Pool',
    sublabel: 'Prizes & honours',
    targetNumber: 50,
    prefix: '₹',
    suffix: 'L+',
    format: 'plain',
  },
];

export const RECORD_ATTEMPT_TITLES: RecordAttemptTitle[] = [
  {
    index: '01',
    title: 'Most participants in a 300,000 step challenge in one month',
    caption: '3,00,000 cumulative steps completed within 30 days.',
  },
  {
    index: '02',
    title: 'Most people to sign up for a wellness challenge in one month',
    caption: 'Combined registered participants across Indian workplaces.',
  },
];

export const GWR_CERTIFICATE_HIGHLIGHTS: string[] = [
  'Official Guinness World Records™ organisation certificate (cost covered by GOQii).',
  'Individual certificates downloadable on Guinness World Records™ website (T&C apply).',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Register',
    summary: 'Sign up before 20 Jan 2027 at ₹79 per employee + GST.',
  },
  {
    number: '02',
    title: 'Walk',
    summary: 'Hit 3,00,000 steps in 30 days—missed days can be made up.',
  },
  {
    number: '03',
    title: 'Make History',
    summary: 'Join the Guinness World Records™ attempt and unlock rewards.',
  },
];

export const ORGANISATION_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Healthier Teams',
    description: 'Build lasting daily walking habits with flexible 30-day catch-up.',
  },
  {
    index: '02',
    title: 'Stronger Connections',
    description: 'Energise workplaces via leaderboards averaged fairly by employee count.',
  },
  {
    index: '03',
    title: 'Shared Recognition',
    description: 'Celebrate collective milestones and official record attempt pride.',
  },
];

export const REWARD_CAROUSEL_ITEMS: RewardCarouselItem[] = [
  {
    index: '01',
    name: 'SUV Bumper Reward',
    label: 'Win an SUV',
    imageSrc: CAMPAIGN_ASSETS.rewardSuv,
    imageAlt: 'Midnight navy SUV parked on warm ivory stone studio floor',
    accentKind: 'photo',
  },
  {
    index: '02',
    name: 'Sports Bike',
    label: 'First Prize',
    imageSrc: CAMPAIGN_ASSETS.rewardBullet,
    imageAlt: 'Black and chrome sports bike displayed on warm ivory stone studio floor',
    accentKind: 'photo',
  },
  {
    index: '03',
    name: 'iPhone Duo',
    label: 'Second Prize',
    imageSrc: CAMPAIGN_ASSETS.rewardIphoneDuo,
    imageAlt: 'Two titanium smartphones resting on a warm travertine stone plinth',
    accentKind: 'photo',
  },
  {
    index: '04',
    name: '10g Gold',
    label: 'Third Prize',
    imageSrc: CAMPAIGN_ASSETS.rewardGold,
    imageAlt: '10g 24K gold bar resting on a midnight navy linen presentation tray',
    accentKind: 'photo',
  },
  {
    index: '05',
    name: 'Premium Speakers',
    label: 'Audio Reward',
    imageSrc: CAMPAIGN_ASSETS.rewardSpeakers,
    imageAlt: 'Matte black and brushed bronze portable and home speakers on warm travertine stone',
    accentKind: 'photo',
  },
  {
    index: '06',
    name: 'Treadmill',
    label: 'Fitness Reward',
    imageSrc: CAMPAIGN_ASSETS.rewardTreadmill,
    imageAlt: 'Modern matte black and brushed aluminum home running treadmill on warm ivory stone floor',
    accentKind: 'photo',
  },
  {
    index: '07',
    name: 'Laptop',
    label: 'Tech Reward',
    imageSrc: CAMPAIGN_ASSETS.rewardLaptop,
    imageAlt: 'Sleek dark titanium laptop resting open on a warm travertine stone plinth',
    accentKind: 'photo',
  },
  {
    index: '08',
    name: 'And More',
    label: '₹50L+ Rewards',
    imageSrc: CAMPAIGN_ASSETS.rewardMore,
    imageAlt: 'Curated lifestyle reward collection with smartwatch, headphones, bottle, and brass trophy plinth',
    accentKind: 'photo',
  },
];

export const REWARD_TERMS_SUMMARY =
  '₹50L+ rewards pool governed by verified step compliance and official challenge rules. Images are representational; T&C apply.';

export const MANAGEMENT_STAGES: ManagementStage[] = [
  {
    index: '01',
    title: 'Organisation onboarding',
    caption: 'Corporate workspace & team setup',
  },
  {
    index: '02',
    title: 'Employee onboarding',
    caption: 'Guided sign-up & device sync',
  },
  {
    index: '03',
    title: 'Dedicated support desk',
    caption: 'HR & participant help throughout',
  },
  {
    index: '04',
    title: 'Ready-to-use communication creatives',
    caption: 'Launch mailers & office posters',
  },
  {
    index: '05',
    title: 'Individual & team leaderboards',
    caption: 'Live rankings across departments',
  },
  {
    index: '06',
    title: 'HR dashboard',
    caption: 'Aggregated engagement visibility',
  },
  {
    index: '07',
    title: 'Guinness World Records™ coordination',
    caption: 'Submission & verification support',
  },
  {
    index: '08',
    title: 'Unusual step spike monitoring',
    caption: 'Tech review for fair leaderboards',
  },
];

export const SECURITY_CREDENTIALS: SecurityCredential[] = [
  {
    code: 'DPDP',
    title: 'DPDP-Aligned Privacy',
    description: 'Consent-first participant data handling.',
  },
  {
    code: 'ISO 27001',
    title: 'ISO 27001 Framework',
    description: 'Structured information security controls.',
  },
  {
    code: 'SOC 2 Type II',
    title: 'SOC 2 Type II Architecture',
    description: 'Safeguarded cloud availability and access.',
  },
  {
    code: 'Aggregated Only',
    title: 'HR sees only aggregated data',
    description: 'Workplaces view team stats—never personal logs.',
  },
];

export const FELICITATION_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Top 10 Organisations Recognised',
    detail: 'Leading teams celebrated post-challenge.',
  },
  {
    index: '02',
    title: 'Top 3 Global Recognition',
    detail: 'Podium workplaces spotlighted across flagship channels.',
  },
  {
    index: '03',
    title: 'Trophies & Commemorative Plaques',
    detail: 'Official physical awards for top organisations.',
  },
  {
    index: '04',
    title: 'Grand Finale & Felicitation Event',
    detail: 'Live showcase honouring challenge champions.',
  },
] as const;

export const PREVIOUS_EDITIONS: EditionMilestone[] = [
  {
    edition: 'Edition 01',
    yearLabel: 'Chapter 1',
    title: 'Corporate Launch',
  },
  {
    edition: 'Edition 02',
    yearLabel: 'Chapter 2',
    title: 'Multi-City Growth',
  },
  {
    edition: 'Edition 03',
    yearLabel: 'Chapter 3',
    title: 'App & Wearable Sync',
  },
  {
    edition: 'Edition 04',
    yearLabel: 'Chapter 4',
    title: 'Pan-India Scale',
  },
  {
    edition: 'Edition 05',
    yearLabel: '2027',
    title: 'Guinness World Records™ Attempt',
    isCurrent: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-dates-pricing',
    question: 'When is the challenge and what is the fee?',
    answer:
      'The 30-day challenge runs 1 February – 2 March 2027. Registration is ₹79 per employee + GST until 20 January 2027 (11:59 PM IST).',
  },
  {
    id: 'faq-gwr-titles',
    question: 'What are the two Guinness World Records™ titles?',
    answer:
      '(1) Most participants in a 300,000 step challenge in one month, and (2) Most people to sign up for a wellness challenge in one month.',
  },
  {
    id: 'faq-individual-cert',
    question: 'How do employees receive individual certificates?',
    answer:
      'Eligible employees can download certificates from the Guinness World Records™ website subject to official attempt rules and T&C.',
  },
  {
    id: 'faq-org-cert',
    question: 'Will our organisation receive an official certificate?',
    answer:
      'Yes. Participating organisations receive an official Guinness World Records™ organisation certificate (subject to adjudication), covered by GOQii.',
  },
  {
    id: 'faq-data-protection',
    question: 'How is employee privacy protected?',
    answer:
      'Workflows align with DPDP, ISO 27001, and SOC 2 Type II security practices. HR dashboards show aggregated totals—never private employee health logs.',
  },
  {
    id: 'faq-platforms',
    question: 'Which step-tracking apps are supported?',
    answer: 'Apple Health, Google Fit, Health Connect, Samsung Health, Fitbit, and the GOQii app.',
  },
  {
    id: 'faq-missed-steps',
    question: 'Can employees make up missed steps?',
    answer:
      'Yes. The 3,00,000-step goal spans 30 days (averaging 10,000/day), so missed days can be covered later in the month.',
  },
  {
    id: 'faq-leaderboard-calc',
    question: 'How is the organisation leaderboard scored?',
    answer:
      'Organisation scores are averaged by employee count for fair competition across companies of any size.',
  },
  {
    id: 'faq-hr-role',
    question: 'What is HR’s role during the challenge?',
    answer:
      'Share GOQii’s ready-to-use creatives and track aggregated participation while GOQii manages onboarding, support, and operations.',
  },
  {
    id: 'faq-goqii-support',
    question: 'What end-to-end support does GOQii provide?',
    answer:
      'Organisation and employee onboarding, support desk, communication kits, leaderboards, HR dashboard, GWR™ coordination, and step-spike monitoring.',
  },
  {
    id: 'faq-post-challenge',
    question: 'What happens after 2 March 2027?',
    answer:
      'Top 10 organisations are recognised, top 3 receive global recognition, trophies and plaques are awarded, and champions celebrate at the grand finale.',
  },
  {
    id: 'faq-rewards-list',
    question: 'What is included in the ₹50L+ rewards pool?',
    answer:
      'SUV bumper reward (Win an SUV), Sports bike (First prize), iPhone Duo (Second prize), 10g Gold (Third prize), Premium speakers, Treadmill, Laptop, and more. T&C apply.',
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
