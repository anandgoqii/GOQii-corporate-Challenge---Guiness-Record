import {Award, HeartPulse, Users} from 'lucide-react';
import {CAMPAIGN_ASSETS, ORGANISATION_BENEFITS} from '../data/campaignData';
import {MediaFrame} from './MediaFrame';
import {ImageMaskReveal, RevealBlock} from './MotionPrimitives';

const BENEFIT_ICONS = [HeartPulse, Users, Award];

export function WhyParticipateSection() {
  return (
    <section
      id="why-participate"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Asymmetric Lifestyle Photo */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageMaskReveal className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#10152E]/10 shadow-[0_24px_60px_-20px_rgba(16,21,46,0.16)]">
              <MediaFrame
                src={CAMPAIGN_ASSETS.whyTeamCulture}
                alt="Corporate colleagues smiling together after a morning walk"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
                fallbackTitle="Workplace wellbeing across India"
              />
            </ImageMaskReveal>
          </div>

          {/* 3 Concise Benefit Cards */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <RevealBlock>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
                04 · Why Participate
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                Impact That Lasts Beyond 30 Days.
              </h2>
            </RevealBlock>

            <div className="mt-8 space-y-4">
              {ORGANISATION_BENEFITS.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                return (
                  <RevealBlock
                    key={benefit.index}
                    delay={idx * 0.08}
                    className="flex items-start gap-4 rounded-lg border border-[#10152E]/10 bg-white p-5 sm:p-6"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F7F5EF] text-[#F47721]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#10152E]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#737787]">{benefit.description}</p>
                    </div>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
