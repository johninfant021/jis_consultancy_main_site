import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Plane, X } from "lucide-react";
import { useHashDialog } from "../lib/useHashDialog";
import {
  AVIATION_ENQUIRY_HASH,
  CONTACT_EMAIL,
  EMAIL_PATTERN,
  cleanPhone,
  hasEnoughPhoneDigits,
  submitEnquiry,
} from "../lib/enquiry";

const PROGRAMMES = [
  "Cabin Crew",
  "Airport Operations",
  "MRO / Aircraft Maintenance Technician",
  "Ground Staff",
  "Aviation Customer Service",
];

const MODES = ["Classroom – Chennai", "Online"];

const EMPTY_FORM = { name: "", email: "", phone: "", programme: "", area: "", city: "", mode: "" };

const TEXT_FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", maxLength: 16, inputMode: "tel", placeholder: "+91 XXXXXXXXXX" },
];

const PLACE_FIELDS = [
  { name: "area", label: "Area / Locality", type: "text", autoComplete: "address-level3", maxLength: 100 },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2", maxLength: 60 },
];

const inputClass = (hasError) =>
  `w-full rounded-md border bg-white px-4 py-3 text-sm text-cyan-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50 ${
    hasError ? "border-red-400" : "border-slate-200"
  }`;

function AviationEnquiry() {
  const { close, dialogProps } = useHashDialog(AVIATION_ENQUIRY_HASH);
  const [form, setForm] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const reset = () => {
    setForm(EMPTY_FORM);
    setHoneypot("");
    setErrors({});
    setSent(false);
  };

  const handleClose = () => {
    close();
    if (sent) reset();
  };

  const update = (name, value) => {
    setForm((current) => ({ ...current, [name]: name === "phone" ? cleanPhone(value) : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Enter a valid email address";
    if (!form.phone.trim()) next.phone = "Phone number is required";
    else if (!hasEnoughPhoneDigits(form.phone)) next.phone = "Phone number must have at least 10 digits";
    if (!form.programme) next.programme = "Choose a programme";
    if (!form.area.trim()) next.area = "Area / locality is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.mode) next.mode = "Choose classroom or online";
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      formRef.current?.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      // Subject and message carry the aviation details, so the existing
      // "Contact Leads" sheet and notification email show them as-is.
      await submitEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: `Aviation enquiry - ${form.programme}`,
        message: [
          `Programme: ${form.programme}`,
          `Area / Locality: ${form.area.trim()}`,
          `City: ${form.city.trim()}`,
          `Training mode: ${form.mode}`,
        ].join("\n"),
        programme: form.programme,
        area: form.area,
        city: form.city,
        mode: form.mode,
        website: honeypot,
        source: "JIS Website - Aviation",
      });
      setSent(true);
    } catch {
      setErrors({ form: `We couldn't send your enquiry. Please try again, or email us at ${CONTACT_EMAIL}.` });
    } finally {
      setSubmitting(false);
    }
  };

  const errorText = (name) =>
    errors[name] && (
      <p id={`aviation-${name}-error`} className="mt-1 text-xs font-semibold text-red-600">
        {errors[name]}
      </p>
    );

  const renderInput = ({ name, label, type, autoComplete, maxLength, inputMode, placeholder }) => {
    const id = `aviation-${name}`;
    return (
      <div key={name}>
        <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
          {label} <span aria-hidden="true">*</span>
        </label>
        <input
          id={id}
          name={name}
          type={type}
          value={form[name]}
          onChange={(event) => update(name, event.target.value)}
          autoComplete={autoComplete}
          maxLength={maxLength}
          inputMode={inputMode}
          placeholder={placeholder}
          required
          aria-required
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `${id}-error` : undefined}
          className={inputClass(Boolean(errors[name]))}
        />
        {errorText(name)}
      </div>
    );
  };

  const renderChoices = (name, legend, options, columns) => (
    <fieldset
      aria-required
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={errors[name] ? `aviation-${name}-error` : undefined}
    >
      <legend className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
        {legend} <span aria-hidden="true">*</span>
      </legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((option) => {
          const checked = form[name] === option;
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition ${
                checked
                  ? "border-cyan-700 bg-cyan-50 font-semibold text-cyan-900"
                  : errors[name]
                    ? "border-red-300 text-slate-700 hover:border-cyan-600"
                    : "border-slate-200 text-slate-700 hover:border-cyan-600"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={checked}
                onChange={() => update(name, option)}
                className="h-4 w-4 accent-cyan-800"
              />
              {option}
            </label>
          );
        })}
      </div>
      {errorText(name)}
    </fieldset>
  );

  return (
    <dialog
      {...dialogProps}
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
      aria-labelledby="aviation-enquiry-title"
      className="m-auto w-[min(44rem,calc(100%-1.5rem))] max-h-[92vh] rounded-lg p-0 text-slate-700 shadow-2xl backdrop:bg-cyan-950/60"
    >
      <div className="flex items-start justify-between gap-4 bg-cyan-900 px-5 py-5 text-white sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-cyan-900">
            <Plane size={22} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">Aviation</p>
            <h2 id="aviation-enquiry-title" className="text-xl font-black sm:text-2xl">
              Aviation programme enquiry
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close aviation enquiry"
          className="rounded-md p-1.5 text-cyan-100 transition hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>

      {sent ? (
        <div className="p-6 text-center sm:p-10" role="status">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-md bg-cyan-50 text-cyan-900">
            <CheckCircle2 size={32} aria-hidden="true" />
          </div>
          <h3 className="mt-5 text-2xl font-black text-cyan-900">Enquiry sent</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
            Thank you. Our aviation team will contact you about the {form.programme} programme within one
            business day.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-7 rounded-md bg-cyan-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-700"
          >
            Close
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative p-5 sm:p-8">
          <p className="text-sm leading-6 text-slate-600">
            Tell us which aviation role you are preparing for and our team will get in touch with programme
            details.
          </p>

          <div aria-live="assertive">
            {errors.form && (
              <p role="alert" className="mt-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                {errors.form}
              </p>
            )}
          </div>

          {/* Honeypot: hidden from people, often filled in by spam bots. */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="aviation-website">Website</label>
            <input
              id="aviation-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {TEXT_FIELDS.slice(0, 2).map(renderInput)}
            <div className="sm:col-span-2">{renderInput(TEXT_FIELDS[2])}</div>
          </div>

          <div className="mt-6">{renderChoices("programme", "Programme", PROGRAMMES, "sm:grid-cols-2")}</div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">{PLACE_FIELDS.map(renderInput)}</div>

          <div className="mt-6">{renderChoices("mode", "Training mode", MODES, "grid-cols-1 sm:grid-cols-2")}</div>

          <p className="mt-6 text-xs leading-5 text-slate-500">
            By sending this form you agree that JIS Consultancy may use these details to respond to your
            enquiry, as described in our{" "}
            <a href="#privacy" className="font-semibold text-cyan-700 underline hover:text-cyan-900">
              Privacy Policy
            </a>
            .
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-cyan-800 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-cyan-900/50"
          >
            {submitting ? "Sending..." : "Submit Enquiry"} {!submitting && <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </form>
      )}
    </dialog>
  );
}

export default AviationEnquiry;
