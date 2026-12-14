import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_ASSETS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {RevealBlock} from './MotionPrimitives';

export function FinalCtaFooter() {
  return (
    <>
      {/* Section 9: Cinematic Dark Navy Final CTA */}
      <section className="relative overflow-hidden bg-[#10152E] py-24 sm:py-32 text-white">
        {/* Illuminated Earth background with measured dark navy scrim */}
        <div className="absolute inset-0 z-0">
          <MediaFrame
            src={CAMPAIGN_ASSETS.heroGlobal}
            alt="Illuminated Earth horizon with connected movement paths"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top opacity-45"
            fallbackTitle="Illuminated Earth Horizon"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#10152E]/85 via-[#10152E]/70 to-[#10152E]"
          />
        </div>

        <RevealBlock className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
            GOQii Corporate Challenge 2027
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black leading-[0.98] tracking-tight text-white [text-wrap:balance]">
            DON&apos;T WATCH HISTORY.
            <br />
            MAKE IT.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
            30 days. 10,000 steps a day. 1,00,000+ employees. ₹50 lakh+ rewards. Register your
            organisation to join the historic Guinness World Records attempt.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F47721] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
            >
              <span>REGISTER YOUR ORGANISATION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/25 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white/90 whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:bg-white/10"
            >
              Back to Top
            </a>
          </div>
        </RevealBlock>
      </section>

      {/* Consistent Midnight Navy Footer */}
      <footer className="border-t border-white/10 bg-[#10152E] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-extrabold tracking-tight text-white">
                GOQii Corporate Challenge 2027
              </p>
              <p className="mt-1 text-xs text-white/65">
                In Partnership with Guinness World Records · Official Record Attempt
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70"
            >
              <a href="#challenge" className="hover:text-white transition-colors">
                The Challenge
              </a>
              <a href="#world-record" className="hover:text-white transition-colors">
                Guinness World Records
              </a>
              <a href="#how-it-works" className="hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#why-participate" className="hover:text-white transition-colors">
                Why Participate
              </a>
              <a href="#rewards" className="hover:text-white transition-colors">
                Rewards
              </a>
              <a href="#register" className="hover:text-white transition-colors">
                Register
              </a>
              <a href="#faqs" className="hover:text-white transition-colors">
                FAQs
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-white/50">
            <p>© 2027 GOQii Corporate Challenge. All rights reserved.</p>
            <p>
              Guinness World Records attempt subject to official participation benchmarks and
              adjudication.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
