import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import Logo from "@/components/ui/Logo";
import SocialIcons from "@/components/ui/SocialIcons";
import NewsletterSection from "@/components/layout/NewsletterSection";
import { FOOTER_LINKS } from "@/lib/data/navigation";
import { SITE } from "@/lib/site";

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-[15px] font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/60 transition-colors hover:text-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.9fr_1.4fr] lg:gap-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Premium English and Kashmir willow cricket bats, protective gear and complete kits — hand-checked before they ship.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-white/70">
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <a href={`tel:${SITE.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {SITE.contact.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <a href={`mailto:${SITE.contact.email}`} className="hover:text-white">
                {SITE.contact.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              {SITE.contact.hours}
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              {SITE.contact.address}
            </li>
          </ul>
        </div>
        <LinkColumn title="Shop" links={FOOTER_LINKS.shop} />
        <LinkColumn title="Customer Support" links={FOOTER_LINKS.support} />
        <LinkColumn title="Policies" links={FOOTER_LINKS.policies} />
        <div>
          <NewsletterSection />
          <div className="mt-7">
            <h2 className="mb-3 text-[15px] font-semibold text-white">Follow us</h2>
            <SocialIcons />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {SITE.legalName}. All rights reserved.
          </p>
          <p>Prices in INR, inclusive of all taxes.</p>
        </div>
      </div>
    </footer>
  );
}
