// 404.

import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-32 bg-ivory">
      <Container className="text-center max-w-2xl">
        <div className="eyebrow mb-4">404</div>
        <h1 className="font-display text-5xl md:text-6xl tracking-tight">We can't find that page.</h1>
        <p className="mt-6 text-mute">It may have moved, or the link may be out of date.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </Container>
    </section>
  );
}
