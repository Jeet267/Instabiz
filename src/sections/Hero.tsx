import { ArrowRight, Settings, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />

      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left reveal active">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold text-blue-400 uppercase tracking-widest">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Industrial Machinery Leaders
            </div>

            {/* Main Headings */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Ethics Metal Forming <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-slate-200 bg-clip-text text-transparent">
                Machineries India
              </span>
            </h1>

            {/* Tagline / Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 font-medium mb-4 max-w-2xl leading-relaxed border-l-4 border-blue-500 pl-4">
              We specialize in durable and efficient sheet metal solutions tailored to meet industrial demands.
            </p>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-slate-400 mb-8 max-w-xl leading-relaxed">
              devoted to manufacturing high-quality machines and press brake tools with a strong vision to deliver reliable, economical systems and world-class after-sales support.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={() => handleScrollTo('products')}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-xl border border-blue-400/20 shadow-lg shadow-blue-500/15 transition-all duration-300 hover:-translate-y-0.5 glow-hover"
              >
                Explore Machinery Range
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleScrollTo('contact')}
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white font-semibold px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                Request Custom Quote
              </button>
            </div>

            {/* Micro Highlights Grid */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8 w-full">
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-blue-400 mt-1">
                  <Settings className="h-5 w-5 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">HMB Series</h4>
                  <p className="text-slate-400 text-xs mt-0.5">3-in-1 Processing</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-blue-400 mt-1">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">53 KN</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Hydraulic Power</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-blue-400 mt-1">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">IS: 2062</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Tested Rigidity</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical/Image Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center reveal active">
            {/* Ambient behind image glow */}
            <div className="absolute inset-0 bg-blue-500/20 rounded-2xl filter blur-[40px] opacity-40 mix-blend-screen animate-pulse pointer-events-none" />

            {/* Main visual frame */}
            <div className="relative border border-white/10 bg-slate-900/60 p-4 rounded-3xl backdrop-blur-sm shadow-2xl shadow-slate-950/50 max-w-md lg:max-w-full">
              <div className="overflow-hidden rounded-2xl border border-white/5 bg-slate-950">
                <img
                  src="/images/hero_machine.png"
                  alt="Ethics CNC Press Brake Machineries"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Decorative engineering details */}
              <div className="absolute -top-3 -right-3 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold tracking-widest rounded uppercase shadow-md">
                CNC Press Brake
              </div>
              <div className="absolute -bottom-3 -left-3 px-3 py-2 bg-slate-900 border border-white/10 text-slate-300 text-xs font-semibold rounded-lg shadow-lg flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Production Ready Specs
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
