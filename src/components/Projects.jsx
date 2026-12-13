import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Featured Projects"
          title="Selected Work"
          description="Practical applications combining Python backend engineering, AI-driven workflows, and responsive React interfaces."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <SectionReveal key={project.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/60 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/60"
              >
                {/* Top subtle gradient border highlight on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#6366f1] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a]">
                      <FolderGit2 className="h-5 w-5" />
                    </div>

                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-neutral-900 transition-colors group-hover:text-[#6366f1] dark:text-white dark:group-hover:text-indigo-400">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Tech Stack Tags */}
                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-3 border-t border-neutral-200 pt-4 dark:border-[#262626]">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#6366f1]/50 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-200 dark:hover:border-[#6366f1]/50 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith('#') ? undefined : '_blank'}
                      rel={
                        project.liveUrl.startsWith('#')
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#6366f1] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
