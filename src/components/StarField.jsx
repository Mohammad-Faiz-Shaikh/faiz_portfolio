import { useEffect, useRef } from 'react';

export default function StarField({ dark = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W, H;

    const STAR_COUNT = 280;
    const NEBULA_COUNT = 6;

    const stars = [];
    const nebulae = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function initStars() {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.6 + 0.2,
          alpha: Math.random() * 0.7 + 0.2,
          speed: Math.random() * 0.015 + 0.003,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: ['#ffffff', '#c4b5fd', '#93c5fd', '#67e8f9', '#f9a8d4'][Math.floor(Math.random() * 5)],
        });
      }
    }

    function initNebulae() {
      nebulae.length = 0;
      const colors = [
        ['rgba(139,92,246,', 'rgba(99,102,241,'],
        ['rgba(34,211,238,', 'rgba(139,92,246,'],
        ['rgba(236,72,153,', 'rgba(139,92,246,'],
        ['rgba(99,102,241,', 'rgba(34,211,238,'],
        ['rgba(244,63,94,',  'rgba(139,92,246,'],
        ['rgba(34,211,238,', 'rgba(236,72,153,'],
      ];
      for (let i = 0; i < NEBULA_COUNT; i++) {
        const c = colors[i % colors.length];
        nebulae.push({
          x: Math.random() * W,
          y: Math.random() * H,
          rx: 200 + Math.random() * 300,
          ry: 150 + Math.random() * 200,
          c1: c[0],
          c2: c[1],
          alpha: 0.04 + Math.random() * 0.06,
          drift: (Math.random() - 0.5) * 0.08,
        });
      }
    }

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Deep space gradient
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H));
      bg.addColorStop(0, '#0d0820');
      bg.addColorStop(0.5, '#07041a');
      bg.addColorStop(1, '#03010a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Nebulae
      nebulae.forEach(n => {
        n.x += n.drift * 0.1;
        if (n.x > W + 400) n.x = -400;
        if (n.x < -400) n.x = W + 400;

        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.rx);
        grad.addColorStop(0, n.c1 + n.alpha + ')');
        grad.addColorStop(0.5, n.c2 + (n.alpha * 0.4) + ')');
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.save();
        ctx.scale(1, n.ry / n.rx);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y * (n.rx / n.ry), n.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Stars
      t += 0.016;
      stars.forEach(s => {
        const twinkle = s.alpha * (0.6 + 0.4 * Math.sin(t * s.twinkleSpeed * 60 + s.twinkleOffset));
        ctx.save();
        ctx.globalAlpha = twinkle;

        // Glow
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        glow.addColorStop(0, s.color);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.globalAlpha = Math.min(twinkle * 1.5, 1);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        s.y -= s.speed;
        if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }
      });

      animId = requestAnimationFrame(draw);
    }

    resize();
    initStars();
    initNebulae();
    draw();

    window.addEventListener('resize', () => { resize(); initStars(); initNebulae(); });
    return () => { cancelAnimationFrame(animId); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
        opacity: dark ? 1 : 0.06,
        transition: 'opacity 0.5s',
      }}
    />
  );
}
