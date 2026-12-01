import { useEffect, useRef } from 'react';

export default function BirdsCanvas({
  className = '',
  birdCount = 20,
  maxSpeed = 3,
  cohesion = 1.2,
  birdColor = 'rgb(36, 0, 0)',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let isIntersecting = false;
    let w = canvas.clientWidth || 430;
    let h = canvas.clientHeight || 500;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(200, canvas.clientWidth || rect.width || 430);
      h = Math.max(200, canvas.clientHeight || rect.height || 500);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize);

    const birds = Array.from({ length: birdCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.75 + h * 0.05,
      vx: (Math.random() - 0.5) * maxSpeed * 1.4,
      vy: (Math.random() - 0.5) * maxSpeed * 0.8,
      size: 5.5 + (i % 4) * 1.6,
      phase: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: w * 0.5, y: h * 0.35, active: false };
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * w;
      pointer.y = ((e.clientY - rect.top) / rect.height) * h;
      pointer.active =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let lastTime = performance.now();

    const draw = (time) => {
      if (!isIntersecting) return;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      const elapsed = time * 0.001;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = birdColor;
      ctx.lineCap = 'round';

      const neighborRadiusSq = 90 * 90;
      const sepRadiusSq = 28 * 28;

      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        let cohX = 0;
        let cohY = 0;
        let aliX = 0;
        let aliY = 0;
        let sepX = 0;
        let sepY = 0;
        let count = 0;

        for (let j = 0; j < birds.length; j++) {
          if (i === j) continue;
          const o = birds[j];
          const dx = o.x - b.x;
          const dy = o.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < neighborRadiusSq && dSq > 0) {
            cohX += o.x;
            cohY += o.y;
            aliX += o.vx;
            aliY += o.vy;
            count++;
            if (dSq < sepRadiusSq) {
              const inv = 1 / Math.sqrt(dSq);
              sepX -= dx * inv;
              sepY -= dy * inv;
            }
          }
        }

        let ax = 0;
        let ay = 0;
        if (count > 0) {
          ax += ((cohX / count - b.x) * 0.015) * cohesion;
          ay += ((cohY / count - b.y) * 0.015) * cohesion;
          ax += (aliX / count - b.vx) * 0.08;
          ay += (aliY / count - b.vy) * 0.08;
          ax += sepX * 1.4;
          ay += sepY * 1.4;
        }

        if (pointer.active) {
          const pdx = pointer.x - b.x;
          const pdy = pointer.y - b.y;
          const pLen = Math.hypot(pdx, pdy);
          if (pLen > 1) {
            ax += (pdx / pLen) * cohesion * 0.65;
            ay += (pdy / pLen) * cohesion * 0.65;
          }
        }

        // Gentle bounds steering
        const padX = w * 0.08;
        const padY = h * 0.1;
        if (b.x < padX) ax += 1.6;
        if (b.x > w - padX) ax -= 1.6;
        if (b.y < padY) ay += 1.6;
        if (b.y > h * 0.85) ay -= 1.6;

        b.vx += ax * dt * 4.5;
        b.vy += ay * dt * 4.5;

        const speed = Math.hypot(b.vx, b.vy);
        if (speed > maxSpeed) {
          b.vx = (b.vx / speed) * maxSpeed;
          b.vy = (b.vy / speed) * maxSpeed;
        } else if (speed < 0.7) {
          b.vx += 0.3;
        }

        b.x += b.vx * dt * 36;
        b.y += b.vy * dt * 36;

        const flap = Math.sin(elapsed * Math.max(1.5, speed) * 4 + b.phase);
        const wingY = flap * b.size * 0.6;
        const tilt = Math.atan2(b.vy, b.vx) * 0.25;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(tilt);
        ctx.lineWidth = Math.max(1.1, b.size * 0.15);
        ctx.beginPath();
        ctx.moveTo(-b.size, -wingY);
        ctx.quadraticCurveTo(-b.size * 0.42, -b.size * 0.35, 0, 0);
        ctx.quadraticCurveTo(b.size * 0.42, -b.size * 0.35, b.size, -wingY);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    const obs =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              const was = isIntersecting;
              isIntersecting = entry.isIntersecting;
              if (isIntersecting && !was) {
                lastTime = performance.now();
                animId = requestAnimationFrame(draw);
              } else if (!isIntersecting && was) {
                cancelAnimationFrame(animId);
              }
            },
            { threshold: 0.05 }
          )
        : null;

    if (obs) {
      obs.observe(canvas);
    } else {
      isIntersecting = true;
      animId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(animId);
      obs?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [birdColor, birdCount, cohesion, maxSpeed]);

  return (
    <div className={`w-full h-full min-w-[200px] min-h-[200px] overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
    </div>
  );
}
