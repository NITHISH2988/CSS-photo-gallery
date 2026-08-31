import React, { useEffect, useRef } from 'react';

interface DotMatrixBackgroundProps {
  interactive?: boolean;
}

export const DotMatrixBackground: React.FC<DotMatrixBackgroundProps> = ({ interactive = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 3;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        targetMouseX = e.touches[0].clientX;
        targetMouseY = e.touches[0].clientY;
      }
    };

    window.addEventListener('resize', handleResize);
    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove);
    }

    // Grid config
    const spacing = 18; // distance between LED dots
    let time = 0;

    const render = () => {
      time += 0.02;
      // Smooth lerp mouse
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle background vignette
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.25,
        50,
        width / 2,
        height * 0.5,
        width * 0.8
      );
      bgGrad.addColorStop(0, 'rgba(18, 22, 38, 0.45)');
      bgGrad.addColorStop(0.5, 'rgba(10, 12, 18, 0.2)');
      bgGrad.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw LED Dot Matrix with RGB chromatic aberration
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        
        // Skip some rows for performance if height is huge, but 18px is lightweight
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;

          // Distance from mouse / glow point
          const dx = x - mouseX;
          const dy = y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Wave pulse calculation
          const wave = Math.sin(x * 0.01 + y * 0.01 - time) * 0.5 + 0.5;
          const proximity = Math.max(0, 1 - dist / 320);

          // Determine dot intensity
          const baseAlpha = 0.07;
          const intensity = baseAlpha + proximity * 0.55 + wave * 0.04;

          if (intensity <= 0.05) continue;

          // Draw RGB subpixel dots
          const dotRadius = proximity > 0.3 ? 1.8 : 1.2;

          // Red subpixel
          ctx.fillStyle = `rgba(255, 60, 90, ${intensity * 0.75})`;
          ctx.fillRect(x - 2, y, dotRadius, dotRadius);

          // Green subpixel
          ctx.fillStyle = `rgba(40, 255, 160, ${intensity * 0.85})`;
          ctx.fillRect(x, y, dotRadius, dotRadius);

          // Blue subpixel
          ctx.fillStyle = `rgba(50, 170, 255, ${intensity * 0.95})`;
          ctx.fillRect(x + 2, y, dotRadius, dotRadius);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [interactive]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dynamic interactive LED matrix canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full opacity-70" />

      {/* Perspective wireframe grid floor at bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-96 perspective-floor perspective-grid opacity-25 mask-gradient-to-t pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)'
        }}
      />

      {/* Ambient top glowing beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[400px] h-[250px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Scanline CRT texture overlay */}
      <div className="absolute inset-0 bg-scanlines opacity-40 mix-blend-overlay pointer-events-none" />
    </div>
  );
};
