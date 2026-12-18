import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'gold',
  size = 'md',
  to = null,
  href = null,
  target = undefined,
  rel = undefined,
  onClick = undefined,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon = null,
  iconPosition = 'right',
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-heading font-bold tracking-wide transition-all duration-300 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none select-none';

  const variants = {
    gold: 'bg-gms-gradient text-white hover:bg-gms-gradient-hover shadow-blue-glow border border-amber-300/40',
    yellowGold:
      'bg-gold-gradient text-[#0B2545] hover:bg-gold-gradient-hover shadow-gold-glow border border-amber-300 font-extrabold',
    primary: 'bg-brand-indigo text-white hover:bg-primary border border-brand-indigo',
    outlineLight:
      'bg-white/10 text-white border border-amber-300/60 hover:border-amber-300 hover:bg-gold-gradient hover:text-[#0B2545]',
    outlineDark:
      'bg-white text-brand-indigo border border-border hover:border-brand-indigo hover:bg-gms-gradient hover:text-white',
    outlineGold:
      'bg-transparent text-amber-300 border border-amber-300/70 hover:bg-gold-gradient hover:text-[#0B2545]',
    whatsapp:
      'bg-gms-gradient text-white border border-amber-300/40 hover:bg-gms-gradient-hover'
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs uppercase tracking-wider min-h-[36px]',
    md: 'px-5 py-2.5 text-xs uppercase tracking-wider min-h-[42px]',
    lg: 'px-6 py-3.5 text-xs sm:text-sm uppercase tracking-wider min-h-[46px]'
  };

  const combined = `${baseClasses} ${variants[variant] || variants.gold} ${
    sizes[size] || sizes.md
  } ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 flex-shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`group ${combined}`} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={`group ${combined}`}
        onClick={onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`group ${combined}`}
      {...rest}
    >
      {content}
    </button>
  );
}
