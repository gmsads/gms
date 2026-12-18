import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Cpu, Printer, Wrench, ShieldCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';

const factoryPillars = [
  {
    icon: Factory,
    number: '01',
    title: 'Fleet Fabrication Bays (L. B. Nagar)',
    description:
      'Dedicated vehicle bays in L. B. Nagar where mobile vans are structurally reinforced with mild-steel frames, integrated sound arrays, and daylight-visible outdoor LED video screens.',
    badge: 'In-House Vehicle Workshop',
    stats: '100+ Fleets Fabricated'
  },
  {
    icon: Cpu,
    number: '02',
    title: 'Computerized CNC Laser Cutting',
    description:
      'Sub-millimeter precision routing for 3D cast-acrylic letters, brushed aluminium composite panels, and multi-layered backlit illuminated elevation signage.',
    badge: 'Precision CNC Machinery',
    stats: '3,500+ Storefronts Installed'
  },
  {
    icon: Printer,
    number: '03',
    title: 'High-Volume UV & Solvent Print Plant',
    description:
      'Industrial roll-to-roll printers outputting weatherproof outdoor flex, transit vinyls, roll-up standees, multi-fold brochures, and newspaper inserts with vibrant UV inks.',
    badge: 'Large-Format Industrial Press',
    stats: 'Over 10M+ Prints Produced'
  },
  {
    icon: Wrench,
    number: '04',
    title: 'Heavy Rigging & Sky-High Installation',
    description:
      'Trained in-house field execution teams equipped with hydraulic lifters, safety harnesses, and rapid transit teams ensuring 100% on-time deployment rain or shine.',
    badge: 'Full In-House Field Squad',
    stats: '100% On-Time Field Record'
  }
];

export default function InHouseFactoryAdvantage() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section className="section-padding bg-gms-dark-gradient text-white border-b border-white/10 relative overflow-hidden">
      {/* Decorative architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(251, 191, 36, 0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(251, 191, 36, 0.6) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold/20 blur-[130px] pointer-events-none" />

      <div className="container-luxury relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-heading font-extrabold uppercase tracking-widest mb-3 border border-amber-300/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Direct Manufacturer Advantage</span>
            </div>
            <h2 className="font-heading-h2 font-black text-white tracking-tight">
              Why Brands Deal Directly with GMS — <span className="text-amber-300">No Middlemen, No Delays.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/80 mt-2 leading-relaxed">
              Most advertising agencies in Hyderabad are desk-only middlemen who sub-contract your project. At GMS, we physically engineer, print, and fabricate everything inside our own L. B. Nagar facility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-gradient text-[#0B2545] font-heading font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-gold-glow"
            >
              <span>Get Factory-Direct Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              to="/about-us"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 text-white font-heading font-bold text-xs uppercase tracking-wider border border-white/20 hover:bg-white/20 transition-all"
            >
              <span>About Our Factory</span>
            </Link>
          </div>
        </div>

        {/* 4 Architectural Factory Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {factoryPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="group relative bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-6 hover:border-amber-300 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient text-[#0B2545] flex items-center justify-center font-black shadow-md group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-heading text-2xl font-black text-white/30 group-hover:text-amber-300 transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  <span className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-sky-300 block mb-1">
                    {pillar.badge}
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-white mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-heading font-black text-amber-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                    {pillar.stats}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
