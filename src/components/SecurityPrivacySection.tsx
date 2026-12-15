import {EyeOff, FileCheck2, Lock, ShieldCheck} from 'lucide-react';
import {SECURITY_CREDENTIALS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

const CREDENTIAL_ICONS = [FileCheck2, ShieldCheck, Lock, EyeOff];

export function SecurityPrivacySection() {
  return (
    <section
      id="security"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
              Data Privacy &amp; Security
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
              Your Data. Protected by Design.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#25283A]">
              Employee trust comes first. Challenge participation is structured around aggregated
              workplace reporting, controlled access, and security-first platform governance.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#737787]">
              Note for launch sign-off: formal compliance scope and certificate attestation dates for
              DPDP, ISO 27001, and SOC 2 Type II should be verified by GOQii Legal &amp; Security
              prior to final publication.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SECURITY_CREDENTIALS.map((cred, idx) => {
              const Icon = CREDENTIAL_ICONS[idx % CREDENTIAL_ICONS.length];
              return (
                <RevealBlock
                  key={cred.code}
                  delay={idx * 0.06}
                  className="rounded-lg border border-[#10152E]/10 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-black tracking-[0.14em] uppercase text-[#F47721]">
                      {cred.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#10152E]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#10152E]">
                    {cred.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#737787]">{cred.description}</p>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
