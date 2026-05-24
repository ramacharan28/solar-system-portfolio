import React, { useEffect, useRef } from 'react';

interface BackgroundLayersProps {
  mouseX: number;
  mouseY: number;
}

export function BackgroundLayers({ mouseX, mouseY }: BackgroundLayersProps) {
  const particlesCanvasRef = useRef<HTMLCanvasElement>(null);
  const pathwaysCanvasRef = useRef<HTMLCanvasElement>(null);

  // Parallax offsets
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (mouseX - cx) / cx;
  const dy = (mouseY - cy) / cy;

  const layer1X = dx * -2;
  const layer1Y = dy * -2;
  
  const layer2X = dx * 4;
  const layer2Y = dy * 4;
  
  const layer3X = dx * 6;
  const layer3Y = dy * 6;

  // Floating particles
  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number, y: number, r: number, speed: number, color: string, opacity: number }[] = [];
    const colors = ['#00d4ff', '#00f5ff', '#ffffff'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 1,
        speed: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.3
      });
    }

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Neural pathways
  useEffect(() => {
    const canvas = pathwaysCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const nodes: { x: number, y: number, vx: number, vy: number }[] = [];
    for (let i = 0; i < 15; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      });
    }

    let animationId: number;
    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Move nodes
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 300) {
            const opacity = 0.1 + (Math.sin(time + dist * 0.01) * 0.5 + 0.5) * 0.3 * (1 - dist / 300);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            
            // Bezier curve
            const midX = (nodes[i].x + nodes[j].x) / 2;
            const midY = (nodes[i].y + nodes[j].y) / 2;
            const cpX = midX + Math.sin(time) * 50;
            const cpY = midY + Math.cos(time) * 50;

            ctx.quadraticCurveTo(cpX, cpY, nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#00d4ff';
        ctx.globalAlpha = 0.5;
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* LAYER 4: Fog/Bloom */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-linear"
        style={{
          background: `
            radial-gradient(circle at center, rgba(0, 10, 30, 0.8) 0%, rgba(0, 5, 15, 1) 100%),
            radial-gradient(circle at center, rgba(0, 212, 255, 0.05) 0%, transparent 60%)
          `
        }}
      />

      {/* LAYER 1: Holographic Grid */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-linear"
        style={{ transform: `translate(${layer1X}px, ${layer1Y}px)` }}
      >
        <div className="hologram-grid opacity-30" />
        <div className="hologram-grid opacity-10" style={{ transform: 'perspective(500px) rotateX(75deg) scale(2) translateY(50px)' }} />
      </div>

      {/* LAYER 2: Floating Particles */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-linear"
        style={{ transform: `translate(${layer2X}px, ${layer2Y}px)` }}
      >
        <canvas ref={particlesCanvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* LAYER 3: Neural Pathways */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-linear"
        style={{ transform: `translate(${layer3X}px, ${layer3Y}px)` }}
      >
        <canvas ref={pathwaysCanvasRef} className="absolute inset-0 w-full h-full" />
      </div>
    </div>
  );
}
