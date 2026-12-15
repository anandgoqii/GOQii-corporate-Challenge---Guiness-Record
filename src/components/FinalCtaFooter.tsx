import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_CONFIG} from '../config/campaignConfig';
import {CAMPAIGN_ASSETS, CAMPAIGN_FACTS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {RevealBlock} from './MotionPrimitives';

export function FinalCtaFooter() {
  const [footerLogoFailed, setFooterLogoFailed] = useState(false);

  return (
    <>
      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-[#10152E] py-24 sm:py-32 text-white">
        <div className="absolute inset-0 z-0">
          <MediaFrame
            src={CAMPAIGN_ASSETS.heroGlobal}
            alt="Corporate movement backdrop for GOQii Corporate Challenge™ 2027"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top opacity-40"
            fallbackTitle="GOQii Corporate Challenge™ 2027"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#10152E]/85 via-[#10152E]/70 to-[#10152E]"
          />
        </div>

        <RevealBlock className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F2B544]">
            {CAMPAIGN_FACTS.name} · {CAMPAIGN_FACTS.challengeDates}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black leading-[0.98] tracking-tight text-white [text-wrap:balance]">
            DON&apos;T WATCH HISTORY.
            <br />
            MAKE IT.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
            30 days ({CAMPAIGN_FACTS.challengeDates}). 3,00,000 steps.{' '}
            {CAMPAIGN_FACTS.organisationsReach}. {CAMPAIGN_FACTS.prizePool}.{' '}
            {CAMPAIGN_FACTS.pricingLine}.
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

      {/* Light Grey Footer with Official Brand Logo */}
      <footer className="border-t border-[#10152E]/10 bg-[#F1F2F4] pt-12 pb-24 md:pb-12 text-[#25283A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <a
                href="#top"
                className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47721]"
                aria-label="GOQii Corporate Challenge™ 2027 Home"
              >
                {footerLogoFailed ? (
                  <span className="font-display text-base font-extrabold tracking-tight text-[#10152E]">
                    {CAMPAIGN_FACTS.name}
                  </span>
                ) : (
                  <img
                    src={CAMPAIGN_ASSETS.brandLogo}
                    alt="GOQii Corporate Challenge™"
                    referrerPolicy="no-referrer"
                    onError={() => setFooterLogoFailed(true)}
                    className="h-11 sm:h-12 w-auto object-contain"
                  />
                )}
              </a>
              <p className="mt-2.5 text-xs text-[#737787]">
                {CAMPAIGN_FACTS.challengeDates} · {CAMPAIGN_FACTS.guinnessTagline} ·{' '}
                {CAMPAIGN_FACTS.organisationsReach}
              </p>
              <p className="mt-1 text-xs text-[#25283A]">
                Corporate Desk:{' '}
                <a
                  href={`mailto:${CAMPAIGN_CONFIG.contactEmail}`}
                  className="font-semibold text-[#F47721] hover:underline"
                >
                  {CAMPAIGN_CONFIG.contactEmail}
                </a>
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#25283A]"
            >
              <a href="#challenge" className="hover:text-[#F47721] transition-colors">
                The Challenge
              </a>
              <a href="#world-record" className="hover:text-[#F47721] transition-colors">
                Guinness World Records™
              </a>
              <a href="#how-it-works" className="hover:text-[#F47721] transition-colors">
                How It Works
              </a>
              <a href="#platforms" className="hover:text-[#F47721] transition-colors">
                Supported Apps
              </a>
              <a href="#rewards" className="hover:text-[#F47721] transition-colors">
                Rewards
              </a>
              <a href="#register" className="hover:text-[#F47721] transition-colors">
                Register
              </a>
              <a href="#faqs" className="hover:text-[#F47721] transition-colors">
                FAQs
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-[#10152E]/12 pt-6 space-y-2 text-xs leading-relaxed text-[#737787]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[#25283A]">
              <p>© 2027 {CAMPAIGN_FACTS.shortName}. All rights reserved.</p>
              <p>{CAMPAIGN_FACTS.pricingLine}.</p>
            </div>
            <p>
              Disclaimer: {CAMPAIGN_FACTS.name} features an official {CAMPAIGN_FACTS.guinnessName}{' '}
              attempt subject to verified collective participation and formal adjudication.
              Individual certificates are downloadable from the {CAMPAIGN_FACTS.guinnessName}{' '}
              website (T&amp;C apply). Rewards from the ₹50L+ pool are governed by official
              challenge rules and applicable terms and conditions.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
