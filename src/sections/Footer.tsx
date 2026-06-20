import type { MouseEvent } from 'react';
import { ArrowUp, Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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
    <footer className="bg-slate-950 border-t border-white/5 text-slate-400">
      {/* Upper Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Box */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <div className="flex items-center gap-3">
              <div className="h-10 w-24 bg-white/5 p-1 rounded-lg border border-white/10 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="Ethics Metal Forming Machineries"
                  className="h-full object-contain max-w-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white tracking-wider">ETHICS METAL</span>
                <span className="text-[9px] text-slate-500 font-semibold tracking-wider">FORMING MACHINERIES</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Devoted to manufacturing high-quality machines and press brake tools for durable sheet metal forming, backed by reliable customer support.
            </p>
            <div className="flex gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                ISO Quality Standards
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Hydro Mech Support
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Our Products', id: 'products' },
                { label: 'Why Choose Us', id: 'features' },
                { label: 'Contact Us', id: 'contact' }
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleScrollTo(e, item.id)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product shortcuts */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Machinery Lineup</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                "Bus Bar Processing Systems",
                "Clinching & Fastener Systems",
                "Hydraulic Section Benders",
                "Hydro-Mechanical Rollers",
                "C-Frame & H-Frame Presses",
                "CNC Press Brake Tools"
              ].map((name, idx) => (
                <li key={idx}>
                  <a
                    href="#products"
                    onClick={(e) => handleScrollTo(e, 'products')}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts Summary */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Get In Touch</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs sm:text-sm">
                  Doddanekundi Industrial Area, Opp to NGEF Ancillary, Bangalore-560048
                </span>
              </li>
              <li>
                <a href="tel:+919898124987" className="flex items-center gap-3 hover:text-blue-400 transition-colors">
                  <Phone className="h-4.5 w-4.5 text-blue-400 shrink-0" />
                  <span>+91 9898124987</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@instabizweb.com" className="flex items-center gap-3 hover:text-blue-400 transition-colors">
                  <Mail className="h-4.5 w-4.5 text-blue-400 shrink-0" />
                  <span>info@instabizweb.com</span>
                </a>
              </li>
              <li>
                <a href="https://www.instabizweb.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-400 transition-colors">
                  <Globe className="h-4.5 w-4.5 text-blue-400 shrink-0" />
                  <span>www.instabizweb.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="bg-slate-950/60 border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Ethics Metal Forming Machineries India. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#about" onClick={(e) => handleScrollTo(e, 'about')} className="text-xs text-slate-500 hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="text-xs text-slate-500 hover:text-slate-400 transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 border border-white/10 rounded-lg text-slate-400 hover:text-white transition-colors flex items-center justify-center"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
