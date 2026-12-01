/** Loading placeholder for product grids (matches final layout to avoid shift). */
export default function ListingSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-10" aria-busy="true" aria-label="Loading products">
      <div className="hidden space-y-3 lg:block">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-5 animate-pulse rounded bg-placeholder" style={{ width: `${60 + ((i * 17) % 35)}%` }} />
        ))}
      </div>
      <div>
        <div className="mb-5 h-10 animate-pulse rounded-lg bg-placeholder" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-line">
              <div className="aspect-square animate-pulse bg-placeholder" />
              <div className="space-y-2.5 p-4">
                <div className="h-4 w-4/5 animate-pulse rounded bg-placeholder" />
                <div className="h-3.5 w-3/5 animate-pulse rounded bg-placeholder" />
                <div className="h-9 animate-pulse rounded-lg bg-placeholder" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
