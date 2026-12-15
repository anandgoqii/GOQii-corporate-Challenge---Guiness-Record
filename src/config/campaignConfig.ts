export const CAMPAIGN_CONFIG = {
  registrationEndpoint: (import.meta.env.VITE_REGISTRATION_ENDPOINT as string | undefined)?.trim() || '',
  googleFormUrl: (import.meta.env.VITE_GOOGLE_FORM_URL as string | undefined)?.trim() || '',
  contactEmail: 'corporatewellness@goqii.com',
  whatsappUrl: (import.meta.env.VITE_WHATSAPP_URL as string | undefined)?.trim() || '',
  contactPhone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '',
  corporateDeckUrl: (import.meta.env.VITE_CORPORATE_DECK_URL as string | undefined)?.trim() || '',
  employeeFlyerUrl: (import.meta.env.VITE_EMPLOYEE_FLYER_URL as string | undefined)?.trim() || '',
} as const;

export function hasLiveRegistrationDestination(): boolean {
  return Boolean(CAMPAIGN_CONFIG.registrationEndpoint || CAMPAIGN_CONFIG.googleFormUrl);
}
