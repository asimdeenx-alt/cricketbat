import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { HeaderGate, FooterGate } from "@/components/layout/SiteChrome";
import JsonLd from "@/components/ui/JsonLd";
import { SITE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – Premium Cricket Bats & Equipment Online`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#06152D",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-deep"
        >
          Skip to content
        </a>
        <HeaderGate>
          <AnnouncementBar />
          <Navbar />
        </HeaderGate>
        <main id="main" className="flex-1">
          {children}
        </main>
        <FooterGate>
          <Footer />
        </FooterGate>
        <CartDrawer />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
