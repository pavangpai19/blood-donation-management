import { useRef, useEffect } from 'react';

/**
 * Animated ECG-style canvas — extracted from Dashboard.
 */
export default function EcgCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    let frame = 0;

    const ecg = (t) => {
      const c = t % 120;
      if (c < 40) return Math.sin(c * 0.08) * 4;
      if (c < 50) return Math.sin((c - 40) * 0.3) * 20;
      if (c < 55) return -30;
      if (c < 65) return Math.sin((c - 55) * 0.3) * 28;
      if (c < 80) return Math.sin((c - 65) * 0.15) * 8;
      return Math.sin(c * 0.05) * 2;
    };

    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, w, h);

    const draw = () => {
      ctx.fillStyle = 'rgba(10,10,15,0.04)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#DC2626';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const px = (frame + i) % w;
        const py = h / 2 - ecg(frame + i);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      frame = (frame + 0.8) % w;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-bold">System Vitals — Live ECG</span>
        <span className="text-[11px] font-semibold py-0.5 px-2.5 rounded-full" style={{ color: 'var(--color-accent-green)', background: 'rgba(16,185,129,0.13)' }}>LIVE</span>
      </div>
      <canvas ref={canvasRef} width={700} height={100} className="w-full rounded-lg block" />
      <div className="flex gap-5 mt-2">
        <span className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Donors Online: 234</span>
        <span className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Active Requests: 17</span>
        <span className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Units Today: 89</span>
      </div>
    </div>
  );
}
