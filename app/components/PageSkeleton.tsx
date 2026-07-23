const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-full bg-white/[0.06] ${className}`} />
);

const PageSkeleton = () => {
  return (
    <div className="min-h-screen bg-brandBg">
      {/* header */}
      <div className="flex items-center justify-between px-8 py-6 border-b border-white/[0.03]">
        <Bar className="h-4 w-24" />
        <div className="hidden md:flex gap-6">
          <Bar className="h-3 w-16" />
          <Bar className="h-3 w-16" />
          <Bar className="h-3 w-16" />
        </div>
        <Bar className="h-8 w-8 rounded-full" />
      </div>

      {/* hero */}
      <div className="px-8 py-24 flex flex-col items-center gap-6">
        <Bar className="h-3 w-32" />
        <Bar className="h-10 w-2/3 max-w-xl" />
        <Bar className="h-10 w-1/2 max-w-md" />
        <Bar className="h-3 w-80 max-w-full mt-4" />
        <Bar className="h-11 w-40 rounded-full mt-6" />
      </div>

      {/* brand line */}
      <div className="px-8 py-16 flex flex-wrap gap-x-16 gap-y-6 justify-center border-y border-white/[0.02]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Bar key={i} className="h-6 w-24" />
        ))}
      </div>

      {/* collection grid */}
      <div className="px-8 py-24 grid grid-cols-2 md:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <Bar className="h-40 w-full rounded-2xl" />
            <Bar className="h-3 w-3/4" />
            <Bar className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageSkeleton;