import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], light = false }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path || idx} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 flex-shrink-0 ${
                    light ? 'text-white/40' : 'text-ink-muted/60'
                  }`}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-semibold truncate max-w-[220px] sm:max-w-xs ${
                    light ? 'text-sky-300' : 'text-brand-indigo'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    light
                      ? 'text-white/75 hover:text-sky-300'
                      : 'text-ink-muted hover:text-brand-indigo'
                  }`}
                >
                  {idx === 0 && <Home className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
