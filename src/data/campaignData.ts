export interface ChallengeMetric {
  value: string;
  label: string;
  detail: string;
  targetNumber: number;
  prefix?: string;
  suffix?: string;
  format?: 'plain' | 'en-US' | 'en-IN';
}

export interface RecordAttemptTitle {
  index: string;
  title: string;
  description: string;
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

export interface RewardCarouselItem {
  index: string;
  name: string;
  label: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  accentKind: 'photo' | 'speaker' | 'treadmill' | 'laptop' | 'more';
}

export interface ManagementStage {
  index: string;
  title: string;
  description: string;
}

export interface SecurityCredential {
  code: string;
  title: string;
  description: string;
  verificationNote: string;
}

export interface EditionMilestone {
  edition: string;
  yearLabel: string;
  title: string;
  description: string;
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
  name: 'GOQii Corporate Challenge™ 2027',
  shortName: 'GOQii Corporate Challenge™',
  guinnessName: 'Guinness World Records™',
  guinnessTagline: 'An official Guinness World Records™ attempt',
  durationDays: 30,
  challengeDates: '1 February – 2 March 2027',
  dailyStepTarget: '10,000 steps',
  cumulativeStepTarget: '3,00,000 steps',
  organisationsReach: '150+ organisations across India',
  employeeTarget: '1,00,000+ employees',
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
    value: '30 Days',
    label: '1 Feb – 2 Mar 2027',
    detail: '30-day movement challenge across India running 1 February – 2 March 2027.',
    targetNumber: 30,
    suffix: ' Days',
    format: 'plain',
  },
  {
    value: '10,000 Steps',
    label: 'Average Daily Target',
    detail: 'Complete 3,00,000 steps in 30 days. Missed days can be made up.',
    targetNumber: 10000,
    suffix: ' Steps',
    format: 'en-US',
  },
  {
    value: '150+ Organisations',
    label: 'Across India',
    detail: '150+ organisations across India uniting workforces behind one shared target.',
    targetNumber: 150,
    suffix: '+ Organisations',
    format: 'plain',
  },
  {
    value: '₹50L+ Rewards',
    label: 'Prize Pool',
    detail: 'Over ₹50 lakh+ in rewards including SUV bumper reward, top prizes, and milestones.',
    targetNumber: 50,
    prefix: '₹',
    suffix: 'L+ Rewards',
    format: 'plain',
  },
];

export const RECORD_ATTEMPT_TITLES: RecordAttemptTitle[] = [
  {
    index: '01',
    title: 'Most participants in a 300,000 step challenge in one month',
    description: 'Employees participate by completing 3,00,000 steps within 30 days.',
  },
  {
    index: '02',
    title: 'Most people to sign up for a wellness challenge in one month',
    description:
      'Based on organisations and registered employees participating in the challenge.',
  },
];

export const GWR_PARTICIPATION_BENEFITS: string[] = [
  'Official Guinness World Records™ certificate for the organisation. Cost covered by GOQii.',
  'Individual certificates downloadable from the Guinness World Records™ website. T&C apply.',
  'Complete 3,00,000 steps in 30 days. Missed days can be made up.',
  'Organisation leaderboard scores are averaged by employee count to ensure fair competition across organisations of different sizes.',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'REGISTER',
    summary: 'Register before 20 Jan 2027 at ₹79 per employee + GST.',
    outcome:
      'Enrol your organisation before registrations close on 20 January 2027, confirm your participating employee count, and connect with GOQii onboarding.',
  },
  {
    number: '02',
    title: 'WALK',
    summary: 'Complete 3,00,000 steps across 30 days (1 February – 2 March 2027).',
    outcome:
      'Employees sync daily steps from their supported health app toward an average of 10,000 steps a day. Missed days can be made up within the 30-day window.',
  },
  {
    number: '03',
    title: 'MAKE HISTORY',
    summary: 'Contribute to an official Guinness World Records™ attempt.',
    outcome:
      'Verified participation counts toward the two official Guinness World Records™ attempt titles and unlocks eligibility across ₹50L+ in rewards and recognition.',
  },
];

export const ORGANISATION_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Complete 3,00,000 Steps in 30 Days — With Catch-Up Flexibility',
    description:
      'An average daily target of 10,000 steps across 1 February – 2 March 2027 where missed days can be made up, keeping every employee engaged all month.',
  },
  {
    index: '02',
    title: 'Fair Competition Across Organisation Sizes',
    description:
      'Organisation leaderboard scores are averaged by employee count to ensure fair competition between 150+ organisations across India of every scale.',
  },
  {
    index: '03',
    title: 'Official Guinness World Records™ Recognition',
    description:
      'Includes an official Guinness World Records™ certificate for the organisation (cost covered by GOQii), plus downloadable individual certificates (T&C apply).',
  },
];

export const REWARD_CAROUSEL_ITEMS: RewardCarouselItem[] = [
  {
    index: '01',
    name: 'SUV Bumper Reward',
    label: 'Win an SUV',
    description:
      'Headline SUV bumper reward open to eligible participants who complete challenge milestones.',
    imageSrc: CAMPAIGN_ASSETS.rewardSuv,
    imageAlt: 'Midnight navy SUV parked on warm ivory stone studio floor',
    accentKind: 'photo',
  },
  {
    index: '02',
    name: 'Sports Bike',
    label: 'First Prize',
    description:
      'First prize performance sports bike recognising standout individual step achievement.',
    imageSrc: CAMPAIGN_ASSETS.rewardBullet,
    imageAlt: 'Black and chrome sports bike displayed on warm ivory stone studio floor',
    accentKind: 'photo',
  },
  {
    index: '03',
    name: 'iPhone Duo',
    label: 'Second Prize',
    description:
      'Second prize flagship smartphone duo awarded for top-tier challenge consistency.',
    imageSrc: CAMPAIGN_ASSETS.rewardIphoneDuo,
    imageAlt: 'Two titanium smartphones resting on a warm travertine stone plinth',
    accentKind: 'photo',
  },
  {
    index: '04',
    name: '10g Gold',
    label: 'Third Prize',
    description:
      'Third prize 10g gold reward celebrating dedicated 30-day movement discipline.',
    imageSrc: CAMPAIGN_ASSETS.rewardGold,
    imageAlt: '10g 24K gold bar resting on a midnight navy linen presentation tray',
    accentKind: 'photo',
  },
  {
    index: '05',
    name: 'Premium Speakers',
    label: 'Audio Rewards',
    description:
      'Studio-grade portable and home audio speakers featured across milestone winner tiers.',
    accentKind: 'speaker',
  },
  {
    index: '06',
    name: 'Treadmill',
    label: 'Fitness Reward',
    description:
      'Home fitness treadmill supporting year-round indoor walking and daily step goals.',
    accentKind: 'treadmill',
  },
  {
    index: '07',
    name: 'Laptop',
    label: 'Productivity Reward',
    description:
      'High-performance laptop featured among the ₹50L+ campaign reward lineup.',
    accentKind: 'laptop',
  },
  {
    index: '08',
    name: 'And More',
    label: '₹50L+ Rewards Pool',
    description:
      'Additional fitness gear, milestone honours, and recognition across participating teams.',
    accentKind: 'more',
  },
];

export const REWARD_TERMS: string[] = [
  'All rewards form part of the ₹50L+ prize pool for GOQii Corporate Challenge™ 2027 (1 February – 2 March 2027).',
  'Eligibility for the SUV bumper reward (Win an SUV), ranked prizes (Sports bike – First Prize, iPhone Duo – Second Prize, 10g Gold – Third Prize), Premium speakers, Treadmill, Laptop, and additional rewards is governed by verified step compliance and official challenge rules.',
  'Images are representational; exact reward variants, applicable statutory deductions (TDS where applicable), and official terms and conditions apply.',
];

export const MANAGEMENT_STAGES: ManagementStage[] = [
  {
    index: '01',
    title: 'Organisation onboarding',
    description: 'Dedicated setup of your corporate workspace, hierarchy, and team structure.',
  },
  {
    index: '02',
    title: 'Employee onboarding',
    description: 'Guided registration and device-sync instructions for employees across locations.',
  },
  {
    index: '03',
    title: 'Dedicated support desk',
    description: 'Responsive participant and HR coordinator assistance throughout the 30 days.',
  },
  {
    index: '04',
    title: 'Ready-to-use communication creatives',
    description: 'Launch mailers, posters, and internal campaign assets prepared for HR teams.',
  },
  {
    index: '05',
    title: 'Individual and team leaderboards',
    description: 'Live daily rankings motivating friendly engagement across departments.',
  },
  {
    index: '06',
    title: 'HR dashboard',
    description: 'Clear aggregated participation insights without exposing private employee logs.',
  },
  {
    index: '07',
    title: 'Guinness World Records™ submission coordination',
    description: 'Structured evidence compilation aligned with official attempt guidelines.',
  },
  {
    index: '08',
    title: 'Technology team monitoring unusual step spikes',
    description: 'Automated and technical anomaly review to keep leaderboards fair and credible.',
  },
];

export const SECURITY_CREDENTIALS: SecurityCredential[] = [
  {
    code: 'DPDP',
    title: 'DPDP Act Alignment',
    description:
      'Consent-first participant workflows designed around India’s Digital Personal Data Protection framework.',
    verificationNote: 'Confirm legal compliance wording prior to final launch.',
  },
  {
    code: 'ISO 27001',
    title: 'ISO 27001 Information Security',
    description:
      'Structured information security management controls governing platform operations.',
    verificationNote: 'Confirm current certificate scope before publishing.',
  },
  {
    code: 'SOC 2 Type II',
    title: 'SOC 2 Type II Controls',
    description:
      'Operational security, availability, and confidentiality controls across backend infrastructure.',
    verificationNote: 'Confirm active audit attestation details before publishing.',
  },
  {
    code: 'Privacy First',
    title: 'HR sees only aggregated data.',
    description:
      'Organisational dashboards report participation rates and team averages—never raw personal health records.',
    verificationNote: 'Core platform architecture guarantee.',
  },
];

export const FELICITATION_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Top 10 organisations recognised',
    detail: 'Leading workplaces honoured across official post-challenge recognition announcements.',
  },
  {
    index: '02',
    title: 'Top 3 organisations receive global recognition',
    detail: 'Standout podium organisations spotlighted across flagship campaign communications.',
  },
  {
    index: '03',
    title: 'Trophies and commemorative plaques',
    detail: 'Bespoke physical trophies and commemorative plaques presented to winning workplaces.',
  },
  {
    index: '04',
    title: 'Grand finale and felicitation event',
    detail: 'Celebratory post-challenge closing showcase uniting participating corporate leaders.',
  },
] as const;

export const PREVIOUS_EDITIONS: EditionMilestone[] = [
  {
    edition: 'Edition 01',
    yearLabel: 'First Edition',
    title: 'Corporate Movement Foundation',
    description: 'Launched the multi-organisation corporate walking format across India.',
  },
  {
    edition: 'Edition 02',
    yearLabel: 'Second Edition',
    title: 'Expanded Corporate Cohorts',
    description: 'Grew multi-city workplace participation with department-level leaderboards.',
  },
  {
    edition: 'Edition 03',
    yearLabel: 'Third Edition',
    title: 'Multi-Platform Step Sync',
    description: 'Broadened everyday tracking support across leading mobile and wearable ecosystems.',
  },
  {
    edition: 'Edition 04',
    yearLabel: 'Fourth Edition',
    title: 'Pan-India Momentum',
    description: 'Consolidated corporate wellbeing engagement ahead of the milestone 2027 edition.',
  },
  {
    edition: 'Edition 05',
    yearLabel: '2027 Edition',
    title: '150+ Organisations · Guinness World Records™ Attempt',
    description:
      'Fifth edition running 1 February – 2 March 2027 with 3,00,000 cumulative steps and ₹50L+ rewards.',
    isCurrent: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-dates-pricing',
    question: 'When is GOQii Corporate Challenge™ 2027 and what is the registration fee?',
    answer:
      'The 30-day challenge runs from 1 February – 2 March 2027. Registration is ₹79 per employee + GST, and registrations close on 20 January 2027 at 11:59 PM IST.',
  },
  {
    id: 'faq-gwr-titles',
    question: 'What are the two Guinness World Records™ titles?',
    answer:
      'The official Guinness World Records™ attempt covers two categories: (1) Most participants in a 300,000 step challenge in one month (employees completing 3,00,000 steps within 30 days), and (2) Most people to sign up for a wellness challenge in one month (based on organisations and registered employees participating in the challenge).',
  },
  {
    id: 'faq-individual-cert',
    question: 'How do employees receive their individual certificates?',
    answer:
      'Individual certificates are downloadable directly from the Guinness World Records™ website upon meeting official attempt criteria. Standard Guinness World Records™ terms and conditions apply.',
  },
  {
    id: 'faq-org-cert',
    question: 'Will the organisation receive an official certificate?',
    answer:
      'Yes. Participating organisations receive an official Guinness World Records™ certificate for the organisation (subject to official attempt adjudication), with the certificate cost covered by GOQii.',
  },
  {
    id: 'faq-data-protection',
    question: 'How is employee data protected?',
    answer:
      'The platform is built around privacy by design, aligning with DPDP, ISO 27001, and SOC 2 Type II security controls. HR dashboards show only aggregated participation and leaderboard metrics—never individual personal health logs.',
  },
  {
    id: 'faq-platforms',
    question: 'Which health and step-tracking platforms are supported?',
    answer:
      'Employees can sync steps from Apple Health, Google Fit, Health Connect, Samsung Health, Fitbit, and the GOQii app.',
  },
  {
    id: 'faq-missed-steps',
    question: 'Can employees make up missed steps?',
    answer:
      'Yes. The goal is 3,00,000 cumulative steps across 30 days (an average of 10,000 steps per day). Missed days can be made up on other days within the 1 February – 2 March 2027 window.',
  },
  {
    id: 'faq-leaderboard-calc',
    question: 'How is the organisation leaderboard calculated?',
    answer:
      'Organisation leaderboard scores are averaged by employee count to ensure fair competition across organisations of different sizes.',
  },
  {
    id: 'faq-hr-role',
    question: 'What does HR need to do during the challenge?',
    answer:
      'Very little day-to-day administration. After onboarding, HR simply shares ready-to-use communication creatives provided by GOQii and monitors aggregated engagement on the HR dashboard while GOQii handles operations.',
  },
  {
    id: 'faq-goqii-support',
    question: 'What support does GOQii provide?',
    answer:
      'GOQii manages the challenge end to end: organisation and employee onboarding, a dedicated support desk, ready-to-use communication creatives, individual/team leaderboards, HR dashboard, Guinness World Records™ submission coordination, and technology monitoring of unusual step spikes.',
  },
  {
    id: 'faq-post-challenge',
    question: 'What happens after the challenge ends?',
    answer:
      'Top 10 organisations are recognised, the Top 3 organisations receive global recognition, trophies and commemorative plaques are presented, and eligible achievers are celebrated at the grand finale and felicitation event alongside ₹50L+ rewards.',
  },
  {
    id: 'faq-rewards-list',
    question: 'What rewards are included in the ₹50L+ prize pool?',
    answer:
      'Rewards include the SUV bumper reward (Win an SUV), Sports bike (First prize), iPhone Duo (Second prize), 10g gold (Third prize), Premium speakers, Treadmill, Laptop, and additional milestone rewards, subject to official terms and conditions.',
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
