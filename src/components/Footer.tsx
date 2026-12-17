// Site footer: brand blurb, About and Programs columns, contact details, copyright.

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Container from "./Container";
import { site, footerNav } from "@/content/site";

// Links to the focus-area detail pages (Programs column) are off for now. Set to true to restore.
const PROGRAM_LINKS_ENABLED = false;

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory/85">
      <Container className="py-16 md:py-20 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2 md:col-span-2">
          <div className="font-display text-2xl font-semibold text-ivory">{site.name}</div>
          <p className="mt-4 text-sm leading-relaxed max-w-sm text-ivory/70">{site.description}</p>
        </div>

        <FooterColumn title="About" items={footerNav.about} linked />
        <FooterColumn title="Programs" items={footerNav.programs} linked={PROGRAM_LINKS_ENABLED} />

        <div className="min-w-0">
          <h3 className="text-ivory font-display text-base font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
              <span>
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city} {site.address.pin}, {site.address.country}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
              <a href={`mailto:${site.email.general}`} className="break-all">{site.email.general}</a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="py-6 text-xs text-ivory/60">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
  linked,
}: {
  title: string;
  items: { label: string; href: string }[];
  /** When false the items render as plain text. */
  linked: boolean;
}) {
  return (
    <div>
      <h3 className="text-ivory font-display text-base font-semibold mb-4">{title}</h3>
      <ul className="space-y-2 text-sm text-ivory/70">
        {items.map((it) => (
          <li key={it.label}>
            {linked ? (
              <Link href={it.href} className="hover:text-ivory">
                {it.label}
              </Link>
            ) : (
              it.label
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
