import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AccelMinds Solutions | Placement Training for Engineering Colleges",
    template: "%s | AccelMinds Solutions",
  },
  description: site.description,
  keywords: [
    "campus recruitment training",
    "CRT training",
    "placement training for engineering colleges",
    "industry readiness program",
    "DSA training",
    "aptitude training",
    "company specific training",
    "full stack development training",
    "Hyderabad",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.url,
    title: "AccelMinds Solutions | Placement Training for Engineering Colleges",
    description: site.description,
    images: [{ url: "/brand/accelminds-logo-transparent.png", width: 978, height: 242, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.legalName,
  alternateName: "AccelMinds",
  url: site.url,
  logo: `${site.url}/brand/accelminds-logo-transparent.png`,
  slogan: site.slogan,
  email: site.email,
  telephone: "+91-9392897741",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-[4.5rem] font-sans sm:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-700 focus:shadow"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <MobileCtaBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
