import PageHeader from "@/components/ui/PageHeader";

/** Shared layout for long-form policy and info pages. */
export default function PolicyPage({ title, intro, path, updated, children }) {
  return (
    <>
      <PageHeader
        title={title}
        intro={intro}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: title, href: path },
        ]}
      />
      <div className="container-x py-10 sm:py-14">
        <article className="prose-content">
          {updated && <p className="text-sm text-muted">Last updated: {updated}</p>}
          {children}
        </article>
      </div>
    </>
  );
}
