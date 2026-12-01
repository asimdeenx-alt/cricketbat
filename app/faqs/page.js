import Link from "next/link";
import { ChevronDown } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import JsonLd from "@/components/ui/JsonLd";
import { FAQS } from "@/lib/data/content";
import { buildMetadata, faqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQs – Cricket Bat Sizes, Shipping, Returns & More",
  description: "Answers to common questions about choosing a cricket bat, English vs Kashmir willow, knocking in, shipping charges, delivery times and returns.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        intro="Bat sizes, willow types, shipping and returns — the questions we hear most."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "FAQs", href: "/faqs" },
        ]}
      />
      <div className="container-x max-w-3xl py-10 sm:py-14">
        <div className="divide-y divide-line rounded-2xl border border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5">
                <h2 className="text-[17px] font-semibold text-ink">{f.q}</h2>
                <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-5 leading-7 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-muted">
          Didn&apos;t find your answer?{" "}
          <Link href="/contact-us" className="font-semibold text-navy underline decoration-brand decoration-2 underline-offset-2">
            Contact our team
          </Link>
          .
        </p>
      </div>
      <JsonLd data={faqSchema(FAQS)} />
    </>
  );
}
