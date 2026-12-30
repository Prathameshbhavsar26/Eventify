import React from 'react';

interface QrCodeGraphicProps {
  seed: string;
  size?: number;
}

export const QrCodeGraphic: React.FC<QrCodeGraphicProps> = ({ seed, size = 96 }) => {
  const grid = 9;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells: boolean[][] = [];
  for (let r = 0; r < grid; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < grid; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= grid - 3) || (r >= grid - 3 && c < 3);
      if (isCorner) {
        const localR = r < 3 ? r : r - (grid - 3);
        const localC = c < 3 ? c : c - (grid - 3);
        const border = localR === 0 || localR === 2 || localC === 0 || localC === 2;
        const center = localR === 1 && localC === 1;
        row.push(border || center);
      } else {
        const bit = ((hash >>> ((r * grid + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        row.push(bit === 1);
      }
    }
    cells.push(row);
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      className="bg-white p-1.5 rounded-xl border border-outline-variant/40 shrink-0"
      aria-label="Dynamic QR Pass"
    >
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 0.08}
              y={r + 0.08}
              width={0.84}
              height={0.84}
              rx={0.14}
              fill="#1a1b20"
            />
          ) : null
        )
      )}
    </svg>
  );
};
