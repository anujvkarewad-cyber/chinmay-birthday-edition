// Cinematic Ambient B-Roll Motion Graphics Engine (Bokeh, Light Leaks, 35mm Film Dust & Parallax)

export function initCinemaBroll(canvas, parallaxTarget) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let t = 0;

  const orbs = Array.from({ length: 14 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 60 + Math.random() * 140,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.00025,
    hue: i % 3 === 0 ? 'rgba(246, 239, 228, 0.07)' : i % 3 === 1 ? 'rgba(245, 158, 11, 0.06)' : 'rgba(225, 29, 72, 0.08)',
    phase: Math.random() * Math.PI * 2,
  }));

  const motes = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.8 + Math.random() * 1.9,
    speedY: -(0.00018 + Math.random() * 0.00045),
    drift: (Math.random() - 0.5) * 0.0002,
    alpha: 0.15 + Math.random() * 0.45,
    twinkle: Math.random() * Math.PI * 2,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  // Subtle 3D tilt parallax responding to pointer
  if (parallaxTarget) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    window.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 860) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetY = nx * 3.2;
      targetX = -ny * 2.4;
    });

    window.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    });

    const updateTilt = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      parallaxTarget.style.setProperty('--tilt-x', `${curX.toFixed(2)}deg`);
      parallaxTarget.style.setProperty('--tilt-y', `${curY.toFixed(2)}deg`);
      requestAnimationFrame(updateTilt);
    };
    updateTilt();
  }

  function frame() {
    t += 0.012;
    ctx.clearRect(0, 0, width, height);

    // 1. Drifting Golden-Hour & Crimson Bokeh Orbs
    for (const o of orbs) {
      o.x = (o.x + o.vx + 1) % 1;
      o.y = (o.y + o.vy + 1) % 1;
      const px = o.x * width;
      const py = o.y * height;
      const pulse = 1 + Math.sin(t + o.phase) * 0.14;
      const rad = o.r * pulse;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, rad);
      grad.addColorStop(0, o.hue);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Sweeping Anamorphic Light-Leak Ribbon
    const leakX = width * (0.5 + Math.sin(t * 0.45) * 0.38);
    const leakGrad = ctx.createRadialGradient(leakX, height * 0.18, 10, leakX, height * 0.18, width * 0.42);
    leakGrad.addColorStop(0, 'rgba(254, 215, 170, 0.075)');
    leakGrad.addColorStop(0.5, 'rgba(190, 24, 36, 0.04)');
    leakGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = leakGrad;
    ctx.fillRect(0, 0, width, height);

    // 3. 35mm Floating Film Dust Motes
    for (const m of motes) {
      m.y += m.speedY;
      m.x += m.drift + Math.sin(t * 0.8 + m.twinkle) * 0.0001;
      if (m.y < -0.02) m.y = 1.02;
      if (m.x < 0) m.x = 1;
      if (m.x > 1) m.x = 0;

      const opacity = m.alpha * (0.55 + 0.45 * Math.sin(t * 2.2 + m.twinkle));
      ctx.fillStyle = `rgba(252, 246, 236, ${opacity.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x * width, m.y * height, m.size, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
