import {useState} from 'react';
import {ArrowRight, Calculator} from 'lucide-react';
import {CAMPAIGN_FACTS} from '../data/campaignData';
import {RevealBlock} from './MotionPrimitives';

interface CostCalculatorSectionProps {
  onSelectEmployeeCount?: (count: number) => void;
}

const PRESET_COUNTS = [100, 250, 500, 1000, 2500] as const;

export function CostCalculatorSection({onSelectEmployeeCount}: CostCalculatorSectionProps) {
  const [employeeInput, setEmployeeInput] = useState<string>('500');

  const parsedCount = Math.max(0, Math.floor(Number(employeeInput) || 0));
  const totalExclGst = parsedCount * CAMPAIGN_FACTS.pricePerEmployee;

  const handleRegisterClick = () => {
    if (onSelectEmployeeCount && parsedCount > 0) {
      onSelectEmployeeCount(parsedCount);
    }
  };

  return (
    <section
      id="calculator"
      className="border-t border-[#10152E]/10 bg-[#F7F5EF] py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="rounded-lg border border-[#10152E]/12 bg-white p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(16,21,46,0.14)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left: Input & Presets */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#F47721]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Participation Cost Estimator</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                Calculate Your Organisation&apos;s Participation Cost
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#737787]">
                {CAMPAIGN_FACTS.pricingLine}. Enter your expected employee count for an instant
                estimate.
              </p>

              <div className="mt-6">
                <label
                  htmlFor="calculator-employees"
                  className="block text-sm font-semibold text-[#10152E]"
                >
                  Number of employees
                </label>
                <input
                  id="calculator-employees"
                  type="number"
                  min={1}
                  inputMode="numeric"
                  value={employeeInput}
                  onChange={(e) => setEmployeeInput(e.target.value)}
                  placeholder="500"
                  className="mt-2 block w-full min-h-[48px] rounded-md border border-[#10152E]/20 bg-[#F7F5EF]/70 px-4 py-3 font-display text-xl font-extrabold text-[#10152E] tabular-nums focus:border-[#F47721] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick employee count presets">
                {PRESET_COUNTS.map((preset) => {
                  const isActive = parsedCount === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setEmployeeInput(String(preset))}
                      className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-bold tabular-nums transition-colors ${
                        isActive
                          ? 'border-[#F47721] bg-[#F47721] text-white'
                          : 'border-[#10152E]/15 bg-[#F7F5EF] text-[#10152E] hover:border-[#F47721]'
                      }`}
                    >
                      {preset.toLocaleString('en-IN')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Instant Cost Breakdown */}
            <div className="rounded-lg border border-[#10152E]/10 bg-[#F7F5EF] p-6 sm:p-7 lg:col-span-6">
              <div className="space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#10152E]/10 pb-3">
                  <span className="text-[#737787]">Per-employee rate</span>
                  <span className="font-display text-base font-extrabold text-[#10152E] tabular-nums">
                    ₹{CAMPAIGN_FACTS.pricePerEmployee} per employee
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#10152E]/10 pb-3">
                  <span className="text-[#737787]">Participating employees</span>
                  <span className="font-display text-base font-extrabold text-[#10152E] tabular-nums">
                    {parsedCount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#10152E]/10 pb-3">
                  <span className="text-[#737787]">GST</span>
                  <span className="font-semibold text-[#25283A]">Applicable as per tax rules</span>
                </div>

                <div className="pt-1">
                  <span className="block text-xs font-bold tracking-[0.14em] uppercase text-[#F47721]">
                    Total Amount (Excluding GST)
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#10152E] tabular-nums">
                      ₹{totalExclGst.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm font-semibold text-[#737787]">+ GST</span>
                  </div>
                  <p className="mt-2 text-xs text-[#737787]">
                    {parsedCount.toLocaleString('en-IN')} employees × ₹
                    {CAMPAIGN_FACTS.pricePerEmployee} = ₹{totalExclGst.toLocaleString('en-IN')} +
                    GST
                  </p>
                </div>
              </div>

              <a
                href="#register"
                onClick={handleRegisterClick}
                className="mt-6 inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F47721] px-6 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#E06512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
              >
                <span>Register Your Organisation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
