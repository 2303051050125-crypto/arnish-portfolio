import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Certifications"
          title="Credentials & Training"
          description="Verified foundations in cloud computing and artificial intelligence."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <SectionReveal key={cert.id} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/50 sm:p-8"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366f1]/30 bg-[#6366f1]/10 text-[#6366f1]">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-xs font-medium text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                    {cert.meta}
                  </p>
                </div>

                {cert.verifyUrl && (
                  <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-[#262626]">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#6366f1]/40 bg-[#6366f1]/10 px-4 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-[#6366f1] hover:text-white dark:text-indigo-300 dark:hover:text-white"
                    >
                      <span>{cert.verifyLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
