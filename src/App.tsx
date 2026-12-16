import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {ChallengeSection} from './components/ChallengeSection';
import {CostCalculatorSection} from './components/CostCalculatorSection';
import {EndToEndSection} from './components/EndToEndSection';
import {FaqSection} from './components/FaqSection';
import {FelicitationSection} from './components/FelicitationSection';
import {FinalCtaFooter} from './components/FinalCtaFooter';
import {GuinnessSection} from './components/GuinnessSection';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {LeaderboardPreviewSection} from './components/LeaderboardPreviewSection';
import {MobileStickyCta} from './components/MobileStickyCta';
import {Navbar} from './components/Navbar';
import {PlatformsSection} from './components/PlatformsSection';
import {PreviousEditionsSection} from './components/PreviousEditionsSection';
import {RegistrationSection} from './components/RegistrationSection';
import {ResourcesSection} from './components/ResourcesSection';
import {RewardsSection} from './components/RewardsSection';
import {SecurityPrivacySection} from './components/SecurityPrivacySection';
import {VideoStorySection} from './components/VideoStorySection';
import {WhyParticipateSection} from './components/WhyParticipateSection';

export default function App() {
  const [calculatorEmployeeCount, setCalculatorEmployeeCount] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5EF] text-[#25283A]">
        <Navbar />
        <main>
          <HeroSection />
          <ChallengeSection />
          <VideoStorySection />
          <GuinnessSection />
          <HowItWorksSection />
          <PlatformsSection />
          <EndToEndSection />
          <WhyParticipateSection />
          <LeaderboardPreviewSection />
          <CostCalculatorSection onSelectEmployeeCount={setCalculatorEmployeeCount} />
          <RewardsSection />
          <FelicitationSection />
          <SecurityPrivacySection />
          <PreviousEditionsSection />
          <ResourcesSection />
          <RegistrationSection preselectedEmployees={calculatorEmployeeCount} />
          <FaqSection />
        </main>
        <FinalCtaFooter />
        <MobileStickyCta />
      </div>
    </MotionConfig>
  );
}
