import {ArrowUpRight, Check, Copy, Mail, Send} from 'lucide-react';
import React, {useState} from 'react';
import {SITE_CONFIG} from '../data/portfolio';
import {
  MagneticElement,
  RoomThreshold,
  ScrollReveal,
} from './InteractivePrimitives';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionFeedback {
  status: 'success' | 'awaiting_transport' | 'error';
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validateClient = (values: FormState): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      errors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      errors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const clientErrors = validateClient(form);
    setFieldErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setFeedback({
          status: 'error',
          message:
            data?.error ||
            'Something went wrong while validating your message. Please try again.',
        });
        return;
      }

      if (data?.delivered) {
        setFeedback({status: 'success', message: data.message});
        setForm(INITIAL_FORM);
        setFieldErrors({});
      } else {
        setFeedback({
          status: 'awaiting_transport',
          message:
            data?.message ||
            'Validated by the API, but no email transport key is configured yet.',
        });
      }
    } catch {
      setFeedback({
        status: 'error',
        message:
          'Unable to reach the contact API right now. You can use the direct email link instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyDraft = async () => {
    const draftText = `To: ${SITE_CONFIG.email}\nFrom: ${form.name} <${form.email}>\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    SITE_CONFIG.email,
  )}?subject=${encodeURIComponent(
    form.subject || 'Collaboration Inquiry',
  )}&body=${encodeURIComponent(
    `Hi Stephen,\n\n${form.message}\n\n— ${form.name} (${form.email})`,
  )}`;

  return (
    <section id="contact" className="border-b border-[#252B26] pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="07"
        roomTitle="Dialogue"
        subtitle="Open Collaboration Desk"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Invitation & Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <ScrollReveal>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-tight text-[#F4F5F0]">
                Have an idea worth{' '}
                <span className="text-[#C5FF4A]">building?</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#969C95]">
                I&apos;m open to interesting collaborations, remote
                opportunities, creative projects and conversations about
                technology.
              </p>

              <div className="mt-10 divide-y divide-[#252B26] border-t border-b border-[#252B26]">
                <div className="py-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1 inline-block text-base font-medium text-[#F4F5F0] transition-colors hover:text-[#C5FF4A]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#252B26] bg-[#111512] px-3 py-2 font-mono text-xs text-[#F4F5F0] transition-colors hover:border-[#C5FF4A]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C5FF4A]" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#969C95]" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                    X / Updates
                  </p>
                  <a
                    href={SITE_CONFIG.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F4F5F0] transition-colors hover:text-[#C5FF4A]"
                  >
                    <span>{SITE_CONFIG.xHandle}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C5FF4A]" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                    LinkedIn
                  </p>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F4F5F0] transition-colors hover:text-[#C5FF4A]"
                  >
                    <span>View LinkedIn Profile</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C5FF4A]" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                    GitHub Repositories
                  </p>
                  {SITE_CONFIG.githubUrl ? (
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F4F5F0] transition-colors hover:text-[#C5FF4A]"
                    >
                      <span>View GitHub Profile</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C5FF4A]" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#969C95]">
                      {SITE_CONFIG.githubPlaceholderNote}
                    </p>
                  )}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              <p className="mt-10 font-display text-2xl font-bold tracking-tight text-[#C5FF4A]">
                Let&apos;s make something meaningful.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Architectural Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delayMs={60}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#252B26] bg-[#0B0E0C] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs tracking-wider text-[#F4F5F0] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, name: e.target.value}));
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({...prev, name: ''}));
                        }
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="mt-2 min-h-[44px] w-full border border-[#252B26] bg-[#090B0A] px-4 py-2.5 text-sm text-[#F4F5F0] placeholder:text-[#969C95]/60 focus:border-[#C5FF4A] focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-amber-300" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs tracking-wider text-[#F4F5F0] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, email: e.target.value}));
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({...prev, email: ''}));
                        }
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="mt-2 min-h-[44px] w-full border border-[#252B26] bg-[#090B0A] px-4 py-2.5 text-sm text-[#F4F5F0] placeholder:text-[#969C95]/60 focus:border-[#C5FF4A] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-amber-300" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs tracking-wider text-[#F4F5F0] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, subject: e.target.value}));
                      if (fieldErrors.subject) {
                        setFieldErrors((prev) => ({...prev, subject: ''}));
                      }
                    }}
                    placeholder="Collaboration, remote role, or creative inquiry"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className="mt-2 min-h-[44px] w-full border border-[#252B26] bg-[#090B0A] px-4 py-2.5 text-sm text-[#F4F5F0] placeholder:text-[#969C95]/60 focus:border-[#C5FF4A] focus:outline-none"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-amber-300" role="alert">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs tracking-wider text-[#F4F5F0] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, message: e.target.value}));
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({...prev, message: ''}));
                      }
                    }}
                    placeholder="Share what you are building, exploring, or looking to collaborate on..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="mt-2 w-full border border-[#252B26] bg-[#090B0A] px-4 py-3 text-sm leading-relaxed text-[#F4F5F0] placeholder:text-[#969C95]/60 focus:border-[#C5FF4A] focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-amber-300" role="alert">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-5 border p-4 text-sm ${
                      feedback.status === 'success'
                        ? 'border-[#C5FF4A]/70 bg-[#C5FF4A]/10 text-[#F4F5F0]'
                        : feedback.status === 'awaiting_transport'
                          ? 'border-amber-400/60 bg-amber-400/10 text-[#F4F5F0]'
                          : 'border-rose-400/60 bg-rose-400/10 text-[#F4F5F0]'
                    }`}
                  >
                    <p className="font-medium">
                      {feedback.status === 'success'
                        ? 'Message Sent'
                        : feedback.status === 'awaiting_transport'
                          ? 'Email Transport Not Yet Configured'
                          : 'Unable to Send'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4F5F0]/85">
                      {feedback.message}
                    </p>

                    {feedback.status === 'awaiting_transport' && (
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#C5FF4A] px-3.5 py-1.5 text-xs font-semibold text-[#090B0A] transition-colors hover:bg-[#d5ff78]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#252B26] bg-[#090B0A] px-3.5 py-1.5 text-xs font-medium text-[#F4F5F0] hover:border-[#C5FF4A]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#C5FF4A]" />
                              <span>Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#969C95]" />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#969C95]">
                    Validated server-side via{' '}
                    <span className="font-mono">/api/contact</span>.
                  </p>

                  <MagneticElement strength={0.22}>
                    <button
                      type="submit"
                      disabled={submitting}
                      data-cursor-label="SEND"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#C5FF4A] px-6 py-3 text-sm font-semibold text-[#090B0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d6ff80] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </MagneticElement>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
