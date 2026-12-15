import {useEffect, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {CAMPAIGN_FACTS} from '../data/campaignData';

export function MobileStickyCta() {
  const [hideNearForm, setHideNearForm] = useState(false);

  useEffect(() => {
    const regEl = document.getElementById('register');
    if (!regEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setHideNearForm(Boolean(entries[0]?.isIntersecting));
      },
      {threshold: 0.12},
    );

    observer.observe(regEl);
    return () => observer.disconnect();
  }, []);

  if (hideNearForm) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#10152E]/12 bg-white/95 px-4 py-2 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-extrabold text-[#10152E]">
            {CAMPAIGN_FACTS.priceLabel}
          </p>
          <p className="truncate text-[11px] font-medium text-[#737787]">
            Closes {CAMPAIGN_FACTS.registrationCloseShort}
          </p>
        </div>

        <a
          href="#register"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-[#F47721] px-4 py-2 text-xs font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#E06512]"
        >
          <span>Register</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
