export function PosterPrintStyles({ layout = "portrait" }: { layout?: "portrait" | "landscape" }) {
  return (
    <style>{`
    @page { size: letter ${layout}; margin: 0.35in; }
    @media print {
      body {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        background-color: var(--color-mfqc-card) !important;
      }
    }
  `}</style>
  );
}
