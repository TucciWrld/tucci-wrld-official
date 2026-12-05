import { useEffect, useRef } from 'react';

/**
 * Dynamic moving + scroll-reactive background.
 * - drifting neon orbs (amber/cyan/flame)
 * - subtle star particles
 * - parallax shifts on scroll
 * - respects prefers-reduced-motion
 */
export function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollY = window.scrollY || 0;
    let targetScrollY = scrollY;

    const orbs = [
      { x: 0.18, y: 0.22, r: 420, color: 'rgba(245,158,11,0.22)', vx: 0.00018, vy: 0.00012, phase: 0 },
      { x: 0.78, y: 0.18, r: 360, color: 'rgba(56,189,248,0.18)', vx: -0.00014, vy: 0.00016, phase: 1.2 },
      { x: 0.62, y: 0.72, r: 460, color: 'rgba(255,94,26,0.16)', vx: 0.0001, vy: -0.0001, phase: 2.1 },
      { x: 0.28, y: 0.78, r: 300, color: 'rgba(251,191,36,0.12)', vx: -0.00012, vy: -0.00008, phase: 0.6 },
    ];

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.2,
      a: Math.random() * 0.5 + 0.15,
      tw: Math.random() * Math.PI * 2,
      sp: 0.003 + Math.random() * 0.008,
    }));

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      targetScrollY = window.scrollY || 0;
    };

    let t = 0;
    const draw = () => {
      t += 1;
      scrollY += (targetScrollY - scrollY) * 0.08;
      const scrollFactor = scrollY * 0.00035;
      const vel = (targetScrollY - scrollY) * 0.015;

      ctx.clearRect(0, 0, w, h);

      // base gradient
      const bg = ctx.createLinearGradient(0, 0, w * 0.6, h);
      bg.addColorStop(0, '#050508');
      bg.addColorStop(0.5, '#0a0b12');
      bg.addColorStop(1, '#07080d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // grid (subtle, scroll-reactive)
      const gridOffset = (scrollY * 0.12) % 80;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.025)';
      ctx.lineWidth = 1;
      for (let x = -80; x < w + 80; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x + gridOffset * 0.2, 0);
        ctx.lineTo(x + gridOffset * 0.2, h);
        ctx.stroke();
      }
      for (let y = -80 + (gridOffset % 80); y < h + 80; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      // moving orbs
      for (const orb of orbs) {
        if (!reduce) {
          orb.phase += 0.0025;
          orb.x += orb.vx + Math.sin(orb.phase) * 0.00012;
          orb.y += orb.vy + Math.cos(orb.phase * 0.9) * 0.00012;
          if (orb.x < -0.2) orb.x = 1.2;
          if (orb.x > 1.2) orb.x = -0.2;
          if (orb.y < -0.2) orb.y = 1.2;
          if (orb.y > 1.2) orb.y = -0.2;
        }
        const ox = orb.x * w + Math.sin(t * 0.004 + orb.phase) * 40;
        const oy = orb.y * h + Math.cos(t * 0.003 + orb.phase) * 30 - scrollY * (0.03 + orb.r * 0.00003);
        const r = orb.r + Math.sin(t * 0.006 + orb.phase) * 18 + vel * 8;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(120, r));
        g.addColorStop(0, orb.color);
        g.addColorStop(0.45, orb.color.replace(/[\d.]+\)$/, '0.06)'));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(ox - r, oy - r, r * 2, r * 2);
      }

      // stars
      ctx.save();
      for (const s of stars) {
        const twinkle = 0.55 + Math.sin(t * s.sp + s.tw) * 0.45;
        const px = s.x * w;
        const py = ((s.y * h - scrollY * (0.05 + s.r * 0.02)) % (h + 40)) + (pyWrap(scrollY, h));
        const yy = py < -20 ? py + h + 40 : py;
        ctx.fillStyle = `rgba(255, 248, 235, ${s.a * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, yy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // top vignette / noise-ish bands
      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.35, h * 0.1, w * 0.5, h * 0.5, h * 0.95);
      vignette.addColorStop(0, 'rgba(0,0,0,0)');
      vignette.addColorStop(1, 'rgba(0,0,0,0.62)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      // horizontal scan accent
      const scanY = ((t * 0.35 - scrollY * 0.25) % (h + 200)) - 100;
      const scan = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      scan.addColorStop(0, 'rgba(245,158,11,0)');
      scan.addColorStop(0.5, 'rgba(245,158,11,0.035)');
      scan.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = scan;
      ctx.fillRect(0, scanY - 60, w, 120);

      rafRef.current = window.requestAnimationFrame(draw);
    };

    function pyWrap(_scroll: number, height: number) {
      return height * 0;
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* extra CSS glow layers */}
      <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-3xl animate-pulse-ring" />
      <div className="absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-3xl animate-float-slow" />
      <div className="absolute bottom-[-8rem] left-1/4 h-[26rem] w-[26rem] rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />
    </div>
  );
}
