import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CAMPAIGN_ASSETS} from '../data/campaignData';

const NAV_LINKS = [
  {label: 'The Challenge', href: '#challenge'},
  {label: 'World Record', href: '#world-record'},
  {label: 'How It Works', href: '#how-it-works'},
  {label: 'Rewards', href: '#rewards'},
  {label: 'FAQs', href: '#faqs'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#10152E]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Brand Logo */}
        <a
          href="#top"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47721]"
          aria-label="GOQii Corporate Challenge 2027 Home"
        >
          {logoFailed ? (
            <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#10152E] whitespace-nowrap shrink-0">
              GOQii Corporate Challenge 2027
            </span>
          ) : (
            <img
              src={CAMPAIGN_ASSETS.brandLogo}
              alt="GOQii Corporate Challenge"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          )}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#25283A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F47721] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47721]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#register"
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] rounded-md bg-[#F47721] px-4 py-2 text-xs font-bold tracking-wide uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
          >
            Register Organisation
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-md border border-[#10152E]/15 text-[#10152E] transition-colors hover:bg-[#F7F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#10152E]/10 bg-white px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#25283A] transition-colors hover:bg-[#F7F5EF] hover:text-[#F47721]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#F47721] px-4 py-2.5 text-xs font-bold tracking-wide uppercase text-white transition-colors hover:bg-[#E06512]"
            >
              Register Your Organisation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
