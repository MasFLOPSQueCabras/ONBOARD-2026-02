export function PrintPosterButton({ className }: { className: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`min-h-11 ${className}`}>
      Imprimir Cartel
    </button>
  );
}
