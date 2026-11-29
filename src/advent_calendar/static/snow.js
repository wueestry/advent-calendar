(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) {
    return;
  }

  const canvas = document.getElementById("snow-canvas");
  if (!canvas) {
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }

  const dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
  let flakes = [];
  let running = true;
  let frame = 0;

  function flakeCount() {
    const width = window.innerWidth;
    if (width < 360) return 18;
    if (width < 600) return 26;
    if (width < 900) return 38;
    return 52;
  }

  function createFlake(width, height, fromTop = false) {
    return {
      x: Math.random() * width,
      y: fromTop ? -5 : Math.random() * height - height,
      size: Math.random() * 2.4 + 1.6,
      speed: Math.random() * 0.55 + 0.35,
      drift: (Math.random() - 0.5) * 0.45,
      opacity: Math.random() * 0.45 + 0.4,
    };
  }

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: flakeCount() }, () =>
      createFlake(width, height),
    );
    if (!running) {
      draw();
    }
  }

  function draw() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      context.fill();
    }
  }

  function animate() {
    if (!running) {
      return;
    }
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i += 1) {
      const flake = flakes[i];
      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.x < -10) flake.x = width + 10;
      if (flake.x > width + 10) flake.x = -10;
      if (flake.y > height + 5) {
        flakes[i] = createFlake(width, height, true);
        continue;
      }

      context.beginPath();
      context.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      context.fill();
    }

    frame = window.requestAnimationFrame(animate);
  }

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) {
      frame = window.requestAnimationFrame(animate);
    } else {
      window.cancelAnimationFrame(frame);
    }
  });

  window.addEventListener("resize", resize, { passive: true });
  resize();
  animate();
})();
