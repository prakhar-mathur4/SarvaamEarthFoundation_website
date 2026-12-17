// Interactive India map. Active states (those with a programme presence) are
// filled in brand green and clickable; other states/UTs are shown as a muted
// backdrop. Hover a state to see its flagship; click to open a detail popup.

"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { X, Building2, MapPin, CalendarDays } from "lucide-react";
import { INDIA_PATHS, INDIA_VIEWBOX } from "@/content/indiaPaths";
import { statesBySvgId, type StatePresence } from "@/content/states";
import { cn } from "@/lib/cn";

// State detail popups are off for now. Set to true to make states clickable again.
const POPUPS_ENABLED = false;

export default function IndiaMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<StatePresence | null>(null);
  const hoveredState = hovered ? statesBySvgId[hovered] : null;

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected, close]);

  return (
    <>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <div className="relative">
          <svg
            viewBox={INDIA_VIEWBOX}
            role="img"
            aria-label="Map of India showing Sarvaam Earth Foundation's state presence"
            className="w-full h-auto"
          >
            {INDIA_PATHS.map((p) => {
              const state = statesBySvgId[p.id];
              const isActive = Boolean(state);
              return (
                <path
                  key={p.id}
                  d={p.d}
                  onMouseEnter={() => isActive && setHovered(p.id)}
                  onMouseLeave={() => isActive && setHovered(null)}
                  onFocus={() => isActive && setHovered(p.id)}
                  onBlur={() => isActive && setHovered(null)}
                  onClick={() => POPUPS_ENABLED && state && setSelected(state)}
                  tabIndex={isActive && POPUPS_ENABLED ? 0 : -1}
                  role={isActive && POPUPS_ENABLED ? "button" : undefined}
                  aria-label={isActive ? `${p.name} — ${state!.flagship}` : p.name}
                  className={cn(
                    "transition-colors duration-150 outline-none",
                    isActive
                      ? cn("fill-brand/80 hover:fill-brand focus-visible:fill-brand stroke-ink/70", POPUPS_ENABLED && "cursor-pointer")
                      : "fill-line stroke-ink/50 pointer-events-none"
                  )}
                  style={{ strokeWidth: 1.1, vectorEffect: "non-scaling-stroke" }}
                />
              );
            })}
          </svg>
          {hoveredState && (
            <div className="pointer-events-none absolute left-4 top-4 bg-ink/90 text-ivory text-xs rounded-md px-3 py-2 shadow-sm">
              <div className="font-display text-sm">{hoveredState.name}</div>
              <div className="mt-0.5 text-ivory/70">
                {hoveredState.flagship} · since {hoveredState.since}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="eyebrow mb-3 text-brand">Our state presence</div>
          <h3 className="font-display text-2xl md:text-3xl leading-tight">
            {POPUPS_ENABLED ? "Click a state to see its programmes and impact" : "States where we work"}
          </h3>
          <p className="mt-3 text-mute text-sm">
            Highlighted states are where Sarvaam runs active field programmes today.
            Greyed regions are where we are exploring partnerships for the next phase.
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {Object.values(statesBySvgId).map((s) => (
              <li key={s.slug}>
                <button
                  type="button"
                  onMouseEnter={() => setHovered(s.svgId)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => POPUPS_ENABLED && setSelected(s)}
                  tabIndex={POPUPS_ENABLED ? 0 : -1}
                  className={cn(
                    "inline-flex items-center gap-2 text-ink/80 hover:text-brand transition-colors",
                    !POPUPS_ENABLED && "cursor-default"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      hovered === s.svgId ? "bg-brand" : "bg-brand/60"
                    )}
                  />
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {POPUPS_ENABLED && selected && <StateDialog state={selected} onClose={close} />}
    </>
  );
}

function StateDialog({ state, onClose }: { state: StatePresence; onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${state.name} programme details`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeInUp"
    >
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-ivory rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-ink/5 text-ink/70"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-8">
          <div className="eyebrow text-brand">{state.flagship}</div>
          <h3 className="mt-2 font-display text-3xl leading-tight">{state.name}</h3>
          <p className="mt-4 text-ink/80 leading-relaxed">{state.summary}</p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <Fact icon={<MapPin className="h-4 w-4" aria-hidden />} label="Districts" value={state.districts.toString()} />
            <Fact icon={<Building2 className="h-4 w-4" aria-hidden />} label="Flagship" value={state.flagship} />
            <Fact icon={<CalendarDays className="h-4 w-4" aria-hidden />} label="Since" value={state.since.toString()} />
          </dl>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/get-involved/corporate" className="btn-primary flex-1 justify-center">
              Partner with us
            </Link>
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-line rounded-xl bg-white p-3">
      <div className="flex items-center gap-1.5 text-brand">
        {icon}
        <span className="text-[10px] uppercase tracking-widest text-mute">{label}</span>
      </div>
      <div className="mt-1.5 font-display text-base leading-tight">{value}</div>
    </div>
  );
}
