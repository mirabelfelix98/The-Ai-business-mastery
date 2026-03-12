import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useCountUp } from '../hooks/useCountUp';
import { MagneticButton } from './MagneticButton';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!('ontouchstart' in window) && heroRef.current && shape1Ref.current && shape2Ref.current) {
      let cx = 0, cy = 0, tx1 = 0, ty1 = 0, tx2 = 0, ty2 = 0;
      let animationFrameId: number;

      const handleMouseMove = (e: MouseEvent) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        cx = (e.clientX - rect.left - rect.width / 2) / rect.width;
        cy = (e.clientY - rect.top - rect.height / 2) / rect.height;
      };

      const lerp = (a: number, b: number, f: number) => a + (b - a) * f;

      const animParallax = () => {
        tx1 = lerp(tx1, cx * 10, 0.06);
        ty1 = lerp(ty1, cy * 10, 0.06);
        tx2 = lerp(tx2, -cx * 6, 0.06);
        ty2 = lerp(ty2, -cy * 6, 0.06);
        
        if (shape1Ref.current) shape1Ref.current.style.transform = `translate(${tx1}px, ${ty1}px)`;
        if (shape2Ref.current) shape2Ref.current.style.transform = `translate(${tx2}px, ${ty2}px)`;
        
        animationFrameId = requestAnimationFrame(animParallax);
      };

      heroRef.current.addEventListener('mousemove', handleMouseMove);
      animParallax();

      return () => {
        if (heroRef.current) heroRef.current.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, []);

  const modulesCount = useCountUp(8);
  const gradsCount = useCountUp(500);
  const guaranteeCount = useCountUp(14);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-[100svh] bg-hero-tint relative flex items-center overflow-hidden pt-40"
      style={{
        backgroundImage: 'linear-gradient(var(--color-border-warm) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-warm) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}
    >
      <div ref={shape1Ref} className="absolute w-[580px] h-[580px] rounded-full bg-accent-soft -top-[100px] -right-[120px] blur-[90px] pointer-events-none"></div>
      <div ref={shape2Ref} className="absolute w-[280px] h-[280px] rounded-full bg-accent-mid bottom-[60px] -left-[80px] blur-[70px] pointer-events-none"></div>
      
      <div className="max-w-[1200px] w-full mx-auto px-[clamp(20px,5vw,48px)] py-20 grid md:grid-cols-[1.8fr_1fr] gap-15 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="flex items-center gap-3.5 mb-7"
          >
            <div className="w-9 h-[3px] bg-accent rounded-sm"></div>
            <span className="text-[11px] uppercase tracking-[0.38em] text-accent font-body font-semibold">
              Digital Course · Business Owners Worldwide
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.40 }}
            className="font-display text-hero-size text-text-hero leading-none font-bold mb-2"
          >
            What If Every Hour Could Produce <em className="text-accent not-italic italic">3×</em> the Result?
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
            className="w-16 h-[3px] bg-accent rounded-sm my-8"
          ></motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.80 }}
            className="text-[18px] text-text-secondary leading-[1.85] max-w-[520px] font-body"
          >
            Smart entrepreneurs around the world are running entire businesses in a fraction of the time — using AI tools that are already available to you. Not working harder. Not hiring more staff. Just working smarter.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 1.00 }}
            className="flex gap-3.5 mt-10 flex-wrap max-sm:flex-col max-sm:items-stretch"
          >
            <MagneticButton>
              <a
                href="https://aibusinessmastery.me/go/aff_479D06"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-accent text-white border-none rounded-full py-4 px-9 font-body text-[14px] font-semibold tracking-[0.06em] cursor-pointer no-underline transition-all duration-300 ease-premium relative overflow-hidden hover:-translate-y-[3px] hover:shadow-[0_12px_32px_rgba(26,107,255,0.40)] w-full"
              >
                Claim Your Founding Spot ↗
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 bg-transparent text-text-hero border-[1.5px] border-border-warm rounded-full py-4 px-8 font-body text-[14px] font-medium cursor-pointer no-underline transition-all duration-300 ease-premium hover:border-accent hover:text-accent hover:-translate-y-[3px] w-full"
              >
                See What's Inside
              </a>
            </MagneticButton>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            className="flex items-center gap-2.5 mt-12"
          >
            <div className="w-[18px] h-[18px] border-r-2 border-b-2 border-text-muted animate-bounce-down"></div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body">Scroll to explore</span>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
          className="relative hidden md:flex flex-col gap-3"
        >
          <div className="absolute font-display text-[clamp(120px,16vw,200px)] font-black text-accent opacity-[0.07] leading-none -right-2.5 top-1/2 -translate-y-1/2 pointer-events-none select-none">
            AI
          </div>
          
          <div className="bg-white/70 backdrop-blur-md border border-border-warm rounded-[14px] py-5.5 px-7 relative z-10 shadow-[0_4px_32px_rgba(0,0,0,0.05)]">
            <span className="text-[26px] mb-2 block">⚡</span>
            <span ref={modulesCount.ref} className="font-display text-[36px] font-bold text-accent leading-none block">{modulesCount.count}</span>
            <span className="text-[12px] font-body text-text-muted mt-1 block">Practical Modules</span>
          </div>
          
          <div className="bg-white/70 backdrop-blur-md border border-border-warm rounded-[14px] py-5.5 px-7 relative z-10 shadow-[0_4px_32px_rgba(0,0,0,0.05)]">
            <span className="text-[26px] mb-2 block">🎯</span>
            <span ref={gradsCount.ref} className="font-display text-[36px] font-bold text-accent leading-none block">{gradsCount.count}+</span>
            <span className="text-[12px] font-body text-text-muted mt-1 block">Graduates & Counting</span>
          </div>
          
          <div className="bg-white/70 backdrop-blur-md border border-border-warm rounded-[14px] py-5.5 px-7 relative z-10 shadow-[0_4px_32px_rgba(0,0,0,0.05)]">
            <span className="text-[26px] mb-2 block">🔒</span>
            <span ref={guaranteeCount.ref} className="font-display text-[36px] font-bold text-accent leading-none block">{guaranteeCount.count}</span>
            <span className="text-[12px] font-body text-text-muted mt-1 block">Day Action Guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
