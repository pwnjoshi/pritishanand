// Shared effects: a full-screen overlay canvas for chip/confetti bursts,
// a "warp" signal the starfield listens to, and tiny toasts.

export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const COLORS = ["#FF2E93", "#FFC93C", "#2BE4FF", "#9B6BFF", "#FFF4DC", "#39FF88"];
let canvas, ctx, parts = [], running = false;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.className = "fx-layer";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();
  addEventListener("resize", size);
}

function loop() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts) {
    p.vy += p.g; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 30);
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.kind === "chip") {
      // Casino chip: coloured disc with white notches, squashed to fake a 3D flip
      ctx.scale(1, Math.abs(Math.cos(p.rot * 2)) * 0.9 + 0.1);
      ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = p.s * 0.28; ctx.setLineDash([p.s * 0.5, p.s * 0.55]);
      ctx.beginPath(); ctx.arc(0, 0, p.s * 0.8, 0, 7); ctx.stroke();
    } else if (p.kind === "star") {
      ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 12;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? p.s * 0.45 : p.s, a = (i * Math.PI) / 5;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.fill();
    } else {
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    }
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(loop);
  else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

// Explode chips, stars and confetti from a point on screen.
export function burst(x, y, amount = 90) {
  if (reduceMotion()) return;
  ensureCanvas();
  for (let i = 0; i < amount; i++) {
    const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 9;
    const r = Math.random();
    parts.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
      g: 0.22, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      s: r < 0.3 ? 9 + Math.random() * 5 : r < 0.5 ? 6 + Math.random() * 4 : 8 + Math.random() * 6,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      kind: r < 0.3 ? "chip" : r < 0.5 ? "star" : "paper",
      life: 90 + Math.random() * 70
    });
  }
  if (!running) { running = true; requestAnimationFrame(loop); }
}

export function burstFrom(el, amount) {
  const b = el.getBoundingClientRect();
  burst(b.left + b.width / 2, b.top + b.height / 2, amount);
}

// Warp drive: the starfield reads this flag.
export const warp = { until: 0 };
export function engageWarp(ms = 3200) {
  warp.until = performance.now() + ms;
  document.documentElement.classList.add("warping");
  clearTimeout(engageWarp.t);
  engageWarp.t = setTimeout(() => document.documentElement.classList.remove("warping"), ms);
}

export function toast(text) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("out"), 2600);
  setTimeout(() => el.remove(), 3200);
}
