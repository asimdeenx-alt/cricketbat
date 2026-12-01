import Link from "next/link";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/pages/ContactForm";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact Us – Cricket Equipment Help & Support",
  description: `Contact ${SITE.name} for help choosing a cricket bat, order and delivery questions, returns or bulk academy orders.`,
  path: "/contact-us",
});

const DETAILS = [
  { icon: Phone, label: "Call us", value: SITE.contact.phone, href: `tel:${SITE.contact.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: SITE.contact.email, href: `mailto:${SITE.contact.email}` },
  { icon: Clock, label: "Support hours", value: SITE.contact.hours },
  { icon: MapPin, label: "Address", value: SITE.contact.address },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        intro="Questions about bat sizes, willow grades, your order or a return? Our team of cricketers is here to help."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact Us", href: "/contact-us" },
        ]}
      />
      <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <section aria-labelledby="contact-details">
          <h2 id="contact-details" className="section-title">
            Get in touch
          </h2>
          <ul className="mt-6 space-y-4">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-dark">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-muted">{label}</span>
                  {href ? (
                    <a href={href} className="font-semibold text-ink hover:text-navy-soft">
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold text-ink">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-muted">
            Looking for a quick answer? Most questions are covered in our{" "}
            <Link href="/faqs" className="font-semibold text-navy underline decoration-brand decoration-2 underline-offset-2">
              FAQs
            </Link>
            .
          </p>
        </section>
        <section className="card p-5 sm:p-8" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="font-display text-2xl font-bold">
            Send us a message
          </h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </section>
      </div>
    </>
  );
}
