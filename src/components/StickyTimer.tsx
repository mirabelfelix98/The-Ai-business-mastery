import { useCountdown } from '../hooks/useCountdown';

export function StickyTimer() {
  const { h, m, s } = useCountdown();

  return (
    <div className="fixed top-[78px] max-sm:top-[70px] left-1/2 -translate-x-1/2 w-[min(700px,92vw)] bg-bg-dark border border-accent/25 rounded-full flex items-center justify-center gap-5 max-sm:gap-2.5 py-2.5 px-6 max-sm:px-4 z-[998] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md">
      <span className="text-[11px] font-body uppercase tracking-[0.18em] text-text-muted font-semibold whitespace-nowrap max-sm:hidden">
        ⚡ Founding Price Closes In
      </span>
      <div className="flex items-center gap-1">
        <div className="flex items-baseline gap-[3px]">
          <span className="font-display text-[22px] max-sm:text-[18px] font-bold text-accent leading-none min-w-[2ch] text-center">{h}</span>
          <span className="text-[9px] font-body uppercase tracking-[0.15em] text-[#F0EDE8]/35 font-medium">Hrs</span>
        </div>
        <span className="font-display text-[18px] text-accent/40 leading-none font-light mx-0.5">:</span>
        <div className="flex items-baseline gap-[3px]">
          <span className="font-display text-[22px] max-sm:text-[18px] font-bold text-accent leading-none min-w-[2ch] text-center">{m}</span>
          <span className="text-[9px] font-body uppercase tracking-[0.15em] text-[#F0EDE8]/35 font-medium">Min</span>
        </div>
        <span className="font-display text-[18px] text-accent/40 leading-none font-light mx-0.5">:</span>
        <div className="flex items-baseline gap-[3px]">
          <span className="font-display text-[22px] max-sm:text-[18px] font-bold text-accent leading-none min-w-[2ch] text-center">{s}</span>
          <span className="text-[9px] font-body uppercase tracking-[0.15em] text-[#F0EDE8]/35 font-medium">Sec</span>
        </div>
      </div>
      <a
        href="https://aibusinessmastery.me/go/aff_479D06"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent text-white rounded-full py-[7px] px-[18px] font-body text-[11px] font-bold tracking-[0.10em] uppercase no-underline whitespace-nowrap transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(26,107,255,0.45)]"
      >
        Enrol Now →
      </a>
    </div>
  );
}
