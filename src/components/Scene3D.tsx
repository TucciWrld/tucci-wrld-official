import { useRef } from 'react';

export function Tilt({
  children,
  className = '',
  strength = 10,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${px * strength}deg`);
    el.style.setProperty('--rx', `${-py * strength}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt-3d ${className}`}>
      {children}
    </div>
  );
}

/** CSS-3D glass vinyl scene (no external assets). */
export function Vinyl3D({ size = 300, className = '' }: { size?: number; className?: string }) {
  return (
    <div className={`scene-3d relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-white/10 refraction-ring" style={{ transform: 'rotateX(68deg) scale(1.05)' }} />
      <div className="vinyl-3d absolute inset-0">
        <div className="vinyl-disc absolute inset-0">
          <div className="vinyl-label absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <span className="font-display text-[10px] font-800 tracking-[0.18em] text-black/70">NFR</span>
          </div>
          <div className="absolute inset-[6%] rounded-full border border-white/10" />
          <div className="absolute inset-[18%] rounded-full border border-white/5" />
          <div className="absolute inset-[30%] rounded-full border border-white/5" />
        </div>
      </div>
      <div className="orb absolute -right-4 -top-4 h-14 w-14" />
      <div className="orb absolute -bottom-2 -left-6 h-9 w-9" style={{ animationDelay: '1.6s' }} />
      <div className="absolute inset-0 rounded-full bg-amber-400/10 blur-3xl -z-10 scale-125" />
    </div>
  );
}

/** CSS-3D glass cube */
export function GlassCube({ size = 190, className = '' }: { size?: number; className?: string }) {
  const half = size / 2;
  const faces = [
    { t: `rotateY(0deg) translateZ(${half}px)` },
    { t: `rotateY(90deg) translateZ(${half}px)` },
    { t: `rotateY(180deg) translateZ(${half}px)` },
    { t: `rotateY(-90deg) translateZ(${half}px)` },
    { t: `rotateX(90deg) translateZ(${half}px)` },
    { t: `rotateX(-90deg) translateZ(${half}px)` },
  ];
  return (
    <div className={`scene-3d relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <div className="absolute inset-0 m-auto glass-cube" style={{ width: size, height: size }}>
        {faces.map((f, i) => (
          <div key={i} className="cube-face" style={{ transform: f.t }} />
        ))}
      </div>
      <div className="absolute inset-0 rounded-full bg-cyan-400/12 blur-3xl scale-125 -z-10" />
      <div className="orb absolute -right-5 -bottom-3 h-12 w-12" style={{ animationDelay: '0.8s' }} />
    </div>
  );
}

/** Pure CSS liquid-glass orb */
export function GlassOrb({ size = 160, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`orb ${className}`}
      style={{ width: size, height: size, position: 'relative', animationDuration: '7s' }}
      aria-hidden="true"
    />
  );
}
