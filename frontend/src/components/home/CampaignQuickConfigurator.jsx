import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, Sparkles, Check, ArrowRight, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../../data/company';
import { buildWhatsAppLink } from '../../utils/enquiry';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';

const disciplines = [
  { id: 'mobile-vans', label: 'Mobile LED Vans & Fleet', desc: 'Day & night roadshows with audio' },
  { id: 'signage', label: '3D Acrylic & LED Signage', desc: 'Laser-cut architectural storefronts' },
  { id: 'hoardings', label: 'Outdoor Hoardings & Sky Media', desc: 'Prime junction monoliths & balloons' },
  { id: 'printing', label: 'Commercial Print Factory', desc: 'Brochures, flyers & offset packages' }
];

const scales = [
  { id: 'corridor', label: 'Corridor Blitz', desc: 'Single high-density artery (e.g. L.B. Nagar or Hitec City)', reach: '150K - 300K' },
  { id: 'citywide', label: 'City-Wide Takeover', desc: 'Twin Cities simultaneous roadshow & multi-junction', reach: '500K - 1M+' },
  { id: 'telangana', label: 'Telangana Multi-District', desc: 'Statewide transit & regional campaign fleets', reach: '2M+' }
];

const timelines = [
  { id: 'express', label: '⚡ Rapid Express (48-72 Hrs)', desc: 'Immediate in-house fabrication & field deployment' },
  { id: 'scheduled', label: '📅 Scheduled Launch / Event', desc: 'Coordinated rollout aligned with your grand opening' }
];

export default function CampaignQuickConfigurator() {
  const [selectedDiscipline, setSelectedDiscipline] = useState(disciplines[0]);
  const [selectedScale, setSelectedScale] = useState(scales[1]);
  const [selectedTimeline, setSelectedTimeline] = useState(timelines[0]);
  const { openEnquiryModal } = useEnquiryModal();

  const customWhatsAppMsg = `Hello GMS Team, I configured a campaign on globalmarketingsolutions.in:
• Discipline: ${selectedDiscipline.label}
• Scale: ${selectedScale.label} (Est. Reach: ${selectedScale.reach} views)
• Timeline: ${selectedTimeline.label}
Please share immediate factory pricing and execution timeline.`;

  return (
    <section className="section-padding bg-surface border-b border-border relative overflow-hidden">
      <div className="container-luxury relative z-10">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-heading font-extrabold uppercase tracking-widest mb-2 border border-gold/30">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Campaign Configurator</span>
          </div>
          <h2 className="font-heading-h2 font-extrabold text-ink tracking-tight">
            Build Your Campaign Blueprint in 30 Seconds
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
            Select your advertising format, target scale, and required launch timeline to inspect estimated reach and receive immediate factory-direct pricing from our L. B. Nagar desk.
          </p>
        </div>

        {/* The 3-Step Configurator Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Selectors */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Format */}
            <div>
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-brand-indigo block mb-2.5">
                Step 01 • Select Primary Format
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {disciplines.map((d) => {
                  const active = selectedDiscipline.id === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDiscipline(d)}
                      className={`p-3.5 rounded-xl text-left border transition-all duration-200 ${
                        active
                          ? 'bg-gms-dark-gradient text-white border-amber-300/40 shadow-sm'
                          : 'bg-ivory text-ink border-border hover:border-gold'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-xs sm:text-sm font-extrabold">
                          {d.label}
                        </span>
                        {active && <Check className="w-4 h-4 text-amber-300 flex-shrink-0" />}
                      </div>
                      <p className={`text-[11px] mt-1 ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                        {d.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale */}
            <div>
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-brand-indigo block mb-2.5">
                Step 02 • Select Target Reach &amp; Scale
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {scales.map((s) => {
                  const active = selectedScale.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedScale(s)}
                      className={`p-3.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between ${
                        active
                          ? 'bg-gms-dark-gradient text-white border-amber-300/40 shadow-sm'
                          : 'bg-ivory text-ink border-border hover:border-gold'
                      }`}
                    >
                      <div>
                        <span className="font-heading text-xs font-extrabold block">
                          {s.label}
                        </span>
                        <p className={`text-[10px] mt-1 line-clamp-2 ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                          {s.desc}
                        </p>
                      </div>
                      <span className={`mt-2 font-heading text-xs font-black ${active ? 'text-amber-300' : 'text-brand-indigo'}`}>
                        ~{s.reach} views
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div>
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-brand-indigo block mb-2.5">
                Step 03 • Desired Launch Timeline
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {timelines.map((t) => {
                  const active = selectedTimeline.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTimeline(t)}
                      className={`p-3.5 rounded-xl text-left border transition-all duration-200 ${
                        active
                          ? 'bg-gms-dark-gradient text-white border-amber-300/40 shadow-sm'
                          : 'bg-ivory text-ink border-border hover:border-gold'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-xs sm:text-sm font-extrabold">
                          {t.label}
                        </span>
                        {active && <Check className="w-4 h-4 text-amber-300 flex-shrink-0" />}
                      </div>
                      <p className={`text-[11px] mt-1 ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                        {t.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Calculated Blueprint Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-[#0F294A] to-[#0A1B33] text-white rounded-3xl p-6 sm:p-7 border border-amber-400/30 shadow-editorial-lg space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-heading font-black uppercase tracking-widest text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live Campaign Blueprint
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-heading font-bold text-white/80">
                  L. B. Nagar Factory Desk
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-white/60 block">
                    Configured Discipline
                  </span>
                  <span className="font-heading text-base font-extrabold text-amber-300">
                    {selectedDiscipline.label}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-white/60 block">
                      Target Scope
                    </span>
                    <span className="font-heading text-sm font-bold text-white">
                      {selectedScale.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-white/60 block">
                      Est. Daily Views
                    </span>
                    <span className="font-heading text-base font-black text-amber-300">
                      {selectedScale.reach}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-white/60 block">
                      Execution Guarantee
                    </span>
                    <span className="font-heading text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      100% On-Time Field Deployment
                    </span>
                  </div>
                  <span className="text-xs text-white/70 font-mono">
                    {selectedTimeline.label.includes('Rapid') ? '⚡ 48 Hrs' : '📅 Coordinated'}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      productService: `${selectedDiscipline.label} (${selectedScale.label})`
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold-gradient text-[#0B2545] font-heading font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-gold-glow"
                >
                  <span>Request Official Blueprint Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppLink({ customMessage: customWhatsAppMsg })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-white font-heading font-bold text-xs uppercase tracking-wider border border-white/20 hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Send Blueprint via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
