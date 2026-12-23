import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, Clock, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Experience"
          title="Upcoming Experience"
          description="Confirmed incoming engineering internship opportunity."
        />

        <div className="space-y-6">
          {EXPERIENCES.map((item, index) => (
            <SectionReveal key={item.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/50 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#6366f1]/10 blur-3xl"
                />

                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6366f1]/30 bg-[#6366f1]/10 text-[#6366f1]">
                      <Briefcase className="h-5 w-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-[#6366f1]/40 dark:bg-[#6366f1]/15 dark:text-indigo-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-neutral-900 dark:text-white sm:text-2xl">
                        {item.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800 dark:text-neutral-200">
                          <Building2 className="h-4 w-4 text-[#6366f1]" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-[#6366f1]" />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 font-mono text-xs text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300">
                    <Calendar className="h-3.5 w-3.5 text-[#6366f1]" />
                    <span>Expected: {item.duration}</span>
                  </div>
                </div>

                <p className="relative mt-5 max-w-4xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  {item.description}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {item.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-neutral-200 bg-neutral-100/80 px-3 py-1 font-mono text-xs font-medium text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="relative mt-6 flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 font-mono text-xs text-neutral-600 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-400">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#6366f1]" />
                  <span>{item.note}</span>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
