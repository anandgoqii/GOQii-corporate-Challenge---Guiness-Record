import {EyeOff, FileCheck2, Lock, ShieldCheck} from 'lucide-react';
import {SECURITY_CREDENTIALS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

const CREDENTIAL_ICONS = [FileCheck2, ShieldCheck, Lock, EyeOff];

export function SecurityPrivacySection() {
  return (
    <section
      id="security"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-16 sm:py-20 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Data Privacy &amp; Security
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#10152E]">
              Your Data. Protected by Design.
            </h2>
          </div>
          <p className="text-sm text-[#737787]">
            Built for workplace trust and privacy governance.
          </p>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_CREDENTIALS.map((cred, idx) => {
            const Icon = CREDENTIAL_ICONS[idx % CREDENTIAL_ICONS.length];
            return (
              <RevealBlock
                key={cred.code}
                delay={idx * 0.05}
                className="rounded-lg border border-[#10152E]/10 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-black tracking-[0.14em] uppercase text-[#F47721]">
                    {cred.code}
                  </span>
                  <Icon className="h-4 w-4 text-[#10152E]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-extrabold text-[#10152E]">
                  {cred.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#737787]">{cred.description}</p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
