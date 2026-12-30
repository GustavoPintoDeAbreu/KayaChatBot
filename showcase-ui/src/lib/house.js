// The house: seventeen objects in four rooms, wired to Kaya in the stairwell. Everything is modelled here.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const mats = new Map();
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new T.MeshStandardMaterial({ color: c, roughness: .78, ...o })); return mats.get(k); };
const glow = (c, i = 1) => mat(c, { emissive: c, emissiveIntensity: i });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const box = (w, h, d, m, x, y, z, r = .06) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m, x, y, z);
const cyl = (a, b, h, m, x, y, z, n = 28) => mesh(new T.CylinderGeometry(a, b, h, n), m, x, y, z);
const ball = (r, m, x, y, z) => mesh(new T.SphereGeometry(r, 28, 20), m, x, y, z);
const group = (...k) => { const g = new T.Group(); g.add(...k); return g; };
const turn = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
function screen(w, h, draw, px = 128) {
  const c = document.createElement('canvas'); c.width = w * px; c.height = h * px; draw(c.getContext('2d'), c.width, c.height);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); return m;
}
const fill = (c, col, ...r) => { c.fillStyle = col; c.fillRect(...r); };
const table = (w, d, h, m) => group(box(w, .12, d, m, 0, h, 0), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => box(.1, h, .1, m, a * (w / 2 - .12), h / 2, b * (d / 2 - .12))));

const WOOD = '#a4643a', INK = '#1d1638', WHITE = '#fbf7ff', RED = '#f2433c', SUN = '#ffc93c', AQUA = '#3fd6d0', BLUE = '#3157e8';

// Each object: [room, x, y, z, model, label height]
const OBJECTS = {
  'kaya': ['talk', -1.9, 0, .5, () => { // a sofa with a phone full of chat
    const s = group(box(2, .5, 1, RED, 0, .35, 0, .16), box(2, .9, .3, RED, 0, .75, -.42, .16), box(.3, .7, 1, RED, -1, .5, 0, .14), box(.3, .7, 1, RED, 1, .5, 0, .14));
    const ph = group(box(.62, 1.15, .08, INK, 0, 0, 0, .08)); const sc = screen(.52, 1.02, (c, w, h) => { fill(c, '#e9fbf4', 0, 0, w, h); [[.08, .1, .6, '#fff'], [.3, .28, .62, '#8ff0c0'], [.08, .46, .5, '#fff'], [.22, .64, .7, '#8ff0c0']].forEach(([x, y, l, k]) => { c.fillStyle = k; c.beginPath(); c.roundRect(x * w, y * h, l * w, h * .12, 8); c.fill(); }); }); sc.position.z = .045; ph.add(sc); ph.position.set(.1, 1.05, .1); turn(ph, -.18, .12, .1); s.add(ph); return s; }, 1.9],
  'lab-assistant': ['talk', .2, 0, -1.6, () => { // a speaker on a stand
    const g = group(cyl(.38, .42, 1.1, WOOD, 0, .55, 0), cyl(.33, .36, .75, INK, 0, 1.5, 0)); const r = mesh(new T.TorusGeometry(.33, .045, 12, 40), glow(AQUA, 1.6), 0, 1.88, 0); r.rotation.x = Math.PI / 2; g.add(r); g.userData.ring = r; return g; }, 2.35],
  'lab-notes': ['talk', 1.35, 0, .9, () => { const g = table(1.1, .9, .95, WOOD); const b = group(box(.72, .1, .56, SUN, 0, 0, 0, .03), box(.66, .06, .5, WHITE, 0, .06, 0, .02), turn(cyl(.028, .028, .6, RED, .2, .12, .02), 0, .4, Math.PI / 2)); b.position.set(0, 1.08, 0); b.rotation.y = .3; g.add(b); return g; }, 1.65],
  'lab-browser': ['talk', 2.25, 0, -1.25, () => { const g = table(1.2, .8, 1.15, WHITE); const l = group(box(.95, .06, .6, '#c9c4da', 0, 0, .1, .02)); const s = group(box(.95, .66, .05, '#c9c4da', 0, 0, 0, .03)); const f = screen(.87, .56, (c, w, h) => { fill(c, '#fff', 0, 0, w, h); fill(c, BLUE, 0, 0, w, h * .18); fill(c, '#dfe5fb', w * .08, h * .3, w * .84, h * .12); fill(c, '#dfe5fb', w * .08, h * .5, w * .6, h * .12); fill(c, RED, w * .6, h * .74, w * .32, h * .16); }); f.position.z = .03; s.add(f); s.position.set(0, .34, -.2); s.rotation.x = -.16; l.add(s); l.position.y = 1.25; g.add(l); return g; }, 2.25],
  'idea-pipeline': ['build', -1.7, 0, .3, () => { // a workbench with an arm that builds
    const g = table(2.1, 1.1, 1, WOOD); g.add(box(.5, .3, .5, INK, -.6, 1.2, 0)); const arm = group(box(.18, .95, .18, SUN, 0, .47, 0, .07)); const fore = group(box(.15, .8, .15, SUN, 0, .4, 0, .06), box(.34, .1, .14, INK, 0, .84, 0, .03)); fore.position.y = .92; fore.rotation.z = -1.9; arm.add(ball(.14, INK, 0, .93, 0), fore); arm.position.set(-.6, 1.3, 0); arm.rotation.z = .1; g.add(arm); g.userData.arm = arm;
    [[RED, .35, 1.2], [AQUA, .72, 1.2], [WHITE, .53, 1.52]].forEach(([c, x, y]) => g.add(box(.32, .3, .32, c, x, y, .05))); g.userData.block = g.children.at(-1); return g; }, 2.75],
  'lab-medic': ['build', .55, 1.35, -2.25, () => group(box(1.1, 1.2, .32, WHITE, 0, .6, 0), box(.66, .2, .06, RED, 0, .62, .18, .03), box(.2, .66, .06, RED, 0, .62, .18, .03)), 1.55],
  'labwatch': ['build', 1.75, 0, -.5, () => { const g = table(2, .8, 1, INK); [[-.62, .35], [.62, -.35]].forEach(([x, r], i) => { const m = group(box(1.12, .78, .07, INK, 0, 0, 0, .04)); const s = screen(1.02, .68, (c, w, h) => { fill(c, '#12103a', 0, 0, w, h); if (i) { [.4, .7, .5, .9, .65, .8].forEach((v, k) => fill(c, k === 3 ? '#ffc93c' : '#3fd6d0', w * (.08 + k * .145), h * (.92 - v * .75), w * .1, h * v * .75)); } else { c.strokeStyle = '#ffc93c'; c.lineWidth = 5; c.beginPath(); [.7, .5, .6, .3, .4, .15, .25].forEach((v, k) => c.lineTo(w * (.06 + k * .147), h * (v + .1))); c.stroke(); } }); s.position.z = .04; m.add(s); m.position.set(x, 1.62, -.05); m.rotation.y = r; g.add(m, box(.08, .4, .08, INK, x, 1.18, -.08)); }); return g; }, 2.3],
  'flight-deals': ['scout', -2.05, 0, .6, () => { // a telescope
    const t = group(turn(cyl(.2, .27, 1.5, WHITE, 0, 0, 0), 0, 0, Math.PI / 2), turn(cyl(.29, .29, .12, SUN, -.78, 0, 0), 0, 0, Math.PI / 2), turn(cyl(.1, .1, .3, INK, .85, 0, 0), 0, 0, Math.PI / 2)); t.position.y = 1.65; t.rotation.z = -.5; const legs = [0, 2.1, 4.2].map((a) => { const l = cyl(.04, .05, 1.65, WOOD, Math.cos(a) * .3, .8, Math.sin(a) * .3); l.rotation.set(-Math.sin(a) * .36, 0, Math.cos(a) * .36); return l; }); const g = group(t, ...legs); g.rotation.y = -.3; return g; }, 2.55],
  'price-scout': ['scout', -.55, 0, -1.4, () => { const g = group(box(.95, 1.05, .55, SUN, 0, .53, 0, .05)); [-.2, .2].forEach(() => 0); const h = mesh(new T.TorusGeometry(.24, .04, 10, 30, Math.PI), INK, 0, 1.03, 0); const tag = group(box(.5, .34, .04, RED, 0, 0, 0, .04)); const s = screen(.4, .24, (c, w, hh) => { fill(c, RED, 0, 0, w, hh); c.fillStyle = '#fff'; c.font = `800 ${hh * .95}px sans-serif`; c.textAlign = 'center'; c.fillText('-30%', w / 2, hh * .84, w); }, 256); s.position.z = .025; tag.add(s); tag.position.set(.18, .62, .33); tag.rotation.z = -.15; g.add(h, tag); return g; }, 1.6],
  'series-watch': ['scout', .55, 1.5, -2.3, () => { const g = group(box(1.15, .72, .1, INK, 0, .36, 0, .03)); const top = group(...[0, 1, 2, 3].map((i) => box(.28, .17, .11, i % 2 ? INK : WHITE, -.43 + i * .288, 0, 0, .01))); top.position.set(0, .84, 0); top.rotation.z = .16; g.add(top); g.userData.clap = top; return g; }, 1.3],
  'game-alerts': ['scout', 1.05, 0, .3, () => { const g = group(box(.95, 2.05, .8, '#7a3bf0', 0, 1.03, 0, .08), turn(box(.95, .1, .5, INK, 0, 1.02, .55), .3)); const s = screen(.72, .56, (c, w, h) => { fill(c, '#0d0830', 0, 0, w, h); [[.2, .25, AQUA], [.45, .25, RED], [.7, .25, SUN], [.33, .45, RED], [.58, .45, AQUA], [.45, .8, '#fff']].forEach(([x, y, k]) => fill(c, k, x * w, y * h, w * .1, h * .1)); }); s.position.set(0, 1.5, .41); g.add(s, cyl(.03, .03, .22, WHITE, -.2, 1.2, .58), ball(.08, RED, -.2, 1.32, .58), cyl(.06, .06, .05, SUN, .15, 1.12, .6), box(.85, .2, .1, SUN, 0, 1.92, .4)); g.rotation.y = -.35; return g; }, 2.4],
  'paywatch': ['scout', 2.4, 0, -.9, () => { const g = group(cyl(.09, .12, 1.25, WOOD, 0, .62, 0), box(.62, .5, .85, BLUE, 0, 1.45, 0, .16), box(.05, .3, .07, RED, .34, 1.65, -.2, .02)); const p = box(.46, .04, .5, WHITE, 0, 1.5, .5, .01); g.add(p); g.rotation.y = -.35; return g; }, 2.05],
  'redditcast': ['side', -.3, 0, .9, () => { const g = table(1.5, .8, .9, WOOD); [-.4, .4].forEach((x, i) => { const m = group(cyl(.18, .2, .06, INK, 0, 0, 0), cyl(.025, .025, .5, INK, 0, .25, 0), mesh(new T.CapsuleGeometry(.13, .2, 8, 20), i ? RED : AQUA, 0, .64, 0)); m.position.set(x, 1, 0); m.rotation.z = x * -.3; g.add(m); }); return g; }, 2.1],
  'subs': ['side', -1.75, 0, -1.8, () => { const g = group(box(2.3, .55, .6, INK, 0, .28, 0), box(2.2, 1.35, .1, INK, 0, 1.45, 0, .04)); const s = screen(2.08, 1.22, (c, w, h) => { const a = c.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#ff8a5c'); a.addColorStop(1, '#7a3bf0'); c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(w * .7, h * .42, h * .16, 0, 7); c.fill(); c.fillStyle = '#2b1160'; c.beginPath(); c.moveTo(0, h * .75); c.lineTo(w * .3, h * .4); c.lineTo(w * .55, h * .72); c.lineTo(w * .8, h * .5); c.lineTo(w, h * .7); c.lineTo(w, h); c.lineTo(0, h); c.fill(); c.fillStyle = '#fff'; c.font = `700 ${h * .105}px sans-serif`; c.textAlign = 'center'; c.fillText('Voltamos para casa?', w / 2, h * .9); }); s.position.set(0, 1.45, .055); g.add(s); return g; }, 2.4],
  'watchlist': ['side', -2.25, 0, .85, () => { // popcorn for movie night, on a stool
    const g = group(cyl(.3, .3, .08, WOOD, 0, .62, 0), cyl(.05, .07, .6, WOOD, 0, .3, 0), cyl(.22, .22, .04, WOOD, 0, .02, 0), cyl(.22, .22, .5, WHITE, 0, .91, 0));
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.add(turn(box(.075, .5, .016, RED, Math.sin(a) * .222, .91, Math.cos(a) * .222, .006), 0, a, 0)); }
    [[0, 0, .1], [.1, .05, 0], [-.1, .04, .02], [.05, -.1, .01], [-.07, -.09, 0], [.12, -.04, -.02], [-.13, .08, -.02], [.03, .12, .02]].forEach(([x, z, y]) => g.add(ball(.068, '#fff1c7', x, 1.2 + y, z))); return g; }, 1.6],
  'personal-hub': ['side', 1.15, 1.55, -2.38, () => { const s = screen(1.3, 1.1, (c, w, h) => { fill(c, '#fff', 0, 0, w, h); fill(c, RED, 0, 0, w, h * .2); for (let i = 0; i < 12; i++) fill(c, ['#dfe5fb', '#3fd6d0', '#ffc93c'][i % 3], w * (.07 + (i % 4) * .225), h * (.29 + (i / 4 | 0) * .225), w * .18, h * .16); }); s.position.set(0, .55, .05); return group(box(1.36, 1.16, .06, INK, 0, .55, 0, .02), s); }, 1.4],
  'home-dns': ['side', 2.1, 0, -.6, () => { const g = group(box(.8, 1.05, .6, WOOD, 0, .53, 0), box(.72, .18, .46, WHITE, 0, 1.15, 0, .05)); [-.25, .25].forEach((x) => g.add(turn(cyl(.025, .025, .6, INK, x * 1.3, 1.5, -.15), 0, 0, -x * .6))); const sh = new T.Shape(); sh.moveTo(0, .3); sh.quadraticCurveTo(.2, .3, .25, .22); sh.quadraticCurveTo(.26, -.15, 0, -.3); sh.quadraticCurveTo(-.26, -.15, -.25, .22); sh.quadraticCurveTo(-.2, .3, 0, .3); g.add(mesh(new T.ExtrudeGeometry(sh, { depth: .06, bevelSize: .02, bevelThickness: .02 }), glow(AQUA, .5), 0, 1.58, .1)); return g; }, 2.15],
};
export const ROOMS = { build: [-4.3, 4.4, '#19a59a'], scout: [4.3, 4.4, '#3d63f2'], side: [-4.3, 0, '#f0a92b'], talk: [4.3, 0, '#ff7a59'] };
const LOOK = { // night and day
  night: { sky: '#23124d', ground: '#2f1c66', amb: .5, hemi: '#8d7bff', sun: .55, sunC: '#a9a0ff', lamp: 34 },
  day: { sky: '#ff9eb0', ground: '#ff7f97', amb: 1.5, hemi: '#fff1e8', sun: 2.6, sunC: '#fff2d6', lamp: 7 },
};

export function house(canvas, opt) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 1, 120), home = new T.Group(); S.add(home);
  const hemi = new T.HemisphereLight('#fff', '#5b3b7a', 1), sun = new T.DirectionalLight('#fff', 1); sun.position.set(9, 17, 16); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 13, bottom: -8, far: 50 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; S.add(hemi, sun);
  S.fog = new T.Fog('#000', 34, 70);
  const ground = mesh(new T.CircleGeometry(60, 48), new T.MeshStandardMaterial({ roughness: 1 }), 0, -.42, 0); ground.rotation.x = -Math.PI / 2; S.add(ground);

  // Shell
  const shell = '#efe7ff', lamps = {}, spots = {}, hits = [];
  home.add(box(15.2, .4, 6, shell, 0, -.2, 0), box(15.2, .3, 5.6, shell, 0, 4.2, -.1), box(15.2, .3, 5.6, shell, 0, 8.6, -.1), box(15.2, 8.9, .3, shell, 0, 4.3, -2.75), box(.3, 8.9, 5.5, shell, -7.45, 4.3, -.1), box(.3, 8.9, 5.5, shell, 7.45, 4.3, -.1));
  [-1.2, 1.2].forEach((x) => home.add(box(.22, 8.7, 5.3, shell, x, 4.3, -.1)));
  home.add(box(2.2, 8.5, .1, '#1d1638', 0, 4.35, -2.55, .01), box(.05, 8.5, 5, '#1d1638', -1.07, 4.35, -.15, .01), box(.05, 8.5, 5, '#1d1638', 1.07, 4.35, -.15, .01));
  const roof = (s) => turn(box(8.75, .32, 6.3, RED, s * 4, 10.15, -.1, .1), 0, 0, -s * .4); home.add(roof(1), roof(-1));
  const gable = new T.Shape(); gable.moveTo(-7.4, 0); gable.lineTo(7.4, 0); gable.lineTo(0, 3.1); home.add(mesh(new T.ExtrudeGeometry(gable, { depth: .2, bevelEnabled: false }), shell, 0, 8.7, 2.2));
  const round = mesh(new T.CircleGeometry(.75, 40), glow(SUN, .9), 0, 9.95, 2.42); home.add(round, mesh(new T.TorusGeometry(.78, .09, 12, 44), WHITE, 0, 9.95, 2.42), box(1.1, 1.9, 1.1, shell, 4.4, 11.1, -1));
  // A cat, because it is his house
  const cat = group(mesh(new T.CapsuleGeometry(.2, .3, 8, 18), INK, 0, .33, 0), ball(.19, INK, 0, .8, .05), mesh(new T.ConeGeometry(.07, .15, 4), INK, -.1, .98, .05), mesh(new T.ConeGeometry(.07, .15, 4), INK, .1, .98, .05), ball(.03, glow(SUN, 1.5), -.07, .83, .22), ball(.03, glow(SUN, 1.5), .07, .83, .22)); const tail = mesh(new T.TorusGeometry(.24, .05, 8, 20, 3.4), INK, .28, .3, -.05); cat.add(tail); cat.position.set(-4.2, 10.08, 1.6); cat.scale.setScalar(1.25); home.add(cat);
  [[-10.2, 1.25, '#2fbf87'], [10.4, 1, '#1fa37a'], [12.2, .7, '#2fbf87']].forEach(([x, s, c]) => { const t = group(cyl(.18, .24, 1.6, WOOD, 0, .6, 0), ball(1.15, c, 0, 2.3, 0), ball(.8, c, .7, 1.8, .3)); t.scale.setScalar(s); t.position.set(x, -.3, -.5); S.add(t); });

  Object.entries(ROOMS).forEach(([id, [x, y, c]]) => {
    const g = new T.Group(); g.position.set(x, y, 0);
    g.add(box(5.95, 4, .08, c, 0, 2, -2.56, .01), box(.06, 4, 5.1, c, x < 0 ? -2.97 : 2.97, 2, -.1, .01), box(5.95, .1, 5.2, '#c98352', 0, .02, 0, .01), box(3.6, .05, 2.2, WHITE, 0, .09, .5, .02));
    const bulb = group(cyl(.02, .02, .55, INK, 0, 3.75, 0), mesh(new T.ConeGeometry(.42, .34, 28, 1, true), new T.MeshStandardMaterial({ color: INK, side: T.DoubleSide }), 0, 3.4, 0), ball(.13, glow('#ffe2a0', 2.4), 0, 3.28, 0)); bulb.position.z = .3; g.add(bulb);
    const l = new T.PointLight('#ffd9a0', 20, 9, 1.7); l.position.set(0, 3, .9); g.add(l); lamps[id] = l; home.add(g);
  });

  // Kaya in the stairwell
  const net = new T.Group(); const pt = ([a, b]) => new T.Vector3((a - 80) / 62, (90 - b) / 62, 0);
  const rod = (a, b, r, m) => { const d = b.clone().sub(a), c = cyl(r, r, d.length(), m, 0, 0, 0, 10); c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return c; };
  const O = [[146, 46], [146, 32], [102, 32], [58, 32], [14, 32], [49, 61], [84, 90], [49, 119], [14, 148], [58, 148], [102, 148], [146, 148], [146, 134]].map(pt), I = [[120, 44], [80, 44], [40, 44], [60, 90], [40, 136], [80, 136], [120, 136]].map(pt);
  const kg = glow('#4d8bff', 1.1), kd = glow('#7ff6f2', 2); [O, I].forEach((L) => L.forEach((p, i) => { if (i) net.add(rod(L[i - 1], p, .035, kg)); net.add(ball(.065, kd, p.x, p.y, p.z)); }));
  [[0, 0], [2, 1], [3, 1], [4, 2], [5, 3], [6, 3], [7, 3], [8, 4], [9, 5], [10, 6]].forEach(([a, b]) => net.add(rod(O[a], I[b], .02, kg)));
  net.scale.setScalar(.88); net.position.set(0, 4.75, 1.6); home.add(net); const nl = new T.PointLight('#5fe0ff', 18, 7, 1.6); nl.position.set(0, 4.6, 2.2); home.add(nl);

  // Objects and their wires
  const wires = [];
  Object.entries(OBJECTS).forEach(([id, [room, x, y, z, make, top]]) => {
    const [rx, ry] = ROOMS[room], g = make(); g.position.set(rx + x, ry + y + .07, z); g.userData.id = id; home.add(g); g.traverse((o) => { o.userData.id = id; if (o.isMesh) hits.push(o); });
    spots[id] = { g, room, top: new T.Vector3(rx + x, ry + y + top, z), mid: new T.Vector3(rx + x, ry + y + top * .5, z) };
    const s = Math.sign(rx), up = ry + 3.92, a = new T.Vector3(0, 4.75, 1.6);
    const path = new T.CatmullRomCurve3([a, new T.Vector3(s * .6, (4.75 + up) / 2 + .3, 1.9), new T.Vector3(s * 1.25, up, 2.3), new T.Vector3(rx + x * .8, up - .12, 1.6), new T.Vector3(rx + x, up - .5, z + .2), new T.Vector3(rx + x, ry + y + top - .1, z)], false, 'centripetal');
    const tube = mesh(new T.TubeGeometry(path, 70, .022, 6), glow('#7ff6f2', .9)); tube.castShadow = false; const dot = ball(.09, glow('#ffffff', 2.5), 0, 0, 0); dot.castShadow = false; home.add(tube, dot); wires.push({ path, dot, off: wires.length * .37 % 1 });
  });
  const plane = group(turn(mesh(new T.CapsuleGeometry(.16, .9, 8, 16), WHITE), 0, 0, Math.PI / 2), box(.34, .05, 1.7, RED, 0, 0, 0, .02), box(.2, .4, .05, RED, -.5, .2, 0, .02)); S.add(plane);
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: 260 }, (_, i) => { const a = i * 2.399, r = 22 + (i * 7.3) % 20; return [Math.cos(a) * r, 3 + (i * 3.7) % 24, -20 - (i % 9)]; }).flat(), 3)); const stars = new T.Points(sg, new T.PointsMaterial({ color: '#fff', size: .14, fog: false })); S.add(stars);
  const moon = new T.Mesh(new T.CircleGeometry(1.7, 48), new T.MeshBasicMaterial({ fog: false, toneMapped: false })); moon.position.set(11, 14, -18); S.add(moon);

  // Camera
  const at = { pos: new T.Vector3(3, 7, 40), look: new T.Vector3(0, 5, 0) }, to = { pos: at.pos.clone(), look: at.look.clone() }; let active = null, want = 'all', focus = null, mode = 'night';
  let W = 1, H = 1, vis = true, small = false;
  function aim() {
    const asp = small ? W / (H * .52) : (W * .6) / H;
    if (focus) { const m = spots[focus].mid; to.look.copy(m); to.pos.set(m.x + (m.x > 0 ? -1.6 : 1.6), m.y + 1.1, m.z + (small ? 10 : 8.5)); active = spots[focus].room; }
    else if (ROOMS[want]) { const [x, y] = ROOMS[want]; const d = Math.max(9.6, 14.4 / asp); to.look.set(x, y + 1.9, 0); to.pos.set(x * .55, y + 3, d + 1.5); active = want; }
    else { const d = Math.max(29, 38 / asp); to.look.set(0, small ? 5 : 5.4, 0); to.pos.set(want === 'end' ? -9 : 6, want === 'end' ? 9 : 7.4, d); active = null; }
    if (opt.still) { at.pos.copy(to.pos); at.look.copy(to.look); }
  }
  function size() {
    W = canvas.clientWidth; H = canvas.clientHeight; small = W < 860; R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.setSize(W, H, false); cam.aspect = W / H;
    if (small) cam.setViewOffset(W, H, 0, H * .22, W, H); else cam.setViewOffset(W, H, -W * .19, 0, W, H); cam.updateProjectionMatrix(); aim(); draw(performance.now(), 1);
  }
  function light(m) {
    mode = m; const k = LOOK[m]; S.background = new T.Color(k.sky); S.fog.color.set(k.sky); ground.material.color.set(k.ground); hemi.color.set(k.hemi); hemi.intensity = k.amb; sun.intensity = k.sun; sun.color.set(k.sunC); stars.visible = m === 'night'; moon.material.color.set(m === 'night' ? '#fff3c9' : '#fff7e0');
    if (opt.still) draw(0, 1);
  }
  const v = new T.Vector3();
  function draw(t, k) {
    at.pos.lerp(to.pos, k); at.look.lerp(to.look, k); cam.position.copy(at.pos); cam.lookAt(at.look);
    Object.entries(lamps).forEach(([id, l]) => { const g = LOOK[mode].lamp * (!active || active === id ? 1.25 : .45); l.intensity += (g - l.intensity) * k; });
    const s = t / 1000; net.rotation.y = Math.sin(s * .5) * .55; net.position.y = 4.75 + Math.sin(s * .9) * .08; tail.rotation.z = Math.sin(s * 1.6) * .3;
    wires.forEach((w) => w.dot.position.copy(w.path.getPointAt((s * .16 + w.off) % 1)));
    const o = spots['idea-pipeline'].g.userData; o.arm.rotation.z = .1 + Math.sin(s * 1.3) * .28; o.arm.rotation.y = Math.sin(s * .65) * .4; o.block.position.y = 1.52 + Math.max(0, Math.sin(s * 1.3)) * .22;
    spots['series-watch'].g.userData.clap.rotation.z = .08 + Math.abs(Math.sin(s * 1.1)) * .22; spots['lab-assistant'].g.userData.ring.scale.setScalar(1 + Math.sin(s * 3) * .07);
    const a = s * .16; plane.position.set(Math.cos(a) * 15, 13.2 + Math.sin(a * 2) * .6, Math.sin(a) * 7 - 4); plane.rotation.y = -a - Math.PI / 2;
    R.render(S, cam);
    opt.labels((id) => { const p = ROOMS[id] ? v.set(ROOMS[id][0], ROOMS[id][1] + 2, 2.6) : v.copy(spots[id].top); p.project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }, focus ? 'focus' : ROOMS[want] ? want : 'all', W, H);
  }
  let last = 0; const loop = (t) => { requestAnimationFrame(loop); if (document.hidden) return; const dt = Math.min(t - last, 80); last = t; draw(t, 1 - Math.exp(-dt / 330)); };
  const ray = new T.Raycaster();
  const find = (e) => { ray.setFromCamera(new T.Vector2(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2), cam); return ray.intersectObjects(hits, false)[0]?.object.userData.id; };
  addEventListener('resize', size); light(opt.mode); size(); if (!opt.still) requestAnimationFrame(loop);
  return { go(id) { if (want !== id) { want = id; aim(); if (opt.still) draw(0, 1); } }, focus(id) { focus = id; aim(); if (opt.still) draw(0, 1); }, light, find, room: (id) => spots[id].room };
}
