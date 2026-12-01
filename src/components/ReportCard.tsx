// Report row — thumbnail, title, year, file size and download link.

import { Download, FileText } from "lucide-react";
import type { Report } from "@/content/reports";

export default function ReportCard({ report }: { report: Report }) {
  return (
    <a
      href="#"
      className="group flex items-center gap-4 border border-line bg-white rounded-xl p-4 hover:border-brand transition"
    >
      <div className="h-12 w-12 rounded-lg bg-warm flex items-center justify-center text-brand shrink-0">
        <FileText className="h-5 w-5" aria-hidden />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-ink truncate">{report.title}</div>
        <div className="text-xs text-mute mt-0.5">
          {report.kind} · {report.year} · PDF · {report.size}
        </div>
      </div>
      <Download className="h-5 w-5 text-mute group-hover:text-brand shrink-0" aria-label={`Download ${report.title}`} />
    </a>
  );
}
