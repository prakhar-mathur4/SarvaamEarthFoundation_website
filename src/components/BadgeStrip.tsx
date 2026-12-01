// Horizontal strip of trust/certification badges.

import { ShieldCheck, Award, FileCheck, Building2, Leaf } from "lucide-react";

const badges = [
  { label: "80G Certified", icon: FileCheck },
  { label: "FCRA Registered", icon: ShieldCheck },
  { label: "CSR-1 Ready", icon: Building2 },
  { label: "Guidestar Platinum", icon: Award },
  { label: "SDG Aligned", icon: Leaf },
];

export default function BadgeStrip() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {badges.map((b) => (
        <div
          key={b.label}
          className="flex items-center gap-3 px-4 py-4 rounded-xl border border-line bg-white"
        >
          <b.icon className="h-5 w-5 text-accent shrink-0" aria-hidden />
          <span className="text-sm font-medium">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
