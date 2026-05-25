import { useEffect, useRef } from 'react';

interface SpaceBackdropProps {
  mouseX: number;
  mouseY: number;
}

export function SpaceBackdrop({ mouseX, mouseY }: SpaceBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;

    // Drifting cosmic dust/particles for spatial depth
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.1 + Math.random() * 0.9, // depth multiplier
      size: 0.4 + Math.random() * 1.2,
      twinkle: Math.random() * Math.PI * 2,
      colorSpeed: 0.02 + Math.random() * 0.03,
    }));

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      
      // Parallax shifts based on mouse position
      const px = mouseX * 18;
      const py = mouseY * 12;

      for (const p of particles) {
        const depth = p.z;
        // Seamless wraparound coordinate computation
        const x = ((p.x * w + px * depth + t * 0.004 * depth) % w + w) % w;
        const y = ((p.y * h + py * depth + t * 0.002 * depth) % h + h) % h;
        
        // Twinkling light glow
        const alpha = 0.15 + Math.sin(t * 0.001 * p.colorSpeed + p.twinkle) * 0.12;
        const r = p.size * depth * 1.5;
        
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        
        // Drifting soft gas particles in shades of cyan, teal and white
        const col = p.z > 0.65 ? 'rgba(0, 212, 255,' : p.z > 0.4 ? 'rgba(0, 255, 204,' : 'rgba(230, 245, 255,';
        ctx.fillStyle = `${col} ${alpha * depth})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Deep dark cinematic space background gradients */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 15% 20%, rgba(10,32,95,0.25) 0%, transparent 70%),
            radial-gradient(ellipse 55% 45% at 85% 15%, rgba(65,22,110,0.22) 0%, transparent 65%),
            radial-gradient(ellipse 40% 45% at 90% 60%, rgba(110,40,15,0.15) 0%, transparent 60%),
            radial-gradient(ellipse 100% 100% at 50% 50%, #000002 0%, #000000 100%)
          `,
          transform: `translate(${mouseX * 8}px, ${mouseY * 6}px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      />

      {/* Volumetric background nebula aura */}
      <div
        className="fixed z-0 pointer-events-none"
        style={{
          top: '-10%',
          right: '-5%',
          width: '35%',
          height: '35%',
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(100,50,180,0.14) 0%, rgba(45,20,100,0.05) 50%, transparent 75%)',
          borderRadius: '50%',
          filter: 'blur(3px)',
          transform: `translate(${mouseX * -12}px, ${mouseY * -8}px) rotate(-15deg)`,
        }}
      />

      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[1] pointer-events-none opacity-60"
        aria-hidden
      />
    </>
  );
}
