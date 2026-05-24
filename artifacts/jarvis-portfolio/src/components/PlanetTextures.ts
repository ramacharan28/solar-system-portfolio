import * as THREE from 'three';

export type PlanetType = 'earth' | 'gas' | 'volcanic' | 'ice' | 'ringed' | 'dark';

export function createPlanetTexture(type: PlanetType): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  
  if (type === 'earth') {
    // Deep blue ocean base
    ctx.fillStyle = '#0a2a6e';
    ctx.fillRect(0, 0, 512, 256);
    // Add green/brown continent patches
    ctx.fillStyle = '#2d5a27';
    // Use irregular ellipses for continents
    [[100,80,80,50],[200,120,120,40],[320,60,100,60],[420,140,70,45],[60,180,90,35],[260,190,110,50]].forEach(([x,y,w,h]) => {
      ctx.beginPath(); ctx.ellipse(x,y,w,h,Math.random()*Math.PI,0,Math.PI*2); ctx.fill();
    });
    // Subtle cloud wisps
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(Math.random()*512,Math.random()*256,80+Math.random()*60,15+Math.random()*10,Math.random()*Math.PI,0,Math.PI*2);ctx.fill();}
    // Polar ice caps
    const topGrad = ctx.createLinearGradient(0,0,0,40);
    topGrad.addColorStop(0,'rgba(220,240,255,0.8)'); topGrad.addColorStop(1,'transparent');
    ctx.fillStyle = topGrad; ctx.fillRect(0,0,512,40);
    const botGrad = ctx.createLinearGradient(0,216,0,256);
    botGrad.addColorStop(0,'transparent'); botGrad.addColorStop(1,'rgba(220,240,255,0.8)');
    ctx.fillStyle = botGrad; ctx.fillRect(0,216,512,40);
  } else if (type === 'gas') {
    // Jupiter-like bands - orange/tan/brown
    const colors = ['#c88b3a','#d4a055','#8b5e2a','#e8b87a','#7a4a1a','#cc9944','#6b4019'];
    const bandHeights = [20,35,25,40,30,28,35,40,23];
    let y = 0;
    bandHeights.forEach((h, i) => {
      const grad = ctx.createLinearGradient(0,y,0,y+h);
      grad.addColorStop(0, colors[i % colors.length]);
      grad.addColorStop(1, colors[(i+1) % colors.length]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 512, h);
      y += h;
    });
    while(y < 256) { ctx.fillStyle = colors[Math.floor(Math.random()*colors.length)]; ctx.fillRect(0,y,512,20); y+=20; }
    // Great Red Spot
    ctx.fillStyle = 'rgba(180,60,30,0.6)';
    ctx.beginPath(); ctx.ellipse(150,130,40,25,0,0,Math.PI*2); ctx.fill();
    // Swirl effect - lighter streaks
    ctx.strokeStyle = 'rgba(255,200,100,0.3)';
    for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(0,40+i*35);ctx.bezierCurveTo(170,30+i*35,340,50+i*35,512,40+i*35);ctx.stroke();}
  } else if (type === 'volcanic') {
    // Dark rocky base
    ctx.fillStyle = '#1a0a00';
    ctx.fillRect(0,0,512,256);
    // Lava cracks - glowing orange/red
    ctx.strokeStyle = '#ff4400'; ctx.lineWidth = 2; ctx.shadowBlur = 8; ctx.shadowColor = '#ff6600';
    for(let i=0;i<20;i++){
      ctx.beginPath();
      ctx.moveTo(Math.random()*512,Math.random()*256);
      ctx.lineTo(Math.random()*512,Math.random()*256);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // Lava pools
    ctx.fillStyle = 'rgba(255,80,0,0.7)';
    for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(Math.random()*512,Math.random()*256,5+Math.random()*15,0,Math.PI*2);ctx.fill();}
    // Dark rock texture
    ctx.fillStyle = 'rgba(60,20,0,0.5)';
    for(let i=0;i<30;i++){ctx.beginPath();ctx.arc(Math.random()*512,Math.random()*256,3+Math.random()*20,0,Math.PI*2);ctx.fill();}
  } else if (type === 'ice') {
    // Icy blue-white base
    const iceGrad = ctx.createLinearGradient(0,0,512,256);
    iceGrad.addColorStop(0,'#c8e8ff'); iceGrad.addColorStop(0.5,'#a0d4f0'); iceGrad.addColorStop(1,'#d8f0ff');
    ctx.fillStyle = iceGrad; ctx.fillRect(0,0,512,256);
    // Ice cracks - darker blue lines
    ctx.strokeStyle = 'rgba(100,160,220,0.6)'; ctx.lineWidth = 1;
    for(let i=0;i<25;i++){
      ctx.beginPath(); ctx.moveTo(Math.random()*512,Math.random()*256);
      for(let j=0;j<4;j++){ctx.lineTo(Math.random()*512,Math.random()*256);}
      ctx.stroke();
    }
    // Ice crystal highlights
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    for(let i=0;i<15;i++){ctx.beginPath();ctx.arc(Math.random()*512,Math.random()*256,2+Math.random()*8,0,Math.PI*2);ctx.fill();}
  } else if (type === 'ringed') {
    // Saturn-like sandy/golden
    const sandGrad = ctx.createLinearGradient(0,0,0,256);
    sandGrad.addColorStop(0,'#c8a060'); sandGrad.addColorStop(0.3,'#e8c080'); sandGrad.addColorStop(0.7,'#d4aa66'); sandGrad.addColorStop(1,'#b89050');
    ctx.fillStyle = sandGrad; ctx.fillRect(0,0,512,256);
    // Subtle bands
    ctx.strokeStyle = 'rgba(180,140,80,0.4)'; ctx.lineWidth = 8;
    [60,90,130,170,200,220].forEach(y => { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y); ctx.stroke(); });
  } else { // dark
    // Deep purple-black mysterious
    const darkGrad = ctx.createRadialGradient(256,128,0,256,128,256);
    darkGrad.addColorStop(0,'#2a0a3a'); darkGrad.addColorStop(1,'#050008');
    ctx.fillStyle = darkGrad; ctx.fillRect(0,0,512,256);
    // Glowing veins
    ctx.strokeStyle = 'rgba(150,0,255,0.6)'; ctx.lineWidth = 1; ctx.shadowBlur = 6; ctx.shadowColor = '#8800ff';
    for(let i=0;i<15;i++){ctx.beginPath();ctx.moveTo(Math.random()*512,Math.random()*256);ctx.lineTo(Math.random()*512,Math.random()*256);ctx.stroke();}
    ctx.shadowBlur = 0;
    // Surface cracks with purple glow
    ctx.fillStyle = 'rgba(120,0,200,0.3)';
    for(let i=0;i<12;i++){ctx.beginPath();ctx.arc(Math.random()*512,Math.random()*256,3+Math.random()*12,0,Math.PI*2);ctx.fill();}
  }
  
  return new THREE.CanvasTexture(canvas);
}

export function createRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  // Transparent base
  ctx.clearRect(0,0,512,64);
  // Ring bands
  const ringColors = ['rgba(200,170,100,0.6)','rgba(180,150,80,0.4)','rgba(220,190,120,0.7)','rgba(160,130,70,0.3)'];
  [0,80,180,300,420].forEach((x,i) => {
    const w = [80,100,120,90,92][i] || 80;
    const grad = ctx.createLinearGradient(x,0,x+w,0);
    grad.addColorStop(0,'transparent');
    grad.addColorStop(0.2, ringColors[i % ringColors.length]);
    grad.addColorStop(0.8, ringColors[i % ringColors.length]);
    grad.addColorStop(1,'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(x,0,w,64);
  });
  return new THREE.CanvasTexture(canvas);
}
