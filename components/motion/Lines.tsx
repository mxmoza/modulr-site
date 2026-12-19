/** Titre dont chaque ligne monte derrière un masque quand il entre à l'écran. */
export function Lines({ lines, delay = 0 }: { lines: readonly string[]; delay?: number }) {
  return (
    <span data-reveal="lines" className="block" style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      {lines.map((l, i) => (
        <span key={l} className="line-mask">
          <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </span>
  );
}
