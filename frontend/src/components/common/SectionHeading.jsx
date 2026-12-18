import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = ''
}) {
  const alignClasses =
    align === 'center'
      ? 'text-center mx-auto items-center'
      : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl mb-7 sm:mb-9 ${alignClasses} ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 mb-2">
          <span
            className={`w-7 h-[2.5px] rounded-full inline-block ${
              light ? 'bg-gold-gradient' : 'bg-gold-gradient'
            }`}
          />
          <span
            className={`text-[11px] font-heading font-extrabold uppercase tracking-[0.18em] ${
              light ? 'text-sky-300' : 'text-gold'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && (
            <span className="w-7 h-[2.5px] rounded-full inline-block bg-gold-gradient" />
          )}
        </div>
      )}
      <h2
        className={`font-heading-h2 font-extrabold ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
            light ? 'text-white/85' : 'text-ink-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
