// Transparency hub — reports, certificates and policies.

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Container from "@/components/Container";
import BadgeStrip from "@/components/BadgeStrip";
import ReportCard from "@/components/ReportCard";
import { reports, policies } from "@/content/reports";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Transparency",
  description: "Annual reports, audited financials, FCRA disclosures, 80G certificate and governance policies of Sarvaam Earth Foundation.",
};

export default function TransparencyPage() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1655313893399-e9d607e1d84c?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Transparency"
        title="Everything is on the record."
        subtitle="Annual reports, audited financials, quarterly FCRA disclosures and our governance policies. Publicly available, always."
      />

      <Section tone="ivory" size="tight">
        <Container>
          <div className="eyebrow mb-3">Registrations</div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-8 max-w-2xl">
            The certifications behind the work.
          </h2>
          <BadgeStrip />
          <div className="mt-10 grid md:grid-cols-5 gap-4 text-xs text-mute">
            <RegLine label="CIN" value={site.compliance.cin} />
            <RegLine label="80G" value={site.compliance["80g"]} />
            <RegLine label="12A" value={site.compliance["12a"]} />
            <RegLine label="FCRA" value={site.compliance.fcra} />
            <RegLine label="CSR" value={site.compliance.csr} />
          </div>
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div className="mb-8">
            <div className="eyebrow mb-3">Annual reports & financials</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Reports.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {reports.map((r) => (
              <ReportCard key={r.title} report={r} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory">
        <Container>
          <div className="mb-8">
            <div className="eyebrow mb-3">Governance & policies</div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">Policies.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {policies.map((p) => (
              <ReportCard key={p.title} report={p} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

function RegLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-4">
      <div className="text-[11px] uppercase tracking-widest">{label}</div>
      <div className="mt-1 text-ink font-medium font-mono text-sm break-all">{value}</div>
    </div>
  );
}
