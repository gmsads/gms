import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Sparkles, ShieldCheck, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';

const glowPresets = [
  { id: 'gold', name: 'Warm Royal Gold', hex: '#FBBF24', glow: 'rgba(251, 191, 36, 0.65)', border: '#F59E0B' },
  { id: 'cyan', name: 'Cerulean Ice Blue', hex: '#38BDF8', glow: 'rgba(56, 189, 248, 0.65)', border: '#0284C7' },
  { id: 'white', name: 'Pure Architectural White', hex: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.75)', border: '#CBD5E1' },
  { id: 'emerald', name: 'Emerald High-Lumen', hex: '#34D399', glow: 'rgba(52, 211, 153, 0.65)', border: '#059669' }
];

export default function DayNightSignageExperience() {
  const [isNight, setIsNight] = useState(true);
  const [activeColor, setActiveColor] = useState(glowPresets[0]);
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-surface via-ivory to-surface border-b border-border">
      {/* Subtle background ambiance */}
      <div className="container-luxury relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-heading font-extrabold uppercase tracking-widest mb-2 border border-gold/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GMS Interactive Innovation</span>
            </div>
            <h2 className="font-heading-h2 font-extrabold text-ink tracking-tight">
              3D LED Signage Simulator: <span className="text-brand-indigo">Day vs. Night View</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
              Your storefront sign board works 24/7 as your silent salesperson. Experience how our in-house laser-cut 3D acrylic letters look under daytime sunlight versus their high-lumen nocturnal neon glow across Hyderabad.
            </p>
          </div>

          {/* Day / Night Toggle Pill */}
          <div className="flex items-center gap-3 bg-surface p-1.5 rounded-2xl border border-border shadow-sm self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setIsNight(false)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-heading font-extrabold uppercase tracking-wider transition-all duration-300 ${
                !isNight
                  ? 'bg-amber-400 text-[#0B2545] shadow-md scale-102'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-600" />
              <span>Daylight View</span>
            </button>
            <button
              type="button"
              onClick={() => setIsNight(true)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-heading font-extrabold uppercase tracking-wider transition-all duration-300 ${
                isNight
                  ? 'bg-[#0B2545] text-amber-300 shadow-md scale-102 border border-amber-300/30'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Moon className="w-4 h-4 text-sky-400" />
              <span>Night Neon Glow</span>
            </button>
          </div>
        </div>

        {/* The Interactive Signage Monolith Display */}
        <div
          className={`relative rounded-3xl transition-all duration-700 overflow-hidden border shadow-2xl ${
            isNight
              ? 'bg-[#061122] border-amber-400/30 shadow-[0_25px_70px_rgba(3,11,26,0.9)]'
              : 'bg-gradient-to-b from-[#EDF2F7] via-[#F8FAFC] to-[#E2E8F0] border-slate-300 shadow-editorial-lg'
          }`}
        >
          {/* Architectural Wall Background Texture */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(${isNight ? '#FBBF24' : '#0F294A'} 1px, transparent 1px)`,
              backgroundSize: '24px 24px'
            }}
          />

          {/* Top Status Bar of Signboard */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full animate-ping ${
                  isNight ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
              />
              <span className={`text-[11px] font-heading font-extrabold uppercase tracking-widest ${isNight ? 'text-amber-300' : 'text-brand-indigo'}`}>
                {isNight ? 'Active Night Mode • 50,000-Hour IP68 LED Modules' : 'Active Day Mode • Precision CNC Laser Cast-Acrylic Finish'}
              </span>
            </div>

            {/* Night Glow Color Switcher (Only visible in Night Mode) */}
            <AnimatePresence>
              {isNight && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10"
                >
                  <span className="text-[10px] font-heading font-bold text-white/70 uppercase tracking-wider mr-1 hidden sm:inline">
                    LED Color:
                  </span>
                  {glowPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActiveColor(preset)}
                      className={`w-5 h-5 rounded-full transition-transform duration-200 border-2 ${
                        activeColor.id === preset.id ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: preset.hex, borderColor: preset.border }}
                      title={preset.name}
                      aria-label={`Select ${preset.name}`}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* The Actual Simulated Signboard Stage */}
          <div className="relative py-16 sm:py-24 px-6 sm:px-12 flex flex-col items-center justify-center text-center min-h-[360px] sm:min-h-[440px]">
            {/* Ambient Wall Glow Spotlight behind the Letters */}
            {isNight && (
              <motion.div
                key={activeColor.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.45, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute w-[500px] sm:w-[750px] h-[220px] rounded-full blur-[90px] pointer-events-none"
                style={{ backgroundColor: activeColor.hex }}
              />
            )}

            {/* Sub-tag above brand */}
            <div className="relative z-10 mb-3">
              <span
                className={`inline-block px-3.5 py-1 rounded-full text-xs font-heading font-extrabold uppercase tracking-[0.25em] transition-all duration-500 ${
                  isNight
                    ? 'bg-black/60 text-amber-300 border border-amber-300/40 shadow-sm'
                    : 'bg-white/80 text-brand-indigo border border-border shadow-sm'
                }`}
              >
                ★ HYDERABAD FLAGSHIP STOREFRONT SIGNAGE ★
              </span>
            </div>

            {/* 3D Acrylic Letters Simulation */}
            <div className="relative z-10 select-none my-2">
              <h3
                className={`font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight transition-all duration-700 ${
                  isNight ? 'font-extrabold' : 'font-extrabold text-[#0B2545]'
                }`}
                style={
                  isNight
                    ? {
                        color: activeColor.hex,
                        textShadow: `
                          0 0 10px ${activeColor.glow},
                          0 0 25px ${activeColor.glow},
                          0 0 50px ${activeColor.glow},
                          0 4px 8px rgba(0,0,0,0.8)
                        `
                      }
                    : {
                        color: '#0F294A',
                        textShadow: `
                          1px 1px 0px #CBD5E1,
                          2px 2px 0px #94A3B8,
                          3px 3px 0px #64748B,
                          4px 5px 12px rgba(15, 41, 74, 0.25)
                        `
                      }
                }
              >
                GLOBAL MARKETING
              </h3>
              <p
                className={`font-heading text-lg sm:text-2xl md:text-3xl font-black uppercase tracking-[0.35em] mt-2 transition-all duration-700 ${
                  isNight ? 'text-white' : 'text-[#D99B06]'
                }`}
                style={
                  isNight
                    ? {
                        textShadow: `0 0 15px rgba(255,255,255,0.7), 0 2px 5px rgba(0,0,0,0.9)`
                      }
                    : {
                        textShadow: `1px 1px 2px rgba(0,0,0,0.15)`
                      }
                }
              >
                SOLUTIONS • GMS
              </p>
            </div>

            {/* Architectural Sub-strip */}
            <div className="relative z-10 mt-4 flex items-center justify-center gap-3">
              <span className={`h-px w-10 sm:w-16 ${isNight ? 'bg-amber-400/50' : 'bg-slate-400'}`} />
              <span
                className={`text-xs sm:text-sm font-heading font-extrabold uppercase tracking-[0.2em] transition-colors duration-500 ${
                  isNight ? 'text-amber-200' : 'text-slate-600'
                }`}
              >
                BRANDING • PRINTING • SIGNAGE
              </span>
              <span className={`h-px w-10 sm:w-16 ${isNight ? 'bg-amber-400/50' : 'bg-slate-400'}`} />
            </div>

            {/* Ground Light Spill / Reflection in Night Mode */}
            {isNight && (
              <div
                className="absolute bottom-0 inset-x-0 h-16 opacity-30 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, ${activeColor.hex}, transparent)`
                }}
              />
            )}
          </div>

          {/* Bottom Feature Specification Grid */}
          <div
            className={`relative z-20 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 border-t transition-colors duration-500 ${
              isNight
                ? 'bg-black/50 border-white/10 divide-white/10 text-white'
                : 'bg-white border-border divide-border text-ink'
            }`}
          >
            <div className="p-4 sm:p-5 flex items-start gap-3">
              <ShieldCheck className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isNight ? 'text-amber-400' : 'text-gold'}`} />
              <div>
                <span className={`text-[10px] font-heading font-extrabold uppercase tracking-wider block ${isNight ? 'text-amber-300' : 'text-brand-indigo'}`}>
                  Material Quality
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold block">
                  100% Cast Virgin Acrylic
                </span>
                <span className={`text-[11px] block mt-0.5 ${isNight ? 'text-white/60' : 'text-ink-muted'}`}>
                  Laser-cut on Japanese CNC routers
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex items-start gap-3">
              <Zap className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isNight ? 'text-amber-400' : 'text-gold'}`} />
              <div>
                <span className={`text-[10px] font-heading font-extrabold uppercase tracking-wider block ${isNight ? 'text-amber-300' : 'text-brand-indigo'}`}>
                  Nocturnal Visibility
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold block">
                  300-Meter Night Visibility
                </span>
                <span className={`text-[11px] block mt-0.5 ${isNight ? 'text-white/60' : 'text-ink-muted'}`}>
                  Waterproof Samsung IP68 LEDs
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex items-start gap-3">
              <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isNight ? 'text-amber-400' : 'text-gold'}`} />
              <div>
                <span className={`text-[10px] font-heading font-extrabold uppercase tracking-wider block ${isNight ? 'text-amber-300' : 'text-brand-indigo'}`}>
                  Weather Resistance
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold block">
                  Heat & Monsoon Weatherproof
                </span>
                <span className={`text-[11px] block mt-0.5 ${isNight ? 'text-white/60' : 'text-ink-muted'}`}>
                  Anti-rust Aluminium Composite Panels
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
              <div>
                <span className={`text-[10px] font-heading font-extrabold uppercase tracking-wider block ${isNight ? 'text-amber-300' : 'text-brand-indigo'}`}>
                  In-House Hyderabad Factory
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold block">
                  100% On-Time Delivery
                </span>
              </div>
              <button
                type="button"
                onClick={() => openEnquiryModal({ productService: '3D LED Acrylic Letter Sign Board' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gold-gradient text-[#0B2545] font-heading font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-gold-glow flex-shrink-0"
              >
                <span>Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
