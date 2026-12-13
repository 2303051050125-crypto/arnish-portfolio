import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  'tools-focus': Cpu,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Technical Skills"
          title="Engineering Stack"
          description="Languages, frameworks, and tools I use to design backend APIs, AI workflows, and modern web interfaces."
        />

        {/* Categorized Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <SectionReveal
                key={category.id}
                delay={index * 0.06}
                className={category.span}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/50"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#6366f1] transition-colors group-hover:border-[#6366f1]/40 group-hover:bg-[#6366f1]/10 dark:border-[#262626] dark:bg-[#0a0a0a]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-neutral-200 bg-neutral-100/80 px-3 py-1.5 font-mono text-xs font-medium text-neutral-800 transition-colors group-hover:border-[#6366f1]/30 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
