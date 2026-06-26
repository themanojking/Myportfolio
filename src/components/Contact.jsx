import { useState } from "react";
import { Send, Mail, MessageCircle, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) {
      next.email = "Enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Write a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const text = `Hi, I'm ${form.name} (${form.email}).\n\n${form.message}`;
    const phone = profile.whatsapp.replace(/[^\d]/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-surface/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading path="~/contact" title="Let's work together" subtitle="./send-message.sh" />

        <div className="mt-12 grid lg:grid-cols-[0.85fr_1.15fr] gap-8">
          {/* Direct contact info */}
          <div className="space-y-4">
            <p className="text-text leading-relaxed mb-2">
              Have a project in mind, or just want to say hi? Fill out the form — it opens a
              prefilled WhatsApp chat so we can talk directly. Or reach me here:
            </p>

            <ContactLink
              icon={<MessageCircle size={18} />}
              label="WhatsApp"
              value={profile.whatsapp}
              href={`https://wa.me/${profile.whatsapp.replace(/[^\d]/g, "")}`}
            />
            <ContactLink
              icon={<Mail size={18} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactLink
              icon={<GithubIcon size={18} />}
              label="GitHub"
              value={profile.github.replace("https://", "")}
              href={profile.github}
            />
            <ContactLink
              icon={<LinkedinIcon size={18} />}
              label="LinkedIn"
              value={profile.linkedin.replace("https://", "")}
              href={profile.linkedin}
            />
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="space-y-5">
              <Field label="name" htmlFor="name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Jane Doe"
                  className={inputClass(errors.name)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </Field>

              <Field label="email" htmlFor="email" error={errors.email}>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="jane@example.com"
                  className={inputClass(errors.email)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
              </Field>

              <Field label="message" htmlFor="message" error={errors.message}>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className={inputClass(errors.message) + " resize-none"}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-cyan text-bg font-mono text-sm font-semibold hover:bg-amber transition-colors"
            >
              <Send size={16} strokeWidth={2.5} />
              send via whatsapp
            </button>

            {sent && (
              <p className="mt-4 flex items-center gap-2 text-sm text-green font-mono" role="status">
                <CheckCircle2 size={16} />
                WhatsApp opened in a new tab — send the message to reach me.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block font-mono text-xs text-text-dim mb-2">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-[#ec6a5e] font-mono">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError) {
  return `w-full px-4 py-3 rounded-md bg-surface-2 border text-text-bright placeholder:text-text-dim font-sans text-sm outline-none transition-colors ${
    hasError ? "border-[#ec6a5e]" : "border-border focus:border-cyan"
  }`;
}

function ContactLink({ icon, label, value, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3.5 p-4 rounded-lg border border-border bg-surface hover:border-cyan/50 transition-colors group"
    >
      <span className="text-cyan shrink-0">{icon}</span>
      <span className="min-w-0">
        <span className="block font-mono text-xs text-text-dim">{label}</span>
        <span className="block text-sm text-text-bright truncate group-hover:text-cyan transition-colors">
          {value}
        </span>
      </span>
    </a>
  );
}
