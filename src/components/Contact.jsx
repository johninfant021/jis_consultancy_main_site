import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon, Reveal } from "./utils";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyP35cjnSt1i3QJxEUOW57r6_2Nv6_LNKYyeXKl9c48y9QDIrDo2bXBEgkefrrkac1Q-g/exec";
const CONTACT_EMAIL = "info@jisconsultancy.com";

const EMPTY_FORM = { name: "", email: "", phone: "", subject: "", message: "" };

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Jane Smith", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email Address", type: "email", placeholder: "jane@company.com", autoComplete: "email", maxLength: 254 },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXXXXXXX", autoComplete: "tel", maxLength: 16, inputMode: "tel" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Hiring requirement", autoComplete: "off", maxLength: 150 },
];

const MESSAGE_FIELD = {
  name: "message",
  label: "Message",
  placeholder: "Tell us about your workforce requirement...",
  maxLength: 3000,
  rows: 5,
};

const inputClass = (hasError) =>
  `w-full rounded-md border bg-white px-4 py-3 text-sm text-cyan-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50 ${
    hasError ? "border-red-400" : "border-slate-200"
  }`;

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address";
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required";
    else if (form.phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Phone number must have at least 10 digits";
    if (!form.subject.trim()) nextErrors.subject = "Subject is required";
    if (!form.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const payload = new URLSearchParams();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value.trim()));
      payload.append("website", honeypot);
      payload.append("source", "JIS Website");

      // A URL-encoded body keeps this a "simple" CORS request (no preflight),
      // and Apps Script returns a readable JSON response we can check.
      const response = await fetch(GOOGLE_SCRIPT_URL, { method: "POST", body: payload });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error(result?.message || `HTTP ${response.status}`);

      setSent(true);
    } catch {
      setErrors({
        form: `We couldn't send your message. Please try again, or email us at ${CONTACT_EMAIL}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (name, value) => {
    // For phone field, only allow digits and a leading + symbol
    if (name === "phone") {
      value = value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
    }
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const renderField = ({ name, label, type = "text", placeholder, autoComplete, maxLength, inputMode, rows }) => {
    const id = `contact-${name}`;
    const errorId = `${id}-error`;
    const error = errors[name];
    const shared = {
      id,
      name,
      value: form[name],
      placeholder,
      maxLength,
      required: true,
      "aria-required": true,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
      onChange: (event) => update(name, event.target.value),
      className: inputClass(Boolean(error)),
    };

    return (
      <div key={name}>
        <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
          {label} <span aria-hidden="true">*</span>
        </label>
        {rows ? (
          <textarea rows={rows} {...shared} />
        ) : (
          <input type={type} autoComplete={autoComplete} inputMode={inputMode} {...shared} />
        )}
        {error && (
          <p id={errorId} className="mt-1 text-xs font-semibold text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  };

  const contactItems = [
    { Icon: MapPin, label: "Office - Chennai", value: "No 7, Karanaipuducherry, Urapakkam." },
    { Icon: Phone, label: "Phone", value: "+91 87543 22109", href: "tel:+918754322109" },
    { Icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { Icon: Clock, label: "Hours", value: "Mon-Fri 10 AM-6 PM IST" },
  ];

  return (
    <section id="contact" className="bg-cyan-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-900">
            Start a conversation
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
            Build a workforce pipeline with JIS
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Tell us whether you are hiring, training, deploying, or exploring our JIS programs
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="grid gap-4">
                {contactItems.map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-cyan-50 text-cyan-900">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-cyan-900">{label}</p>
                      {href ? (
                        <a href={href} className="mt-1 block break-words text-sm text-cyan-600 hover:text-cyan-900 hover:underline">{value}</a>
                      ) : (
                        <p className="mt-1 break-words text-sm text-slate-600">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { Icon: LinkedinIcon, href: "https://linkedin.com/company/jis-consultancy", label: "LinkedIn" },
                  { Icon: InstagramIcon, href: "https://instagram.com/jisconsultancy", label: "Instagram" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0 items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-cyan-800 hover:text-cyan-900"
                  >
                    <Icon size={15} aria-hidden="true" /> {label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            {sent ? (
              <div className="border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10" role="status">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-md bg-cyan-50 text-cyan-900">
                  <CheckCircle2 size={32} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-black text-cyan-900">Message sent</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                  Thank you. Our team will review your requirement and respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm(EMPTY_FORM);
                    setHoneypot("");
                    setErrors({});
                  }}
                  className="mt-7 rounded-md bg-cyan-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div aria-live="assertive">
                  {errors.form && (
                    <p role="alert" className="mb-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                      {errors.form}
                    </p>
                  )}
                </div>

                {/* Honeypot: hidden from people, often filled in by spam bots. */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">{FIELDS.map(renderField)}</div>
                <div className="mt-5">{renderField(MESSAGE_FIELD)}</div>

                <p className="mt-5 text-xs leading-5 text-slate-500">
                  By sending this form you agree that JIS Consultancy may use these details to respond to
                  your enquiry, as described in our{" "}
                  <a href="#privacy" className="font-semibold text-cyan-700 underline hover:text-cyan-900">
                    Privacy Policy
                  </a>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-cyan-800 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-cyan-900/50 sm:px-5 sm:py-3.5 sm:text-sm"
                >
                  {submitting ? "Sending..." : "Send Message"} {!submitting && <ArrowRight size={16} aria-hidden="true" />}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
