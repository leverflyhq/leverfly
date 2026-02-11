import { useEffect, useRef, useState } from 'react';

const Aurora = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });

    // Aurora orbs
    const orbs = [
      { x: 0.3, y: 0.3, r: 300, color: [235, 94, 40], speed: 0.0003, phase: 0 },
      { x: 0.7, y: 0.6, r: 250, color: [255, 122, 69], speed: 0.0005, phase: 2 },
      { x: 0.5, y: 0.4, r: 350, color: [255, 255, 255], speed: 0.0002, phase: 4 },
    ];

    let time = 0;

    const draw = () => {
      time++;
      const w = canvas.width;
      const h = canvas.height;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.clearRect(0, 0, w, h);

      orbs.forEach((orb) => {
        // Orbit with mouse influence
        const ox = (orb.x + Math.sin(time * orb.speed + orb.phase) * 0.15 + (mx - 0.5) * 0.1) * w;
        const oy = (orb.y + Math.cos(time * orb.speed + orb.phase) * 0.15 + (my - 0.5) * 0.1) * h;
        const or = orb.r * (1 + Math.sin(time * orb.speed * 2) * 0.1);

        const gradient = ctx.createRadialGradient(ox, oy, 0, ox, oy, or);
        gradient.addColorStop(0, `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, 0.06)`);
        gradient.addColorStop(0.5, `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, 0.02)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ opacity: 0.8 }}
    />
  );
};

export default Aurora;
