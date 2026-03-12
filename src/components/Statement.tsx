import { motion } from 'motion/react';

export function Statement() {
  return (
    <section id="statement" className="bg-bg-dark py-[160px] max-md:py-[100px] relative overflow-hidden">
      <div className="absolute inset-0 opacity-100 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")' }}></div>
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent opacity-[0.04] blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center max-w-[900px] mx-auto px-[clamp(20px,5vw,48px)]"
      >
        <span className="font-display text-[180px] text-accent opacity-10 leading-[0.7] block -mb-10 select-none">"</span>
        <p className="font-display text-[clamp(34px,5vw,64px)] text-text-on-dark leading-[1.1] font-bold tracking-[-0.02em] mb-8">
          Stop doing things the hard way.<br />
          The tools exist. The system is <em className="not-italic italic text-accent">ready.</em><br />
          The only question is — are you?
        </p>
        <p className="font-body text-[13px] uppercase tracking-[0.3em] text-accent font-semibold">
          AI Business Mastery · The Global AI Training Program
        </p>
      </motion.div>
    </section>
  );
}
