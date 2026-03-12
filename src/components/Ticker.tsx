export function Ticker() {
  const items = [
    "AI Business Mastery",
    "AI Proposal System",
    "Content Machine Toolkit",
    "Client Attraction Blueprint",
    "Lifetime Access",
    "₦50,000 Founding Price"
  ];

  // Duplicate for seamless loop
  const allItems = [...items, ...items, ...items];

  return (
    <div className="w-full h-[52px] bg-accent overflow-hidden relative flex items-center">
      <div className="absolute top-0 left-0 w-20 h-full z-10 bg-gradient-to-r from-accent to-transparent"></div>
      <div className="absolute top-0 right-0 w-20 h-full z-10 bg-gradient-to-l from-accent to-transparent"></div>
      
      <div className="flex gap-0 whitespace-nowrap animate-ticker will-change-transform">
        {allItems.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="font-body text-[11px] font-bold tracking-[0.18em] uppercase text-white px-8">
              {item}
            </span>
            <span className="text-white/50">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
