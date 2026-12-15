import {AlertCircle, Download, FileText} from 'lucide-react';
import {CAMPAIGN_CONFIG} from '../config/campaignConfig';
import {RevealBlock} from './MotionPrimitives';

const RESOURCE_CARDS = [
  {
    id: 'deck',
    title: 'Download Corporate Challenge Deck',
    description:
      'Share campaign dates, pricing (₹79 per employee + GST), Guinness World Records™ attempt details, and rewards with leadership.',
    url: CAMPAIGN_CONFIG.corporateDeckUrl,
    envVar: 'VITE_CORPORATE_DECK_URL',
  },
  {
    id: 'flyer',
    title: 'Download Employee Participation Flyer',
    description:
      'Ready-to-circulate overview introducing the 30-day, 3,00,000-step challenge and supported tracking apps to employees.',
    url: CAMPAIGN_CONFIG.employeeFlyerUrl,
    envVar: 'VITE_EMPLOYEE_FLYER_URL',
  },
] as const;

export function ResourcesSection() {
  return (
    <section
      id="resources"
      className="border-t border-[#10152E]/10 bg-white py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
            Campaign Resources
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
            Ready to circulate across your organisation.
          </h2>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {RESOURCE_CARDS.map((card, idx) => {
            const isConfigured = Boolean(card.url);
            return (
              <RevealBlock
                key={card.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-lg border border-[#10152E]/12 bg-[#F7F5EF] p-6 sm:p-8"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#10152E]/12 bg-white text-[#F47721]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-extrabold text-[#10152E]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#737787]">{card.description}</p>
                </div>

                <div className="mt-6">
                  {isConfigured ? (
                    <a
                      href={card.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#10152E] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#182044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10152E]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{card.title}</span>
                    </a>
                  ) : (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-md border border-[#10152E]/15 bg-white/70 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#737787]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{card.title}</span>
                      </button>
                      <p className="flex items-start gap-2 text-xs text-[#737787]">
                        <AlertCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F47721]"
                          aria-hidden="true"
                        />
                        <span>
                          File URL pending configuration ({card.envVar} in deployment config).
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
