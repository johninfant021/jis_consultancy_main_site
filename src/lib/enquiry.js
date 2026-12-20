export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyP35cjnSt1i3QJxEUOW57r6_2Nv6_LNKYyeXKl9c48y9QDIrDo2bXBEgkefrrkac1Q-g/exec";
export const CONTACT_EMAIL = "info@jisconsultancy.com";

// Aviation enquiries go to this Google Form (GMR Aero Academy, Kochi; code JIS).
export const AVIATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeHVKZ1qJ3tM1rmsFaBJUmpEhDysTwnNKQmIcUzeSBaChTQdg/viewform";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Digits plus a single leading "+".
export const cleanPhone = (value) => value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");

export const hasEnoughPhoneDigits = (value) => value.replace(/\D/g, "").length >= 10;

/**
 * Sends an enquiry to the Apps Script backend, which saves it to the
 * "Contact Leads" sheet and emails the team. Throws if it was not saved.
 *
 * A URL-encoded body keeps this a "simple" CORS request (no preflight),
 * and Apps Script returns a readable JSON response we can check.
 */
export async function submitEnquiry(fields) {
  const payload = new URLSearchParams();
  Object.entries(fields).forEach(([key, value]) => payload.append(key, String(value ?? "").trim()));

  const response = await fetch(GOOGLE_SCRIPT_URL, { method: "POST", body: payload });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.ok) {
    throw new Error(result?.message || `HTTP ${response.status}`);
  }
  return result;
}
