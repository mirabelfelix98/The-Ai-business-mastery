export function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-white/5 pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-[clamp(20px,5vw,48px)] grid md:grid-cols-[1.5fr_1fr_1fr_1.2fr] max-md:grid-cols-2 max-sm:grid-cols-1 gap-12 mb-15">
        <div>
          <div className="font-display text-[22px] font-bold text-text-on-dark mb-3">AI Business Mastery</div>
          <p className="text-[14px] text-text-muted leading-[1.7] mb-6">
            The complete AI training program for business owners, freelancers, and entrepreneurs worldwide who want to work smarter, earn more, and build a business that runs on systems — not stress.
          </p>
          <p className="text-[12px] text-text-muted font-body">AI Business Mastery · Trusted Globally</p>
        </div>
        <div>
          <div className="text-[11px] font-body uppercase tracking-[0.22em] text-accent font-bold mb-5">Program</div>
          <ul className="list-none flex flex-col gap-2.5">
            <li><a href="#services" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">What's Inside</a></li>
            <li><a href="#process" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">How It Works</a></li>
            <li><a href="#proof" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">Student Results</a></li>
            <li><a href="#offer" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">Pricing</a></li>
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-body uppercase tracking-[0.22em] text-accent font-bold mb-5">Company</div>
          <ul className="list-none flex flex-col gap-2.5">
            <li><a href="#trust" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">About</a></li>
            <li><a href="#faq" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">FAQ</a></li>
            <li><a href="#" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">Privacy Policy</a></li>
            <li><a href="#" className="text-[14px] text-text-muted no-underline transition-colors duration-200 font-body hover:text-accent">Terms of Use</a></li>
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-body uppercase tracking-[0.22em] text-accent font-bold mb-5">Get in Touch</div>
          <p className="text-[14px] text-text-muted mb-2 leading-[1.7]">
            Serving entrepreneurs, freelancers, and business owners across every corner of the world.
          </p>
          <a
            href="https://aibusinessmastery.me/go/aff_479D06"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 border-[1.5px] border-accent/40 text-accent rounded-full py-2.5 px-5 text-[13px] font-body font-semibold no-underline transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent"
          >
            🌐 Visit AI Business Mastery
          </a>
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto px-[clamp(20px,5vw,48px)] pt-5 border-t border-white/5 flex justify-between items-center flex-wrap gap-3">
        <p className="text-[12px] text-text-muted font-body">© 2025 AI Business Mastery. All rights reserved.</p>
        <p><a href="https://aibusinessmastery.me/go/aff_479D06" target="_blank" rel="noopener noreferrer" className="text-accent no-underline text-[12px] font-body">aibusinessmastery.me</a></p>
      </div>
    </footer>
  );
}
