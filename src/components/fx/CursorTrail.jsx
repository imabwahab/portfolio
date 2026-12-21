import { useEffect, useRef } from "react";

// Tuning knobs for the sparkle trail.
const SPACING = 16; // px of pointer travel per sparkle
const MAX_PARTICLES = 140;
const LIFE = 900; // ms a sparkle lives
const BURST = 14; // sparkles per click
const SLOTS = ["--accent", "--peach", "--sky", "--c4", "--c5"];
const INTERACTIVE = "a, button, [role='tab'], input, textarea, label";

/** Read the active colour scheme's five brand colours from <html>. */
function readColours() {
  const styles = getComputedStyle(document.documentElement);
  return SLOTS.map((name) => styles.getPropertyValue(name).trim()).filter(Boolean);
}

/** Four-point retro star (✦) centred on 0,0 with outer radius r. */
function drawStar(ctx, r) {
  const inner = r * 0.32;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? r : inner;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Retro sparkle trail behind the mouse pointer, plus a burst on click.
 * Fine pointers only; off for reduced motion. The native cursor is untouched.
 */
function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let colours = readColours();
    let particles = [];
    let frame = 0;
    let last = null; // last spawn point
    let overInteractive = false;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x, y, speed = 1, burst = false) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const angle = burst ? Math.random() * Math.PI * 2 : Math.random() * Math.PI * 2;
      const velocity = burst ? 1.6 + Math.random() * 2.4 : 0.3 + Math.random() * 0.7;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity * speed,
        vy: Math.sin(angle) * velocity * speed - (burst ? 0.6 : 0.2),
        size: (burst ? 6 : 4.5) + Math.random() * (overInteractive ? 7 : 5),
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.18,
        colour: colours[Math.floor(Math.random() * colours.length)] || "#c2410c",
        born: performance.now(),
      });
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const tick = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => now - p.born < LIFE);

      for (const p of particles) {
        const t = (now - p.born) / LIFE; // 0 → 1
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035; // gentle gravity
        p.vx *= 0.98;
        p.rotation += p.spin;
        ctx.save();
        ctx.globalAlpha = 1 - t * t;
        ctx.fillStyle = p.colour;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        drawStar(ctx, p.size * (1 - t * 0.6));
        ctx.restore();
      }

      // Sleep when nothing is left to draw.
      frame = particles.length ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = event;
      if (!last) {
        last = { x, y };
        return;
      }
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist < SPACING) return;
      // Fill the gap so fast moves leave an even trail.
      const steps = Math.min(Math.floor(dist / SPACING), 6);
      for (let i = 1; i <= steps; i += 1) {
        spawn(last.x + (dx * i) / steps, last.y + (dy * i) / steps, Math.min(dist / 60, 1.6));
      }
      last = { x, y };
    };

    const onOver = (event) => {
      overInteractive = Boolean(event.target.closest?.(INTERACTIVE));
    };

    const onDown = (event) => {
      if (event.pointerType !== "mouse") return;
      for (let i = 0; i < BURST; i += 1) spawn(event.clientX, event.clientY, 1, true);
    };

    const onLeave = () => {
      last = null;
    };

    // Recolour when the colour scheme or theme changes.
    const observer = new MutationObserver(() => {
      colours = readColours();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-palette", "data-theme"] });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110]" />;
}

export default CursorTrail;
