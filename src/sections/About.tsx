import { Eye, Shield, Users, Award, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3">About Our Company</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Pioneering High-Quality Sheet Metal Solutions
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Text & Mission/Vision Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left reveal">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Who We Are</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                We are a young sheet metal company focused on delivering reliable, economical, and highly durable sheet metal machinery and press brake tools. 
              </p>
              <p className="text-slate-400 leading-relaxed">
                By maintaining a strong manufacturing focus and using premium-grade materials and components, we ensure that every machine leaving our floor is engineered for high performance, structural rigidity, and longevity.
              </p>
            </div>

            {/* Vision and Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Vision Card */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-white/5 shadow-xl flex flex-col gap-4 relative overflow-hidden group hover:border-blue-500/20 transition-all duration-300">
                <div className="absolute top-0 right-0 h-24 w-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-all duration-300" />
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 w-fit">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-2">Our Vision</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    To deliver innovative sheet metal solutions with superior build quality and unmatched customer support globally.
                  </p>
                </div>
              </div>

              {/* Service & Quality Card */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-white/5 shadow-xl flex flex-col gap-4 relative overflow-hidden group hover:border-indigo-500/20 transition-all duration-300">
                <div className="absolute top-0 right-0 h-24 w-24 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-all duration-300" />
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-2">Service Pledge</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    We take pride in the service we provide, committed to continuous improvements in product specifications for all clients.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values Bullets */}
            <div className="border-t border-white/10 pt-6">
              <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Our Operations Commitment</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Ultrasonically & tensile tested raw materials",
                  "High quality electrical & hydraulic components",
                  "Constant spec upgrades & R&D integration",
                  "Frequent proactive check-ins with clients"
                ].map((val, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle className="h-4.5 w-4.5 text-blue-400 shrink-0" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pillars Grid Column */}
          <div className="lg:col-span-5 flex flex-col justify-center reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Highlight 1: Young Team */}
              <div className="p-6 rounded-2xl border border-white/5 bg-slate-950/60 backdrop-blur-sm flex items-start gap-4 hover:border-white/10 transition-all duration-300">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                  <Users className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-bold text-lg leading-tight">Young & Dynamic</h4>
                  <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
                    A highly motivated team of engineers focused on crafting modern, energy-efficient machinery designs.
                  </p>
                </div>
              </div>

              {/* Highlight 2: After Sales Support */}
              <div className="p-6 rounded-2xl border border-white/5 bg-slate-950/60 backdrop-blur-sm flex items-start gap-4 hover:border-white/10 transition-all duration-300">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                  <Award className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-bold text-lg leading-tight">Hydro Mech Support</h4>
                  <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
                    Exceptional after-sales support maintaining frequent contact with customers to address changing operational requirements.
                  </p>
                </div>
              </div>

              {/* Highlight 3: Long-Lasting Build */}
              <div className="p-6 rounded-2xl border border-white/5 bg-slate-950/60 backdrop-blur-sm flex items-start gap-4 hover:border-white/10 transition-all duration-300">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-400 shrink-0">
                  <Shield className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-bold text-lg leading-tight">Economical & Durable</h4>
                  <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
                    Engineered to balance high industrial specifications with affordable upfront pricing and low operational maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
