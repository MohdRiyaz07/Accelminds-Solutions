import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/sections";
import { Container, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us & Book a Demo",
  description:
    "Talk to AccelMinds about placement training for your college or trainers and technology for your CRT programs. Email, call or WhatsApp our Hyderabad team.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: site.whatsappHref, external: true },
  { icon: MapPin, label: "Office", value: site.location },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your students"
        description="Have a training requirement, a campus engagement or a partnership idea? Send us a message and we’ll get back within one working day."
      />
      <Section className="pt-12 sm:pt-16">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr]">
          <aside className="flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href, external }) => {
              const body = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500">{label}</span>
                    <span className="block font-semibold [overflow-wrap:anywhere] text-ink">{value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5";
              return href ? (
                <a
                  key={label}
                  href={href}
                  className={`${cls} transition hover:border-brand-600`}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {body}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {body}
                </div>
              );
            })}
          </aside>
          <div className="min-w-0 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">Send us a message</h2>
            <p className="mt-2 mb-8 text-slate-600">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
