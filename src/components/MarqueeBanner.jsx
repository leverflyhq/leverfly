const MarqueeBanner = ({ text = "LeverFly", repeat = 6 }) => {
  const items = Array.from({ length: repeat }, (_, i) => i);
  
  return (
    <div className="relative py-8 md:py-12 overflow-hidden border-t border-b border-white/[0.03]">
      <div className="marquee-track flex items-center gap-8 w-max">
        {items.map((i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-[8vw] md:text-[6vw] font-display text-white/[0.04] whitespace-nowrap leading-none select-none">
              {text}
            </span>
            <span className="w-3 h-3 rounded-full bg-[var(--color-accent)]/20 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeBanner;
