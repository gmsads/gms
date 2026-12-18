import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative bg-surface rounded-xl border border-border flex flex-col justify-between overflow-hidden card-hover-lift hover:border-gold hover:shadow-editorial-lg"
    >
      {/* Image Container */}
      <Link
        to={`/products?group=${service.id}`}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-primary"
      >
        <img
          src={service.image}
          alt={`${service.name} by Global Marketing Solutions in Hyderabad`}
          width="640"
          height="360"
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-70 group-hover:opacity-55 transition-opacity duration-300" />
        <span className="absolute top-3 left-3 rounded-md bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-wider px-2.5 py-1 border border-amber-300 shadow-sm">
          0{index + 1} • {service.shortName}
        </span>
      </Link>

      {/* Content - Concise & Clean */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-heading text-base sm:text-lg font-bold text-ink group-hover:text-brand-indigo transition-colors line-clamp-1">
            <Link to={`/products?group=${service.id}`}>{service.name}</Link>
          </h3>
          <p className="mt-1 text-xs text-ink-muted leading-relaxed line-clamp-1">
            {service.description}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between">
          <Link
            to={`/products?group=${service.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-brand-indigo group-hover:text-gold transition-colors"
          >
            <span>Explore Division</span>
            <ArrowUpRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
