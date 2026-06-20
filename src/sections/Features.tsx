import type { ReactNode } from 'react';
import { ShieldAlert, Zap, HeartHandshake, Gauge, Wrench, Settings } from 'lucide-react';

interface FeatureCard {
  icon: ReactNode;
  title: string;
  description: string;
}

const features: FeatureCard[] = [
  {
    icon: <ShieldAlert className="h-6 w-6 text-blue-400" />,
    title: "Structural Deflection Guard",
    description: "Frames are fabricated with ultrasonically & tensile tested IS: 2062 steel plates. Engineered using finite element analysis to ensure maximum rigidity under full loading."
  },
  {
    icon: <Gauge className="h-6 w-6 text-blue-400" />,
    title: "+/- 2% Force Repeatability",
    description: "Energy efficiency design principles in our hydraulic powerpack systems guarantee high repeatability of output pressure, critical for uniform metal bending and punch strokes."
  },
  {
    icon: <HeartHandshake className="h-6 w-6 text-blue-400" />,
    title: "Hydro Mech Active Service",
    description: "We are committed to building long-term relationships. Our team conducts regular proactive check-ins to handle maintenance, tuning, and custom tooling requests."
  },
  {
    icon: <Zap className="h-6 w-6 text-blue-400" />,
    title: "Eco-Logic Hydraulic Drives",
    description: "Engineered with modern safety controls, emergency interlocks, and low-draw electric motors (2HP to 5HP) that consume up to 30% less energy than outdated systems."
  },
  {
    icon: <Wrench className="h-6 w-6 text-blue-400" />,
    title: "Low-Maintenance Tooling",
    description: "Outfitted with induction-hardened, precision-ground bending profiles (47-52 HRC) and premium seals, resulting in long-lasting operation and minor upkeep costs."
  },
  {
    icon: <Settings className="h-6 w-6 text-blue-400" />,
    title: "User-Friendly Operation",
    description: "Simple manual controls with millimeter-precise squaring arms for easy set-ups, or digital NC interfaces that support quick training for semi-skilled operators."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Visual accents */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3">Core Strengths</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Industrial Partners Choose Ethics Machineries
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-slate-950 border border-white/5 shadow-xl flex flex-col items-start text-left gap-5 group hover:border-blue-500/20 hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-blue-400 group-hover:bg-blue-500/10 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all duration-300 shrink-0">
                {feat.icon}
              </div>

              {/* Title & Copy */}
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-3.5">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic trust banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-slate-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 reveal">
          <div className="text-left max-w-xl">
            <h4 className="text-white font-bold text-lg">Looking for Custom Metal Forming Press Profiles?</h4>
            <p className="text-slate-400 text-sm mt-1">
              We specialize in custom sizing, stroke adjustments, and unique tool fittings tailored exactly to your workshop demands.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl border border-blue-500/30 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 shrink-0"
          >
            Consult Our Engineering Team
          </a>
        </div>
      </div>
    </section>
  );
}
