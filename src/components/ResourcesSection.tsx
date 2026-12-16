import {Download, FileText, Mail} from 'lucide-react';
import {CAMPAIGN_CONFIG} from '../config/campaignConfig';
import {RevealBlock} from './MotionPrimitives';

const RESOURCE_CARDS = [
  {
    id: 'deck',
    title: 'Corporate Challenge Deck',
    description: 'Campaign overview, pricing, and recognition details for leadership.',
    url: CAMPAIGN_CONFIG.corporateDeckUrl,
    ctaLabel: 'Download Deck',
    requestSubject: 'Request: GOQii Corporate Challenge 2027 Deck',
  },
  {
    id: 'flyer',
    title: 'Employee Participation Flyer',
    description: 'Quick-start step goal and supported app guide for internal circulation.',
    url: CAMPAIGN_CONFIG.employeeFlyerUrl,
    ctaLabel: 'Download Flyer',
    requestSubject: 'Request: GOQii Corporate Challenge 2027 Employee Flyer',
  },
] as const;

export function ResourcesSection() {
  return (
    <section
      id="resources"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Downloads
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Share Across Your Workplace.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">Ready-to-circulate campaign materials</p>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {RESOURCE_CARDS.map((card, idx) => {
            const isConfigured = Boolean(card.url);
            return (
              <RevealBlock
                key={card.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-lg border border-[#10152E]/12 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#10152E]/10 bg-[#F7F5EF] text-[#F47721]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-extrabold text-[#10152E]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#737787]">{card.description}</p>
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
                      <span>{card.ctaLabel}</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${CAMPAIGN_CONFIG.contactEmail}?subject=${encodeURIComponent(card.requestSubject)}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#10152E]/20 bg-white px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#10152E] transition-colors hover:border-[#F47721] hover:text-[#F47721] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Request via Corporate Desk</span>
                    </a>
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
