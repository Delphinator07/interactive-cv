import React from 'react';

export default function Sparkline({ data = [], width = 120, height = 28, stroke = 'currentColor' }) {
  if (!data || data.length === 0) return null;

  const ys = data.map(Number);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const rangeY = maxY - minY || 1;

  const stepX = width / (ys.length - 1 || 1);
  const points = ys.map((y, i) => {
    const px = i * stepX;
    const norm = (y - minY) / rangeY;
    const py = height - norm * height;
    return `${px},${py}`;
  }).join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="opacity-70"
      aria-hidden="true"
    >
      <polyline fill="none" stroke={stroke} strokeWidth="2" points={points} />
    </svg>
  );
}
