import { useEffect, useRef } from 'react';

export default function WavingFlagCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const render = (time) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const t = time * 0.004;
      const slices = 24;
      const flagLeft = 8;
      const flagWidth = w - 16;

      ctx.beginPath();
      ctx.moveTo(flagLeft, 12);

      for (let i = 0; i <= slices; i++) {
        const p = i / slices;
        const x = flagLeft + p * flagWidth;
        const wave = Math.sin(t - p * 4.5) * (p * 5.5);
        const taper = p * 12;
        ctx.lineTo(x, 12 + taper + wave);
      }

      // Pennant notch
      ctx.lineTo(flagLeft + flagWidth * 0.72, h * 0.5 + Math.sin(t - 3) * 4);

      for (let i = slices; i >= 0; i--) {
        const p = i / slices;
        const x = flagLeft + p * flagWidth;
        const wave = Math.sin(t - p * 4.5) * (p * 5.5);
        const taper = p * 10;
        ctx.lineTo(x, h - 12 - taper + wave);
      }

      ctx.closePath();
      const grad = ctx.createLinearGradient(flagLeft, 0, flagLeft + flagWidth, h);
      grad.addColorStop(0, '#f97316');
      grad.addColorStop(0.6, '#ea580c');
      grad.addColorStop(1, '#c2410c');
      ctx.fillStyle = grad;
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className={`relative w-full aspect-[3/2] overflow-hidden ${className}`}>
      <canvas ref={canvasRef} width={120} height={80} className="block w-full h-full touch-pan-y" />
    </div>
  );
}
