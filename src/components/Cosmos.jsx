import React, { useEffect, useRef } from "react";
import { warp, reduceMotion } from "../fx/fx.js";

// Deep-space backdrop: a 3D starfield that drifts with the pointer and scroll,
// throws shooting stars, and streaks into hyperdrive when warp is engaged.
const TINTS = ["#ffffff", "#ffffff", "#ffffff", "#2BE4FF", "#FF2E93", "#FFC93C", "#9B6BFF"];

export default function Cosmos() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext("2d");
    let w, h, dpr, frame, speed = 0.0018;
    const still = reduceMotion();
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    // Phones: fewer stars and 1x resolution. Stars don't need retina pixels and it saves battery.
    const phone = innerWidth < 720;
    const N = phone ? 170 : 480;
    const stars = Array.from({ length: N }, () => spawn(true));
    const comets = [];

    function spawn(anyZ) {
      return {
        x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2,
        z: anyZ ? Math.random() : 1, pz: null,
        c: TINTS[(Math.random() * TINTS.length) | 0]
      };
    }
    function size() {
      dpr = phone ? 1 : Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();

    const onMove = e => { look.tx = (e.clientX / w - 0.5) * 0.25; look.ty = (e.clientY / h - 0.5) * 0.25; };
    addEventListener("resize", size);
    addEventListener("pointermove", onMove, { passive: true });

    function draw(now) {
      const warping = now < warp.until;
      speed += ((warping ? 0.045 : 0.0018) - speed) * (warping ? 0.04 : 0.03);
      look.x += (look.tx - look.x) * 0.05; look.y += (look.ty - look.y) * 0.05;
      const scroll = scrollY * 0.00025;

      // Trails: fade the previous frame instead of clearing, longer while warping
      ctx.fillStyle = `rgba(10, 4, 24, ${warping ? 0.25 : 0.6})`;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2, cy = h / 2, fov = Math.max(w, h) * 0.6;
      for (const s of stars) {
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 0.02) { Object.assign(s, spawn(false)); s.pz = 1; continue; }
        const px = cx + ((s.x - look.x) / s.z) * fov;
        const py = cy + ((s.y - look.y - scroll) / s.z) * fov;
        const ox = cx + ((s.x - look.x) / s.pz) * fov;
        const oy = cy + ((s.y - look.y - scroll) / s.pz) * fov;
        if (px < -50 || px > w + 50 || py < -50 || py > h + 50) { Object.assign(s, spawn(false)); continue; }
        const r = Math.max(0.3, (1 - s.z) * 2.2);
        ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.4);
        ctx.strokeStyle = s.c; ctx.lineWidth = r; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px + 0.1, py + 0.1); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Occasional shooting star
      if (!warping && Math.random() < 0.006) {
        comets.push({ x: Math.random() * w, y: Math.random() * h * 0.5, vx: -(6 + Math.random() * 6), vy: 3 + Math.random() * 3, life: 50 });
      }
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        const g = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * 10, c.y - c.vy * 10);
        g.addColorStop(0, "rgba(255,255,255,0.95)"); g.addColorStop(1, "rgba(43,228,255,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x - c.vx * 10, c.y - c.vy * 10); ctx.stroke();
        c.x += c.vx; c.y += c.vy;
        if (--c.life <= 0) comets.splice(i, 1);
      }
      frame = requestAnimationFrame(draw);
    }

    if (still) {
      // One calm frame, no animation
      ctx.fillStyle = "#0A0418"; ctx.fillRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = 1 - s.z; ctx.fillStyle = s.c;
        ctx.fillRect(w / 2 + (s.x / s.z) * w * 0.3, h / 2 + (s.y / s.z) * h * 0.3, 1.5, 1.5);
      }
    } else {
      frame = requestAnimationFrame(draw);
    }

    const onVis = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", size);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="space" aria-hidden="true">
      <canvas ref={ref} className="cosmos" />
      <div className="nebula" />
      <div className="planet"><i /></div>
    </div>
  );
}
