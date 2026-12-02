// Deterministic bar pattern derived from a string. Structural ornament for the
// credential cards; hidden from assistive tech, the value is printed beside it.
export default function Barcode({
  value,
  height = 40,
  className = '',
  color = 'currentColor',
}: {
  value: string;
  height?: number;
  className?: string;
  color?: string;
}) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  const unit = 1.6;
  const push = (w: number, gap: number) => {
    bars.push({ x, w: w * unit });
    x += (w + gap) * unit;
  };
  push(1, 1);
  push(1, 1);
  for (const ch of value) {
    const c = ch.charCodeAt(0);
    push((c % 3) + 1, ((c >> 2) % 2) + 1);
    push(((c >> 3) % 2) + 1, ((c >> 4) % 3) + 1);
  }
  push(1, 1);
  push(2, 0);
  const width = x;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      style={{ height }}
    >
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={height} fill={color} />
      ))}
    </svg>
  );
}
