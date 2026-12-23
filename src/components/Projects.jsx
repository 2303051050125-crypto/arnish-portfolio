import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Github,
  Info,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

function FogSignalPreview() {
  return (
    <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/25 bg-[#07111F] p-5 text-[#F8FAFC]">
      {/* Ambient Fog & Signal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#22D3EE]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-[#6366f1]/20 blur-3xl"
      />

      {/* Brand Header from FogSignal BrandLogo */}
      <div className="relative flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5 select-none">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-gradient-to-br from-[#3B82F6]/25 to-[#22D3EE]/20 shadow-sm">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#22D3EE]"
            >
              <path
                d="M4 15.5C6.5 13.5 9 13.5 12 15.5C15 17.5 17.5 17.5 20 15.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M5 19C7.2 17.4 9.5 17.4 12 19C14.5 20.6 16.8 20.6 19 19"
                stroke="#A5F3FC"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="12" cy="8.5" r="2.2" fill="#22D3EE" />
              <path
                d="M8.1 5.6C9.2 4.6 10.5 4 12 4C13.5 4 14.8 4.6 15.9 5.6"
                stroke="#3B82F6"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M5.6 3.5C7.3 1.9 9.5 1 12 1C14.5 1 16.7 1.9 18.4 3.5"
                stroke="#22D3EE"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-[#F8FAFC]">
              Fog<span className="text-[#22D3EE]">Signal</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-[#94A3B8]">
              Winter Road Intelligence
            </span>
          </div>
        </div>

        <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#A5F3FC]">
          Demo Data Preview
        </span>
      </div>

      {/* Stylized Corridor & Risk Intelligence Visual */}
      <div className="relative my-5 space-y-2.5">
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-[#22D3EE]" />
            <div>
              <p className="font-mono text-[11px] font-semibold text-white">
                NH-44 Corridor Segment
              </p>
              <p className="font-mono text-[10px] text-slate-400">
                Sample visibility &amp; community report view
              </p>
            </div>
          </div>
          <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
            Risk: High
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="font-mono text-[10px] text-slate-400">Risk Score</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#22D3EE]">
              78 / 100
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="font-mono text-[10px] text-slate-400">Confidence</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-indigo-300">
              High
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="font-mono text-[10px] text-slate-400">Map Layer</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-emerald-300">
              Leaflet
            </p>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="relative flex items-center gap-2 font-mono text-[10px] text-slate-400">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
        <span>Explainable AI risk scoring on demo datasets</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const featuredProject = PROJECTS.find((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-neutral-200/80 py-20 dark:border-[#262626] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Featured Projects"
          title="Selected Work"
          description="Practical applications combining Python backend engineering, AI-driven workflows, and responsive React interfaces."
        />

        {/* Featured Spotlight Card (FogSignal) */}
        {featuredProject && (
          <SectionReveal className="mb-8" delay={0.04}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-[#6366f1]/60 dark:border-[#262626] dark:bg-[#141414] dark:hover:border-[#6366f1]/60 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#6366f1] to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                {/* Left Visual Preview */}
                <div className="lg:col-span-5">
                  <FogSignalPreview />
                </div>

                {/* Right Project Details */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6366f1]/30 bg-[#6366f1]/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-[#6366f1]/40 dark:bg-[#6366f1]/15 dark:text-indigo-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {featuredProject.status}
                      </span>
                      <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                        AWS Winter Hacks 2026
                      </span>
                    </div>

                    <h3 className="text-xl font-bold leading-snug text-neutral-900 transition-colors group-hover:text-[#6366f1] dark:text-white dark:group-hover:text-indigo-400 sm:text-2xl">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                      {featuredProject.description}
                    </p>

                    {/* Key Features */}
                    {featuredProject.features && (
                      <div className="mt-5">
                        <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          Key Features
                        </p>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {featuredProject.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6366f1]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {featuredProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Demo Data Disclaimer */}
                    {featuredProject.demoNote && (
                      <div className="mt-5 flex items-start gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-neutral-600 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-400">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6366f1]" />
                        <span>{featuredProject.demoNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-5 dark:border-[#262626]">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6366f1] px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#6366f1]/25 transition-colors hover:bg-indigo-500"
                    >
                      <span>{featuredProject.liveLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#6366f1]/50 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-200 dark:hover:border-[#6366f1]/50 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{featuredProject.githubLabel}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          </SectionReveal>
        )}

        {/* Remaining Projects Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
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
                      <span>{project.githubLabel}</span>
                    </a>

                    {project.liveUrl ? (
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
                        <span>{project.liveLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-100 px-3.5 py-2 text-xs font-medium text-neutral-400 dark:border-[#262626] dark:bg-[#0a0a0a] dark:text-neutral-500"
                      >
                        <span>{project.liveLabel || 'Demo Unavailable'}</span>
                      </span>
                    )}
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
