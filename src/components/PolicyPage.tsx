// Reusable policy page shell — hero + prose body.

import Hero from "./Hero";
import Section from "./Section";
import Container from "./Container";

type Props = {
  title: string;
  subtitle?: string;
  effective: string;
  children: React.ReactNode;
};

export default function PolicyPage({ title, subtitle, effective, children }: Props) {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1765994898026-4fa84ade4a61?q=80&w=2000&auto=format&fit=crop"
        eyebrow="Policy"
        title={title}
        subtitle={subtitle}
      />
      <Section tone="ivory">
        <Container size="narrow">
          <p className="text-sm text-mute mb-8">Effective: {effective}</p>
          <div className="prose-policy space-y-6 text-ink/90 leading-relaxed">{children}</div>
          <p className="mt-10 text-sm text-mute italic">
            {/* NOTE: This is placeholder text. Final copy will come from Sarvaam's legal team. */}
            This policy is a working draft. Final text will be issued by Sarvaam Earth Foundation's legal counsel prior
            to launch.
          </p>
        </Container>
      </Section>
    </>
  );
}
