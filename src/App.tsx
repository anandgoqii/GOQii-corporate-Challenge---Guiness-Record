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
    <div className="min-h-screen bg-[#060A14] text-slate-50">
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
  );
}
