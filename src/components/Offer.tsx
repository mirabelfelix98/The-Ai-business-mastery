import { motion } from 'motion/react';

export function Offer() {
  const items = [
    { title: 'AI Business Mastery Core Training (8 Modules)', desc: 'Every essential AI tool and strategy explained in plain language — writing, content, client acquisition, pricing, and workflow automation with real-world examples that apply to any business, anywhere.' },
    { title: 'The AI Proposal System', desc: 'Proven framework for writing client proposals in minutes, not hours. Done-for-you prompt templates for freelancers, consultants, and service businesses.' },
    { title: 'The Content Machine Toolkit', desc: 'Build a 30-day content calendar in a single sitting. Captions, hooks, carousels, and DM scripts — all with AI in under two hours.' },
    { title: 'The Client Attraction Blueprint', desc: 'AI-powered lead generation and positioning across WhatsApp, LinkedIn, Instagram, Upwork, and PeoplePerHour.' },
    { title: 'Lifetime Access + All Future Updates', desc: 'Pay once. Access forever. Every new module and update added to your dashboard at no extra cost.' },
    { title: 'BONUS — Private Community Access', desc: 'A growing global community of entrepreneurs using AI in their businesses. Ask questions, share wins, and get feedback in real time.' },
  ];

  return (
    <section id="offer" className="bg-bg-base py-[140px] max-md:py-20">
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
            The Offer
          </div>
          <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
            Everything You Get<br />When You <em className="not-italic italic text-accent">Enrol</em> Today
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <ul className="list-none flex flex-col gap-5 my-8">
              {items.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 44 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-[26px] h-[26px] rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5 text-[12px] text-white">✓</div>
                  <div>
                    <strong className="block text-[15px] font-semibold text-text-hero mb-[3px] font-display">{item.title}</strong>
                    <span className="text-[14px] text-text-secondary leading-[1.65]">{item.desc}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="md:sticky md:top-[120px]"
          >
            <div className="bg-bg-alt rounded-[20px] p-12 max-sm:p-8 border border-border-warm text-center shadow-[0_8px_48px_rgba(0,0,0,0.09)]">
              <p className="text-[15px] text-text-secondary leading-[1.8] mb-8">
                Consider the hours lost this month to tasks AI could handle in minutes. Consider the clients not won because your proposals were too slow. This program fixes all of it — and keeps working long after you complete it.
              </p>
              <span className="font-display text-[clamp(48px,6vw,72px)] font-black text-accent block leading-none mb-2">₦50,000</span>
              <span className="text-[13px] text-text-muted mb-8 block">One payment · Lifetime access · No subscriptions</span>
              <a
                href="https://aibusinessmastery.me/go/aff_479D06"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-accent text-white border-none rounded-full py-4.5 px-8 font-body text-[15px] font-bold tracking-[0.06em] uppercase cursor-pointer no-underline transition-all duration-300 ease-premium mb-4 hover:-translate-y-[3px] hover:shadow-[0_12px_36px_rgba(26,107,255,0.40)]"
              >
                YES — Enrol Me Now
              </a>
              <p className="text-[13px] text-text-muted font-body">🔒 Secure checkout · Founding member price</p>
              
              <div className="bg-accent-soft rounded-xl p-7 mt-8 text-left border-l-3 border-accent">
                <strong className="block text-[15px] font-bold text-text-hero font-display mb-2">🛡️ 14-Day Action Guarantee</strong>
                <p className="text-[13px] text-text-secondary leading-[1.7]">
                  Go through the first three modules, apply what you learn, and if you do not see a real improvement in how fast you work — I will refund every penny. No lengthy process. No difficult questions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
