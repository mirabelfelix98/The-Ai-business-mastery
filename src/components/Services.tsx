import { motion } from 'motion/react';

export function Services() {
  const services = [
    { num: 'Module 01', icon: '🧠', title: 'AI Business Mastery Core Training', desc: '8 practical modules covering every essential AI tool and strategy — writing, content, client acquisition, pricing, and workflow automation — explained in plain language with real-world business examples that apply to any industry, anywhere.' },
    { num: 'Module 02', icon: '📝', title: 'The AI Proposal System', desc: 'A proven framework for using AI to write client proposals that win jobs faster. Includes done-for-you prompt templates adapted for freelancers, consultants, and service businesses. Proposals done in 20 minutes, not 3 hours.' },
    { num: 'Module 03', icon: '📱', title: 'The Content Machine Toolkit', desc: 'Build a full 30-day content calendar in a single sitting. Captions, hooks, carousels, and DM scripts — all produced with AI in under two hours. Consistent, compelling content without the hours of staring at a blank screen.' },
    { num: 'Module 04', icon: '🎯', title: 'The Client Attraction Blueprint', desc: 'Step-by-step guide to using AI for market research, lead generation, and positioning your business to attract premium clients across every major platform — including LinkedIn, Instagram, WhatsApp, Upwork, and PeoplePerHour — wherever your clients are.' },
    { num: 'Bonus', icon: '👥', title: 'Private Community Access', desc: 'Direct access to a growing global community of entrepreneurs actively using AI in their businesses. Ask questions, share wins, get feedback in real time from people who understand exactly what you are building.' },
    { num: 'Included', icon: '🔄', title: 'Lifetime Access + All Updates', desc: 'The AI landscape moves fast. Every new module, tool guide, or update gets added to your dashboard at no extra cost. You pay once and you are in — permanently, at the founding rate.' },
  ];

  return (
    <section id="services" className="bg-bg-alt py-[140px] max-md:py-20">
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
            What's Inside
          </div>
          <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
            Everything You Need.<br />Nothing You Don't.
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-7">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.1 }}
              className="bg-bg-base rounded-xl shadow-[0_4px_32px_rgba(0,0,0,0.05)] p-10 border-t-3 border-accent transition-all duration-400 ease-premium relative overflow-hidden group hover:-translate-y-2 hover:shadow-[0_16px_64px_rgba(0,0,0,0.14)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-soft to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 pointer-events-none"></div>
              <span className="text-[11px] font-body uppercase tracking-[0.25em] text-accent font-semibold mb-4 block relative z-10">{service.num}</span>
              <span className="text-[28px] mb-4 block relative z-10">{service.icon}</span>
              <div className="font-display text-card-size font-bold text-text-hero leading-[1.25] mb-3.5 relative z-10">{service.title}</div>
              <p className="text-[15px] text-text-secondary leading-[1.75] mb-5 relative z-10">{service.desc}</p>
              <a href="#offer" className="text-[13px] text-accent font-semibold font-body no-underline tracking-[0.04em] inline-flex items-center gap-1.5 transition-all duration-300 hover:gap-2.5 relative z-10">
                View Details →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
