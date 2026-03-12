import { motion } from 'motion/react';

export function Process() {
  const steps = [
    { num: '1', icon: '📥', label: 'Step One', title: 'Enrol & Get Instant Access', desc: 'Complete your ₦50,000 payment and receive your login within minutes. No waiting. No delays. Your dashboard is ready.' },
    { num: '2', icon: '🎓', label: 'Step Two', title: 'Work Through the Modules', desc: 'Follow the structured training at your own pace. Each module ends with one task you can apply to your business that same day.' },
    { num: '3', icon: '⚙️', label: 'Step Three', title: 'Build Your AI Business System', desc: 'Customise the frameworks to your specific business. Proposals, content, client outreach — all running on autopilot through AI.' },
    { num: '4', icon: '📈', label: 'Step Four', title: 'Watch Output & Income Grow', desc: 'More clients, better-quality work, and time back in your day. The same hours. Significantly more produced. Measurably more earned.' },
  ];

  return (
    <section id="process" className="bg-bg-base py-[140px] max-md:py-20">
      <div className="max-w-[1200px] mx-auto px-[clamp(20px,5vw,48px)]">
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 text-[11px] font-body uppercase tracking-[0.38em] text-accent font-semibold mb-5 justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
            How It Works
          </div>
          <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
            From Enrolment to<br /><em className="not-italic italic text-accent">Results</em> in Four Steps
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-10 relative">
          <div className="absolute top-7 left-[calc(12.5%+20px)] w-[calc(75%-40px)] h-[1px] border-t border-dashed border-accent opacity-40 max-md:hidden"></div>
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="font-display text-[80px] font-black text-accent opacity-[0.08] leading-none absolute -top-5 left-1/2 -translate-x-1/2 select-none pointer-events-none">
                {step.num}
              </div>
              <div className="w-14 h-14 rounded-full bg-accent-soft border-2 border-accent flex items-center justify-center mx-auto mb-5 relative z-10 text-[18px]">
                {step.icon}
              </div>
              <div className="text-[11px] font-body uppercase tracking-[0.22em] text-accent font-semibold mb-2">
                {step.label}
              </div>
              <div className="font-display text-[19px] font-bold text-text-hero mb-2.5 leading-[1.25]">
                {step.title}
              </div>
              <p className="text-[14px] text-text-secondary leading-[1.7]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
