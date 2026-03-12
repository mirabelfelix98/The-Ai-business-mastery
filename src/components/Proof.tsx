import { motion } from 'motion/react';
import { useCountUp } from '../hooks/useCountUp';

export function Proof() {
  const gradsCount = useCountUp(500);
  const modulesCount = useCountUp(8);
  const guaranteeCount = useCountUp(14);
  const practicalCount = useCountUp(100);

  const testimonials = [
    { quote: "Before this program I was spending almost 3 hours writing every client proposal. Now I do it in 20 minutes and the quality is actually better. I got two new clients the same week I finished the training. I can't believe I was doing this the hard way for so long.", name: "Adaeze O.", role: "Freelance Brand Designer · Enugu · AI Business Mastery Graduate" },
    { quote: "I was sceptical. I thought AI was for big companies or people with serious tech background. But the way this course breaks it down — practical, step by step, using real business examples — I had my first AI-generated content calendar ready before the end of module two.", name: "Emeka T.", role: "Digital Marketing Consultant · AI Business Mastery Graduate" },
    { quote: "I run a solar consulting business and I always struggled with writing. Proposals, follow-up messages, social media — I procrastinated all of it. After AI Business Mastery I have a whole system. In one afternoon I wrote five follow-up sequences I still use today. The investment paid for itself in the first month.", name: "Blessing A.", role: "Solar Energy Consultant · Abuja · AI Business Mastery Graduate" },
  ];

  return (
    <section id="proof" className="bg-bg-alt py-[140px] max-md:py-20">
      <div className="max-w-[1200px] mx-auto px-[clamp(20px,5vw,48px)]">
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 text-[11px] font-body uppercase tracking-[0.38em] text-accent font-semibold mb-5 justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
            Real Results
          </div>
          <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
            What Students Are<br /><em className="not-italic italic text-accent">Saying</em>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-7 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="bg-bg-base rounded-xl shadow-[0_8px_48px_rgba(0,0,0,0.09)] p-10 relative overflow-hidden transition-all duration-400 ease-premium hover:-translate-y-1.5 hover:shadow-[0_16px_64px_rgba(0,0,0,0.14)]"
            >
              <div className="absolute font-display text-[140px] text-accent opacity-[0.12] -top-5 left-4 leading-none pointer-events-none select-none">"</div>
              <span className="text-accent text-[14px] tracking-[2px] mb-5 block">★★★★★</span>
              <p className="text-[15px] italic text-text-primary leading-[1.85] mb-6 relative z-10">
                "{t.quote}"
              </p>
              <div className="h-[1px] bg-border-warm mb-5"></div>
              <span className="font-display text-[15px] font-bold text-text-hero block mb-1">{t.name}</span>
              <span className="text-[12px] text-text-muted">{t.role}</span>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-2 border border-border-warm rounded-xl overflow-hidden bg-bg-base"
        >
          <div className="text-center py-10 px-5 border-r border-border-warm max-md:border-b max-sm:border-r max-sm:border-b transition-colors duration-300 hover:bg-accent-soft">
            <span ref={gradsCount.ref} className="font-display text-[42px] font-bold text-accent block leading-none mb-2">{gradsCount.count}+</span>
            <span className="text-[12px] text-text-muted font-body uppercase tracking-[0.12em]">Graduates</span>
          </div>
          <div className="text-center py-10 px-5 border-r border-border-warm max-md:border-r-0 max-md:border-b max-sm:border-b transition-colors duration-300 hover:bg-accent-soft">
            <span ref={modulesCount.ref} className="font-display text-[42px] font-bold text-accent block leading-none mb-2">{modulesCount.count}</span>
            <span className="text-[12px] text-text-muted font-body uppercase tracking-[0.12em]">Core Modules</span>
          </div>
          <div className="text-center py-10 px-5 border-r border-border-warm max-md:border-r max-sm:border-r transition-colors duration-300 hover:bg-accent-soft">
            <span ref={guaranteeCount.ref} className="font-display text-[42px] font-bold text-accent block leading-none mb-2">{guaranteeCount.count}</span>
            <span className="text-[12px] text-text-muted font-body uppercase tracking-[0.12em]">Day Guarantee</span>
          </div>
          <div className="text-center py-10 px-5 transition-colors duration-300 hover:bg-accent-soft">
            <span ref={practicalCount.ref} className="font-display text-[42px] font-bold text-accent block leading-none mb-2">{practicalCount.count}%</span>
            <span className="text-[12px] text-text-muted font-body uppercase tracking-[0.12em]">Practical & Applied</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
