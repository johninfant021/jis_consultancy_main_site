import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon, Reveal } from "./utils";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyP35cjnSt1i3QJxEUOW57r6_2Nv6_LNKYyeXKl9c48y9QDIrDo2bXBEgkefrrkac1Q-g/exec";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = "Enter a valid email address";
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required";
    else {
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 10) nextErrors.phone = "Phone number must have at least 10 digits";
      if (!/^[\d+]+$/.test(form.phone)) nextErrors.phone = "Phone number can only contain digits and + symbol";
    }
    if (!form.subject.trim()) nextErrors.subject = "Subject is required";
    if (!form.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  };

  const handleSubmit = async () => {
    const nextErrors = validate();
    if (!GOOGLE_SCRIPT_URL) {
      nextErrors.form = "Google Apps Script URL is not configured";
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      payload.append("source", "JIS Website");

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      setSent(true);
    } catch {
      setErrors({ form: "Unable to send message. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (name, value) => {
    // For phone field, only allow digits and + symbol
    if (name === "phone") {
      value = value.replace(/[^\d+]/g, "");
    }
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const field = (name, label, type = "text", placeholder = "", required = false, rows = 0) => (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
        {label}
        {required ? " *" : ""}
      </label>
      {rows ? (
        <textarea
          rows={rows}
          value={form[name]}
          placeholder={placeholder}
          onChange={(event) => update(name, event.target.value)}
          className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-cyan-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50"
        />
      ) : (
        <input
          type={type}
          value={form[name]}
          placeholder={placeholder}
          onChange={(event) => update(name, event.target.value)}
          className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-cyan-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-50"
        />
      )}
      {errors[name] && <p className="mt-1 text-xs font-semibold text-red-500">{errors[name]}</p>}
    </div>
  );

  const contactItems = [
    { Icon: MapPin, label: "Office - Chennai", value: "No 7, Karanaipuducherry, Urapakkam." },
    { Icon: Phone, label: "Phone", value: "+91 87543 22109", href: "tel:+918754322109" },
    { Icon: Mail, label: "Email", value: "info@jisconsultancy.com", href: "mailto:info@jisconsultancy.com" },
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
                    <Icon size={15} /> {label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            {sent ? (
              <div className="border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-md bg-cyan-50 text-cyan-900">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="mt-5 text-2xl font-black text-cyan-900">Message sent</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                  Thank you. Our team will review your requirement and respond within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                    setErrors({});
                  }}
                  className="mt-7 rounded-md bg-cyan-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                {errors.form && (
                  <p className="mb-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                    {errors.form}
                  </p>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("name", "Full Name", "text", "Jane Smith", true)}
                  {field("email", "Email Address", "email", "jane@company.com", true)}
                  {field("phone", "Phone Number", "tel", "+91 XXXXXXXXXX", true)}
                  {field("subject", "Subject", "text", "Hiring requirement", true)}
                </div>
                <div className="mt-5">
                  {field("message", "Message", "text", "Tell us about your workforce requirement...", true, 5)}
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-cyan-800 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-cyan-900/50 sm:px-5 sm:py-3.5 sm:text-sm"
                >
                  {submitting ? "Sending..." : "Send Message"} {!submitting && <ArrowRight size={16} />}
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
