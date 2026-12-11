import {type FormEvent, useState} from 'react';
import {CheckCircle2, RotateCcw} from 'lucide-react';
import {INDUSTRY_OPTIONS, ORGANISATION_SIZE_OPTIONS} from '../data/campaignData';

interface RegistrationFormState {
  organisationName: string;
  industry: string;
  organisationSize: string;
  cityCountry: string;
  coordinatorName: string;
  workEmail: string;
  phoneNumber: string;
  estimatedParticipants: string;
  notes: string;
  consentAccepted: boolean;
}

type FormErrors = Partial<Record<keyof RegistrationFormState, string>>;

const INITIAL_STATE: RegistrationFormState = {
  organisationName: '',
  industry: '',
  organisationSize: '',
  cityCountry: '',
  coordinatorName: '',
  workEmail: '',
  phoneNumber: '',
  estimatedParticipants: '',
  notes: '',
  consentAccepted: false,
};

export function RegistrationSection() {
  const [formData, setFormData] = useState<RegistrationFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationFormState | null>(null);

  const validate = (data: RegistrationFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.organisationName.trim()) {
      nextErrors.organisationName = 'Please enter your organisation name.';
    }
    if (!data.industry) {
      nextErrors.industry = 'Please select an industry sector.';
    }
    if (!data.organisationSize) {
      nextErrors.organisationSize = 'Please select your organisation size.';
    }
    if (!data.cityCountry.trim()) {
      nextErrors.cityCountry = 'Please enter your primary city and country.';
    }
    if (!data.coordinatorName.trim()) {
      nextErrors.coordinatorName = 'Please enter the coordinator’s full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(data.phoneNumber.trim())) {
      nextErrors.phoneNumber = 'Please enter a valid contact phone number.';
    }
    if (
      !data.estimatedParticipants.trim() ||
      Number.isNaN(Number(data.estimatedParticipants)) ||
      Number(data.estimatedParticipants) <= 0
    ) {
      nextErrors.estimatedParticipants = 'Enter a valid estimated participant count.';
    }
    if (!data.consentAccepted) {
      nextErrors.consentAccepted = 'Please acknowledge the registration preview notice.';
    }

    return nextErrors;
  };

  const handleChange = <K extends keyof RegistrationFormState>(
    field: K,
    value: RegistrationFormState[K],
  ) => {
    setFormData((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = {...prev};
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedRecord(formData);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData(INITIAL_STATE);
    setErrors({});
  };

  return (
    <section
      id="register"
      className="border-t border-white/10 bg-[#060A14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left intro column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B35]">
              06 · Organisation Registration
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              Register your organisation for 2027.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Complete the corporate registration form to express interest for your workplace,
              nominate a primary coordinator, and prepare your teams for 30 days of movement.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-8 text-sm text-slate-300">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  What is included after registration
                </h3>
                <p className="mt-1.5 leading-relaxed text-slate-400">
                  Registered coordinators receive official 2027 campaign dates, participation
                  guidelines, onboarding toolkits, and Guinness World Records attempt details.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Front-end preview mode
                </h3>
                <p className="mt-1.5 leading-relaxed text-slate-400">
                  This interface currently validates and previews your registration locally without
                  transmitting data to a live registration backend.
                </p>
              </div>
            </div>
          </div>

          {/* Right form / confirmation column */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-white/10 bg-[#0B1222] p-6 sm:p-8 lg:p-10">
              {submittedRecord ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-emerald-400">
                        Registration Preview Validated
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                        {submittedRecord.organisationName}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        Your organisation details passed validation locally. No live backend is
                        connected in this preview build.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-y border-white/10 py-6 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-slate-400">Coordinator</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedRecord.coordinatorName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Work Email</dt>
                      <dd className="mt-1 font-semibold text-white">{submittedRecord.workEmail}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Organisation Size</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedRecord.organisationSize}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Estimated Participants</dt>
                      <dd className="mt-1 font-semibold text-white tabular-nums">
                        {Number(submittedRecord.estimatedParticipants).toLocaleString('en-IN')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Primary Location</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedRecord.cityCountry}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Industry</dt>
                      <dd className="mt-1 font-semibold text-white">{submittedRecord.industry}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FF551A] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Start Another Registration</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Organisation Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="organisationName"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Organisation Name <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="organisationName"
                        name="organisationName"
                        type="text"
                        value={formData.organisationName}
                        onChange={(e) => handleChange('organisationName', e.target.value)}
                        aria-invalid={Boolean(errors.organisationName)}
                        aria-describedby={
                          errors.organisationName ? 'organisationName-error' : undefined
                        }
                        placeholder="e.g., Horizon Global Technologies"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.organisationName && (
                        <p id="organisationName-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.organisationName}
                        </p>
                      )}
                    </div>

                    {/* Industry */}
                    <div>
                      <label htmlFor="industry" className="block text-sm font-medium text-slate-200">
                        Industry / Sector <span className="text-[#FF6B35]">*</span>
                      </label>
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={(e) => handleChange('industry', e.target.value)}
                        aria-invalid={Boolean(errors.industry)}
                        aria-describedby={errors.industry ? 'industry-error' : undefined}
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white focus:border-[#FF551A] focus:outline-none"
                      >
                        <option value="">Select sector</option>
                        {INDUSTRY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p id="industry-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.industry}
                        </p>
                      )}
                    </div>

                    {/* Organisation Size */}
                    <div>
                      <label
                        htmlFor="organisationSize"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Organisation Size <span className="text-[#FF6B35]">*</span>
                      </label>
                      <select
                        id="organisationSize"
                        name="organisationSize"
                        value={formData.organisationSize}
                        onChange={(e) => handleChange('organisationSize', e.target.value)}
                        aria-invalid={Boolean(errors.organisationSize)}
                        aria-describedby={
                          errors.organisationSize ? 'organisationSize-error' : undefined
                        }
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white focus:border-[#FF551A] focus:outline-none"
                      >
                        <option value="">Select employee band</option>
                        {ORGANISATION_SIZE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.organisationSize && (
                        <p id="organisationSize-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.organisationSize}
                        </p>
                      )}
                    </div>

                    {/* City & Country */}
                    <div>
                      <label
                        htmlFor="cityCountry"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Primary City &amp; Country <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="cityCountry"
                        name="cityCountry"
                        type="text"
                        value={formData.cityCountry}
                        onChange={(e) => handleChange('cityCountry', e.target.value)}
                        aria-invalid={Boolean(errors.cityCountry)}
                        aria-describedby={errors.cityCountry ? 'cityCountry-error' : undefined}
                        placeholder="e.g., Bengaluru, India"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.cityCountry && (
                        <p id="cityCountry-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.cityCountry}
                        </p>
                      )}
                    </div>

                    {/* Estimated Participating Employees */}
                    <div>
                      <label
                        htmlFor="estimatedParticipants"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Estimated Participating Employees <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="estimatedParticipants"
                        name="estimatedParticipants"
                        type="number"
                        min={1}
                        value={formData.estimatedParticipants}
                        onChange={(e) => handleChange('estimatedParticipants', e.target.value)}
                        aria-invalid={Boolean(errors.estimatedParticipants)}
                        aria-describedby={
                          errors.estimatedParticipants ? 'estimatedParticipants-error' : undefined
                        }
                        placeholder="e.g., 500"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white tabular-nums placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.estimatedParticipants && (
                        <p
                          id="estimatedParticipants-error"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.estimatedParticipants}
                        </p>
                      )}
                    </div>

                    {/* Coordinator Full Name */}
                    <div>
                      <label
                        htmlFor="coordinatorName"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Coordinator Full Name <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="coordinatorName"
                        name="coordinatorName"
                        type="text"
                        value={formData.coordinatorName}
                        onChange={(e) => handleChange('coordinatorName', e.target.value)}
                        aria-invalid={Boolean(errors.coordinatorName)}
                        aria-describedby={
                          errors.coordinatorName ? 'coordinatorName-error' : undefined
                        }
                        placeholder="Full name"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.coordinatorName && (
                        <p id="coordinatorName-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.coordinatorName}
                        </p>
                      )}
                    </div>

                    {/* Work Email */}
                    <div>
                      <label
                        htmlFor="workEmail"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Work Email <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="workEmail"
                        name="workEmail"
                        type="email"
                        value={formData.workEmail}
                        onChange={(e) => handleChange('workEmail', e.target.value)}
                        aria-invalid={Boolean(errors.workEmail)}
                        aria-describedby={errors.workEmail ? 'workEmail-error' : undefined}
                        placeholder="name@organisation.com"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.workEmail && (
                        <p id="workEmail-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.workEmail}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="phoneNumber"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Phone Number <span className="text-[#FF6B35]">*</span>
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                        placeholder="+91 98000 00000"
                        className="mt-2 block w-full min-h-[44px] rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white tabular-nums placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                      {errors.phoneNumber && (
                        <p id="phoneNumber-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    {/* Notes */}
                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className="block text-sm font-medium text-slate-200">
                        Multi-City Locations or Notes <span className="text-slate-500">(Optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        placeholder="Share office locations or specific onboarding questions..."
                        className="mt-2 block w-full rounded-md border border-white/15 bg-[#060A14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF551A] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consentAccepted}
                        onChange={(e) => handleChange('consentAccepted', e.target.checked)}
                        aria-invalid={Boolean(errors.consentAccepted)}
                        className="mt-1 h-4 w-4 rounded border-white/25 bg-[#060A14] accent-[#FF551A]"
                      />
                      <span className="text-xs leading-relaxed text-slate-300">
                        I confirm I am representing my organisation and understand this preview form
                        validates registration details locally without submitting to a live backend.
                      </span>
                    </label>
                    {errors.consentAccepted && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.consentAccepted}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full min-h-[48px] items-center justify-center rounded-md bg-[#FF551A] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white transition-colors duration-150 hover:bg-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                  >
                    REGISTER YOUR ORGANISATION
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
