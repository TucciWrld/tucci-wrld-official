import { useEffect, useRef } from 'react';

/** Liquid glass atmosphere: flowing aurora, glass caustics, scroll + pointer parallax. */
export function LiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1;
    let scrollY = window.scrollY;
    let targetScroll = scrollY;
    let mx = 0.5, my = 0.35, tmx = 0.5, tmy = 0.35;

    const blobs = [
      { x: 0.16, y: 0.20, r: 0.42, c: [245, 158, 11], a: 0.30, sx: 0.00013, sy: 0.00009, ph: 0 },
      { x: 0.82, y: 0.22, r: 0.38, c: [56, 189, 248], a: 0.26, sx: -0.00011, sy: 0.00013, ph: 1.7 },
      { x: 0.62, y: 0.72, r: 0.46, c: [255, 94, 26], a: 0.24, sx: 0.00009, sy: -0.00010, ph: 3.1 },
      { x: 0.30, y: 0.82, r: 0.34, c: [168, 85, 247], a: 0.18, sx: -0.00008, sy: -0.00007, ph: 4.4 },
      { x: 0.50, y: 0.50, r: 0.50, c: [255, 255, 255], a: 0.06, sx: 0.00005, sy: 0.00006, ph: 5.6 },
    ];

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => { targetScroll = window.scrollY || 0; };
    const onMove = (e: PointerEvent) => { tmx = e.clientX / window.innerWidth; tmy = e.clientY / window.innerHeight; };

    let t = 0;
    const draw = () => {
      t += 1;
      scrollY += (targetScroll - scrollY) * 0.07;
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      const sc = scrollY * 0.0004;

      ctx.clearRect(0, 0, w, h);
      const base = ctx.createLinearGradient(0, 0, w, h);
      base.addColorStop(0, '#04040a');
      base.addColorStop(0.5, '#06070f');
      base.addColorStop(1, '#040409');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // pointer aurora
      const pg = ctx.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, Math.max(w, h) * 0.45);
      pg.addColorStop(0, 'rgba(245,158,11,0.07)');
      pg.addColorStop(0.5, 'rgba(56,189,248,0.03)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.fillRect(0, 0, w, h);

      // flowing blobs (screen blend)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const b of blobs) {
        if (!reduce) {
          b.ph += 0.0022;
          b.x += b.sx + Math.sin(b.ph) * 0.00008;
          b.y += b.sy + Math.cos(b.ph * 0.85) * 0.00008;
          if (b.x < -0.25) b.x = 1.25; if (b.x > 1.25) b.x = -0.25;
          if (b.y < -0.25) b.y = 1.25; if (b.y > 1.25) b.y = -0.25;
        }
        const px = b.x * w + Math.sin(t * 0.004 + b.ph) * 50 + (mx - 0.5) * 40;
        const py = b.y * h + Math.cos(t * 0.0035 + b.ph) * 40 - scrollY * (0.05 + sc) + (my - 0.5) * 30;
        const rad = b.r * Math.min(w, h) * (1 + Math.sin(t * 0.005 + b.ph) * 0.08);
        const g = ctx.createRadialGradient(px, py, 0, px, py, Math.max(80, rad));
        g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${b.a})`);
        g.addColorStop(0.45, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${b.a * 0.28})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      }
      ctx.restore();

      // glass caustic lines
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const yy = ((t * (0.12 + i * 0.03) - scrollY * (0.10 + i * 0.02)) % (h + 240)) - 120;
        const g = ctx.createLinearGradient(0, yy - 60, 0, yy + 60);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, i % 2 ? 'rgba(56,189,248,0.05)' : 'rgba(245,158,11,0.045)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, yy);
        for (let x = 0; x <= w; x += 40) {
          ctx.lineTo(x, yy + Math.sin(x * 0.006 + t * 0.01 + i) * 14);
        }
        ctx.stroke();
      }
      ctx.restore();

      // fine grid
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.02)';
      ctx.lineWidth = 1;
      const off = (scrollY * 0.15) % 90;
      for (let x = 0; x < w; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = -90 + off; y < h; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      ctx.restore();

      // vignette
      const v = ctx.createRadialGradient(w * 0.5, h * 0.4, h * 0.15, w * 0.5, h * 0.5, h * 1.0);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, 'rgba(0,0,0,0.66)');
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);

      rafRef.current = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div className="absolute -left-32 top-10 h-[30rem] w-[30rem] rounded-full bg-amber-500/10 blur-3xl animate-float-slow" />
        <div className="absolute -right-24 top-1/3 h-[32rem] w-[32rem] rounded-full bg-cyan-400/10 blur-3xl animate-pulse-ring" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/8 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
        />
      </div>
      <MouseGlow />
    </>
  );
}

function MouseGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return <div className="mouse-glow" aria-hidden="true" />;
}
