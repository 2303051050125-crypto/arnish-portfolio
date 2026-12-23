import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin, Terminal } from 'lucide-react';
import { COURSEWORK, EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="Background & Education"
          description="Building reliable backend foundations and intuitive interfaces."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bio Card */}
          <SectionReveal className="lg:col-span-7" delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors dark:border-[#262626] dark:bg-[#141414] sm:p-8">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 font-mono text-xs text-neutral-600 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-400">
                  <Terminal className="h-3.5 w-3.5 text-[#6366f1]" />
                  <span>whoami.md</span>
                </div>
                <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Relevant Coursework */}
              <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-[#262626]">
                <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  <BookOpen className="h-4 w-4 text-[#6366f1]" />
                  <span>Relevant Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {COURSEWORK.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-xs text-neutral-700 transition-colors hover:border-[#6366f1]/50 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300 dark:hover:border-[#6366f1]/50 dark:hover:text-indigo-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Education Card */}
          <SectionReveal className="lg:col-span-5" delay={0.12}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/50 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#6366f1]/10 blur-2xl"
              />

              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366f1]/30 bg-[#6366f1]/10 text-[#6366f1]">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <span className="font-mono text-xs uppercase tracking-wider text-[#6366f1]">
                  Education
                </span>

                <h3 className="mt-2 text-xl font-bold leading-snug text-neutral-900 dark:text-white">
                  {EDUCATION.degree}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6366f1]" />
                    <span>{EDUCATION.institution}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-[#6366f1]" />
                    <span>
                      Expected Graduation:{' '}
                      <strong className="font-mono font-semibold text-neutral-900 dark:text-white">
                        {EDUCATION.expectedGraduation}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 font-mono text-xs text-neutral-600 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-400">
                <span className="text-[#6366f1]">focus:</span> AI/ML, Generative AI &amp; Full-Stack Engineering (FogSignal)
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
