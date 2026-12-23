import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

function AwsBadgeIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6"
    >
      <text
        x="16"
        y="15"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10"
        fontWeight="800"
        letterSpacing="0.5"
      >
        AWS
      </text>
      <path
        d="M6 20.5C11.5 24.5 20.5 24.5 26 20.5"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23.2 19.5L26.5 20.4L25.4 23.4"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Certifications & Achievements"
          title="Certifications & Achievements"
          description="Verified foundations in cloud computing, artificial intelligence, and hackathon engineering."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <SectionReveal key={cert.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/50 sm:p-7"
              >
                {/* Subtle certificate top accent rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#6366f1]/60 via-amber-400/60 to-[#6366f1]/60 opacity-70"
                />

                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#6366f1]/30 bg-[#6366f1]/10 text-[#6366f1] dark:text-indigo-300">
                      {cert.badgeType === 'aws' ? (
                        <AwsBadgeIcon />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-[11px] font-medium text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{cert.category}</span>
                    </span>
                  </div>

                  <p className="font-mono text-xs font-medium text-[#6366f1]">
                    {cert.issuer}
                  </p>

                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-neutral-900 dark:text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                    <Calendar className="h-3.5 w-3.5 text-[#6366f1]" />
                    <span>{cert.meta}</span>
                  </p>

                  {cert.description && (
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {cert.description}
                    </p>
                  )}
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
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
