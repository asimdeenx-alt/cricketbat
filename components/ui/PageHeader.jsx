import Breadcrumbs from "@/components/ui/Breadcrumbs";

/** Navy page header with breadcrumbs, H1 and optional intro. */
export default function PageHeader({ title, intro, breadcrumbs, children }) {
  return (
    <header className="stadium-bg text-white">
      <div className="container-x py-9 sm:py-12">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-4" />}
        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-white/70">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
