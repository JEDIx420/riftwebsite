// Anchors are in the coordinates of the 1962 × 801 dusk illustration. Keep
// the lights on the same hills even when the mobile layout crops the valley.
export function duskView(section: Element, width: number, height: number) {
  const style = getComputedStyle(section);
  const position = parseFloat(style.backgroundPositionX) / 100;
  const scale =
    style.backgroundSize === "cover"
      ? Math.max(width / 1962, height / 801)
      : ((parseFloat(style.backgroundSize.split(" ")[1]) / 100) * height) / 801;
  const left = (width - 1962 * scale) * position;
  const lights = windows.filter(({ x }) => x * scale + left > -8 && x * scale + left < width + 8);
  return { scale, left, top: height - 801 * scale, lights };
}

// Small settlements follow the ridges, the town and the river.
const villages = [
  [164, 640, 6],
  [258, 622, 4],
  [368, 627, 8],
  [482, 656, 6],
  [586, 652, 8],
  [666, 658, 10],
  [724, 650, 15],
  [779, 653, 11],
  [825, 666, 6],
  [856, 708, 6],
  [895, 644, 4],
  [977, 679, 9],
  [1064, 622, 6],
  [1136, 611, 4],
  [1218, 660, 7],
  [1314, 634, 4],
  [1376, 605, 6],
  [1518, 563, 5],
  [1602, 549, 4],
  [1745, 513, 6],
];

const windows = villages.flatMap(([x, y, count], group) =>
  Array.from({ length: count }, (_, j) => {
    const phase = group * 11.3 + j * 2.4;
    const dx = (j - count / 2) * (7.5 + 3 * Math.cos(group)) + Math.sin(phase) * 5.6;
    return {
      x: x + dx,
      y: y + Math.cos(phase * 1.7) * 2.8 + dx * Math.sin(group) * 0.14,
      phase,
      size: 0.68 + 0.42 * Math.cos(phase * 0.8),
    };
  }),
);

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, radius);
  halo.addColorStop(0, color);
  halo.addColorStop(0.24, color + "77");
  halo.addColorStop(1, color + "00");
  ctx.fillStyle = halo;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function evening(ctx: CanvasRenderingContext2D, view: ReturnType<typeof duskView>, time: number) {
  const { scale, left, top, lights } = view;
  const { sin, cos } = Math;
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = "lighter";
  for (const light of lights) {
    const { x, y, phase, size } = light;
    const pulse = 0.5 + 0.5 * sin(phase + time * (1.2 + size)) * cos(0.77 * time + phase * 0.3);
    ctx.globalAlpha = (0.12 + 0.52 * pulse) * size;
    glow(ctx, x, y, 2 + size * 3.5, "#ff8e32");
    ctx.globalAlpha = 0.25 + 0.62 * pulse;
    ctx.fillStyle = "#fff0b2";
    ctx.beginPath();
    ctx.arc(x, y, size * 0.72 + 0.22, 0, 2 * Math.PI);
    ctx.fill();
  }

  // A warm glow from the tent anchors the much smaller moving lights.
  ctx.globalAlpha = 0.17 + 0.04 * sin(2.3 * time) + 0.025 * sin(4.2 * time);
  glow(ctx, 1637, 632, 63, "#ffad38");

  for (let i = 0; i < 32; i++) {
    const phase = i * 2.39996;
    const depth = 0.5 + 0.5 * sin(i * 8.1);
    const t = time * (0.38 + depth * 0.27);
    const x = 1050 + ((i * 197) % 893) + 24 * sin(phase + t) + 6 * sin(phase + 2.8 * t);
    const y =
      780 - (x - 1050) * 0.22 + sin(i * 19.8) * 60 + 19 * cos(t * 1.4 + phase) + 4 * sin(3.1 * t);
    // Offset slow pulses so nearby fireflies never blink in unison.
    const shine = (0.5 + 0.5 * sin(phase + time * (1.05 + depth * 0.88))) ** 3;
    if (shine < 0.014) continue;
    const radius = (1.05 + depth * 1.32) / Math.sqrt(scale);
    ctx.globalAlpha = shine * 0.65;
    glow(ctx, x, y, radius * 6.7, "#ffce42");
    ctx.globalAlpha = shine;
    ctx.fillStyle = "#fffab4";
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
