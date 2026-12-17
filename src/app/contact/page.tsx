// Contact — office address, phone and email. No forms.
// /get-involved/corporate redirects here (see next.config.js).

import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Sarvaam Earth Foundation — office address, phone and email.",
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line2}, ${site.address.city} ${site.address.pin}`
)}`;

export default function ContactPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1586618770443-e6f8167fca61?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Contact"
        title="We'd love to hear from you."
        subtitle="Write, call, or walk in. Whichever's easiest."
      />

      <Section tone="ivory">
        <Container>
          <div className="eyebrow mb-3">Get in touch</div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-2xl">
            Partnerships, questions or a visit — reach us directly.
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-white p-6 md:p-8 flex flex-col">
              <div className="h-11 w-11 rounded-full bg-warm text-brand flex items-center justify-center">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-2xl">Office address</h3>
              <address className="mt-3 not-italic text-mute leading-relaxed flex-1">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.city}-{site.address.pin}
              </address>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-6">
                Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6 md:p-8 flex flex-col">
              <div className="h-11 w-11 rounded-full bg-warm text-brand flex items-center justify-center">
                <Phone className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-2xl">Phone</h3>
              {/* Spacer keeps the number level with the links in the other two cards. */}
              <div className="flex-1" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline mt-6">
                {site.phone}
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6 md:p-8 flex flex-col">
              <div className="h-11 w-11 rounded-full bg-warm text-brand flex items-center justify-center">
                <Mail className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-2xl">Email</h3>
              <p className="mt-3 text-mute leading-relaxed flex-1">
                For partnerships, CSR and general enquiries.
              </p>
              <a href={`mailto:${site.email.general}`} className="link-underline mt-6 break-all">
                {site.email.general}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
