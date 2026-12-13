import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

const socialLinks = [
  { name: 'GitHub', href: PERSONAL_INFO.socials.github, icon: Github },
  { name: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin, icon: Linkedin },
  { name: 'LeetCode', href: PERSONAL_INFO.socials.leetcode, icon: Code2 },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [toast, setToast] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setToast({
      title: 'Message sent!',
      description: `Thanks ${formData.name.trim()}, Arnish will get back to you soon.`,
    });
    setFormData({ name: '', email: '', message: '' });

    window.setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Contact"
          title="Get in Touch"
          description="Open to software engineering internships, AI/ML collaborations, and full-stack opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Info */}
          <SectionReveal className="lg:col-span-5" delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#262626] dark:bg-[#141414] sm:p-8">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Contact Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Feel free to reach out directly via email, phone, or connect through any of the platforms below.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="mt-0.5 block break-all text-sm font-medium text-neutral-900 transition-colors hover:text-[#6366f1] dark:text-neutral-100 dark:hover:text-indigo-400"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                        Phone
                      </p>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                        className="mt-0.5 block text-sm font-medium text-neutral-900 transition-colors hover:text-[#6366f1] dark:text-neutral-100 dark:hover:text-indigo-400"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-[#262626]">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-[#6366f1]/60 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-200 dark:hover:border-[#6366f1]/60 dark:hover:text-indigo-400"
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right Column: Interactive Contact Form */}
          <SectionReveal className="lg:col-span-7" delay={0.12}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#262626] dark:bg-[#141414] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-white dark:placeholder-neutral-500 dark:focus:border-[#6366f1]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-white dark:placeholder-neutral-500 dark:focus:border-[#6366f1]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or inquiry..."
                  className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-white dark:placeholder-neutral-500 dark:focus:border-[#6366f1]"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Response typically within 24 hours
                </span>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6366f1] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6366f1]/25 transition-colors hover:bg-indigo-500"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-[#6366f1]/40 bg-white p-4 shadow-2xl dark:bg-[#141414]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                {toast.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="cursor-pointer rounded-md p-1 text-neutral-400 transition-colors hover:text-neutral-700 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
