"use client";

import { Download } from "@/components/ui/icons";

/** Print / download controls for the résumé (hidden when printing). */
export function ResumeActions({ pdfPath }: { pdfPath: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={pdfPath} download className="btn btn-primary btn-sm">
        <Download className="text-[1.05em]" />
        Download PDF
      </a>
      <button type="button" onClick={() => window.print()} className="btn btn-ghost btn-sm">
        Print
      </button>
    </div>
  );
}
