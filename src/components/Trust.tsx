import { motion } from 'motion/react';

export function Trust() {
  return (
    <section id="trust" className="bg-bg-base py-[140px] max-md:py-20">
      <div className="max-w-[1200px] mx-auto px-[clamp(20px,5vw,48px)]">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-20 max-md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-body uppercase tracking-[0.38em] text-accent font-semibold mb-5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              Why This Program Exists
            </div>
            <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
              You Have the Skill.<br /><em className="not-italic italic text-accent">Add</em> the System.
            </h2>
            <div className="w-16 h-[3px] bg-accent rounded-sm my-7"></div>
            <p className="text-[17px] text-text-secondary leading-[1.85] mb-6">
              You started your business because you had a skill, a dream, and the drive to make it work. You still have all three. But right now, you are stuck in a cycle that is quietly killing your momentum.
            </p>
            <p className="text-[17px] text-text-secondary leading-[1.85] mb-6">
              You spend hours on tasks that should take minutes. You write the same proposals over and over. You watch competitors move faster, close more deals, and build more visibility — and you cannot figure out what they are doing differently. AI Business Mastery fixes that. Permanently.
            </p>
            
            <div className="flex flex-col gap-4 mt-8">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-accent-soft flex items-center justify-center text-[14px] shrink-0 mt-0.5">🌍</div>
                <div>
                  <strong className="block text-[15px] font-semibold text-text-hero font-display mb-0.5">Built for Business Owners Everywhere</strong>
                  <span className="text-[14px] text-text-secondary">Real-world examples, practical systems, and frameworks that work regardless of where you are in the world.</span>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-accent-soft flex items-center justify-center text-[14px] shrink-0 mt-0.5">🚀</div>
                <div>
                  <strong className="block text-[15px] font-semibold text-text-hero font-display mb-0.5">Results From Module One</strong>
                  <span className="text-[14px] text-text-secondary">Every lesson ends with one practical task you apply that same day.</span>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-accent-soft flex items-center justify-center text-[14px] shrink-0 mt-0.5">♾️</div>
                <div>
                  <strong className="block text-[15px] font-semibold text-text-hero font-display mb-0.5">Lifetime Access, All Updates Free</strong>
                  <span className="text-[14px] text-text-secondary">AI moves fast. Your access never expires — neither do your results.</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="bg-accent-soft rounded-2xl py-12 px-10 relative overflow-hidden">
              <div className="absolute font-display text-[180px] text-accent opacity-10 -top-[30px] -left-[10px] leading-none pointer-events-none select-none">"</div>
              <div className="border-l-3 border-accent pl-6 relative z-10">
                <p className="font-display text-[22px] italic text-text-primary leading-[1.6] mb-5">
                  "AI is not the future of business. It is the present — and the gap between those using it and those who are not is widening every single day, in every industry, across every country."
                </p>
                <div>
                  <strong className="block text-[14px] font-bold text-text-hero font-body">AI Business Mastery</strong>
                  <span className="text-[12px] text-text-muted">The Complete AI Training Program for Business Owners</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
