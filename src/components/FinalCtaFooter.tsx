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
      <section className="relative overflow-hidden bg-[#10152E] py-20 sm:py-28 text-white">
        <div className="absolute inset-0 z-0">
          <MediaFrame
            src={CAMPAIGN_ASSETS.heroGlobal}
            alt="Corporate colleagues walking together"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-top opacity-35"
            fallbackTitle={CAMPAIGN_FACTS.name}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#10152E]/85 via-[#10152E]/70 to-[#10152E]"
          />
        </div>

        <RevealBlock className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black leading-[0.98] tracking-tight text-white [text-wrap:balance]">
            DON&apos;T WATCH HISTORY.
            <br />
            MAKE IT.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-medium text-white/80">
            {CAMPAIGN_FACTS.pricingLine}
          </p>
          <div className="mt-8">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#F47721] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
            >
              <span>Register Your Organisation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </RevealBlock>
      </section>

      <footer className="border-t border-[#10152E]/10 bg-[#F1F2F4] pt-10 pb-24 md:pb-10 text-[#25283A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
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
                    className="h-10 sm:h-11 w-auto object-contain"
                  />
                )}
              </a>
              <p className="mt-2 text-xs text-[#25283A]">
                Contact:{' '}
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

          <div className="mt-6 border-t border-[#10152E]/12 pt-5 space-y-2 text-xs leading-relaxed text-[#737787]">
            <p className="text-[#25283A]">
              © 2027 {CAMPAIGN_FACTS.shortName}. All rights reserved.
            </p>
            <p>
              Disclaimer: {CAMPAIGN_FACTS.name} is an official {CAMPAIGN_FACTS.guinnessName}{' '}
              attempt subject to verified participation and formal adjudication. Individual
              certificates are downloadable on the {CAMPAIGN_FACTS.guinnessName} website (T&amp;C
              apply). Rewards apply per official challenge rules.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
