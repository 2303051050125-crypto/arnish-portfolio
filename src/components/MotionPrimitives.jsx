import { motion } from 'framer-motion';

export const viewportConfig = { once: true, amount: 0.15 };

export function SectionReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportConfig}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <SectionReveal className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#6366f1]">
        <span className="h-px w-6 bg-[#6366f1]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      )}
    </SectionReveal>
  );
}
