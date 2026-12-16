import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  defaultSubject: string;
}

export function ContactSection({ defaultSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(defaultSubject || 'Full-Stack Web Application');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project brief before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nProject Type: ${projectType}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#0a0a0a] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#d9823b]" aria-hidden="true" />
                <span className="text-xs font-mono tracking-widest text-[#f0a35e] uppercase">
                  Get In Touch
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Let&apos;s build something{' '}
                <span className="bg-gradient-to-r from-[#d9823b] to-[#f0a35e] bg-clip-text text-transparent">
                  scalable
                </span>{' '}
                together.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
                Need a custom web application, restaurant/business management system, or MERN /
                Laravel engineering partner? Send a brief and I&apos;ll respond within 24 hours.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="shadow-surface flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#121216] p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate text-sm font-medium text-white hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shadow-pill inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1a1a20] px-3 py-1 text-xs font-medium text-neutral-200 transition-colors hover:bg-[#24242c] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="shadow-surface flex items-center gap-3 rounded-xl bg-[#121216] p-4 text-sm text-neutral-300">
                <MapPin className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shadow-pill inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#141418] px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:bg-[#1e1e25] hover:text-white"
                >
                  <Github className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shadow-pill inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#141418] px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:bg-[#1e1e25] hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile-First Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="shadow-surface space-y-4 rounded-2xl bg-[#121216] p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-neutral-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="shadow-input min-h-[46px] w-full rounded-xl bg-[#0c0c0f] px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:shadow-[inset_0_2px_10px_rgba(0,0,0,0.85),0_0_0_2px_rgba(217,130,59,0.4)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-neutral-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="shadow-input min-h-[46px] w-full rounded-xl bg-[#0c0c0f] px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:shadow-[inset_0_2px_10px_rgba(0,0,0,0.85),0_0_0_2px_rgba(217,130,59,0.4)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-type" className="mb-1.5 block text-xs font-medium text-neutral-300">
                  Project Focus
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="shadow-input min-h-[46px] w-full rounded-xl bg-[#0c0c0f] px-4 py-2.5 text-sm text-white focus:shadow-[inset_0_2px_10px_rgba(0,0,0,0.85),0_0_0_2px_rgba(217,130,59,0.4)] focus:outline-none"
                >
                  <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                  <option value="MERN Stack Development">MERN Stack Development</option>
                  <option value="Laravel Business / POS System">Laravel Business / POS System</option>
                  <option value="API & Third-Party Integration">API &amp; Third-Party Integration</option>
                  <option value="Hire / Full-Time Opportunity">Hire / Full-Time Opportunity</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-neutral-300">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your goals, timeline, and core features..."
                  className="shadow-input w-full rounded-xl bg-[#0c0c0f] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:shadow-[inset_0_2px_10px_rgba(0,0,0,0.85),0_0_0_2px_rgba(217,130,59,0.4)] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p role="status" className="text-xs font-medium text-emerald-400">
                  Opening your email client to send your message to {PROFILE.email}.
                </p>
              )}

              <button
                type="submit"
                className="shadow-pill hover:shadow-cta-warm inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-[#f0a35e] active:scale-[0.99] sm:w-auto"
              >
                <span>Send Message</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
