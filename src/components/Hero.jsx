import { motion } from 'framer-motion';
import { ArrowRight, Code2, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const socialItems = [
  {
    name: 'GitHub',
    href: PERSONAL_INFO.socials.github,
    icon: Github,
    external: true,
  },
  {
    name: 'LinkedIn',
    href: PERSONAL_INFO.socials.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    name: 'LeetCode',
    href: PERSONAL_INFO.socials.leetcode,
    icon: Code2,
    external: true,
  },
  {
    name: 'Email',
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
    external: false,
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-neutral-200/80 dark:border-[#262626]"
    >
      {/* Subtle Grid + Ambient Indigo Radial Glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#6366f1]/15 blur-[120px] dark:bg-[#6366f1]/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Availability Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6366f1]/30 bg-[#6366f1]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-indigo-700 dark:border-[#6366f1]/40 dark:bg-[#6366f1]/15 dark:text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#6366f1]" />
              <span>{PERSONAL_INFO.badge}</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-[#6366f1] via-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-4 font-mono text-sm font-medium text-neutral-700 dark:text-neutral-300 sm:text-base"
          >
            {PERSONAL_INFO.subheadline}
          </motion.p>

          {/* Short Intro */}
          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          {/* Highlighted Project Pill */}
          <motion.div variants={itemVariants} className="mt-5">
            <a
              href={PERSONAL_INFO.highlightedProject.href}
              className="group inline-flex flex-wrap items-center gap-2 rounded-xl border border-neutral-200 bg-white/80 px-3.5 py-2 text-xs text-neutral-700 transition-colors hover:border-[#6366f1]/50 dark:border-[#262626] dark:bg-[#141414]/80 dark:text-neutral-300 dark:hover:border-[#6366f1]/60"
            >
              <span className="font-mono font-semibold text-[#6366f1]">
                {PERSONAL_INFO.highlightedProject.label}
              </span>
              <span className="text-neutral-400">—</span>
              <span>{PERSONAL_INFO.highlightedProject.summary}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#6366f1] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#6366f1] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6366f1]/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-500 active:translate-y-0"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition-all hover:-translate-y-0.5 hover:border-[#6366f1]/60 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-[#6366f1]/60 dark:hover:text-white"
            >
              <span>Get in Touch</span>
            </a>
          </motion.div>

          {/* Social Icon Links */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
              Connect
            </span>
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-all hover:-translate-y-0.5 hover:border-[#6366f1]/60 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-[#6366f1]/60 dark:hover:text-indigo-400"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.name}</span>
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
