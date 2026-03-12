import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      
      const sections = ['trust', 'services', 'process', 'proof'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            return;
          }
        }
      }
      setActiveSection('');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 w-[min(1200px,92vw)] flex items-center justify-between py-3.5 px-7 rounded-full z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-bg-base/95 shadow-[0_8px_48px_rgba(0,0,0,0.10)] backdrop-blur-xl'
            : 'bg-bg-base/90 shadow-[0_4px_32px_rgba(0,0,0,0.05)] backdrop-blur-xl border border-border-warm'
        }`}
      >
        <div className="font-display text-[15px] font-bold text-text-hero whitespace-nowrap tracking-tight">
          AI Business Mastery
        </div>
        
        <ul className="hidden md:flex gap-9 list-none">
          {['trust', 'services', 'process', 'proof'].map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`text-xs font-body uppercase tracking-[0.14em] no-underline relative transition-colors duration-300 py-1 ${
                  activeSection === id ? 'text-accent' : 'text-text-secondary hover:text-accent'
                }`}
              >
                {id === 'trust' ? 'About' : id === 'services' ? 'What You Get' : id === 'process' ? 'How It Works' : 'Results'}
                <span className={`absolute bottom-0 left-0 h-[1px] bg-accent transition-all duration-300 ${activeSection === id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://aibusinessmastery.me/go/aff_479D06"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-accent text-white border-none rounded-full py-2.5 px-5.5 font-body text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer no-underline transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(26,107,255,0.35)]"
        >
          Enrol — ₦50,000
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1 bg-transparent border-none"
          onClick={() => setMobileMenuOpen(true)}
        >
          <span className="block w-5.5 h-0.5 bg-text-hero rounded-sm"></span>
          <span className="block w-5.5 h-0.5 bg-text-hero rounded-sm"></span>
          <span className="block w-5.5 h-0.5 bg-text-hero rounded-sm"></span>
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg-base z-[999] flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-7 right-7 text-2xl cursor-pointer text-text-secondary bg-transparent border-none font-body"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            
            <a href="#trust" onClick={() => setMobileMenuOpen(false)} className="font-display text-[clamp(28px,6vw,42px)] text-text-hero no-underline font-bold hover:text-accent">About</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="font-display text-[clamp(28px,6vw,42px)] text-text-hero no-underline font-bold hover:text-accent">What You Get</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)} className="font-display text-[clamp(28px,6vw,42px)] text-text-hero no-underline font-bold hover:text-accent">How It Works</a>
            <a href="#proof" onClick={() => setMobileMenuOpen(false)} className="font-display text-[clamp(28px,6vw,42px)] text-text-hero no-underline font-bold hover:text-accent">Results</a>
            <a href="https://aibusinessmastery.me/go/aff_479D06" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="font-display text-[clamp(28px,6vw,42px)] text-accent no-underline font-bold">Enrol Now — ₦50,000</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
