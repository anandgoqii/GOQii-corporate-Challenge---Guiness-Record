import {type FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {CAMPAIGN_CONFIG, hasLiveRegistrationDestination} from '../config/campaignConfig';
import {
  CAMPAIGN_FACTS,
  INDUSTRY_OPTIONS,
  ORGANISATION_SIZE_OPTIONS,
} from '../data/campaignData';
import {CountdownClock} from './CountdownClock';
import {RevealBlock} from './MotionPrimitives';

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

interface RegistrationSectionProps {
  preselectedEmployees?: number | null;
}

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

export function RegistrationSection({preselectedEmployees}: RegistrationSectionProps) {
  const [formData, setFormData] = useState<RegistrationFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState<RegistrationFormState | null>(null);
  const [previewRecord, setPreviewRecord] = useState<RegistrationFormState | null>(null);

  const liveDestinationReady = hasLiveRegistrationDestination();

  useEffect(() => {
    if (preselectedEmployees && preselectedEmployees > 0) {
      setFormData((prev) => ({
        ...prev,
        estimatedParticipants: String(preselectedEmployees),
      }));
    }
  }, [preselectedEmployees]);

  const participantCount = Number(formData.estimatedParticipants) || 0;
  const estimatedSubtotal =
    participantCount > 0 ? participantCount * CAMPAIGN_FACTS.pricePerEmployee : 0;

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
      nextErrors.cityCountry = 'Please enter your primary city.';
    }
    if (!data.coordinatorName.trim()) {
      nextErrors.coordinatorName = 'Please enter the coordinator’s full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(data.phoneNumber.trim())) {
      nextErrors.phoneNumber = 'Please enter a valid mobile number.';
    }
    if (
      !data.estimatedParticipants.trim() ||
      Number.isNaN(Number(data.estimatedParticipants)) ||
      Number(data.estimatedParticipants) <= 0
    ) {
      nextErrors.estimatedParticipants = 'Enter a valid estimated participant count.';
    }
    if (!data.consentAccepted) {
      nextErrors.consentAccepted = 'Please acknowledge the registration terms and deadline.';
    }

    return nextErrors;
  };

  const handleChange = <K extends keyof RegistrationFormState>(
    field: K,
    value: RegistrationFormState[K],
  ) => {
    setFormData((prev) => ({...prev, [field]: value}));
    setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => {
        const updated = {...prev};
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitError(null);

    if (CAMPAIGN_CONFIG.registrationEndpoint) {
      setIsSubmitting(true);
      try {
        const response = await fetch(CAMPAIGN_CONFIG.registrationEndpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            ...formData,
            ratePerEmployee: CAMPAIGN_FACTS.pricePerEmployee,
            estimatedSubtotalExclGst: estimatedSubtotal,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!response.ok) {
          throw new Error(`Submission failed (${response.status})`);
        }
        setSubmittedSuccess(formData);
      } catch {
        setSubmitError(
          `We could not submit right now. Please try again or email ${CAMPAIGN_CONFIG.contactEmail}.`,
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Preview mode only while backend endpoint is unconfigured.
    setPreviewRecord(formData);
  };

  const handleReset = () => {
    setSubmittedSuccess(null);
    setPreviewRecord(null);
    setSubmitError(null);
    setFormData(INITIAL_STATE);
    setErrors({});
  };

  const inputBaseClass =
    'mt-2 block w-full min-h-[44px] rounded-md border border-[#10152E]/15 bg-[#F7F5EF]/60 px-4 py-2.5 text-sm text-[#10152E] placeholder:text-[#737787]/70 transition-colors focus:border-[#F47721] focus:bg-white focus:outline-none';

  return (
    <section
      id="register"
      className="border-t border-[#10152E]/10 bg-white py-20 sm:py-24 text-[#25283A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Concise Left Intro, Pricing, Countdown & Corporate Desk */}
          <RevealBlock className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#F47721]">
                06 · Registration
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#10152E] [text-wrap:balance]">
                Register Your Organisation.
              </h2>
              <p className="mt-3 text-base text-[#25283A]">
                Enrol your workplace for {CAMPAIGN_FACTS.challengeDates} before the closing
                deadline.
              </p>
              <p className="mt-4 font-display text-lg sm:text-xl font-black text-[#10152E]">
                <span className="text-[#F47721]">{CAMPAIGN_FACTS.priceLabel}</span>
                <span className="mx-2 text-[#10152E]/25">·</span>
                <span>Closes {CAMPAIGN_FACTS.registrationCloseShort}</span>
              </p>
            </div>

            {estimatedSubtotal > 0 && (
              <div className="rounded-md border border-[#10152E]/12 bg-white px-5 py-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#737787]">
                    Estimated ({participantCount.toLocaleString('en-IN')} × ₹
                    {CAMPAIGN_FACTS.pricePerEmployee})
                  </span>
                  <span className="font-display text-base font-black text-[#10152E] tabular-nums">
                    ₹{estimatedSubtotal.toLocaleString('en-IN')} + GST
                  </span>
                </div>
              </div>
            )}

            <CountdownClock variant="light" />

            <div className="rounded-lg border border-[#10152E]/12 bg-white p-5 space-y-3">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#10152E]">
                Corporate Desk
              </p>

              <a
                href={`mailto:${CAMPAIGN_CONFIG.contactEmail}`}
                className="flex min-h-[42px] items-center gap-3 rounded-md border border-[#10152E]/12 bg-[#F7F5EF]/70 px-4 py-2 text-sm font-semibold text-[#10152E] transition-colors hover:border-[#F47721] hover:text-[#F47721]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F47721]" aria-hidden="true" />
                <span>{CAMPAIGN_CONFIG.contactEmail}</span>
              </a>

              {(CAMPAIGN_CONFIG.whatsappUrl || CAMPAIGN_CONFIG.contactPhone) && (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CAMPAIGN_CONFIG.whatsappUrl && (
                    <a
                      href={CAMPAIGN_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-emerald-700/25 bg-emerald-50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800 transition-colors hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}

                  {CAMPAIGN_CONFIG.contactPhone && (
                    <a
                      href={`tel:${CAMPAIGN_CONFIG.contactPhone}`}
                      className="flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#10152E]/15 bg-[#F7F5EF] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#10152E] transition-colors hover:border-[#F47721]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#F47721]" aria-hidden="true" />
                      <span>Call Desk</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </RevealBlock>

          {/* Clean Registration Form Card */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-[#10152E]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(16,21,46,0.12)]">
              {!liveDestinationReady && (
                <div className="mb-6 flex items-start gap-3 rounded-md border border-[#F2B544]/50 bg-[#F7F5EF] p-3.5 text-xs leading-relaxed text-[#25283A]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F47721]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong>Preview Mode:</strong> Entries validate locally until the live
                    registration endpoint is linked; details are not transmitted or saved yet.
                  </p>
                </div>
              )}

              {CAMPAIGN_CONFIG.googleFormUrl && !CAMPAIGN_CONFIG.registrationEndpoint && (
                <div className="mb-6 flex flex-col gap-3 rounded-md border border-[#10152E]/15 bg-[#F7F5EF] p-4 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[#25283A]">Submit directly via Google Form:</span>
                  <a
                    href={CAMPAIGN_CONFIG.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#F47721] hover:underline shrink-0"
                  >
                    <span>Open Registration Form</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {submittedSuccess ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4 rounded-md border border-emerald-600/25 bg-emerald-50 p-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                        Registration Submitted
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-extrabold text-[#10152E]">
                        {submittedSuccess.organisationName}
                      </h3>
                      <p className="mt-2 text-sm text-[#25283A]">
                        Your organisation registration has been accepted by the server.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F47721] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#E06512]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Another Organisation</span>
                  </button>
                </div>
              ) : previewRecord ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4 rounded-md border border-[#F2B544]/60 bg-[#F7F5EF] p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#F47721]/30 bg-white text-[#F47721]">
                      <AlertCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#D92D27]">
                        Preview Validation Passed — Not Submitted
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold text-[#10152E]">
                        {previewRecord.organisationName}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#25283A]">
                        Form entries are valid in Preview Mode and have not been saved yet. Reach{' '}
                        <a
                          href={`mailto:${CAMPAIGN_CONFIG.contactEmail}`}
                          className="font-semibold text-[#F47721] underline"
                        >
                          {CAMPAIGN_CONFIG.contactEmail}
                        </a>{' '}
                        to onboard directly.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-y border-[#10152E]/10 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-[#737787]">Coordinator</dt>
                      <dd className="mt-0.5 font-semibold text-[#10152E]">
                        {previewRecord.coordinatorName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#737787]">Work Email</dt>
                      <dd className="mt-0.5 font-semibold text-[#10152E]">
                        {previewRecord.workEmail}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#737787]">Participants</dt>
                      <dd className="mt-0.5 font-semibold text-[#10152E] tabular-nums">
                        {Number(previewRecord.estimatedParticipants).toLocaleString('en-IN')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#737787]">Estimated Fee (Excl. GST)</dt>
                      <dd className="mt-0.5 font-semibold text-[#10152E] tabular-nums">
                        ₹
                        {(
                          Number(previewRecord.estimatedParticipants) *
                          CAMPAIGN_FACTS.pricePerEmployee
                        ).toLocaleString('en-IN')}{' '}
                        + GST
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewRecord(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#10152E]/20 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#10152E] transition-colors hover:bg-[#F7F5EF]"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F47721] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white transition-colors hover:bg-[#E06512]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Reset Form</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-md border border-[#D92D27]/30 bg-rose-50 p-4 text-xs font-medium text-[#D92D27]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="organisationName"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Organisation Name <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="organisationName"
                        name="organisationName"
                        type="text"
                        value={formData.organisationName}
                        onChange={(e) => handleChange('organisationName', e.target.value)}
                        aria-invalid={Boolean(errors.organisationName)}
                        placeholder="e.g., Horizon Technologies India"
                        className={inputBaseClass}
                      />
                      {errors.organisationName && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.organisationName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="industry" className="block text-sm font-semibold text-[#10152E]">
                        Industry <span className="text-[#D92D27]">*</span>
                      </label>
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={(e) => handleChange('industry', e.target.value)}
                        aria-invalid={Boolean(errors.industry)}
                        className={inputBaseClass}
                      >
                        <option value="">Select sector</option>
                        {INDUSTRY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.industry}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organisationSize"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Organisation Size <span className="text-[#D92D27]">*</span>
                      </label>
                      <select
                        id="organisationSize"
                        name="organisationSize"
                        value={formData.organisationSize}
                        onChange={(e) => handleChange('organisationSize', e.target.value)}
                        aria-invalid={Boolean(errors.organisationSize)}
                        className={inputBaseClass}
                      >
                        <option value="">Select employee band</option>
                        {ORGANISATION_SIZE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.organisationSize && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.organisationSize}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cityCountry"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Primary City <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="cityCountry"
                        name="cityCountry"
                        type="text"
                        value={formData.cityCountry}
                        onChange={(e) => handleChange('cityCountry', e.target.value)}
                        aria-invalid={Boolean(errors.cityCountry)}
                        placeholder="e.g., Bengaluru"
                        className={inputBaseClass}
                      />
                      {errors.cityCountry && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.cityCountry}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="estimatedParticipants"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Estimated Employees <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="estimatedParticipants"
                        name="estimatedParticipants"
                        type="number"
                        min={1}
                        value={formData.estimatedParticipants}
                        onChange={(e) => handleChange('estimatedParticipants', e.target.value)}
                        aria-invalid={Boolean(errors.estimatedParticipants)}
                        placeholder="e.g., 500"
                        className={`${inputBaseClass} tabular-nums`}
                      />
                      {errors.estimatedParticipants && (
                        <p className="mt-1 text-xs text-[#D92D27]">
                          {errors.estimatedParticipants}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="coordinatorName"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Coordinator Name <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="coordinatorName"
                        name="coordinatorName"
                        type="text"
                        value={formData.coordinatorName}
                        onChange={(e) => handleChange('coordinatorName', e.target.value)}
                        aria-invalid={Boolean(errors.coordinatorName)}
                        placeholder="Full name"
                        className={inputBaseClass}
                      />
                      {errors.coordinatorName && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.coordinatorName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="workEmail"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Work Email <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="workEmail"
                        name="workEmail"
                        type="email"
                        value={formData.workEmail}
                        onChange={(e) => handleChange('workEmail', e.target.value)}
                        aria-invalid={Boolean(errors.workEmail)}
                        placeholder="name@organisation.com"
                        className={inputBaseClass}
                      />
                      {errors.workEmail && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.workEmail}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="phoneNumber"
                        className="block text-sm font-semibold text-[#10152E]"
                      >
                        Mobile Number <span className="text-[#D92D27]">*</span>
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        placeholder="+91 98000 00000"
                        className={`${inputBaseClass} tabular-nums`}
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1 text-xs text-[#D92D27]">{errors.phoneNumber}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className="block text-sm font-semibold text-[#10152E]">
                        Notes <span className="font-normal text-[#737787]">(Optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        placeholder="Office locations or onboarding questions..."
                        className="mt-2 block w-full rounded-md border border-[#10152E]/15 bg-[#F7F5EF]/60 px-4 py-2.5 text-sm text-[#10152E] placeholder:text-[#737787]/70 transition-colors focus:border-[#F47721] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consentAccepted}
                        onChange={(e) => handleChange('consentAccepted', e.target.checked)}
                        aria-invalid={Boolean(errors.consentAccepted)}
                        className="mt-1 h-4 w-4 rounded border-[#10152E]/25 bg-white accent-[#F47721]"
                      />
                      <span className="text-xs leading-relaxed text-[#737787]">
                        I confirm I represent my organisation and acknowledge the challenge dates (
                        {CAMPAIGN_FACTS.challengeDates}), fee ({CAMPAIGN_FACTS.priceLabel}), and
                        deadline ({CAMPAIGN_FACTS.registrationCloseText}).
                      </span>
                    </label>
                    {errors.consentAccepted && (
                      <p className="mt-1 text-xs text-[#D92D27]">{errors.consentAccepted}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full min-h-[48px] items-center justify-center rounded-md bg-[#F47721] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white transition-colors duration-150 hover:bg-[#E06512] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
                  >
                    {isSubmitting
                      ? 'Submitting Registration...'
                      : CAMPAIGN_CONFIG.registrationEndpoint
                        ? 'Register Your Organisation'
                        : 'Preview Organisation Registration'}
                  </button>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
