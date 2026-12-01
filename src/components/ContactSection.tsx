import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, Send } from 'lucide-react';
import { PROFILE, RESUME_PDF_PATH } from '../data/resumeData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

interface SubmittedMessage extends ContactFormValues {
  submittedAt: string;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<SubmittedMessage | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedMessage({
      ...formValues,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setFormValues(INITIAL_FORM);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#1D4ED8]">Contact &amp; Inquiries</p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance"
              >
                Let&apos;s connect on engineering roles or projects.
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Reach out directly via email or phone for internships, full-stack collaboration,
                or project discussions.
              </p>

              <dl className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#1D4ED8]">Email</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-semibold text-slate-950 transition-colors duration-150 hover:text-[#2563EB]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/70 px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors duration-150 hover:border-blue-300 hover:bg-blue-100/70 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#0F766E]">Phone</dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-mono font-semibold text-slate-950 tabular-nums transition-colors duration-150 hover:text-[#0F766E]"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#C2410C]">Location</dt>
                  <dd className="mt-1 font-semibold text-slate-950">{PROFILE.location}</dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#BE123C]">Profiles</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#1D4ED8]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#0F766E]"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
              <a
                href={RESUME_PDF_PATH}
                download="Manan_Mendapara_CV.pdf"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-amber-300 bg-[#FFFBEB] px-4 py-2 text-sm font-semibold text-[#92400E] whitespace-nowrap transition-colors duration-150 hover:bg-amber-100/70"
              >
                <Download className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap transition-colors duration-150 hover:text-[#0F766E] cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview in Browser</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-blue-200/80 bg-gradient-to-br from-[#EFF6FF]/70 via-white to-[#F0FDFA]/80 shadow-2xs lg:col-span-7">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#EA580C]"
            />
            <div className="p-6 sm:p-8">
              {submittedMessage ? (
                <div className="space-y-5" role="status" aria-live="polite" data-testid="contact-success">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                      Message prepared · {submittedMessage.submittedAt}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950">
                      Thank you, {submittedMessage.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Your inquiry about &ldquo;{submittedMessage.subject}&rdquo; has been validated and
                      formatted for {PROFILE.email}. Launch your mail app below to deliver it directly,
                      or send another message.
                    </p>
                  </div>

                  <div className="rounded-xl border border-teal-200 bg-white p-4 text-sm text-slate-700">
                    <p className="text-xs font-semibold text-[#0F766E]">
                      From {submittedMessage.name} ({submittedMessage.email})
                    </p>
                    <p className="mt-2 whitespace-pre-line leading-relaxed">{submittedMessage.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildMailtoHref(PROFILE.email, submittedMessage)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity duration-150 hover:opacity-92"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">
                      Send a Message
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      All fields are required so Manan can follow up accurately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formValues.name}
                        onChange={(event) => handleFieldChange('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Aarav Patel"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                          errors.name ? 'border-red-500' : 'border-blue-200/90'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formValues.email}
                        onChange={(event) => handleFieldChange('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@company.com"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                          errors.email ? 'border-red-500' : 'border-blue-200/90'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formValues.subject}
                      onChange={(event) => handleFieldChange('subject', event.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Internship opportunity / Project collaboration"
                      className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                        errors.subject ? 'border-red-500' : 'border-blue-200/90'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={(event) => handleFieldChange('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share a brief note about the role, project, or question..."
                      className={`mt-1.5 w-full rounded-lg border bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 ${
                        errors.message ? 'border-red-500' : 'border-blue-200/90'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition-opacity duration-150 hover:opacity-92 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
