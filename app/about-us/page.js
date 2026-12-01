import Link from "next/link";
import { Ruler, Hammer, Users } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import { IMAGES } from "@/lib/data/images";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Us – Cricket Bat Specialists",
  description: `${SITE.name} is a cricket equipment store focused on hand-selected English and Kashmir willow bats, protective gear and expert advice for every level of player.`,
  path: "/about-us",
});

const VALUES = [
  { icon: Ruler, title: "Graded by hand", text: "Every bat is checked for grain, weight, balance and pick-up before it is listed." },
  { icon: Hammer, title: "Ready to play", text: "Pre-knocked and professionally knocked-in options so you can get to the nets sooner." },
  { icon: Users, title: "Advice from cricketers", text: "Our support team plays the game and helps you choose the right size, weight and profile." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        intro="A cricket equipment store built around one thing: getting the right bat into the right hands."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about-us" },
        ]}
      />
      <section className="container-x grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
        <div className="prose-content">
          <h2 className="!mt-0">Our story</h2>
          <p>
            {SITE.name} started with a simple frustration: buying a quality cricket bat online meant guessing at grain, weight and balance. We set out to make it
            as reliable as picking a bat up in a shop.
          </p>
          <p>
            Today we stock English willow and Kashmir willow bats for every level, from academy juniors to club and professional players, alongside the protective
            gear, kit bags and accessories that go with them.
          </p>
          <p>
            Have a question about which bat suits your game? <Link href="/contact-us">Talk to our team</Link>.
          </p>
        </div>
        <ProductImagePlaceholder src={IMAGES.about} alt={`${SITE.name} workshop`} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" className="rounded-2xl" />
      </section>
      <section className="border-t border-line bg-surface">
        <div className="container-x py-12 sm:py-16">
          <h2 className="section-title">What we stand for</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <span className="grid size-12 place-items-center rounded-full bg-brand-tint text-brand-dark">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <Link href="/cricket-bats" className="btn btn-primary mt-10">
            Shop Cricket Bats
          </Link>
        </div>
      </section>
    </>
  );
}
