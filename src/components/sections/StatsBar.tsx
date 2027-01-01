type StatItem = {
  value: string;
  label: string;
};

const STATS: StatItem[] = [
  { value: "26k", label: "PROJECT COMPLETED" },
  { value: "24k", label: "SATISFIED CLIENTS" },
  { value: "47+", label: "YEARS OF EXPERIENCE" },
  { value: "56k", label: "TOTAL BRANCHES" },
];

export default function StatsBar() {
  return (
    <section
      aria-label="Company Statistics"
      className="w-full overflow-x-clip bg-[#E53922] text-white"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
        {/* Left spacer with vertical divider */}
        <div
          className="hidden border-r border-white/20 lg:block"
          aria-hidden="true"
        />

        {STATS.map((item, idx) => {
          const isEvenMobile = idx % 2 === 0;
          const isTopRowMobile = idx < 2;
          const isLastItem = idx === STATS.length - 1;

          return (
            <div
              key={item.label}
              className={`flex min-w-0 flex-col items-center justify-center px-3 py-7 text-center sm:px-6 sm:py-11 ${
                isTopRowMobile ? "border-b border-white/20 md:border-b-0" : ""
              } ${isEvenMobile ? "border-r border-white/20" : ""} ${
                !isLastItem
                  ? "md:border-r md:border-white/20"
                  : "md:border-r-0"
              }`}
            >
              <span className="text-2xl font-bold tracking-tight tabular-nums sm:text-4xl lg:text-5xl">
                {item.value}
              </span>
              <span className="mt-2 text-[10px] font-medium tracking-[0.14em] text-white/90 uppercase sm:text-xs">
                {item.label}
              </span>
            </div>
          );
        })}

        {/* Right spacer with vertical divider */}
        <div
          className="hidden border-l border-white/20 lg:block"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}