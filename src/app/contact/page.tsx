// Contact — address, map placeholder, enquiry form, categorised emails.

import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import ContactForm from "./ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Sarvaam Earth Foundation — general enquiries, donations, media, CSR and grievance redressal contacts.",
};

const emailContacts = [
  { label: "General enquiries", email: site.email.general },
  { label: "Donations", email: site.email.donations },
  { label: "Media & press", email: site.email.media },
  { label: "CSR & partnerships", email: site.email.csr },
  { label: "Grievance redressal", email: site.email.grievance },
];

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
        <Container className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <div className="eyebrow mb-3">Head office</div>
              <h3 className="font-display text-2xl mb-3">{site.address.city}</h3>
              <ul className="space-y-3 text-mute">
                <li className="flex gap-2">
                  <MapPin className="h-4 w-4 mt-1 text-brand shrink-0" aria-hidden />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city} {site.address.pin}
                  </span>
                </li>
                <li className="flex gap-2">
                  <Phone className="h-4 w-4 mt-1 text-brand shrink-0" aria-hidden />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                </li>
                <li className="flex gap-2">
                  <Mail className="h-4 w-4 mt-1 text-brand shrink-0" aria-hidden />
                  <a href={`mailto:${site.email.general}`} className="break-all">{site.email.general}</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-3">Reach the right team</div>
              <ul className="divide-y divide-line border-y border-line">
                {emailContacts.map((c) => (
                  <li key={c.email} className="py-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 text-sm">
                    <span className="text-mute">{c.label}</span>
                    <a href={`mailto:${c.email}`} className="text-ink font-medium break-all">
                      {c.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-warm border border-line flex items-center justify-center text-mute text-sm">
              {/* Google Maps embed goes here */}
              Map embed goes here ({site.address.city} office)
            </div>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
