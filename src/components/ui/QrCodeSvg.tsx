/**
 * Crisp inline SVG visual verification matrix for certificates (zero external API dependency).
 * Generates a deterministic QR-styled credential fingerprint grid from the verification code.
 */
export function QrCodeSvg({ value, size = 84 }: { value: string; size?: number }) {
  const grid = 15;
  const cells: Array<{ x: number; y: number }> = [];

  let seed = 0;
  for (let i = 0; i < value.length; i++) {
    seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
  }

  const isFinder = (x: number, y: number) =>
    (x < 4 && y < 4) || (x >= grid - 4 && y < 4) || (x < 4 && y >= grid - 4);

  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      if (isFinder(x, y)) {
        const lx = x >= grid - 4 ? x - (grid - 4) : x;
        const ly = y >= grid - 4 ? y - (grid - 4) : y;
        if (lx === 0 || lx === 3 || ly === 0 || ly === 3 || (lx === 1 && ly === 1) || (lx === 2 && ly === 2)) {
          cells.push({ x, y });
        }
      } else {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        if ((seed & 7) > 3) cells.push({ x, y });
      }
    }
  }

  const cell = size / grid;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Verification code matrix for ${value}`}
      className="rounded-lg bg-white p-1"
    >
      {cells.map((c, idx) => (
        <rect
          key={idx}
          x={c.x * cell}
          y={c.y * cell}
          width={cell}
          height={cell}
          fill="#07111F"
        />
      ))}
    </svg>
  );
}
