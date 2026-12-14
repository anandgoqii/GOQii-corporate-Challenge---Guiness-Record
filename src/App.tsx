import {MotionConfig} from 'motion/react';
import {ChallengeSection} from './components/ChallengeSection';
import {FaqSection} from './components/FaqSection';
import {FinalCtaFooter} from './components/FinalCtaFooter';
import {GuinnessSection} from './components/GuinnessSection';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {Navbar} from './components/Navbar';
import {RegistrationSection} from './components/RegistrationSection';
import {RewardsSection} from './components/RewardsSection';
import {WhyParticipateSection} from './components/WhyParticipateSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5EF] text-[#25283A]">
        <Navbar />
        <main>
          <HeroSection />
          <ChallengeSection />
          <GuinnessSection />
          <HowItWorksSection />
          <WhyParticipateSection />
          <RewardsSection />
          <RegistrationSection />
          <FaqSection />
        </main>
        <FinalCtaFooter />
      </div>
    </MotionConfig>
  );
}
