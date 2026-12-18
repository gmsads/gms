import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Eye, Truck, Clock, ArrowUpRight, Sparkles, Layers } from 'lucide-react';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';

const hyderabadCorridors = [
  {
    id: 'lb-nagar',
    name: 'L. B. Nagar & Dilsukhnagar Hub',
    tag: 'Highway Transit & Commercial Nexus',
    eyeballs: '450,000+',
    commutersLabel: 'Daily Commuters & Shoppers',
    audience: 'Mass retail consumers, highway commuters, metro transit travelers & families',
    keyJunctions: ['Kamineni Hospital Bypass', 'L. B. Nagar Ring Road', 'Dilsukhnagar Metro Corridor', 'Chaitanyapuri Junction'],
    recommendedMix: [
      { format: 'Mobile LED Video Vans', qty: '2 Dedicated Roadshow Vans' },
      { format: 'Auto Rickshaw Hoods', qty: '75 Branded Transit Fleets' },
      { format: 'Prime Outdoor Hoardings', qty: '1 High-Impact Highway Monolith' }
    ],
    turnaround: 'Fabricated & Active in 48 Hours',
    accentColor: 'from-amber-400 to-yellow-500'
  },
  {
    id: 'hitec-city',
    name: 'Hitec City, Madhapur & Gachibowli',
    tag: 'IT Corridors & Tech Campuses',
    eyeballs: '520,000+',
    commutersLabel: 'Tech Professionals & HNIs',
    audience: 'Corporate professionals, MNC staff, modern retail shoppers & affluent residents',
    keyJunctions: ['Cyber Towers Junction', 'Inorbit Mall Corridor', 'Bio-Diversity Park', 'Financial District Highway'],
    recommendedMix: [
      { format: 'HD Video Van Roadshows', qty: '3 Evening Display Vans' },
      { format: 'Auto Rickshaw Back Panels', qty: '100 Metro Feeder Autos' },
      { format: 'Storefront 3D LED Letters', qty: 'High-Lumen Commercial Elevation' }
    ],
    turnaround: 'Engineered & Deployed in 48-72 Hours',
    accentColor: 'from-sky-400 to-blue-600'
  },
  {
    id: 'banjara-hills',
    name: 'Banjara Hills & Jubilee Hills',
    tag: 'Luxury Hub & Flagship Corridors',
    eyeballs: '380,000+',
    commutersLabel: 'Luxury Shoppers & Decision Makers',
    audience: 'High-Net-Worth Individuals, luxury fashion buyers, lifestyle diners & business owners',
    keyJunctions: ['Road No. 36 Jubilee Hills', 'Road No. 12 Banjara Hills', 'Panjagutta Flyover Hub', 'KBR Park Perimeter'],
    recommendedMix: [
      { format: '3D Acrylic LED Facade', qty: 'Architectural Storefront Cladding' },
      { format: 'Illuminated Backlit Monoliths', qty: 'Junction Landmark Placement' },
      { format: 'VIP Roadshow Audio Vans', qty: 'Targeted Weekend Activation' }
    ],
    turnaround: 'Precision Laser Crafted in 72 Hours',
    accentColor: 'from-fuchsia-400 to-pink-600'
  },
  {
    id: 'secunderabad',
    name: 'Secunderabad & Uppal Gateway',
    tag: 'Twin Cities Nexus & Transit Station',
    eyeballs: '420,000+',
    commutersLabel: 'Railway, Metro & Bus Commuters',
    audience: 'Transit travelers, eastern industrial corridor workers, students & commercial buyers',
    keyJunctions: ['Secunderabad Station Nexus', 'Paradise Circle', 'Uppal Ring Road', 'Habsiguda Highway'],
    recommendedMix: [
      { format: 'City Bus Full Wraps', qty: '10 High-Frequency City Buses' },
      { format: 'Mobile Audio Announcement Vans', qty: '2 Sound-Array Roadshow Vans' },
      { format: 'Weatherproof No-Parking Boards', qty: '200 Residential & Commercial Gates' }
    ],
    turnaround: 'Field Deployment in 48 Hours',
    accentColor: 'from-emerald-400 to-teal-600'
  },
  {
    id: 'charminar',
    name: 'Charminar, Falaknama & Old City',
    tag: 'Historic Trade Corridors & Wholesale Markets',
    eyeballs: '480,000+',
    commutersLabel: 'High-Density Footfall & Shoppers',
    audience: 'Bustling traditional bazaars, festival shoppers, trade buyers & local residents',
    keyJunctions: ['Charminar Main Bazaar', 'Madina Circle', 'Falaknama Station Road', 'Nayapul Bridge'],
    recommendedMix: [
      { format: 'Tricycle Advertising Banners', qty: '20 Street-Level Fleet Units' },
      { format: 'High-Altitude Sky Balloons', qty: '100-Ft Floating Landmark Balloon' },
      { format: 'Promotional 6x6 Canopy Tents', qty: 'Pop-Up Kiosks with Standees' }
    ],
    turnaround: 'Rapid 24-48 Hour Setup',
    accentColor: 'from-rose-400 to-orange-500'
  }
];

export default function CorridorReachSimulator() {
  const [selectedCorridor, setSelectedCorridor] = useState(hyderabadCorridors[0]);
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section className="section-padding bg-ivory border-b border-border relative overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-indigo/10 text-brand-indigo text-xs font-heading font-extrabold uppercase tracking-widest mb-2 border border-brand-indigo/20">
            <Navigation className="w-3.5 h-3.5 text-gold" />
            <span>Hyperlocal Intelligence</span>
          </div>
          <h2 className="font-heading-h2 font-extrabold text-ink tracking-tight">
            Hyderabad Transit &amp; Reach Simulator
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
            Where do your customers travel every day? Select a key Hyderabad corridor to inspect estimated daily commuter reach, traffic velocity, and our proven street-level media deployment mix.
          </p>
        </div>

        {/* The Simulator Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Corridor Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-ink-muted mb-1 px-1">
              Select City Advertising Corridor:
            </span>
            {hyderabadCorridors.map((c, idx) => {
              const active = selectedCorridor.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCorridor(c)}
                  className={`p-4 rounded-2xl text-left border transition-all duration-300 flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-gms-dark-gradient text-white border-amber-300/40 shadow-editorial scale-[1.01]'
                      : 'bg-surface text-ink border-border hover:border-gold hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-heading font-black uppercase px-2 py-0.5 rounded ${
                        active ? 'bg-gold-gradient text-[#0B2545]' : 'bg-ivory text-ink-muted border border-border'
                      }`}>
                        Zone 0{idx + 1}
                      </span>
                      <span className={`text-xs font-heading font-bold truncate ${active ? 'text-amber-200' : 'text-gold'}`}>
                        {c.tag}
                      </span>
                    </div>
                    <h3 className={`font-heading text-sm sm:text-base font-extrabold mt-1 truncate ${active ? 'text-white' : 'text-ink'}`}>
                      {c.name}
                    </h3>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className={`font-heading text-base sm:text-lg font-black block ${active ? 'text-amber-300' : 'text-brand-indigo'}`}>
                      {c.eyeballs}
                    </span>
                    <span className={`text-[9px] font-heading font-semibold uppercase tracking-wider block ${active ? 'text-white/70' : 'text-ink-muted'}`}>
                      Daily Views
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Corridor Intelligence Display */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCorridor.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-surface rounded-3xl border border-border p-6 sm:p-8 shadow-editorial flex flex-col justify-between"
              >
                <div>
                  {/* Top Header of Selected Zone */}
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-border">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                        <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-brand-indigo">
                          Corridor Blueprint • Hyderabad
                        </span>
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-black text-ink">
                        {selectedCorridor.name}
                      </h3>
                      <p className="text-xs text-ink-muted mt-1 max-w-lg leading-relaxed">
                        {selectedCorridor.audience}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-ivory border border-border text-center flex-shrink-0">
                      <div className="flex items-center justify-center gap-1.5 text-brand-indigo mb-0.5">
                        <Eye className="w-4 h-4 text-gold" />
                        <span className="font-heading text-xl sm:text-2xl font-black text-ink">
                          {selectedCorridor.eyeballs}
                        </span>
                      </div>
                      <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-ink-muted block">
                        {selectedCorridor.commutersLabel}
                      </span>
                    </div>
                  </div>

                  {/* High-Footfall Junctions */}
                  <div className="py-4 border-b border-border">
                    <span className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-brand-indigo block mb-2">
                      Key Commuter Hubs &amp; Junctions:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedCorridor.keyJunctions.map((j) => (
                        <span
                          key={j}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-ivory border border-border text-xs font-heading font-bold text-ink"
                        >
                          <Navigation className="w-3 h-3 text-gold" />
                          <span>{j}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Media Mix */}
                  <div className="py-5">
                    <span className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-brand-indigo block mb-3">
                      Proven Street-Level Media Mix for This Route:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedCorridor.recommendedMix.map((mix, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-2xl bg-ivory border border-border flex flex-col justify-between"
                        >
                          <div className="flex items-center gap-1.5 text-gold mb-1.5">
                            <Layers className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-heading font-extrabold uppercase tracking-wider">
                              Element 0{i + 1}
                            </span>
                          </div>
                          <h4 className="font-heading text-xs sm:text-sm font-bold text-ink">
                            {mix.format}
                          </h4>
                          <span className="text-[11px] font-heading font-extrabold text-brand-indigo mt-1">
                            {mix.qty}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-4 mt-2 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="font-medium">{selectedCorridor.turnaround}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        productService: `Transit Campaign: ${selectedCorridor.name}`
                      })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gms-gradient text-white font-heading font-extrabold text-xs uppercase tracking-wider hover:bg-gms-gradient-hover transition-all shadow-gold-glow"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Deploy Campaign on This Route</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
