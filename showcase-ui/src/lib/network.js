// Kaya and its agents as a turning network. One canvas, no library.
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function network(canvas, names, look) {
  const ctx = canvas.getContext('2d');
  const golden = Math.PI * (3 - Math.sqrt(5));
  const nodes = names.map((n, i) => {
    const y = 1 - ((i + 0.5) * 2) / names.length, r = Math.sqrt(1 - y * y), a = golden * i;
    return { ...n, x: Math.cos(a) * r, y, z: Math.sin(a) * r, glow: 0 };
  });
  const near = [];
  nodes.forEach((a, i) => nodes.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2])
    .filter(([j]) => j !== i).sort((p, q) => p[1] - q[1]).slice(0, 2)
    .forEach(([j]) => { if (!near.some(([p, q]) => (p === j && q === i))) near.push([i, j]); }));
  let w = 0, h = 0, spin = 0.4, last = 0, placed = [], hub = {}, seen = true, pulses = [], held = null, mouse = null;
  const pick = (v) => (typeof v === 'function' ? v(w, h) : v);

  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    draw(performance.now());
  }
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const rx = pick(look.rx), ry = pick(look.ry), cx = pick(look.cx), cy = pick(look.cy), tip = 0.32;
    hub = { x: cx, y: cy };
    placed = nodes.map((n, i) => {
      const x = n.x * Math.cos(spin) + n.z * Math.sin(spin), z0 = -n.x * Math.sin(spin) + n.z * Math.cos(spin);
      const y = n.y * Math.cos(tip) - z0 * Math.sin(tip), z = n.y * Math.sin(tip) + z0 * Math.cos(tip);
      const s = 3.4 / (3.4 + z);
      return { x: cx + x * rx * s, y: cy + (y + Math.sin(t / 1700 + i) * 0.02) * ry * s, z, s };
    });
    ctx.lineWidth = look.line || 1.2; ctx.strokeStyle = look.edge;
    ctx.beginPath();
    placed.forEach((p) => { ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); });
    near.forEach(([a, b]) => { ctx.moveTo(placed[a].x, placed[a].y); ctx.lineTo(placed[b].x, placed[b].y); });
    ctx.stroke();
    const f = look.size || 7;
    placed.map((p, i) => i).sort((a, b) => placed[b].z - placed[a].z).forEach((i) => {
      const p = placed[i], n = nodes[i]; n.glow += ((n.id === held ? 1 : 0) - n.glow) * 0.12;
      ctx.fillStyle = n.id === held ? look.hot : look.node;
      ctx.beginPath(); ctx.arc(p.x, p.y, f * p.s * (1 + n.glow * 1.2), 0, 7); ctx.fill();
    });
    if (look.hub) { ctx.fillStyle = look.hub; ctx.beginPath(); ctx.arc(cx, cy, look.hubSize || 24, 0, 7); ctx.fill(); }
    ctx.font = look.font; ctx.textBaseline = 'middle';
    const boxes = [];
    placed.map((p, i) => i).sort((a, b) => (nodes[b].id === held) - (nodes[a].id === held) || placed[a].z - placed[b].z).forEach((i) => {
      const p = placed[i], n = nodes[i], on = n.id === held;
      if (!on && (look.quiet || p.z > 0.35)) return;
      const tw = ctx.measureText(n.name).width, gap = f * p.s * (on ? 2.2 : 1) + 7, left = p.x < cx ? p.x - gap - tw > 6 : p.x + gap + tw > w - 6;
      let x = left ? p.x - gap - tw : p.x + gap; x = Math.max(6, Math.min(w - tw - 6, x));
      const box = [x, p.y - 10, x + tw, p.y + 10];
      if (boxes.some((b) => box[0] < b[2] + 6 && box[2] > b[0] - 6 && box[1] < b[3] && box[3] > b[1])) return;
      if (look.avoid && !on) { const a = look.avoid(w, h); if (a && box[0] < a[2] && box[2] > a[0] && box[1] < a[3] && box[3] > a[1]) return; }
      boxes.push(box);
      if (on && look.tag) { ctx.fillStyle = look.tag; ctx.beginPath(); ctx.roundRect(x - 9, p.y - 15, tw + 18, 30, 15); ctx.fill(); }
      ctx.fillStyle = on && look.tagInk ? look.tagInk : look.ink; ctx.fillText(n.name, x, p.y + 1);
    });
    pulses = pulses.filter((q) => {
      const k = (t - q.t0) / q.ms; if (k >= 1) { q.done(); return false; } if (k < 0) return true;
      const p = placed[q.i], e = 1 - (1 - k) ** 3, u = q.back ? 1 - e : e;
      ctx.fillStyle = look.hot; ctx.beginPath(); ctx.arc(cx + (p.x - cx) * u, cy + (p.y - cy) * u, 9, 0, 7); ctx.fill(); return true;
    });
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (!seen || document.hidden) { last = t; return; }
    const dt = Math.min(t - last, 60); last = t;
    const lean = mouse === null ? 1 : 1 + mouse * 6;
    spin += dt * 0.00009 * lean; draw(t);
  }
  new ResizeObserver(size).observe(canvas); size();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(canvas);
  canvas.addEventListener('pointermove', (e) => { mouse = e.offsetX / w - 0.5; });
  canvas.addEventListener('pointerleave', () => { mouse = null; });
  if (look.pick) canvas.addEventListener('click', (e) => {
    let best = -1, d = 34; placed.forEach((p, i) => { const k = Math.hypot(p.x - e.offsetX, p.y - e.offsetY); if (k < d) { d = k; best = i; } });
    if (best >= 0) look.pick(nodes[best].id);
  });
  if (!still()) requestAnimationFrame(tick);
  return {
    hold(id) { held = id; if (still()) for (let i = 0; i < 40; i++) draw(0); },
    pulse(id, back) {
      const i = nodes.findIndex((n) => n.id === id);
      if (i < 0 || still()) return Promise.resolve();
      return new Promise((done) => { pulses.push({ i, back, t0: performance.now(), ms: 620, done }); });
    },
  };
}
