import { motion } from 'motion/react';

export function FAQ() {
  const faqs = [
    { q: '₦50,000 feels like a lot. Is this really worth it?', a: 'Consider this: how much have you lost this month in time spent on tasks you could have automated? How much have you missed in potential income because proposals were slow or content was inconsistent? Most students recover the full cost within their first month — by saving time alone, before accounting for new clients won.' },
    { q: 'I\'m not a tech person. Will I understand this?', a: 'This program was designed for business owners, not programmers. You need no technical background, no coding knowledge, and no previous experience with AI tools. If you can send an email or post on social media, you have everything required to follow this training.' },
    { q: 'I\'ve bought courses before and never finished them. How is this different?', a: 'AI Business Mastery is built for action, not passive watching. Every module ends with one practical task you can complete immediately. The results come fast — and fast results keep you moving. Most students complete the core training in under two weeks.' },
    { q: 'Will this work for my specific type of business?', a: 'Yes. Whether you run a design studio, consulting practice, solar company, coaching business, or service agency — the tools and frameworks apply directly. The training is built around universal business principles and real-world examples that work in any country, any market, and any industry.' },
  ];

  return (
    <section id="faq" className="bg-bg-alt py-[140px] max-md:py-20">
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
            Your Questions Answered
          </div>
          <h2 className="font-display text-display-size text-text-hero leading-[1.1] font-bold">
            Still Thinking? Good.<br /><em className="not-italic italic text-accent">Read This.</em>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
              className="bg-bg-base rounded-xl p-8 shadow-[0_4px_32px_rgba(0,0,0,0.05)] cursor-pointer transition-shadow duration-300 border-t-3 border-accent hover:shadow-[0_8px_48px_rgba(0,0,0,0.09)]"
            >
              <div className="font-display text-[16px] font-bold text-text-hero leading-[1.4] mb-3">{faq.q}</div>
              <p className="text-[14px] text-text-secondary leading-[1.8]">{faq.a}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mt-12"
        >
          <p className="font-display text-[clamp(20px,2.5vw,28px)] italic text-accent font-semibold">
            "The only question left is: are you ready to stop doing things the hard way?"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
