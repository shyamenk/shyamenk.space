"use client";

export function PrintButton({ label = "Save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="ember-btn rounded-full bg-void px-6 py-2.5 text-sm print:hidden">
      {label}
    </button>
  );
}
