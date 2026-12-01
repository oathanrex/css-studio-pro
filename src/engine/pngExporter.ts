import type { GradientState } from '../types';

function getFocalCoordinates(position: string, width: number, height: number): [number, number] {
  const pos = position.toLowerCase();
  const x = pos.includes('left') ? width * 0.15 : pos.includes('right') ? width * 0.85 : width * 0.5;
  const y = pos.includes('top') ? height * 0.15 : pos.includes('bottom') ? height * 0.85 : height * 0.5;
  return [x, y];
}

export function exportGradientToPng(state: GradientState, width = 1920, height = 1080): void {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sortedStops = [...state.stops].sort((a, b) => a.position - b.position);

  if (state.type === 'radial') {
    const [cx, cy] = getFocalCoordinates(state.radialPosition || 'center', width, height);
    const radius = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
    const radGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    for (const stop of sortedStops) {
      radGrad.addColorStop(Math.min(1, Math.max(0, stop.position / 100)), stop.color);
    }
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, width, height);
  } else if (state.type === 'conic' && typeof ctx.createConicGradient === 'function') {
    // CSS conic-gradient 0deg is 12 o'clock (-PI/2 in Canvas)
    const startAngle = ((state.angle - 90) * Math.PI) / 180;
    const conicGrad = ctx.createConicGradient(startAngle, width / 2, height / 2);
    for (const stop of sortedStops) {
      conicGrad.addColorStop(Math.min(1, Math.max(0, stop.position / 100)), stop.color);
    }
    ctx.fillStyle = conicGrad;
    ctx.fillRect(0, 0, width, height);
  } else if (state.type === 'mesh') {
    ctx.fillStyle = '#090a0f';
    ctx.fillRect(0, 0, width, height);
    const anchors: [number, number, string][] = [
      [0, 0, sortedStops[0]?.color || '#090a0f'],
      [width, 0, sortedStops[1]?.color || '#1e293b'],
      [width, height, sortedStops[2]?.color || '#334155'],
    ];
    const radius = Math.max(width, height) * 0.7;
    for (const [ax, ay, color] of anchors) {
      const g = ctx.createRadialGradient(ax, ay, 0, ax, ay, radius);
      g.addColorStop(0, color);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }
  } else {
    // CSS linear-gradient 0deg points upward (-PI/2 in Canvas coordinates)
    const angleRad = ((state.angle - 90) * Math.PI) / 180;
    const halfDiag = Math.abs(Math.cos(angleRad)) * (width / 2) + Math.abs(Math.sin(angleRad)) * (height / 2);
    const cx = width / 2;
    const cy = height / 2;
    const x1 = cx - Math.cos(angleRad) * halfDiag;
    const y1 = cy - Math.sin(angleRad) * halfDiag;
    const x2 = cx + Math.cos(angleRad) * halfDiag;
    const y2 = cy + Math.sin(angleRad) * halfDiag;

    const linGrad = ctx.createLinearGradient(x1, y1, x2, y2);
    for (const stop of sortedStops) {
      linGrad.addColorStop(Math.min(1, Math.max(0, stop.position / 100)), stop.color);
    }
    ctx.fillStyle = linGrad;
    ctx.fillRect(0, 0, width, height);
  }

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CSS-Studio-Pro-Gradient-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}
