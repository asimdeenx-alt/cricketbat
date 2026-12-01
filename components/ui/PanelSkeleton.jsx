/** Neutral loading block shown while browser-stored data (cart, account) loads. */
export default function PanelSkeleton({ rows = 3 }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]" aria-busy="true" aria-label="Loading">
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-placeholder" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-2xl bg-placeholder" />
    </div>
  );
}
