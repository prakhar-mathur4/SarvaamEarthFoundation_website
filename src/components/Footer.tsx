// Five-column site footer with compliance line, social, and legal nav.

import Link from "next/link";
import { Instagram, Linkedin, Youtube, Facebook, Mail, Phone, MapPin } from "lucide-react";
import Container from "./Container";
import { site, footerNav } from "@/content/site";

const socialIcon = {
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  X: XIcon,
  Facebook,
} as const;

function XIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={props.className}>
      <path d="M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.74-6.21L4.8 22H2l6.98-7.98L2 2h6.92l4.3 5.67L18.244 2Zm-1.2 18h1.72L7.04 4H5.22l11.82 16Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory/85">
      <Container className="py-16 md:py-20 grid grid-cols-2 md:grid-cols-6 gap-10">
        <div className="col-span-2 md:col-span-2">
          <div className="font-display text-2xl font-semibold text-ivory">{site.name}</div>
          <p className="mt-4 text-sm leading-relaxed max-w-sm text-ivory/70">{site.description}</p>
          <div className="mt-6 flex items-center gap-3">
            {site.social.map((s) => {
              const Icon = socialIcon[s.name as keyof typeof socialIcon];
              return (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-ivory/15 hover:bg-ivory hover:text-ink transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <FooterColumn title="About" items={footerNav.about} />
        <FooterColumn title="Programs" items={footerNav.programs} />
        <FooterColumn title="Get Involved" items={footerNav.involved} />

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
        <Container className="py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-ivory/60">
          <div className="flex flex-wrap gap-4">
            {footerNav.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-ivory">
                {l.label}
              </Link>
            ))}
          </div>
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
        </Container>
        <Container className="pb-6 text-[11px] text-ivory/50 space-y-1">
          <div>
            CIN {site.compliance.cin} · 80G Reg. {site.compliance["80g"]} · 12A Reg. {site.compliance["12a"]} · FCRA {site.compliance.fcra} · CSR {site.compliance.csr}
          </div>
          <div>
            <strong>Fraud notice:</strong> {site.name} does not solicit donations through unofficial channels. Always
            verify communication via <a href={site.url} className="underline">{site.url}</a>.
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-ivory font-display text-base font-semibold mb-4">{title}</h3>
      <ul className="space-y-2 text-sm text-ivory/70">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="hover:text-ivory">
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
