// Sticky site header — logo, primary nav, donate CTA and mobile drawer.

"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, HeartHandshake } from "lucide-react";
import { primaryNav, site } from "@/content/site";
import Container from "./Container";
import { cn } from "@/lib/cn";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide the header while scrolling down, bring it back as soon as the user scrolls up.
  useEffect(() => {
    let lastY = window.scrollY;
    const handler = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 160) setHidden(false);
      else if (y > lastY + 4) setHidden(true);
      else if (y < lastY - 4) setHidden(false);
      lastY = y;
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 transition-[transform,background-color,border-color] duration-300 border-b",
        hidden && !open && "-translate-y-full",
        scrolled ? "bg-ivory/95 backdrop-blur border-line" : "bg-ivory/80 backdrop-blur border-transparent"
      )}
    >
      <div className="bg-ink text-ivory/90 text-[11px]">
        <Container className="flex items-center justify-between py-1.5 tracking-wide">
          <span>80G certified · FCRA registered · CSR-1 ready</span>
          <span className="hidden sm:inline">EN · HI (coming soon)</span>
        </Container>
      </div>
      <Container className="flex items-center justify-between py-1.5">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
          <Image
            src="/sarvaam-logo.jpg"
            alt={`${site.shortName} logo`}
            width={1046}
            height={1095}
            priority
            unoptimized
            className="h-24 w-auto object-contain mix-blend-multiply"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink/80 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        {/* Volunteer and Donate point at the homepage for now (real targets: /get-involved/volunteer, /donate). Same in the mobile drawer below. */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/" className="btn-ghost">
            Volunteer
          </Link>
          <Link href="/" className="btn-primary">
            <HeartHandshake className="h-4 w-4" aria-hidden />
            Donate
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="lg:hidden p-2 rounded-full hover:bg-ink/5"
        >
          <Menu className="h-6 w-6" />
        </button>
      </Container>
    </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[86%] max-w-sm bg-ivory flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <Link href="/" onClick={() => setOpen(false)} className="font-display text-lg font-semibold">
                {site.shortName}
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full hover:bg-ink/5"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-2">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-lg font-display border-b border-line/70"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display border-b border-line/70"
              >
                Volunteer
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display border-b border-line/70"
              >
                Contact
              </Link>
            </nav>
            <div className="p-6 border-t border-line">
              <Link href="/" onClick={() => setOpen(false)} className="btn-primary w-full">
                <HeartHandshake className="h-4 w-4" aria-hidden />
                Donate
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

