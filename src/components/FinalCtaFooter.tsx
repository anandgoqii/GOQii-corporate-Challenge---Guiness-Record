import {ArrowRight} from 'lucide-react';

export function FinalCtaFooter() {
  return (
    <>
      {/* Final CTA Section */}
      <section className="border-t border-white/10 bg-gradient-to-b from-[#060A14] to-[#0B1222] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B35]">
            GOQii Corporate Challenge 2027
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-black tracking-tight text-white [text-wrap:balance]">
            Put your organisation on the global movement map.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
            30 days. 10,000 steps a day. 1,00,000+ employees. ₹50 lakh+ rewards. Register your
            organisation to join the historic Guinness World Records attempt.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#FF551A] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
            >
              <span>REGISTER YOUR ORGANISATION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/20 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/40 hover:text-white"
            >
              Back to Top
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#050811] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-extrabold tracking-tight text-white">
                GOQii Corporate Challenge 2027
              </p>
              <p className="mt-1 text-xs text-slate-400">
                In Partnership with Guinness World Records · Official Record Attempt
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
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

          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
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
