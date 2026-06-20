import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { Menu, X, PhoneCall, ArrowRight } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
  { label: 'Products', href: '#products', sectionId: 'products' },
  { label: 'Why Choose Us', href: '#features', sectionId: 'features' },
  { label: 'Contact Us', href: '#contact', sectionId: 'contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll for sticky shadow/background shift
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy to set active section
  useEffect(() => {
    const observers = navItems.map((item) => {
      const el = document.getElementById(item.sectionId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(item.sectionId);
          }
        },
        {
          rootMargin: '-50% 0px -50% 0px' // Trigger active when section occupies the screen center
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-lg shadow-slate-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
            <div className="relative h-10 w-28 bg-white/5 p-1.5 rounded-lg border border-white/10 group-hover:border-blue-500/30 transition-all duration-300 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Ethics Metal Forming Machineries"
                className="h-full object-contain max-w-full"
              />
            </div>
            <div className="flex flex-col hidden lg:flex">
              <span className="text-sm font-bold text-white tracking-wider leading-tight">ETHICS METAL</span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest leading-none">FORMING MACHINERIES</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-lg hover:text-white ${
                  activeSection === item.sectionId
                    ? 'text-blue-400 bg-white/5'
                    : 'text-slate-300'
                }`}
              >
                {item.label}
                {activeSection === item.sectionId && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-500 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919898124987"
              className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-300 mr-2"
            >
              <PhoneCall className="h-4.5 w-4.5 text-blue-400 animate-pulse" />
              <span>+91 9898124987</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white text-xs font-semibold px-4 py-2.5 rounded-lg border border-blue-500/20 shadow-md shadow-blue-900/10 hover:shadow-lg hover:shadow-blue-500/20 glow-hover"
            >
              Request Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 focus:outline-none transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 top-[64px] z-40 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        {/* Mobile Navigation Drawer */}
        <nav
          className={`flex flex-col bg-slate-900/95 border-b border-white/10 px-6 py-8 gap-5 transform transition-transform duration-300 ${
            isOpen ? 'translate-y-0' : '-translate-y-10'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-lg font-medium py-2 border-b border-white/5 ${
                activeSection === item.sectionId ? 'text-blue-400 font-semibold' : 'text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-col gap-4 mt-4">
            <a
              href="tel:+919898124987"
              className="flex items-center gap-3 text-slate-300 hover:text-white py-2"
            >
              <PhoneCall className="h-5 w-5 text-blue-400" />
              <span className="font-semibold text-sm">+91 9898124987</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold py-3 rounded-lg border border-blue-500/20 text-sm"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
