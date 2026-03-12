import { motion } from 'motion/react';
import { useCountdown } from '../hooks/useCountdown';
import { MagneticButton } from './MagneticButton';

export function CTA() {
  const { h, m, s, pct } = useCountdown();

  return (
    <section id="cta" className="bg-bg-dark py-[160px] max-md:py-20 relative overflow-hidden">
      <div className="absolute w-[800px] h-[800px] rounded-full bg-accent opacity-[0.04] blur-[120px] top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute inset-0 opacity-100 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")' }}></div>
      
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center max-w-[680px] mx-auto px-[clamp(20px,5vw,48px)]"
      >
        <span className="text-[11px] font-body uppercase tracking-[0.35em] text-accent font-semibold mb-6 block">
          Limited Founding Member Slots · Act Now
        </span>
        
        <div className="mx-auto mb-10 flex flex-col items-center gap-4">
          <div className="text-[11px] font-body uppercase tracking-[0.38em] text-text-muted font-semibold">
            Founding Price Closes In
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display text-[clamp(40px,6vw,72px)] font-bold text-accent leading-none min-w-[2ch] text-center transition-opacity duration-200">{h}</span>
              <span className="text-[10px] font-body uppercase tracking-[0.22em] text-[#F0EDE8]/35 font-medium">Hours</span>
            </div>
            <span className="font-display text-[clamp(32px,5vw,56px)] text-accent/30 leading-none mb-4 font-light">:</span>
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display text-[clamp(40px,6vw,72px)] font-bold text-accent leading-none min-w-[2ch] text-center transition-opacity duration-200">{m}</span>
              <span className="text-[10px] font-body uppercase tracking-[0.22em] text-[#F0EDE8]/35 font-medium">Minutes</span>
            </div>
            <span className="font-display text-[clamp(32px,5vw,56px)] text-accent/30 leading-none mb-4 font-light">:</span>
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display text-[clamp(40px,6vw,72px)] font-bold text-accent leading-none min-w-[2ch] text-center transition-opacity duration-200">{s}</span>
              <span className="text-[10px] font-body uppercase tracking-[0.22em] text-[#F0EDE8]/35 font-medium">Seconds</span>
            </div>
          </div>
          <div className="w-[200px] h-0.5 bg-white/5 rounded-full overflow-hidden mt-1">
            <div className="h-full bg-accent rounded-full transition-all duration-1000 ease-linear" style={{ width: `${pct}%` }}></div>
          </div>
        </div>

        <h2 className="font-display text-display-size text-text-on-dark leading-[1.1] font-bold mb-6">
          Claim Your Spot in AI Business Mastery<br /><em className="not-italic italic text-accent">Right Now</em>
        </h2>
        <p className="text-[17px] text-[#F0EDE8]/70 max-w-[480px] mx-auto mb-10 leading-[1.8]">
          Once the founding member slots are filled, the ₦50,000 founding price closes. The next intake opens at a higher price. Every day you wait is another day of slow proposals, inconsistent content, and income that does not reflect your actual ability.
        </p>
        <MagneticButton>
          <a
            href="https://aibusinessmastery.me/go/aff_479D06"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-accent text-white rounded-full py-4.5 px-13 font-body text-[16px] font-bold tracking-[0.14em] uppercase no-underline cursor-pointer border-none transition-all duration-300 ease-premium h-[60px] leading-[24px] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(26,107,255,0.50)]"
          >
            YES — Enrol Me Now · ₦50,000
          </a>
        </MagneticButton>
        <div className="flex justify-center gap-8 mt-5 flex-wrap max-sm:flex-col max-sm:items-center max-sm:gap-2.5">
          <span className="text-[13px] text-text-muted font-body flex items-center gap-1.5">🔒 Secure Checkout</span>
          <span className="text-[13px] text-text-muted font-body flex items-center gap-1.5">✅ 14-Day Action Guarantee</span>
          <span className="text-[13px] text-text-muted font-body flex items-center gap-1.5">♾️ Lifetime Access Included</span>
        </div>
      </motion.div>
    </section>
  );
}
