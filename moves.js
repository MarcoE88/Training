// Übungsanimationen: gezeichnete Figur (grau), trainierte Muskeln rot, Geräte dunkel.
// Seitenansicht (Blick nach rechts) oder Frontansicht. Posen werden zwischen Keyframes interpoliert.
(function () {
  'use strict';
  const L = { uarm: 27, farm: 24, hand: 6, torso: 46, neck: 5, head: 9.5, thigh: 40, shin: 38, foot: 13 };
  const C = { line: '#858D97', def: '#9AA2AC', defFar: '#87909B', muscle: '#E0483A', muscleFar: '#B53B2F', muscleLine: '#A3281C',
    eq: '#30353C', eqLight: '#5B626B', floor: '#D7DBE0', bench: '#596069' };
  const GROUND = 182;
  const rad = (d) => (d * Math.PI) / 180;
  const deg = (r) => (r * 180) / Math.PI;
  const P = (x, y) => ({ x, y });
  const add = (p, a, len) => P(p.x + len * Math.sin(rad(a)), p.y + len * Math.cos(rad(a)));
  const angTo = (a, b) => deg(Math.atan2(b.x - a.x, b.y - a.y));
  const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

  /** 2-Gelenk-IK: Winkel (Weltwinkel, 0 = unten, 90 = vorne) für Ober- und Unterglied. */
  function ik(s, t, l1, l2, bend) {
    const d = Math.min(Math.max(dist(s, t), 0.01), l1 + l2 - 0.01);
    const base = angTo(s, t);
    const alpha = deg(Math.acos(Math.min(Math.max((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1), 1)));
    const a1 = base + bend * alpha;
    const e = add(s, a1, l1);
    return [a1, angTo(e, t)];
  }

  // ---------- Zeichnen ----------
  // Anatomische Figur: Glieder als geschwungene Umrisse mit Muskelbäuchen, Licht von links oben,
  // trainierte Muskeln rot mit Faserstruktur, übrige Muskeln als feine graue Konturen.
  const f1 = (v) => v.toFixed(1);
  const pathEl = (d, fill, stroke = C.line, sw = 0.8, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const circle = (p, r, fill, stroke = 'none', sw = 0) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const line = (a, b, w, color = C.eq) => `<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rect = (x, y, w, h, fill, rot = 0, cx = x, cy = y, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${rot ? `transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;

  /** Catmull-Rom → kubische Bézier (geschlossen oder offen). */
  function smooth(pts, closed = true) {
    const n = pts.length;
    if (n < 2) return '';
    const g = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
    const end = closed ? n : n - 1;
    for (let i = 0; i < end; i++) {
      const p0 = g(i - 1); const p1 = g(i); const p2 = g(i + 1); const p3 = g(i + 2);
      d += `C${f1(p1.x + (p2.x - p0.x) / 6)} ${f1(p1.y + (p2.y - p0.y) / 6)} ${f1(p2.x - (p3.x - p1.x) / 6)} ${f1(p2.y - (p3.y - p1.y) / 6)} ${f1(p2.x)} ${f1(p2.y)}`;
    }
    return closed ? `${d}Z` : d;
  }

  /** Glied-Geometrie: Achse p1→p2, Breitenprofil [t, Breite Seite +1, Breite Seite −1]. */
  function G(p1, p2, prof) {
    const len = dist(p1, p2) || 0.001;
    const d = P((p2.x - p1.x) / len, (p2.y - p1.y) / len);
    const n = P(-d.y, d.x);
    const w = (t, s) => {
      const k = s > 0 ? 1 : 2;
      if (t <= prof[0][0]) return prof[0][k];
      for (let i = 0; i < prof.length - 1; i++) {
        const a = prof[i]; const b = prof[i + 1];
        if (t <= b[0]) { const u = (t - a[0]) / (b[0] - a[0]); const uu = u * u * (3 - 2 * u); return a[k] + (b[k] - a[k]) * uu; }
      }
      return prof[prof.length - 1][k];
    };
    const at = (t, off) => P(p1.x + d.x * len * t + n.x * off, p1.y + d.y * len * t + n.y * off);
    return { p1, p2, len, d, n, w, at };
  }
  // Profil aus Sicht [t, vorne/außen, hinten/innen] → Seiten (+1/−1) je nach Lage
  const prof = (a, rows) => rows.map(([t, x, y]) => (a > 0 ? [t, x, y] : [t, y, x]));

  const TS = [0, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1];
  function outline(g, cap = 0.95) {
    const pos = TS.map((t) => g.at(t, g.w(t, 1)));
    const neg = TS.map((t) => g.at(t, -g.w(t, -1))).reverse();
    const capPts = (t, dir) => {
      const wp = g.w(t, 1); const wn = g.w(t, -1); const c = (wp - wn) / 2; const r = (wp + wn) / 2;
      return [45, 90, 135].map((a) => {
        const off = c + r * Math.cos(rad(a)) * (dir > 0 ? 1 : -1);
        const along = (r * Math.sin(rad(a)) * cap) / g.len;
        return g.at(t + dir * along, off);
      });
    };
    return [...pos, ...capPts(1, 1), ...neg, ...capPts(0, -1)];
  }
  const LIGHT = P(-0.5, -0.86);
  /** Gefülltes Glied mit Licht- und Schattenkante. */
  function limb(g, tone) {
    const sL = g.n.x * LIGHT.x + g.n.y * LIGHT.y >= 0 ? 1 : -1;
    const wm = (g.w(0.5, 1) + g.w(0.5, -1)) / 2;
    const band = (k) => smooth([0.14, 0.32, 0.5, 0.68, 0.86].map((t) => g.at(t, k * g.w(t, k > 0 ? 1 : -1))), false);
    return pathEl(smooth(outline(g)), tone.fill, C.line, 0.75)
      + pathEl(band(-sL * 0.6), 'none', '#1E2630', wm * 0.62, ' opacity="0.08"')
      + pathEl(band(sL * 0.42), 'none', '#FFFFFF', wm * 0.5, ' opacity="0.42"');
  }
  /** Muskelbauch auf Seite `side` zwischen t0..t1; outer/inner = Anteil der lokalen Breite (inner < 0 → über die Achse). */
  function bellyPts(g, side, t0, t1, outer, inner, sharp = 0.55) {
    const N = 10; const A = []; const B = []; const mids = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N; const t = t0 + (t1 - t0) * u;
      const o = outer * g.w(t, side); const ii = inner >= 0 ? inner * g.w(t, side) : inner * g.w(t, -side);
      const mid = (o + ii) / 2; const h = ((o - ii) / 2) * Math.sin(Math.PI * u) ** sharp;
      A.push(g.at(t, side * (mid + h))); B.push(g.at(t, side * (mid - h))); mids.push([t, mid, h]);
    }
    return { A, B, mids };
  }
  function belly(g, side, t0, t1, outer, inner, on, far = false, sharp = 0.55) {
    const { A, B, mids } = bellyPts(g, side, t0, t1, outer, inner, sharp);
    if (!on) return pathEl(smooth(B.slice(2, -2), false), 'none', far ? C.defFar : C.def, 0.65);
    const shape = [...A, ...B.slice(1, -1).reverse()];
    const fib = (k) => smooth(mids.slice(1, -1).map(([t, mid, h]) => g.at(t, side * (mid + h * k))), false);
    const col = far ? C.muscleFar : C.muscle;
    return pathEl(smooth(shape), col, far ? '#8E3329' : C.muscleLine, 0.6)
      + pathEl(fib(0.5), 'none', '#FFB4A6', 1.1, ' opacity="0.55"')
      + pathEl(fib(-0.15), 'none', C.muscleLine, 0.45, ' opacity="0.7"')
      + pathEl(fib(-0.55), 'none', C.muscleLine, 0.45, ' opacity="0.55"');
  }
  /** Freie Muskelform (Frontansicht) aus Punkten. */
  function blob(pts, on, far = false) {
    if (!on) return pathEl(smooth(pts), 'none', far ? C.defFar : C.def, 0.6);
    return pathEl(smooth(pts), far ? C.muscleFar : C.muscle, C.muscleLine, 0.6);
  }
  const blobShade = (pts) => pathEl(smooth(pts), 'none', '#FFB4A6', 1, ' opacity="0.5"');

  function dumbbell(h, a = 0, far = false) {
    const c = far ? C.eqLight : C.eq;
    return circle(h, 7.4, c, far ? '#4A5058' : '#1C2026', 0.8) + circle(h, 5.2, 'none', far ? '#6E757E' : '#454C55', 0.8) + circle(h, 2.4, far ? '#8A9199' : '#6A717A');
  }
  const plateDisc = (p, r = 15, far = false) => circle(p, r, far ? C.eqLight : C.eq, '#1C2026', 0.8) + circle(p, r * 0.8, 'none', '#454C55', 0.9)
    + circle(p, r * 0.3, '#5D646D') + circle(p, 2.2, '#A2A9B1');

  // ---------- Seitenansicht ----------
  function sidePose(p) {
    const j = {};
    // Hüfte aus Fuß-Anker (nahes Bein) oder direkt
    let hip;
    if (p.ankle) {
      const knee = add(P(p.ankle[0], p.ankle[1]), p.shN + 180, L.shin);
      hip = add(knee, p.thN + 180, L.thigh);
    } else hip = P(p.x, p.y);
    j.hip = hip;
    j.sh = add(hip, p.t, L.torso);
    j.headC = add(j.sh, p.t + (p.hd || 0), L.neck + L.head);
    for (const s of ['N', 'F']) {
      // Beine
      let th = p['th' + s]; let sh = p['sh' + s];
      if (p['foot' + s]) [th, sh] = ik(hip, P(...p['foot' + s]), L.thigh, L.shin, p.legBend ?? 1);
      j['knee' + s] = add(hip, th, L.thigh);
      j['ank' + s] = add(j['knee' + s], sh, L.shin);
      j['ft' + s] = p['ft' + s] ?? 90;
      j['toe' + s] = add(j['ank' + s], j['ft' + s], L.foot);
      // Arme
      let a = p['a' + s]; let f = p['f' + s];
      if (p.armRel) { a += p.t - 180; f += p.t - 180; }
      if (p['hand' + s]) [a, f] = ik(j.sh, P(...p['hand' + s]), L.uarm, L.farm, p.armBend ?? -1);
      j['elb' + s] = add(j.sh, a, L.uarm);
      j['wr' + s] = add(j['elb' + s], f, L.farm);
      j['hand' + s] = add(j['wr' + s], p['hn' + s] ?? f, p['hn' + s] != null ? L.hand * 1.4 : L.hand * 0.6);
      j['farmAng' + s] = f;
    }
    return j;
  }
  function solveSide(p, m) {
    let j = sidePose(p);
    if (m.handsOnBar && m.barAt) {
      const bar = m.barAt(j, p);
      p = Object.assign({}, p, { handN: [bar.x, bar.y], handF: [bar.x, bar.y] });
      j = sidePose(p);
    }
    return [j, p];
  }
  // Auf welcher Seite der Knochenachse liegt die Beuge (Bizeps bzw. Kniekehle)? Aus der stärksten Beugung der Keyframes.
  const bendSide = (a, b, c) => {
    const d1 = P(b.x - a.x, b.y - a.y); const d2 = P(c.x - b.x, c.y - b.y);
    const l1 = Math.hypot(d1.x, d1.y) || 1; const l2 = Math.hypot(d2.x, d2.y) || 1;
    return ((-d1.y) * d2.x + d1.x * d2.y) / (l1 * l2); // Sinus des Beugewinkels, Vorzeichen = Seite
  };
  function limbSides(m) {
    if (m._sides) return m._sides;
    const best = { aN: [0, 0], aF: [0, 0], lN: [0, 0], lF: [0, 0] };
    for (const p of framePoses(m)) {
      const [j] = solveSide(p, m);
      for (const s of ['N', 'F']) {
        const ba = bendSide(j.sh, j['elb' + s], j['wr' + s]);
        if (Math.abs(ba) > Math.abs(best['a' + s][0])) best['a' + s] = [ba, Math.sign(ba)];
        const bl = bendSide(j.hip, j['knee' + s], j['ank' + s]);
        if (Math.abs(bl) > Math.abs(best['l' + s][0])) best['l' + s] = [bl, Math.sign(bl)];
      }
    }
    const pick = (b, def) => (Math.abs(b[0]) > 0.12 ? b[1] : def);
    m._sides = {
      armN: pick(best.aN, m.base.bicepsSide ?? -1), armF: pick(best.aF, m.base.bicepsSide ?? -1),
      // Knie beugt nach hinten → Vorderseite (Quadrizeps) liegt gegenüber
      legN: -pick(best.lN, -(m.base.quadSide ?? -1)), legF: -pick(best.lF, -(m.base.quadSide ?? -1)),
    };
    return m._sides;
  }

  // ---------- 3/4-Ansicht (räumlich) ----------
  // Die Posen liegen in der Körperebene (x nach vorn, y nach unten); z = seitlich (+ = nahe Seite).
  // Eine Kamera (Drehung `yaw` um die Hochachse, Neigung `pitch` von oben) projiziert alles auf den Bildschirm.
  let CUR = null;
  const raw = (svg) => { if (CUR) { CUR.raw.push(svg); return ''; } return svg; };
  const CX = 100; const CY = GROUND;
  function camFor(m) {
    if (m._cam) return m._cam;
    const t = m.base.t ?? 180; const tt = ((((t + 180) % 360) + 360) % 360) - 180;
    let yaw = 45; let pitch = 10;
    if (tt <= -40 && tt >= -140) { yaw = 50; pitch = 38; } else if (tt >= 40 && tt <= 140) { yaw = 60; pitch = 4; }
    yaw = m.yaw ?? yaw; pitch = m.pitch ?? pitch;
    const c = { cy: Math.cos(rad(yaw)), sy: Math.sin(rad(yaw)), cp: Math.cos(rad(pitch)), sp: Math.sin(rad(pitch)) };
    c.v = [c.sy * c.cp, -c.sp, c.cy * c.cp];
    m._cam = c;
    return c;
  }
  const pr = (c, x, y, z) => { const dz = (x - CX) * c.sy + z * c.cy; return P(CX + (x - CX) * c.cy - z * c.sy, CY + (y - CY) * c.cp + dz * c.sp); };
  const prA = (c, a) => pr(c, a[0], a[1], a[2]);
  const poly = (pts) => `M${pts.map((q) => `${f1(q.x)} ${f1(q.y)}`).join('L')}Z`;
  function hull(pts) {
    const s = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
    const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lo = []; const up = [];
    for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = s.length - 1; i >= 0; i--) { const q = s[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  // Kreis in der Ebene senkrecht zur z-Achse (Hantelscheiben, Räder)
  const ring = (c, x, y, z, r, n = 24) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return pr(c, x + r * Math.cos(a), y + r * Math.sin(a), z); });
  function cyl(c, x, y, z0, z1, r, body = C.eq, face = '#454C55') {
    const zf = c.cy >= 0 ? Math.max(z0, z1) : Math.min(z0, z1);
    return pathEl(poly(hull([...ring(c, x, y, z0, r), ...ring(c, x, y, z1, r)])), body, '#15191E', 0.7)
      + pathEl(poly(ring(c, x, y, zf, r)), face, '#15191E', 0.6)
      + (r > 6 ? pathEl(poly(ring(c, x, y, zf, r * 0.72)), 'none', '#5E656E', 0.6) + pathEl(poly(ring(c, x, y, zf, Math.min(2.4, r * 0.25))), '#9AA1AA', 'none', 0) : '');
  }
  // nach Tiefe sortiert: erst ferne, dann nahe Teile
  const byDepth = (c, parts) => parts.map(([z, svg]) => [z * c.cy, svg]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
  // Zylinder mit beliebiger Achse (3D-Mittelpunkt `o`, Einheitsachse `ax`, von h0 bis h1 entlang der Achse)
  const v3 = { add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };
  function cyl3(c, o, ax, h0, h1, r, body = C.eq, face = '#454C55') {
    const u = v3.norm(v3.cross(ax, Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])); const w = v3.cross(ax, u);
    const rg = (h, rr) => Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI; return prA(c, v3.add(v3.add(v3.add(o, ax, h), u, rr * Math.cos(a)), w, rr * Math.sin(a))); });
    const hf = v3.dot(ax, c.v) >= 0 ? Math.max(h0, h1) : Math.min(h0, h1);
    return pathEl(poly(hull([...rg(h0, r), ...rg(h1, r)])), body, '#15191E', 0.7) + pathEl(poly(rg(hf, r)), face, '#15191E', 0.6)
      + pathEl(poly(rg(hf, r * 0.7)), 'none', '#5E656E', 0.55) + pathEl(poly(rg(hf, 1.6)), '#8E959D', 'none', 0);
  }
  const dep3 = (c, a) => (a[0] - CX) * c.v[0] + (a[1] - CY) * c.v[1] + a[2] * c.v[2];
  /** Kurzhantel um den Griffmittelpunkt h3 mit Griffrichtung ax: { back, handle, front } für die Zeichenreihenfolge mit der Hand. */
  function dumbbell3(c, h3, ax, far) {
    const body = far ? '#3E444B' : C.eq; const face = far ? '#5A6169' : '#4A5159';
    const headA = cyl3(c, h3, ax, 4.6, 9, 6.4, body, face); const headB = cyl3(c, h3, ax, -9, -4.6, 6.4, body, face);
    const aFront = dep3(c, v3.add(h3, ax, 7)) >= dep3(c, v3.add(h3, ax, -7));
    return { back: aFront ? headB : headA, handle: line(prA(c, v3.add(h3, ax, -5)), prA(c, v3.add(h3, ax, 5)), 2.6, '#5B626B'), front: aFront ? headA : headB };
  }
  function barbell3(c, b, r) {
    const side = (sg) => cyl(c, b.x, b.y, sg * 23, sg * 28.5, r) + cyl(c, b.x, b.y, sg * 21.2, sg * 23, 3.2, '#5B626B', '#7B828B');
    const nearSg = c.cy >= 0 ? 1 : -1;
    return { far: side(-nearSg), shaft: line(pr(c, b.x, b.y, -34), pr(c, b.x, b.y, 34), 2.6, '#4A5058'), near: side(nearSg) };
  }
  function bench3(c, x, y, w, h = 7, legs = true) {
    const zW = 11; let s = '';
    if (legs) for (const px of [x + 7, x + w - 7]) for (const pz of [-8, 8]) s += line(pr(c, px, y + h, pz), pr(c, px, GROUND, pz), 3, C.bench);
    const q = (pts, col) => pathEl(poly(pts.map((a) => prA(c, a))), col, '#3A4047', 0.6);
    const zs = c.cy >= 0 ? zW : -zW; const xe = c.sy >= 0 ? x + w : x;
    s += q([[x, y, -zW], [x + w, y, -zW], [x + w, y, zW], [x, y, zW]], '#737A82');
    s += q([[x, y, zs], [x + w, y, zs], [x + w, y + h, zs], [x, y + h, zs]], '#4E555D');
    s += q([[xe, y, -zW], [xe, y, zW], [xe, y + h, zW], [xe, y + h, -zW]], '#5D646C');
    return s;
  }
  const groundEllipse = (c, x, y, rx, rz, fill, op) => pathEl(smooth(Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 2 * Math.PI; return pr(c, x + rx * Math.cos(a), y, rz * Math.sin(a)); })), fill, 'none', 0, ` opacity="${op}"`);

  // Rumpf als Folge elliptischer Querschnitte: [t, vorne, hinten, seitlich]
  const TOR = [[-0.14, 5.5, 7.5, 8.6], [-0.04, 8.2, 9.6, 10.6], [0.1, 8.2, 10.6, 11.0], [0.3, 7.5, 8.2, 9.8], [0.5, 8.0, 8.6, 10.4],
    [0.68, 9.6, 9.8, 12.2], [0.84, 10.4, 9.8, 13.2], [0.97, 8.8, 9.0, 13.4], [1.07, 5.0, 6.4, 7.6]];
  function torW(t) {
    if (t <= TOR[0][0]) return TOR[0].slice(1);
    for (let i = 0; i < TOR.length - 1; i++) {
      const a = TOR[i]; const b = TOR[i + 1];
      if (t <= b[0]) { const u = (t - a[0]) / (b[0] - a[0]); const k = u * u * (3 - 2 * u); return [1, 2, 3].map((q) => a[q] + (b[q] - a[q]) * k); }
    }
    return TOR[TOR.length - 1].slice(1);
  }
  function torsoFrame(j) {
    const len = dist(j.hip, j.sh) || 0.001;
    const d = P((j.sh.x - j.hip.x) / len, (j.sh.y - j.hip.y) / len);
    return { hip: j.hip, len, d, n: P(-d.y, d.x) };
  }
  const surf = (F, t, phi) => {
    const [wF, wB, hw] = torW(t); const cp = Math.cos(rad(phi)); const sp = Math.sin(rad(phi));
    const rn = cp * (cp >= 0 ? wF : wB);
    return [F.hip.x + F.d.x * F.len * t + F.n.x * rn, F.hip.y + F.d.y * F.len * t + F.n.y * rn, sp * hw];
  };
  const surfVis = (c, F, t, phi) => {
    const [wF, wB, hw] = torW(t); const cp = Math.cos(rad(phi)); const sp = Math.sin(rad(phi));
    const nn = cp / (cp >= 0 ? wF : wB);
    return F.n.x * nn * c.v[0] + F.n.y * nn * c.v[1] + (sp / hw) * c.v[2];
  };
  const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
  function visPhi(c, F, t, phi) {
    if (surfVis(c, F, t, phi) > 0.004) return phi;
    const [wF, , hw] = torW(t);
    const nv = F.n.x * c.v[0] + F.n.y * c.v[1];
    const pc = deg(Math.atan2(c.v[2] / hw, nv / wF));
    let q = phi;
    for (let i = 0; i < 46 && surfVis(c, F, t, q) <= 0.004; i++) q += Math.sign(wrap(pc - q)) * 4;
    return q;
  }
  /** Muskelfläche auf dem Rumpf: t0..t1, Mittelwinkel phiC ± phiH (0° = vorne Mitte, 90° = nahe Seite). */
  function patch(c, F, t0, t1, phiC, phiH, on, sharp = 0.55, opts = {}) {
    const N = 10; const A = []; const B = []; const mids = []; let span = 0;
    // Nur zeichnen, wenn die Mitte der Fläche überwiegend zur Kamera zeigt
    let seen = 0;
    for (let i = 1; i < N; i++) if (surfVis(c, F, t0 + ((t1 - t0) * i) / N, phiC) > 0.004) seen++;
    if (seen < (N - 1) * 0.4) return '';
    for (let i = 0; i <= N; i++) {
      const u = i / N; const t = t0 + (t1 - t0) * u; const h = phiH * Math.sin(Math.PI * u) ** sharp;
      const pa = visPhi(c, F, t, phiC + h); const pb = visPhi(c, F, t, phiC - h);
      span += Math.abs(pa - pb);
      A.push(prA(c, surf(F, t, pa))); B.push(prA(c, surf(F, t, pb))); mids.push([t, pa, pb]);
    }
    if (span < 30) return '';
    const shape = smooth([...A, ...B.slice(1, -1).reverse()]);
    if (!on) return opts.noDef ? '' : pathEl(shape, 'none', C.def, 0.6, ' opacity="0.75"');
    const fib = (k) => smooth(mids.slice(1, -1).map(([t, pa, pb]) => prA(c, surf(F, t, pb + (pa - pb) * k))), false);
    return pathEl(shape, C.muscle, C.muscleLine, 0.6)
      + pathEl(fib(0.72), 'none', '#FFB4A6', 1.1, ' opacity="0.5"')
      + pathEl(fib(0.42), 'none', C.muscleLine, 0.45, ' opacity="0.7"')
      + pathEl(fib(0.18), 'none', C.muscleLine, 0.45, ' opacity="0.5"');
  }
  function drawTorso(c, F, T) {
    const out = [];
    const sp0 = prA(c, surf(F, 0, 0)); const sp1 = prA(c, surf(F, 1, 0));
    const dl = dist(sp0, sp1) || 1; const ds = P((sp1.x - sp0.x) / dl, (sp1.y - sp0.y) / dl); const Ns = P(-ds.y, ds.x);
    const A = []; const B = [];
    for (const t of [-0.14, -0.06, 0.04, 0.14, 0.26, 0.38, 0.5, 0.62, 0.73, 0.83, 0.92, 0.99, 1.04, 1.07]) {
      const ctr = pr(c, F.hip.x + F.d.x * F.len * t, F.hip.y + F.d.y * F.len * t, 0);
      let mx = -1e9; let mn = 1e9; let pa = null; let pb = null;
      for (let phi = 0; phi < 360; phi += 10) {
        const q = prA(c, surf(F, t, phi)); const k = (q.x - ctr.x) * Ns.x + (q.y - ctr.y) * Ns.y;
        if (k > mx) { mx = k; pa = q; }
        if (k < mn) { mn = k; pb = q; }
      }
      A.push(pa); B.push(pb);
    }
    const top = pr(c, F.hip.x + F.d.x * F.len * 1.1, F.hip.y + F.d.y * F.len * 1.1, 0);
    const bot = pr(c, F.hip.x - F.d.x * F.len * 0.19, F.hip.y - F.d.y * F.len * 0.19, 0);
    out.push(pathEl(smooth([...A, top, ...B.reverse(), bot]), 'url(#mvNear)', C.line, 0.75));
    // Licht/Schatten entlang der Silhouette
    B.reverse();
    const lit = Ns.x * LIGHT.x + Ns.y * LIGHT.y > 0 ? A : B; const dark = lit === A ? B : A;
    const mid = (arr, k) => smooth(arr.slice(2, -3).map((q, i) => { const t = i + 2; const ctr = P((A[t].x + B[t].x) / 2, (A[t].y + B[t].y) / 2); return P(ctr.x + (q.x - ctr.x) * k, ctr.y + (q.y - ctr.y) * k); }), false);
    out.push(pathEl(mid(dark, 0.72), 'none', '#1E2630', 6, ' opacity="0.07"'));
    out.push(pathEl(mid(lit, 0.5), 'none', '#FFFFFF', 6, ' opacity="0.32"'));
    // Muskeln
    for (const sg of [1, -1]) {
      out.push(patch(c, F, 0.62, 0.96, sg * 44, 38, T.has('chest')));
      out.push(patch(c, F, 0.12, 0.54, sg * 62, 22, T.has('obliques')));
      out.push(patch(c, F, 0.42, 0.92, sg * 122, 30, T.has('back'), 0.55, { noDef: true }));
      out.push(patch(c, F, -0.14, 0.27, sg * 146, 32, T.has('glutes')));
      out.push(patch(c, F, 0.18, 0.52, 180 - sg * 11, 9, T.has('lowback'), 0.4, { noDef: true }));
      for (const [r0, r1] of [[0.08, 0.22], [0.24, 0.37], [0.39, 0.52]]) out.push(patch(c, F, r0, r1, sg * 11, 9.5, T.has('abs'), 0.22));
    }
    out.push(patch(c, F, 0.56, 0.95, 180, 26, T.has('back'), 0.55, { noDef: true }));
    out.push(patch(c, F, 0.86, 1.07, 180, 72, T.has('traps'), 0.5, { noDef: true }));
    return out.join('');
  }
  function head3(c, j, p, T) {
    const hdir = p.t + (p.hd || 0);
    const u = P(Math.sin(rad(hdir)), Math.cos(rad(hdir))); const f = P(Math.sin(rad(hdir - 90)), Math.cos(rad(hdir - 90)));
    const H = (a, b, z) => [j.headC.x + f.x * a + u.x * b, j.headC.y + f.y * a + u.y * b, z];
    const vis = (a, b, z) => (f.x * a + u.x * b) * c.v[0] + (f.y * a + u.y * b) * c.v[1] + z * c.v[2];
    const pts = [prA(c, H(0, 10, 0))];
    for (let i = 0; i < 14; i++) {
      for (let k = 1; k < 7; k++) {
        const th = (k / 7) * Math.PI; const la = (i / 14) * 2 * Math.PI; const ca = Math.cos(la); const st = Math.sin(th); const ct = Math.cos(th);
        pts.push(prA(c, H(st * ca * (ca > 0 ? 8.6 : 9.4), ct * (ct > 0 ? 10 : 8.4), st * Math.sin(la) * 7.8)));
      }
    }
    for (const q of [[7.6, -8.6, 2.6], [7.6, -8.6, -2.6], [2.4, -9.4, 5.4], [2.4, -9.4, -5.4], [10.4, -0.9, 0], [9.2, -5.2, 0], [9.0, -6.8, 1.6], [9.0, -6.8, -1.6]]) pts.push(prA(c, H(...q)));
    let s = pathEl(smooth(hull(pts)), 'url(#mvNear)', C.line, 0.75);
    // Ohr auf der nahen Seite
    const ez = c.cy >= 0 ? 8.0 : -8.0;
    s += pathEl(smooth(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI; return prA(c, H(-1.2 + 1.9 * Math.cos(a), -0.9 + 2.9 * Math.sin(a), ez)); })), 'url(#mvNear)', C.line, 0.6)
      + pathEl(smooth([prA(c, H(-0.6, 1.0, ez)), prA(c, H(-1.6, -0.6, ez)), prA(c, H(-0.8, -2.2, ez))], false), 'none', C.def, 0.5);
    // Gesicht
    if (vis(1, 0, 0) > 0.02) {
      for (const z of [3.3, -3.3]) {
        if (vis(0.82, 0.1, z / 9) > 0.05) {
          s += circle(prA(c, H(7.5, 1.5, z)), 0.95, '#5E666F');
          s += pathEl(smooth([prA(c, H(7.0, 3.4, z - 1.6)), prA(c, H(7.9, 3.9, z)), prA(c, H(7.3, 3.5, z + 1.6))], false), 'none', C.def, 0.6);
        }
      }
      s += pathEl(smooth([prA(c, H(8.7, 2.4, 0)), prA(c, H(10.3, -1.0, 0)), prA(c, H(9.0, -2.5, 0))], false), 'none', C.def, 0.65);
      s += pathEl(smooth([prA(c, H(8.7, -5.2, -1.9)), prA(c, H(9.2, -5.5, 0)), prA(c, H(8.7, -5.2, 1.9))], false), 'none', C.def, 0.6);
    }
    return s;
  }

  function drawSide3(p, m) {
    const c = camFor(m);
    let j;
    [j, p] = solveSide(p, m);
    const sides = limbSides(m);
    const T = new Set(m.target || []);
    const F = torsoFrame(j);
    const nv = F.n.x * c.v[0] + F.n.y * c.v[1];
    const LY = [[], [], [], [], [], [], [], [], []];
    // Liegt ein Punkt (Körperebene) vor bzw. hinter dem Rumpf – und sieht die Kamera diese Seite?
    const overTorso = (q) => {
      const t0 = ((q.x - j.hip.x) * F.d.x + (q.y - j.hip.y) * F.d.y) / F.len;
      if (t0 < -0.15 || t0 > 1.2) return false; // jenseits von Becken bzw. Schultern
      const tt = Math.max(0, Math.min(1.05, t0));
      const dn = (q.x - (j.hip.x + F.d.x * F.len * tt)) * F.n.x + (q.y - (j.hip.y + F.d.y * F.len * tt)) * F.n.y;
      const [wF, wB] = torW(tt);
      return (dn > wF * 0.7 && nv > 0.1) || (dn < -wB * 0.7 && nv < -0.1);
    };
    const mid2 = (a, b) => P((a.x + b.x) / 2, (a.y + b.y) / 2);
    const zSh = 15; const zHip = 8;
    const gz = m.gripZ ?? (m.eq === 'bb' ? 20 : 16);
    const nearSg = c.cy >= 0 ? 1 : -1;
    CUR = { c, raw: [], floorY: null };
    let sceneSvg = '';
    try {
      sceneSvg = m.scene ? m.scene(j, p) : '';
      const out = [];
      // Boden, Schatten, Kulisse
      const xs = [j.ankN.x, j.ankF.x, j.toeN.x, j.hip.x, j.sh.x];
      const x0 = Math.min(...xs); const x1 = Math.max(...xs);
      if (CUR.floorY != null) out.push(`<g class="bg">${groundEllipse(c, (x0 + x1) / 2, CUR.floorY, 82, 46, 'url(#mvFloor)', 1)}</g>`);
      const low = Math.max(j.ankN.y, j.ankF.y, j.hip.y + 8, j.sh.y + 8);
      const sa = Math.max(0, Math.min(1, 1 - (GROUND - low) / 70));
      if (sa > 0) out.push(`<g class="bg">${groundEllipse(c, (x0 + x1) / 2, GROUND, (x1 - x0) / 2 + 10, 17, '#1E2630', (0.1 * sa).toFixed(3))}</g>`);
      out.push(CUR.raw.join(''));
      if (sceneSvg) out.push(`<g transform="matrix(${c.cy.toFixed(4)} ${(c.sy * c.sp).toFixed(4)} 0 ${c.cp.toFixed(4)} ${(CX - CX * c.cy).toFixed(3)} ${(CY - CY * c.cp - CX * c.sy * c.sp).toFixed(3)})">${sceneSvg}</g>`);
      const tone = (far) => ({ fill: far ? 'url(#mvFar)' : 'url(#mvNear)' });
      // Arme
      const arm = (s) => {
        const far = s === 'F'; const a = sides['arm' + s]; const sg = far ? -nearSg : nearSg;
        const zE = ((zSh + gz) / 2 + 0.8) * sg;
        const S = pr(c, j.sh.x, j.sh.y, zSh * sg); const E = pr(c, j['elb' + s].x, j['elb' + s].y, zE);
        const W = pr(c, j['wr' + s].x, j['wr' + s].y, gz * sg); const Hd = pr(c, j['hand' + s].x, j['hand' + s].y, gz * sg);
        const ua = G(S, E, prof(a, [[0, 5.4, 5.9], [0.3, 5.5, 6.3], [0.55, 6.0, 5.5], [0.8, 5.0, 4.5], [1, 4.0, 4.0]]));
        const fa = G(E, W, prof(a, [[0, 4.2, 4.0], [0.25, 4.8, 4.3], [0.6, 3.5, 3.3], [1, 2.5, 2.5]]));
        const hd = G(W, add(Hd, angTo(W, Hd), 1.2), [[0, 2.6, 2.6], [0.5, 3.4, 3.2], [1, 3.0, 2.8]]);
        // Unterarmdrehung: 0° = Untergriff (Handfläche vorn/oben), 90° = neutral (Daumen vorn), 180° = Obergriff
        const rot = rad(p['rot' + s] ?? m.rot ?? 0);
        const fd = v3.norm([j['hand' + s].x - j['elb' + s].x, j['hand' + s].y - j['elb' + s].y, 0]);
        const ant = [a * -fd[1], a * fd[0], 0]; const outw = [0, 0, sg];
        const thumbDir = v3.add(v3.add([0, 0, 0], outw, Math.cos(rot)), ant, Math.sin(rot));
        const h3 = [j['hand' + s].x, j['hand' + s].y, gz * sg];
        const thumb = G(prA(c, v3.add(v3.add(h3, thumbDir, 1.6), fd, -2.2)), prA(c, v3.add(v3.add(h3, thumbDir, 3.4), fd, 0.6)), [[0, 1.5, 1.5], [1, 1.2, 1.2]]);
        const dir = angTo(S, E);
        const dg = G(add(S, dir, -3.5), add(S, dir, 12), [[0, 6.0, 6.0], [0.3, 6.4, 6.2], [1, 2.2, 2.2]]);
        const upper = limb(ua, tone(far)) + belly(ua, a, 0.2, 0.9, 0.93, 0.02, T.has('biceps') && (p.biHi ?? 1) > 0.5, far) + belly(ua, -a, 0.08, 0.8, 0.93, 0.0, T.has('triceps'), far)
          + pathEl(smooth(outline(dg, 0.8)), far ? 'url(#mvFar)' : 'url(#mvNear)', C.line, 0.75) + (T.has('delts') ? belly(dg, 1, 0.02, 1, 0.92, -0.92, true, far, 0.4) : '');
        let lower = limb(fa, tone(far)) + belly(fa, a, 0.06, 0.62, 0.92, -0.85, T.has('forearm') && (p.faHi ?? 1) > 0.5, far);
        const hp = j['hand' + s];
        const handSvg = limb(hd, tone(far)) + limb(thumb, tone(far));
        if (m.eq === 'db' || (m.eq === 'db1' && !far)) {
          const db = dumbbell3(c, h3, v3.add(v3.add([0, 0, 0], [0, 0, 1], Math.cos(rot)), ant, Math.sin(rot)), far);
          lower += db.back + db.handle + handSvg + db.front;
        } else lower += handSvg;
        if (m.eq === 'plate' && !far) lower += cyl(c, hp.x, hp.y + 9, gz * sg + 1.5 * sg, gz * sg + 4 * sg, 12);
        if (!far) { LY[7].push(upper, lower); return; }
        LY[overTorso(mid2(j.sh, j['elb' + s])) ? 3 : 0].push(upper);
        LY[overTorso(mid2(j['elb' + s], j['wr' + s])) ? 3 : 0].push(lower);
      };
      const leg = (s) => {
        const far = s === 'F'; const a = sides['leg' + s]; const sg = far ? -nearSg : nearSg;
        const Hp = pr(c, j.hip.x, j.hip.y, zHip * sg); const K = pr(c, j['knee' + s].x, j['knee' + s].y, (zHip + 0.6) * sg);
        const A = pr(c, j['ank' + s].x, j['ank' + s].y, (zHip + 1) * sg);
        const heel = add(j['ank' + s], j['ft' + s] + 180, 3.4);
        const Hl = pr(c, heel.x, heel.y, (zHip + 1) * sg); const To = pr(c, j['toe' + s].x, j['toe' + s].y, (zHip + 1.6) * sg);
        const th = G(Hp, K, prof(a, [[0, 7.8, 8.2], [0.33, 8.9, 8.4], [0.7, 7.4, 6.9], [1, 5.3, 5.3]]));
        const sh = G(K, A, prof(a, [[0, 4.6, 5.2], [0.3, 4.3, 6.3], [0.62, 3.5, 4.3], [1, 2.8, 2.9]]));
        const ft = G(Hl, To, [[0, 2.7, 3.4], [0.35, 2.6, 3.3], [0.75, 2.1, 2.1], [1, 1.7, 1.5]]);
        const thigh = limb(th, tone(far)) + belly(th, a, 0.1, 0.93, 0.94, -0.05, T.has('quads'), far) + belly(th, -a, 0.12, 0.88, 0.93, 0.05, T.has('hams'), far);
        const lower = limb(sh, tone(far)) + belly(sh, -a, 0.04, 0.62, 0.95, -0.15, T.has('calves'), far) + limb(ft, tone(far));
        if (!far) { LY[overTorso(mid2(j.hip, j['knee' + s])) ? 5 : 1].push(thigh, lower); return; }
        LY[overTorso(mid2(j.hip, j['knee' + s])) ? 3 : 0].push(thigh);
        LY[overTorso(mid2(j['knee' + s], j['ank' + s])) ? 3 : 0].push(lower);
      };
      if (!m.hideFarLeg) leg('F');
      if (!m.hideFarArm) arm('F');
      leg('N'); arm('N');
      // Rumpf, Hals, Kopf
      LY[2].push(drawTorso(c, F, T));
      const hdir = p.t + (p.hd || 0);
      const neckTop = add(j.headC, hdir, -6.5);
      // Kopf hinter dem Oberkörper (z. B. vorgebeugt, Kamera hinten)? Dann vor dem Rumpf zeichnen.
      const dep = (q) => (q.x - CX) * c.v[0] + (q.y - CY) * c.v[1];
      const hl = dep(j.headC) < dep(j.sh) - 3 ? 0 : 4;
      LY[hl].push(limb(G(pr(c, add(j.sh, p.t, -2).x, add(j.sh, p.t, -2).y, 0), pr(c, neckTop.x, neckTop.y, 0), [[0, 5.4, 5.4], [0.5, 4.1, 4.1], [1, 3.9, 3.9]]), tone(false)));
      LY[hl].push(head3(c, j, p, T));
      // Langhantel quer zum Körper
      if (m.eq === 'bb') {
        const b = m.barAt ? m.barAt(j, p) : j.handN;
        const bb = barbell3(c, b, m.plateR || 15);
        LY[0].unshift(bb.far);
        LY[overTorso(b) ? 3 : 0].push(bb.shaft);
        LY[8].push(bb.near);
      }
      if (m.near) LY[6].push(m.near(j, p, c));
      for (const l of LY) out.push(l.join(''));
      if (m.fg) out.push(m.fg(j, p));
      return out.join('');
    } finally { CUR = null; }
  }

  // ---------- Frontansicht ----------
  function drawFront(p, m) {
    const T = new Set(m.target || []);
    const out = [];
    const ts = p.ts ?? 1; // Rumpf-Verkürzung (z. B. vorgebeugt)
    const bent = ts < 0.8;
    const pel = P(p.x ?? 100, p.y ?? 100);
    const neck = P(pel.x + (p.lean || 0), pel.y - L.torso * ts);
    const shrug = p.shrug || 0;
    const shY = neck.y + 4 - shrug;
    const H = pel.y - shY;
    const nx = neck.x;
    const tone = { fill: 'url(#mvNear)' };
    // seitliche Seite (+1/−1) einer Achse, die nach außen (Richtung s) zeigt
    const outSide = (g, s) => (g.n.x * s + g.n.y * -0.25 >= 0 ? 1 : -1);
    // Bodenschatten
    if (!m.noShadow && pel.y + 70 > GROUND) out.push(`<ellipse class="bg" cx="${f1(pel.x)}" cy="${GROUND + 0.5}" rx="28" ry="3.2" fill="#1E2630" opacity="0.1"/>`);
    if (m.scene) out.push(m.scene(p, pel));
    const legs = [];
    for (const s of [-1, 1]) {
      const k = s < 0 ? 'L' : 'R';
      const hipP = P(pel.x + s * 8, pel.y);
      const la = p['leg' + k] ?? 4;
      const ka = p['knee' + k] ?? la;
      const ls = p.legS ?? 1;
      const knee = P(hipP.x + s * L.thigh * Math.sin(rad(la)) * ls, hipP.y + L.thigh * Math.cos(rad(la)) * ls);
      const ank = P(knee.x + s * L.shin * Math.sin(rad(ka)) * ls, knee.y + L.shin * Math.cos(rad(ka)) * ls);
      let th = G(hipP, knee, [[0, 8, 8], [1, 5, 5]]);
      const o = outSide(th, s);
      th = G(hipP, knee, prof(o, [[0, 8.2, 6.8], [0.3, 8.6, 6.6], [0.62, 7.2, 6.6], [0.82, 6.0, 6.5], [1, 5.0, 5.0]]));
      const sh = G(knee, ank, prof(o, [[0, 4.8, 5.0], [0.3, 5.0, 5.8], [0.65, 3.8, 3.8], [1, 2.8, 2.8]]));
      const ft = G(P(ank.x, ank.y - 1), P(ank.x + s * 2 * ls, ank.y + 3.4 * Math.sign(ls || 1)), [[0, 3.3, 3.3], [1, 3.1, 3.1]]);
      out.push(limb(ft, tone));
      out.push(limb(sh, tone));
      out.push(belly(sh, -o, 0.08, 0.55, 0.95, 0.15, T.has('calves')));
      out.push(limb(th, tone));
      out.push(belly(th, o, 0.1, 0.86, 0.85, -0.55, T.has('quads')));
      out.push(belly(th, -o, 0.6, 0.93, 0.95, 0.1, T.has('quads'), false, 0.7));
      legs.push({ hipP, knee });
    }
    // Rumpf
    const xAt = (f) => nx + (pel.x - nx) * f;
    const side = (s) => [
      P(nx + s * 5, shY - 7 - shrug * 0.4), P(nx + s * 13, shY - 2.5), P(nx + s * 16, shY + 4), P(nx + s * 15, shY + H * 0.3),
      P(xAt(0.6) + s * 11.6, shY + H * 0.6), P(pel.x + s * 11.4, pel.y - 2), P(pel.x + s * 8.5, pel.y + 6)];
    const L1 = side(-1); const R1 = side(1);
    const torso = [...L1, P(pel.x, pel.y + 8), ...R1.reverse(), P(nx, shY - 8 - shrug * 0.4)];
    // Hals
    out.push(limb(G(P(nx, shY + 2), P(nx, shY - 11 - (bent ? 0 : 0)), [[0, 5.4, 5.4], [0.5, 3.9, 3.9], [1, 3.8, 3.8]]), tone));
    out.push(pathEl(smooth(torso), 'url(#mvNear)', C.line, 0.75));
    out.push(pathEl(smooth([P(nx - 12, shY + H * 0.12), P(nx - 6, shY + H * 0.5), P(nx, shY + H * 0.9)], false), 'none', '#FFFFFF', 7, ' opacity="0.28"'));
    if (!bent) {
      for (const s of [-1, 1]) {
        // Brust
        const pec = [P(nx + s * 1.5, shY + 3), P(nx + s * 8, shY + 2), P(nx + s * 13.5, shY + 4.5), P(nx + s * 13.5, shY + H * 0.22), P(nx + s * 8, shY + H * 0.33), P(nx + s * 1.5, shY + H * 0.3)];
        out.push(blob(pec, T.has('chest')));
        if (T.has('chest')) out.push(blobShade([P(nx + s * 4, shY + 6), P(nx + s * 9, shY + 6.5), P(nx + s * 11, shY + H * 0.16)].concat([P(nx + s * 8, shY + H * 0.2), P(nx + s * 4, shY + H * 0.18)])));
        // seitliche Bauchmuskeln
        out.push(blob([P(nx + s * 9.5, shY + H * 0.42), P(nx + s * 13.2, shY + H * 0.36), P(xAt(0.6) + s * 11.2, shY + H * 0.62), P(pel.x + s * 10.4, pel.y - 4), P(pel.x + s * 8.4, pel.y - 6), P(nx + s * 8.6, shY + H * 0.6)], T.has('obliques')));
        // Latissimus (von vorn seitlich sichtbar)
        if (T.has('back')) out.push(blob([P(nx + s * 15.4, shY + H * 0.18), P(nx + s * 14.8, shY + H * 0.4), P(xAt(0.6) + s * 11.8, shY + H * 0.6), P(nx + s * 12.6, shY + H * 0.34)], true));
      }
      // gerader Bauchmuskel: 3 × 2 Felder
      const y0 = shY + H * 0.37; const y1 = pel.y - H * 0.04; const rh = (y1 - y0) / 3;
      for (let r = 0; r < 3; r++) {
        for (const s of [-1, 1]) {
          const cx = xAt(0.5 + r * 0.15) + s * 3.3; const cy = y0 + rh * (r + 0.5); const hw = 2.9 - r * 0.15; const hh = rh * 0.44;
          const pts = [P(cx - hw, cy - hh), P(cx + hw, cy - hh), P(cx + hw, cy + hh), P(cx - hw, cy + hh)];
          out.push(T.has('abs') ? pathEl(smooth(pts), C.muscle, C.muscleLine, 0.6) + blobShade([P(cx - hw * 0.4, cy - hh * 0.5), P(cx + hw * 0.4, cy - hh * 0.5), P(cx, cy)]) : pathEl(smooth(pts), 'none', C.def, 0.55, ' opacity="0.8"'));
        }
      }
    }
    // Trapez über Hals und Schultern
    const trap = [P(nx - 4.2, shY - 9 - shrug * 0.4), P(nx - 13, shY - 2.4), P(nx - 6, shY + 0.6), P(nx, shY + 1.6), P(nx + 6, shY + 0.6), P(nx + 13, shY - 2.4), P(nx + 4.2, shY - 9 - shrug * 0.4)];
    out.push(T.has('traps') ? pathEl(smooth(trap), C.muscle, C.muscleLine, 0.6) + blobShade([P(nx - 9, shY - 3), P(nx - 4, shY - 6), P(nx + 4, shY - 6), P(nx + 9, shY - 3)]) : pathEl(smooth(trap.slice(1, 6), false), 'none', C.def, 0.6));
    // Kopf
    if (bent) {
      out.push(pathEl(smooth(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI; return P(nx + Math.sin(a) * 8.8, shY + 3 - Math.cos(a) * 9.2); })), 'url(#mvNear)', C.line, 0.75));
    } else {
      const hc = P(nx, shY - 8 - L.head + 0.5);
      for (const s of [-1, 1]) out.push(pathEl(smooth([P(hc.x + s * 7.6, hc.y - 2.2), P(hc.x + s * 10, hc.y - 1.4), P(hc.x + s * 9.6, hc.y + 2.4), P(hc.x + s * 7.4, hc.y + 3)]), '#C3C9D0', C.line, 0.6));
      out.push(pathEl(smooth(Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * 2 * Math.PI; const c = Math.cos(a);
        return P(hc.x + Math.sin(a) * 8.3 * (c < 0 ? 1 + 0.24 * c : 1), hc.y - c * (c > 0 ? 10 : 10.6));
      })), 'url(#mvNear)', C.line, 0.75));
      out.push(circle(P(hc.x - 3.3, hc.y + 0.6), 0.9, '#6E767F') + circle(P(hc.x + 3.3, hc.y + 0.6), 0.9, '#6E767F'));
      out.push(pathEl(smooth([P(hc.x - 0.2, hc.y + 1.2), P(hc.x - 1, hc.y + 4), P(hc.x + 0.6, hc.y + 4.6)], false), 'none', C.def, 0.6));
    }
    // Arme
    for (const s of [-1, 1]) {
      const k = s < 0 ? 'L' : 'R';
      const shP = P(nx + s * 15, shY);
      const a = p['a' + k] ?? 6; const f = p['f' + k] ?? a;
      const us = p['us' + k] ?? 1; const fs = p['fs' + k] ?? 1;
      const elb = P(shP.x + s * L.uarm * us * Math.sin(rad(a)), shP.y + L.uarm * us * Math.cos(rad(a)));
      const wr = P(elb.x + s * L.farm * fs * Math.sin(rad(f)), elb.y + L.farm * fs * Math.cos(rad(f)));
      let ua = G(shP, elb, [[0, 5, 5], [1, 4, 4]]);
      const o = outSide(ua, s);
      ua = G(shP, elb, prof(o, [[0, 5.4, 5.2], [0.45, 5.5, 5.0], [0.8, 4.6, 4.3], [1, 3.9, 3.9]]));
      const fa = G(elb, wr, prof(o, [[0, 4.4, 4.2], [0.3, 4.9, 4.2], [0.65, 3.6, 3.3], [1, 2.6, 2.6]]));
      const handP = dist(elb, wr) > 1 ? add(wr, angTo(elb, wr), 3.6) : P(wr.x, wr.y + 3.6);
      out.push(limb(fa, tone));
      out.push(belly(fa, o, 0.05, 0.62, 0.9, -0.85, T.has('forearm')));
      out.push(limb(G(wr, handP, [[0, 2.7, 2.7], [0.6, 3.4, 3.4], [1, 3.1, 3.1]]), tone));
      out.push(limb(ua, tone));
      out.push(belly(ua, -o, 0.25, 0.9, 0.55, -0.6, T.has('biceps')));
      if (T.has('triceps')) out.push(belly(ua, -o, 0.12, 0.78, 0.95, 0.35, true));
      const dir = angTo(shP, elb);
      const dg = G(add(shP, dir, -4), add(shP, dir, 13.5), prof(o, [[0, 6.8, 6.2], [0.35, 7.4, 6.4], [1, 2.6, 2.4]]));
      out.push(pathEl(smooth(outline(dg, 0.8)), 'url(#mvNear)', C.line, 0.75));
      if (T.has('delts')) out.push(belly(dg, o, 0.02, 1, 0.92, -0.92, true, false, 0.4));
      if (m.eq === 'db' || (m.eq === 'db1' && s > 0)) {
        const hw = handP;
        out.push(rect(hw.x - 7, hw.y - 2.2, 14, 4.4, C.eq, 0, 0, 0, 2) + rect(hw.x - 10, hw.y - 6, 4.6, 12, C.eq, 0, 0, 0, 1.6) + rect(hw.x + 5.4, hw.y - 6, 4.6, 12, C.eq, 0, 0, 0, 1.6)
          + rect(hw.x - 9.2, hw.y - 4.8, 1.2, 9.6, '#5D646D', 0, 0, 0, 0.6) + rect(hw.x + 8, hw.y - 4.8, 1.2, 9.6, '#5D646D', 0, 0, 0, 0.6));
      }
      if (m.eq === 'band' && m.bandTo) out.push(line(wr, m.bandTo(s, p), 1.4, C.eqLight));
    }
    if (m.fg) out.push(m.fg(p, pel));
    return out.join('');
  }
  const DEFS = `<defs>
    <linearGradient id="mvNear" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DADEE3"/><stop offset="1" stop-color="#B9C0C9"/></linearGradient>
    <radialGradient id="mvFloor" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#E3E7EB"/><stop offset="0.7" stop-color="#EDF0F3"/><stop offset="1" stop-color="#F4F6F8" stop-opacity="0"/></radialGradient>
    <linearGradient id="mvFar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B7BEC7"/><stop offset="1" stop-color="#9BA3AD"/></linearGradient>
  </defs>`;

  // ---------- Szenen-Helfer ----------
  const floor = (y = GROUND) => { if (CUR) { CUR.floorY = y; return ''; } return `<g class="bg">${line(P(-20, y), P(220, y), 2.4, C.floor)}</g>`; };
  const bench = (x, y, w, h = 7, legs = true) => (CUR ? raw(bench3(CUR.c, x, y, w, h, legs)) : bench2(x, y, w, h, legs));
  const bench2 = (x, y, w, h = 7, legs = true) => rect(x, y, w, h, C.bench, 0, 0, 0, 3) + (legs ? line(P(x + 8, y + h), P(x + 8, GROUND), 3, C.bench) + line(P(x + w - 8, y + h), P(x + w - 8, GROUND), 3, C.bench) : '');

  // ---------- Posen-Bausteine ----------
  const STAND = { ankle: [100, 178], t: 180, thN: 0, shN: 0, thF: 0, shF: 0, aN: 2, fN: 4, aF: 2, fF: 4, ftN: 90, ftF: 90 };
  const with_ = (...o) => Object.assign({}, ...o);
  const loop = (...frames) => frames;

  // Laufzyklus (Seitenansicht, Hüfte fix)
  const runFrame = (ph, speed = 1) => {
    // ph 0..1, Gegenphase für fernes Bein/Arm
    const leg = (q) => {
      const s = Math.sin(q * 2 * Math.PI);
      const c = Math.cos(q * 2 * Math.PI);
      const th = 32 * s * speed;
      const kneeBend = (c < 0 ? 70 : 18) * speed * Math.abs(c) + 10;
      return { th, sh: th - kneeBend };
    };
    const n = leg(ph); const f = leg(ph + 0.5);
    return { x: 100, y: 100 - 3 * Math.abs(Math.sin(ph * 2 * Math.PI)) * speed, t: 180 - 8 * speed, thN: n.th, shN: n.sh, thF: f.th, shF: f.sh,
      aN: -30 * Math.sin(ph * 2 * Math.PI) * speed, fN: 90 - 15 * Math.sin(ph * 2 * Math.PI), aF: 30 * Math.sin(ph * 2 * Math.PI) * speed, fF: 90 + 15 * Math.sin(ph * 2 * Math.PI), ftN: 90, ftF: 90 };
  };
  const walkFrame = (ph) => {
    const leg = (q) => { const s = Math.sin(q * 2 * Math.PI); const c = Math.cos(q * 2 * Math.PI); const th = 20 * s; return { th, sh: th - (c < 0 ? 22 * -c : 3) }; };
    const n = leg(ph); const f = leg(ph + 0.5);
    return { x: 100, y: 101 - 1.5 * Math.abs(Math.cos(ph * 2 * Math.PI)), t: 180, thN: n.th, shN: n.sh, thF: f.th, shF: f.sh, ftN: 90, ftF: 90 };
  };
  const cycle = (fn, n, dur, extra = {}) => Array.from({ length: n }, (_, i) => ({ d: dur / n, p: with_(fn(i / n), extra), ease: 'linear' }));

  // ---------- Übungen ----------
  const M = {};
  const sideFloor = () => floor();

  // Bizepscurls im Wechsel (wie das Beispiel)
  const curlDown = { aN: 4, fN: 8, aF: 4, fF: 8 };
  M.curlAlt = { view: 'side', eq: 'db', target: ['biceps'], scene: sideFloor, base: with_(STAND, curlDown),
    frames: [{ d: 650, p: {} }, { d: 650, p: { fN: 158, aN: 12 } }, { d: 650, p: {} }, { d: 650, p: { fF: 158, aF: 12 } }],
    cues: ['Ellbogen eng am Körper, Oberarme bewegen sich nicht.', 'Hantel kontrolliert bis zur Schulter heben, langsam ablassen.', 'Nicht mit dem Oberkörper schwingen.'] };
  M.hammer = with_(M.curlAlt, { target: ['biceps', 'forearm'], cues: ['Neutraler Griff (Daumen zeigt nach oben) – trainiert Brachialis und Unterarm.', 'Ellbogen bleiben seitlich am Körper.', 'Oben kurz halten, langsam ablassen.'] });
  M.crossHammer = with_(M.hammer, { cues: ['Hantel quer vor dem Körper zur gegenüberliegenden Schulter führen.', 'Neutraler Griff, Ellbogen bleibt am Körper.', 'Kontrolliert ablassen, kein Schwung.'] });
  const zTop = { fN: 158, fF: 158, aN: 12, aF: 12 };
  M.zottman = with_(M.curlAlt, { target: ['biceps', 'forearm'], frames: [
    { d: 1000, p: { rotN: 0, rotF: 0, faHi: 0 } },
    { d: 650, p: with_(zTop, { rotN: 0, rotF: 0, faHi: 0 }) },
    { d: 1500, p: with_(zTop, { rotN: 180, rotF: 180, faHi: 1 }) },
    { d: 650, p: { rotN: 180, rotF: 180, faHi: 1 } }],
    cues: ['Mit Untergriff hochcurlen.', 'Oben die Hände drehen (Obergriff).', 'Im Obergriff langsam ablassen – das trainiert den Unterarm.'] });
  M.curlBB = { view: 'side', eq: 'bb', plateR: 13, target: ['biceps', 'forearm'], scene: sideFloor, base: with_(STAND, { handN: [108, 128], handF: [108, 128] }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [110, 66], handF: [110, 66] } }],
    cues: ['Langhantel im Obergriff schulterbreit greifen.', 'Ellbogen fixiert, nur die Unterarme bewegen.', 'Langsam ablassen, Handgelenke gerade.'] };

  // Schulterdrücken
  M.pressBB = { view: 'side', eq: 'bb', target: ['delts', 'triceps'], scene: sideFloor, base: with_(STAND, { handN: [108, 52], handF: [108, 52], armBend: 1, hd: 0 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [102, 4], handF: [102, 4], hd: 0 } }],
    cues: ['Stange liegt vorne auf den Schultern, Ellbogen leicht vor der Stange.', 'Bauch und Po fest – kein Hohlkreuz.', 'Stange gerade nach oben drücken, Kopf am Ende leicht nach vorne „durch das Fenster“.'] };
  M.pressBehind = with_(M.pressBB, { base: with_(STAND, { handN: [96, 50], handF: [96, 50], armBend: 1, hd: 12 }), frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [99, 4], handF: [99, 4] } }],
    cues: ['Leichtes Gewicht: Stange hinter dem Kopf nur bis Ohrhöhe senken.', 'Ellbogen unter der Stange, Kopf leicht nach vorne.', 'Nur bei guter Schulterbeweglichkeit ausführen.'] });
  M.arnold = { view: 'side', eq: 'db', target: ['delts', 'triceps'], scene: sideFloor, base: with_(STAND, { handN: [110, 50], handF: [110, 50], armBend: 1 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [104, 6], handF: [104, 6] } }],
    cues: ['Start: Hanteln vor dem Gesicht, Handflächen zu dir.', 'Beim Hochdrücken die Hände nach außen drehen.', 'Oben Handflächen nach vorne, langsam zurück mit Gegendrehung.'] };

  // Kniebeuge
  const squatBottom = { thN: 96, shN: -34, thF: 96, shF: -34, t: 146 };
  M.squat = { view: 'side', eq: 'bb', plateR: 13, target: ['quads', 'glutes'], scene: sideFloor, base: with_(STAND, { armBend: 1 }), handsOnBar: true,
    frames: [{ d: 1000, p: {} }, { d: 1000, p: squatBottom }],
    cues: ['Stange auf dem oberen Rücken, Füße schulterbreit.', 'Hüfte nach hinten-unten, Knie in Richtung Zehen, Rücken gerade.', 'Mindestens bis Oberschenkel parallel, aus den Fersen hochdrücken.'] };
  M.squat.barAt = (j, p) => add(add(j.sh, p.t, -4), p.t + 90, 8);
  M.frontSquat = { view: 'side', eq: 'bb', plateR: 13, target: ['quads', 'glutes'], scene: sideFloor, base: with_(STAND, { armBend: -1 }), handsOnBar: true,
    barAt: (j, p) => add(add(j.sh, p.t, -3), p.t - 90, 9),
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { thN: 104, shN: -40, thF: 104, shF: -40, t: 166 } }],
    cues: ['Stange vorne auf den Schultern, Ellbogen hoch.', 'Oberkörper bleibt aufrecht.', 'Tief gehen, Knie nach außen, aus den Fersen hochdrücken.'] };
  M.splitSquat = { view: 'side', eq: 'db', target: ['quads', 'glutes'],
    scene: () => floor() + bench(18, 140, 46, 8),
    base: { ankle: [118, 178], t: 178, thN: -4, shN: -4, footF: [58, 136], ftF: 180, ftN: 90, aN: 0, fN: 0, aF: 0, fF: 0, legBend: 1 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { thN: 82, shN: -14, t: 170 } }],
    cues: ['Hinterer Fuß liegt auf der Bank, vorderer Fuß weit genug vorne.', 'Senkrecht nach unten, bis der vordere Oberschenkel waagrecht ist.', 'Vorderes Knie stabil über dem Fuß, Oberkörper aufrecht.'] };
  M.splitSquat.base.footF = [52, 138];

  // Kreuzheben / RDL
  M.deadlift = { view: 'side', eq: 'bb', target: ['hams', 'glutes', 'lowback'], scene: sideFloor,
    base: with_(STAND, { thN: 62, shN: -28, thF: 62, shF: -28, t: 118, handN: [108, 163], handF: [108, 163], armBend: -1 }),
    barAt: (j) => P(j.handN.x, j.handN.y + 1),
    frames: [{ d: 1100, p: {} }, { d: 1100, p: { thN: 0, shN: 0, thF: 0, shF: 0, t: 180, handN: [104, 120], handF: [104, 120] } }],
    cues: ['Stange über der Fußmitte, Schienbeine nah an der Stange.', 'Rücken gerade, Brust raus – Spannung aufbauen.', 'Mit den Beinen drücken, Stange eng am Körper nach oben, oben Hüfte strecken.'] };
  M.rdl = { view: 'side', eq: 'bb', target: ['hams', 'glutes'], scene: sideFloor,
    base: with_(STAND, { thN: 4, shN: -4, thF: 4, shF: -4, handN: [104, 122], handF: [104, 122] }),
    barAt: (j) => P(j.handN.x, j.handN.y + 1),
    frames: [{ d: 1100, p: {} }, { d: 1100, p: { thN: 28, shN: -12, thF: 28, shF: -12, t: 100, handN: [124, 150], handF: [124, 150] } }],
    cues: ['Knie leicht gebeugt und fixiert.', 'Hüfte weit nach hinten schieben, Rücken bleibt gerade.', 'Stange eng an den Beinen bis Mitte Schienbein, Dehnung hinten im Oberschenkel.'] };

  // Bankdrücken (Rückenlage, Kopf links – Gesicht nach oben)
  const lying = { x: 124, y: 124, t: -90, hd: 0, thN: 62, shN: -2, thF: 62, shF: -2, ftN: 90, ftF: 90 };
  M.bench = { view: 'side', eq: 'bb', target: ['chest', 'triceps', 'delts'], scene: () => floor() + bench(64, 133, 80, 7),
    base: with_(lying, { handN: [84, 76], handF: [84, 76], armBend: 1 }),
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { handN: [90, 110], handF: [90, 110] } }],
    cues: ['Schulterblätter zusammen und nach unten, Füße fest am Boden.', 'Stange kontrolliert zur unteren Brust senken.', 'Gerade nach oben drücken, Po bleibt auf der Bank.'] };
  M.benchClose = with_(M.bench, { target: ['triceps', 'chest'], cues: ['Griff etwa schulterbreit (enger als normal).', 'Ellbogen eng am Körper führen.', 'Stange zur unteren Brust, kraftvoll hochdrücken – Fokus Trizeps.'] });
  M.inclineDB = { view: 'side', eq: 'db', target: ['chest', 'delts', 'triceps'],
    scene: (j, p) => floor() + line(add(j.hip, p.t + 90, 10), add(add(j.sh, p.t, 6), p.t + 90, 10), 7, C.bench) + bench(104, 134, 40, 7),
    base: { x: 124, y: 128, t: -134, hd: 0, thN: 82, shN: 4, thF: 82, shF: 4, handN: [82, 46], handF: [82, 46], armBend: 1 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { handN: [94, 84], handF: [94, 84] } }],
    cues: ['Bank auf ca. 30–45° stellen.', 'Hanteln seitlich der oberen Brust ablassen.', 'Im leichten Bogen nach oben drücken, oben nicht zusammenschlagen.'] };

  // Rudern
  M.rowDB = { view: 'side', eq: 'db1', target: ['back', 'biceps'],
    scene: () => floor() + bench(102, 128, 70, 7),
    base: { x: 82, y: 104, t: 104, thN: 6, shN: -4, footF: [124, 126], ftF: 180, legBend: 1, handF: [140, 130], armBend: -1, handN: [116, 156] },
    hideFarArm: false,
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [96, 116] } }],
    cues: ['Knie und Hand auf der Bank, Rücken waagrecht und gerade.', 'Hantel zur Hüfte ziehen, Ellbogen eng nach hinten.', 'Oben Schulterblatt zurück, langsam ablassen.'] };
  M.rowDB.target = ['back', 'biceps'];
  M.landmineRow = { view: 'side', eq: 'none', target: ['back', 'biceps'],
    scene: (j) => floor() + line(P(4, 180), P(j.handN.x + 12, j.handN.y + 5), 3.4) + plateDisc(P(j.handN.x + 9, j.handN.y + 4), 11),
    base: with_(STAND, { thN: 30, shN: -16, thF: 30, shF: -16, t: 112, handN: [122, 154], handF: [122, 154] }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [112, 118], handF: [112, 118] } }],
    cues: ['Über der Stange stehen, Hüfte gebeugt, Rücken gerade.', 'Stangenende zur Brust/Bauch ziehen.', 'Ellbogen eng, oben Schulterblätter zusammen.'] };

  const dipBars = (c, sg) => line(pr(c, 80, 98, 21 * sg), pr(c, 80, GROUND, 21 * sg), 3, C.bench) + line(pr(c, 130, 98, 21 * sg), pr(c, 130, GROUND, 21 * sg), 3, C.bench)
    + line(pr(c, 60, 98, 21 * sg), pr(c, 150, 98, 21 * sg), 4, C.eq);
  // Klimmzüge / Beinheben hängend
  const hangScene = (j) => raw(line(pr(CUR.c, j.handN.x, 16, -44), pr(CUR.c, j.handN.x, 16, 44), 4, C.eq));
  M.pullup = { view: 'side', eq: 'none', target: ['back', 'biceps'], scene: hangScene,
    base: { x: 98, y: 120, t: 182, handN: [104, 16], handF: [104, 16], armBend: -1, thN: 10, shN: -62, thF: 16, shF: -58, ftN: 30, ftF: 30 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { y: 80, x: 96 } }],
    cues: ['Schulterbreit im Obergriff hängen, Schultern aktiv nach unten.', 'Brust zur Stange ziehen, bis das Kinn über der Stange ist.', 'Kontrolliert ganz ablassen, kein Schwung.'] };
  M.legRaise = { view: 'side', eq: 'none', target: ['abs'], scene: hangScene,
    base: { x: 98, y: 118, t: 182, handN: [100, 16], handF: [100, 16], armBend: -1, thN: 4, shN: -14, thF: 4, shF: -14, ftN: 40, ftF: 40 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { thN: 98, shN: 92, thF: 98, shF: 92, ftN: 160, ftF: 160, x: 92 } }],
    cues: ['Ruhig hängen, Schultern aktiv.', 'Beine gestreckt oder angewinkelt bis Hüfthöhe heben.', 'Langsam ablassen, nicht schwingen.'] };
  M.dips = { view: 'side', eq: 'none', target: ['triceps', 'chest'],
    scene: () => raw(dipBars(CUR.c, CUR.c.cy >= 0 ? -1 : 1)) + floor(), near: (j, p, c) => dipBars(c, c.cy >= 0 ? 1 : -1), gripZ: 21,
    base: { x: 100, y: 93, t: 178, handN: [100, 97], handF: [100, 97], armBend: -1, thN: 14, shN: -70, thF: 20, shF: -64, ftN: 20, ftF: 20 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { y: 114, x: 96, t: 166 } }],
    cues: ['Arme gestreckt stützen, Schultern weg von den Ohren.', 'Absenken bis die Oberarme etwa waagrecht sind.', 'Kraftvoll hochdrücken, Ellbogen nach hinten.'] };

  // Schultern
  M.shrugDB = { view: 'front', eq: 'db', target: ['traps'], scene: () => floor(),
    base: { x: 100, y: 100, aL: 10, aR: 10, fL: 10, fR: 10, shrug: 0 },
    frames: [{ d: 800, p: {} }, { d: 400, p: { shrug: 8 } }, { d: 500, p: { shrug: 8 } }],
    cues: ['Hanteln seitlich, Arme gestreckt.', 'Schultern gerade nach oben zu den Ohren ziehen.', 'Oben 1 Sek. halten, nicht kreisen.'] };
  M.shrugBB = with_(M.shrugDB, { eq: 'none', fg: (p, pel) => rect(52, 134 - (p.shrug || 0), 96, 4, C.eq, 0, 0, 0, 2) + rect(44, 122 - (p.shrug || 0), 8, 28, C.eq) + rect(148, 122 - (p.shrug || 0), 8, 28, C.eq),
    base: { x: 100, y: 100, aL: 7, aR: 7, fL: 7, fR: 7, shrug: 0 }, cues: ['Langhantel schulterbreit vor den Oberschenkeln.', 'Schultern senkrecht hochziehen, Arme bleiben gestreckt.', 'Oben 1 Sek. halten, kontrolliert ablassen.'] });
  M.lateral = { view: 'front', eq: 'db', target: ['delts'], scene: () => floor(),
    base: { x: 100, y: 100, aL: 10, aR: 10, fL: 14, fR: 14 },
    frames: [{ d: 900, p: {} }, { d: 900, p: { aL: 86, aR: 86, fL: 92, fR: 92 } }],
    cues: ['Leicht gebeugte Ellbogen, Hanteln seitlich.', 'Arme seitlich bis Schulterhöhe heben – Ellbogen führen.', 'Langsam ablassen, kein Schwung.'] };
  M.front = { view: 'side', eq: 'db', target: ['delts'], scene: sideFloor, base: with_(STAND, { aN: 8, fN: 12, aF: 8, fF: 12 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { aN: 92, fN: 96, aF: 92, fF: 96 } }],
    cues: ['Arme fast gestreckt vor den Oberschenkeln.', 'Nach vorne bis Schulterhöhe heben.', 'Oberkörper ruhig halten, langsam ablassen.'] };
  M.reverseFly = { view: 'front', eq: 'db', target: ['delts', 'traps'], scene: () => floor(),
    base: { x: 100, y: 104, ts: 0.55, aL: 4, aR: 4, fL: 8, fR: 8, leg: 6 },
    frames: [{ d: 900, p: {} }, { d: 900, p: { aL: 84, aR: 84, fL: 90, fR: 90 } }],
    cues: ['Oberkörper weit vorgebeugt, Rücken gerade.', 'Arme leicht gebeugt seitlich bis Schulterhöhe öffnen.', 'Schulterblätter zusammen, langsam zurück.'] };
  M.facePull = { view: 'side', eq: 'none', target: ['delts', 'traps'],
    scene: (j) => floor() + line(P(196, 40), P(196, 182), 4, C.bench) + line(P(194, 56), j.handN, 1.5, C.eqLight),
    base: with_(STAND, { handN: [150, 56], handF: [150, 56], armBend: -1 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { handN: [114, 38], handF: [114, 38] } }],
    cues: ['Seil auf Augenhöhe, Daumen zeigen nach hinten.', 'Zum Gesicht ziehen, Ellbogen hoch und weit nach außen.', 'Hinten kurz halten, Schulterblätter zusammen.'] };
  M.ytw = { view: 'front', eq: 'none', target: ['delts', 'traps'], scene: () => floor(),
    base: { x: 100, y: 104, ts: 0.6, aL: 6, aR: 6, fL: 6, fR: 6 },
    frames: [{ d: 600, p: {} }, { d: 700, p: { aL: 145, aR: 145, fL: 145, fR: 145 } }, { d: 500, p: {} }, { d: 700, p: { aL: 90, aR: 90, fL: 90, fR: 90 } }, { d: 500, p: {} }, { d: 700, p: { aL: 55, aR: 55, fL: 150, fR: 150 } }],
    cues: ['Vorgebeugt (oder bäuchlings auf Schrägbank), leichte Gewichte.', 'Arme nacheinander zum Y, T und W führen.', 'Daumen nach oben, Schulterblätter zusammen.'] };
  M.extRot = { view: 'front', eq: 'db1', target: ['delts'], scene: () => floor(),
    base: { x: 100, y: 100, aL: 8, aR: 8, fL: 8, fR: 90, fsR: 0.25 },
    frames: [{ d: 900, p: {} }, { d: 900, p: { fsR: 1 } }],
    cues: ['Ellbogen 90° gebeugt, fest an der Seite (Handtuch dazwischen).', 'Unterarm nach außen drehen, Oberarm bleibt am Körper.', 'Langsam zurück – leichtes Gewicht.'] };

  // Trizeps
  M.overheadExt = { view: 'side', eq: 'db', target: ['triceps'], scene: sideFloor, base: with_(STAND, { aN: 172, fN: -20, aF: 172, fF: -20, bicepsSide: 1 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { fN: 176, fF: 176 } }],
    cues: ['Hantel mit beiden Händen über dem Kopf.', 'Oberarme senkrecht neben dem Kopf, nur die Unterarme bewegen.', 'Hinter dem Kopf tief absenken, dann strecken.'] };
  M.landmineExt = { view: 'side', eq: 'none', target: ['triceps'],
    scene: (j) => floor() + line(P(6, 180), P(j.handN.x + 6, j.handN.y - 4), 3.4) + plateDisc(P(j.handN.x - 4, j.handN.y + 2), 10),
    base: with_(STAND, { t: 172, aN: 150, fN: 20, aF: 150, fF: 20, bicepsSide: 1 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { fN: 160, fF: 160 } }],
    cues: ['Stangenende mit beiden Händen vor/über der Stirn halten.', 'Oberarme ruhig, Ellbogen zeigen nach vorne-oben.', 'Arme nach oben-vorne strecken, langsam zurück.'] };
  M.kickback = { view: 'side', eq: 'db', target: ['triceps'], scene: sideFloor,
    base: with_(STAND, { thN: 24, shN: -12, thF: 24, shF: -12, t: 112, aN: -78, fN: 0, aF: -78, fF: 0, bicepsSide: 1 }),
    frames: [{ d: 900, p: {} }, { d: 700, p: { fN: -84, fF: -84 } }, { d: 300, p: { fN: -84, fF: -84 } }],
    cues: ['Oberkörper vorgebeugt, Oberarm parallel zum Körper.', 'Unterarm nach hinten strecken, Oberarm bewegt sich nicht.', 'Oben 1 Sek. halten, langsam zurück.'] };

  // Unterarme
  const seated = { x: 86, y: 128, t: 172, thN: 90, shN: 0, thF: 90, shF: 0, ftN: 90, ftF: 90 };
  M.wristCurl = { view: 'side', eq: 'db', target: ['forearm'], scene: () => floor() + bench(50, 134, 52, 7), hideFarArm: true,
    base: with_(seated, { t: 140, aN: 40, fN: 90, hnN: 60 }),
    frames: [{ d: 800, p: {} }, { d: 800, p: { hnN: 150 } }],
    cues: ['Unterarme auf den Oberschenkeln, Handgelenke über dem Knie.', 'Untergriff: nur das Handgelenk beugen.', 'Langsam absenken, Finger dürfen leicht öffnen.'] };
  M.wristCurl.base.hnN = 50;
  M.revWristCurl = with_(M.wristCurl, { base: with_(seated, { t: 140, aN: 40, fN: 90, hnN: 120 }), frames: [{ d: 800, p: {} }, { d: 800, p: { hnN: 40 } }],
    cues: ['Obergriff, Unterarme auf den Oberschenkeln.', 'Handrücken nach oben ziehen – nur das Handgelenk bewegt sich.', 'Leichtes Gewicht, langsam ablassen.'] });
  M.pinch = { view: 'side', eq: 'plate', target: ['forearm'], scene: sideFloor, base: with_(STAND, { aN: 2, fN: 2, aF: 2, fF: 2 }),
    frames: [{ d: 1200, p: {} }, { d: 1200, p: { aN: 3, fN: 3 } }],
    cues: ['Hantelscheibe(n) nur mit den Fingern seitlich greifen (Pinzettengriff).', 'Arm gestreckt neben dem Körper halten.', 'Aufrecht stehen und die Zeit halten.'] };

  // Tragen / Laufen
  M.farmer = { view: 'side', eq: 'db', target: ['forearm', 'traps'], scene: sideFloor, base: { aN: 2, fN: 2, aF: 2, fF: 2 },
    frames: cycle(walkFrame, 8, 1200, { aN: 2, fN: 2, aF: 2, fF: 2 }),
    cues: ['Schwere Hanteln, Arme gestreckt seitlich.', 'Aufrecht gehen, Schultern hinten, Bauch fest.', 'Kleine, schnelle Schritte.'] };
  M.suitcase = with_(M.farmer, { eq: 'db1', target: ['obliques', 'forearm'],
    cues: ['Nur eine Hantel auf einer Seite.', 'Nicht zur Seite kippen – Rumpf gerade halten.', 'Seite nach der Strecke wechseln.'] });
  M.jog = { view: 'side', eq: 'none', target: ['quads', 'calves'], scene: sideFloor, base: {}, frames: cycle((q) => runFrame(q, 1), 10, 760),
    cues: ['Lockerer Oberkörper, leichte Vorlage.', 'Kurze Schritte, Fuß landet unter dem Körper.', 'Tempo so, dass du dich noch unterhalten kannst.'] };

  // Boxen
  const guard = with_(STAND, { thN: 10, shN: -6, thF: -14, shF: -20, ankle: [108, 178], t: 172, aN: 40, fN: 165, aF: 30, fF: 170, ftF: 90 });
  M.boxing = { view: 'side', eq: 'none', target: ['delts'], scene: sideFloor, base: guard,
    frames: [{ d: 260, p: {} }, { d: 200, p: { aN: 92, fN: 94 } }, { d: 260, p: {} }, { d: 200, p: { aF: 92, fF: 94, t: 168 } }, { d: 320, p: {} }],
    cues: ['Fäuste vor dem Kinn, Ellbogen am Körper.', 'Schläge aus der Hüfte, Arm schnell zurück in die Deckung.', 'Locker auf den Fußballen bleiben.'] };

  // HIIT / Zirkel: Hampelmann
  M.jacks = { view: 'front', eq: 'none', target: ['quads', 'delts'], scene: () => floor(),
    base: { x: 100, y: 100, aL: 8, aR: 8, fL: 8, fR: 8, legL: 3, legR: 3 },
    frames: [{ d: 300, p: {} }, { d: 300, p: { y: 98, aL: 160, aR: 160, fL: 168, fR: 168, legL: 16, legR: 16 } }],
    cues: ['Intervalle: 30 Sek. Vollgas, 60 Sek. locker (z. B. Hampelmann, Sprints, Burpees).', 'In der Belastung wirklich an die Grenze gehen.', 'Pausen aktiv locker bewegen.'] };
  M.burpee = { view: 'side', eq: 'none', target: ['quads', 'chest'], scene: sideFloor,
    base: with_(STAND, {}),
    frames: [
      { d: 400, p: {} },
      { d: 400, p: { ankle: null, x: 92, y: 146, t: 130, footN: [96, 178], footF: [96, 178], handN: [128, 180], handF: [128, 180], armBend: 1 } },
      { d: 400, p: { ankle: null, x: 104, y: 148, t: 113, footN: [28, 180], footF: [28, 180], handN: [146, 180], handF: [146, 180] } },
      { d: 400, p: { ankle: null, x: 92, y: 146, t: 130, footN: [96, 178], footF: [96, 178], handN: [128, 180], handF: [128, 180] } },
      { d: 400, p: { y: 0, ankle: [100, 166], aN: 176, fN: 178, aF: 176, fF: 178, ftN: 30, ftF: 30 } },
    ],
    cues: ['Zirkel aus kurzen Übungen (z. B. Burpees, Kniebeugen, Liegestütze) – je 1 Minute.', 'Saubere Technik vor Tempo.', 'Zügig von Übung zu Übung wechseln.'] };

  // Rumpf (am Boden) – Rückenlage: Kopf links, Gesicht nach oben
  const supine = { x: 100, y: 174, t: -90, hd: 0, thN: 90, shN: 90, thF: 90, shF: 90, ftN: 180, ftF: 180, aN: -90, fN: -90, aF: -90, fF: -90 };
  M.crunch = { view: 'side', eq: 'none', target: ['abs'], scene: sideFloor,
    base: with_(supine, { x: 118, footN: [152, 178], footF: [152, 178], legBend: 1, ftN: 90, ftF: 90, armRel: true, aN: 24, fN: 155, aF: 24, fF: 155, hd: 0 }),
    frames: [{ d: 800, p: {} }, { d: 800, p: { t: -122, hd: 12 } }],
    cues: ['Rückenlage, Knie angewinkelt, Hände an den Schläfen.', 'Schultern einrollen, unterer Rücken bleibt am Boden.', 'Nicht am Kopf ziehen, langsam ablegen.'] };
  M.legLower = { view: 'side', eq: 'none', target: ['abs'], scene: sideFloor,
    base: with_(supine, { x: 104, aN: 88, fN: 88, aF: 88, fF: 88, ftN: 180, ftF: 180 }),
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { thN: 178, shN: 178, thF: 178, shF: 178, ftN: 270, ftF: 270 } }],
    cues: ['Rückenlage, Hände neben dem Körper oder unter dem Po.', 'Gestreckte Beine bis senkrecht heben.', 'Langsam absenken, unterer Rücken bleibt am Boden.'] };
  M.vup = { view: 'side', eq: 'none', target: ['abs'], scene: sideFloor,
    base: with_(supine, { x: 104, y: 175, aN: -92, fN: -92, aF: -92, fF: -92 }),
    frames: [{ d: 800, p: {} }, { d: 800, p: { y: 176, t: -140, thN: 140, shN: 140, thF: 140, shF: 140, aN: -232, fN: -228, aF: -232, fF: -228, ftN: 230, ftF: 230 } }],
    cues: ['Rückenlage, Arme über dem Kopf, Beine gestreckt.', 'Arme und Beine gleichzeitig heben, Hände Richtung Füße.', 'Kontrolliert ablegen, nicht fallen lassen.'] };
  M.hollow = { view: 'side', eq: 'none', target: ['abs'], scene: sideFloor,
    base: with_(supine, { x: 104, y: 175, t: -101, thN: 101, shN: 101, thF: 101, shF: 101, aN: -100, fN: -100, aF: -100, fF: -100 }),
    frames: [{ d: 1200, p: {} }, { d: 1200, p: { t: -105, thN: 105, shN: 105, thF: 105, shF: 105, aN: -104, fN: -104, aF: -104, fF: -104 } }],
    cues: ['Rückenlage, Arme über dem Kopf, Beine gestreckt.', 'Schultern und Beine leicht anheben – unterer Rücken fest am Boden.', 'Spannung halten und ruhig weiteratmen.'] };
  M.deadBug = { view: 'side', eq: 'none', target: ['abs'], scene: sideFloor,
    base: with_(supine, { x: 104, thN: 180, shN: 90, thF: 180, shF: 90, aN: 180, fN: 180, aF: 180, fF: 180, ftN: 180, ftF: 180 }),
    frames: [{ d: 900, p: {} }, { d: 900, p: { aN: 264, fN: 264, thF: 100, shF: 98, ftF: 180 } }, { d: 500, p: {} }],
    cues: ['Rückenlage, Arme senkrecht, Beine im 90°-Winkel.', 'Gegengleich einen Arm nach hinten und das andere Bein nach vorne strecken.', 'Unterer Rücken bleibt am Boden, Seiten wechseln.'] };
  M.superman = { view: 'side', eq: 'none', target: ['lowback', 'glutes'], scene: sideFloor,
    base: { x: 96, y: 172, t: 90, hd: 0, thN: -90, shN: -90, thF: -90, shF: -90, ftN: 0, ftF: 0, aN: 90, fN: 90, aF: 90, fF: 90 },
    frames: [{ d: 900, p: {} }, { d: 900, p: { t: 102, hd: 6, thN: -102, shN: -102, thF: -102, shF: -102, aN: 104, fN: 104, aF: 104, fF: 104 } }, { d: 900, p: { t: 102, hd: 6, thN: -102, shN: -102, thF: -102, shF: -102, aN: 104, fN: 104, aF: 104, fF: 104 } }],
    cues: ['Bauchlage, Arme nach vorne gestreckt.', 'Arme, Brust und Beine gleichzeitig leicht anheben.', 'Halten, Blick zum Boden, Po anspannen.'] };
  const plankBase = { x: 104, y: 157, t: 94, hd: 0, footN: [28, 180], footF: [28, 180], legBend: 1, ftN: 150, ftF: 150 };
  const highPlank = { y: 148, t: 113, aN: 0, fN: 0, aF: 0, fF: 0 };
  M.plankUp = { view: 'side', eq: 'none', target: ['abs', 'triceps'], scene: sideFloor,
    base: with_(plankBase, { aN: 0, fN: 90, aF: 0, fF: 90 }),
    frames: [{ d: 500, p: {} }, { d: 600, p: { y: 153, t: 104, aN: 0, fN: 0 } }, { d: 600, p: highPlank }, { d: 600, p: { y: 153, t: 104, aF: 0, fF: 0 } }, { d: 500, p: {} }],
    cues: ['Unterarmstütz, Körper gerade Linie.', 'Nacheinander auf die Hände hochdrücken, dann wieder zurück auf die Unterarme.', 'Hüfte nicht schaukeln lassen.'] };
  M.plankReach = { view: 'side', eq: 'none', target: ['abs', 'delts'], scene: sideFloor,
    base: with_(plankBase, highPlank),
    frames: [{ d: 700, p: {} }, { d: 800, p: { aN: -72, fN: -72 } }, { d: 500, p: {} }],
    cues: ['Hoher Stütz auf den Händen.', 'Einen Arm nach hinten Richtung Hüfte strecken.', 'Hüfte ruhig halten, Seiten abwechseln.'] };
  M.hipTwist = { view: 'side', eq: 'none', target: ['abs', 'obliques'], scene: sideFloor,
    base: with_(plankBase, { aN: 0, fN: 90, aF: 0, fF: 90 }),
    frames: [{ d: 800, p: {} }, { d: 800, p: { x: 112, y: 134, t: 60 } }],
    cues: ['Unterarmstütz.', 'Hüfte abwechselnd zur Seite drehen bzw. nach oben schieben.', 'Langsam und kontrolliert, Bauch fest.'] };
  M.abRoller = { view: 'side', eq: 'none', target: ['abs'], scene: (j) => floor() + circle(P(j.handN.x + 2, 174), 8, C.eq) + circle(P(j.handN.x + 2, 174), 3, '#6B727B'),
    base: { x: 82, y: 136, t: 148, footN: [50, 178], footF: [50, 178], legBend: -1, ftN: 180, ftF: 180, handN: [112, 168], handF: [112, 168], armBend: -1 },
    frames: [{ d: 1100, p: {} }, { d: 1100, p: { x: 92, y: 154, t: 100, handN: [156, 168], handF: [156, 168] } }],
    cues: ['Kniend, Rad unter den Schultern.', 'Langsam nach vorne rollen, Bauch fest, kein Hohlkreuz.', 'Aus dem Bauch zurückrollen.'] };
  M.abRoller.base.footN = [34, 176]; M.abRoller.base.footF = [34, 176];
  M.wipers = { view: 'front', eq: 'none', target: ['obliques', 'abs'],
    scene: () => `<g class="bg">${line(P(10, 150), P(190, 150), 2.4, C.floor)}</g>`,
    base: { x: 100, y: 150, ts: 0.18, legS: 1, legL: 180, legR: 180, aL: 90, aR: 90, fL: 90, fR: 90 },
    frames: [{ d: 900, p: { legL: 180 + 50, legR: 180 - 50 } }, { d: 900, p: { legL: 180 - 50, legR: 180 + 50 } }],
    cues: ['Rückenlage, Arme seitlich am Boden, Beine senkrecht nach oben.', 'Beine gemeinsam wie ein Scheibenwischer zur Seite senken.', 'Schultern bleiben am Boden, langsam zur anderen Seite.'] };
  // Hinweis: legL/legR werden für beide Beine gleich gesetzt (gemeinsam schwenken)

  // Komplexe
  M.hangClean = { view: 'side', eq: 'bb', target: ['glutes', 'traps', 'quads'], scene: sideFloor,
    base: with_(STAND, { thN: 14, shN: -10, thF: 14, shF: -10, t: 160, handN: [106, 124], handF: [106, 124] }),
    barAt: (j) => P(j.handN.x, j.handN.y),
    frames: [{ d: 700, p: {} }, { d: 260, p: { ankle: [100, 172], thN: 0, shN: 0, thF: 0, shF: 0, t: 186, ftN: 60, ftF: 60, handN: [104, 96], handF: [104, 96] } },
      { d: 360, p: { thN: 40, shN: -22, thF: 40, shF: -22, t: 176, handN: [112, 58], handF: [112, 58], armBend: 1 } }, { d: 700, p: { handN: [112, 56], handF: [112, 56], armBend: 1 } }],
    cues: ['Stange auf Oberschenkelhöhe, Rücken gerade.', 'Explosiv Hüfte strecken und Schultern hochziehen.', 'Unter die Stange tauchen und vorne auf den Schultern fangen.'] };
  M.complex = { view: 'side', eq: 'db', target: ['quads', 'delts', 'biceps'], scene: sideFloor, base: with_(STAND, {}),
    frames: [{ d: 600, p: {} }, { d: 700, p: { thN: 24, shN: -12, thF: 24, shF: -12, t: 110 } }, { d: 600, p: {} }, { d: 600, p: { fN: 160, fF: 160, aN: 10, aF: 10 } },
      { d: 700, p: { aN: 176, fN: 178, aF: 176, fF: 178 } }, { d: 600, p: { fN: 160, fF: 160, aN: 10, aF: 10 } }, { d: 800, p: with_(squatBottom, { fN: 160, fF: 160, aN: 40, aF: 40 }) }, { d: 500, p: {} }],
    cues: ['Übungen ohne Absetzen hintereinander: RDL → Curl → Drücken → Kniebeuge.', 'Leichtes Gewicht, saubere Technik.', 'Fließende Übergänge, gleichmäßig atmen.'] };

  M.generic = { view: 'side', eq: 'none', target: [], scene: sideFloor, base: with_(STAND, {}),
    frames: [{ d: 1200, p: {} }, { d: 1200, p: { aN: 8, aF: 8 } }], cues: ['Kontrollierte Ausführung, volle Bewegungsamplitude.', 'Gleichmäßig atmen.'] };

  // ---------- Zuordnung Übungsname → Animation ----------
  const MAP = [
    [/9 minute/i, 'nineMin'], [/zirkel|circuit|burpee/i, 'burpee'], [/hiit|hampel|jumping/i, 'jacks'], [/box/i, 'boxing'], [/jogg|lauf|\brun/i, 'jog'],
    [/romanian|rdl|rumän/i, 'rdl'], [/kreuzheben|deadlift/i, 'deadlift'],
    [/bulgarian|split squat|ausfallschritt|lunge/i, 'splitSquat'], [/front.?kniebeuge|front.?squat/i, 'frontSquat'], [/kniebeuge|squat/i, 'squat'],
    [/shrugs? lh|lh.?shrug|langhantel.?shrug/i, 'shrugBB'], [/shrug/i, 'shrugDB'],
    [/klimmz|pull.?up|chin.?up/i, 'pullup'], [/hanging leg|hängend/i, 'legRaise'],
    [/schrägbank|incline/i, 'inclineDB'], [/enges bank|close.?grip/i, 'benchClose'], [/bankdr|bench/i, 'bench'],
    [/landmine ext/i, 'landmineExt'], [/landmine row/i, 'landmineRow'], [/einarmiges rudern|one.?arm row|kh.?rudern/i, 'rowDB'], [/rudern|row/i, 'rowDB'],
    [/reverse wrist/i, 'revWristCurl'], [/wrist curl|handgelenk/i, 'wristCurl'], [/reverse curl/i, 'curlBB'], [/zottman/i, 'zottman'], [/cross.?body/i, 'crossHammer'], [/hammer/i, 'hammer'], [/curl/i, 'curlAlt'],
    [/^dips|dips\b/i, 'dips'], [/farmer/i, 'farmer'], [/suitcase/i, 'suitcase'],
    [/wipers|scheibenwischer/i, 'wipers'], [/hip raise|hüft/i, 'hipTwist'], [/plank get|plank up/i, 'plankUp'], [/plank back|plank reach/i, 'plankReach'], [/plank|unterarmstütz/i, 'plankUp'],
    [/dead bug/i, 'deadBug'], [/ab roller|ab wheel|bauchroller/i, 'abRoller'], [/crunch/i, 'crunch'], [/hollow/i, 'hollow'], [/v.?ups?/i, 'vup'],
    [/beinheben|leg raise/i, 'legLower'], [/superman/i, 'superman'],
    [/seitheben|lateral/i, 'lateral'], [/frontheben|front raise/i, 'front'], [/reverse fly|butterfly reverse|reverse flys/i, 'reverseFly'], [/face pull/i, 'facePull'],
    [/ytw/i, 'ytw'], [/external rot|außenrot/i, 'extRot'], [/nacken/i, 'pressBehind'], [/arnold/i, 'arnold'], [/military|schulterdr|overhead press|ohp/i, 'pressBB'],
    [/trizepsdr|overhead ext|french/i, 'overheadExt'], [/kickback/i, 'kickback'],
    [/reverse wrist/i, 'revWristCurl'], [/wrist curl|handgelenk/i, 'wristCurl'], [/pinch/i, 'pinch'],
    [/dumbbell complex|complex/i, 'complex'], [/hang clean|clean/i, 'hangClean'],
  ];
  const moveKeyFor = (name) => { const hit = MAP.find(([re]) => re.test(name || '')); return hit ? hit[1] : 'generic'; };

  // ---------- Interpolation & Abspielen ----------
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  function lerpPose(a, b, t) {
    const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const va = a[k]; const vb = b[k];
      if (vb === undefined || vb === null) { o[k] = va; continue; }
      if (va === undefined || va === null) { o[k] = vb; continue; }
      if (Array.isArray(va) && Array.isArray(vb)) o[k] = va.map((x, i) => x + (vb[i] - x) * t);
      else if (typeof va === 'number' && typeof vb === 'number') o[k] = va + (vb - va) * t;
      else o[k] = t < 0.5 ? va : vb;
    }
    return o;
  }
  function framePoses(m) {
    return m.frames.map((f) => {
      const p = Object.assign({}, m.base, f.p);
      for (const k of Object.keys(f.p)) if (f.p[k] === null) delete p[k];
      if (m === M.wipers) { p.legR = p.legL; } // gemeinsam schwenken
      return p;
    });
  }
  function poseAt(m, poses, time) {
    const total = m.frames.reduce((t, f) => t + f.d, 0);
    let t = time % total;
    for (let i = 0; i < m.frames.length; i++) {
      const d = m.frames[i].d;
      if (t <= d) {
        const a = poses[i]; const b = poses[(i + 1) % poses.length];
        const k = m.frames[i].ease === 'linear' ? t / d : ease(t / d);
        // Anker-Wechsel (ankle ↔ Hüfte) sauber behandeln
        if (!!a.ankle !== !!b.ankle) {
          const ja = sidePose(a); const jb = sidePose(b);
          const A = Object.assign({}, a, { x: ja.hip.x, y: ja.hip.y }); delete A.ankle;
          const B = Object.assign({}, b, { x: jb.hip.x, y: jb.hip.y }); delete B.ankle;
          return lerpPose(A, B, k);
        }
        return lerpPose(a, b, k);
      }
      t -= d;
    }
    return poses[0];
  }
  function drawPose(m, p) { return m.view === 'front' ? drawFront(p, m) : drawSide3(p, m); }

  /** Einheitlicher Bildausschnitt je Übung: Figur samt Geräten über alle Phasen vermessen und einpassen. */
  function fitFor(m) {
    if (m._fit !== undefined) return m._fit;
    m._fit = '';
    if (typeof document === 'undefined' || !document.body) return '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 200 200'); svg.setAttribute('width', '200'); svg.setAttribute('height', '200');
    svg.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none';
    document.body.appendChild(svg);
    const poses = framePoses(m); const total = m.frames.reduce((t, f) => t + f.d, 0);
    let x0 = 1e9; let y0 = 1e9; let x1 = -1e9; let y1 = -1e9;
    const R = svg.getBoundingClientRect();
    for (let i = 0; i < 16; i++) {
      svg.innerHTML = DEFS + drawPose(m, poseAt(m, poses, (total * i) / 16));
      for (const el of svg.children) {
        if (el.tagName === 'defs' || el.classList.contains('bg')) continue;
        const b = el.getBoundingClientRect();
        if (!b.width && !b.height) continue;
        x0 = Math.min(x0, b.left - R.left); y0 = Math.min(y0, b.top - R.top); x1 = Math.max(x1, b.right - R.left); y1 = Math.max(y1, b.bottom - R.top);
      }
    }
    svg.remove();
    if (x1 <= x0 || y1 <= y0) return '';
    const bw = x1 - x0; const bh = y1 - y0;
    const s = Math.min(1.3, 184 / bw, 168 / bh);
    const tx = 100 - s * (x0 + bw / 2); const ty = 182 - s * y1;
    m._fit = `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})`;
    return m._fit;
  }
  function svgFor(m, p, size = 220) {
    const fit = fitFor(m);
    return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" style="display:block;max-width:100%;height:auto">${DEFS}<g transform="${fit}">${drawPose(m, p)}</g></svg>`;
  }

  /** Startet die Animation in `el`. Gibt eine Stopp-Funktion zurück. */
  function play(el, key) {
    const m = M[key] || M.generic;
    const poses = framePoses(m);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0; let start = 0; let stopped = false;
    el.innerHTML = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto">${DEFS}<g transform="${fitFor(m)}"></g></svg>`;
    const g = el.querySelector('svg > g');
    const tick = (ts) => {
      if (stopped) return;
      if (!start) start = ts;
      g.innerHTML = drawPose(m, poseAt(m, poses, ts - start));
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }

  // Kamera: Übungen für Rücken/Beinbeuger/Trizeps schräg von hinten zeigen
  for (const k of ['squat', 'deadlift', 'rdl', 'rowDB', 'landmineRow', 'pullup', 'facePull', 'overheadExt', 'kickback', 'landmineExt']) M[k].yaw = -45;
  // Griffhaltung der Kurzhanteln (Unterarmdrehung): neutral = 90°, Obergriff = 180°
  for (const k of ['hammer', 'crossHammer', 'farmer', 'suitcase', 'rowDB', 'kickback', 'splitSquat', 'complex']) M[k].rot = 90;
  for (const k of ['front', 'inclineDB', 'revWristCurl']) M[k].rot = 180;
  M.arnold.frames = [{ d: 900, p: { rotN: 0, rotF: 0 } }, { d: 900, p: { handN: [104, 6], handF: [104, 6], rotN: 180, rotF: 180 } }];
  Object.assign(M.superman, { yaw: 40, pitch: 32 }); Object.assign(M.deadBug, { yaw: 20, pitch: 50 });
  // Griffbreite (Abstand der Hände von der Körpermitte)
  Object.assign(M.squat, { gripZ: 24 }); Object.assign(M.bench, { gripZ: 22 }); Object.assign(M.benchClose, { gripZ: 15 });
  Object.assign(M.pullup, { gripZ: 21 }); Object.assign(M.landmineRow, { gripZ: 4 }); Object.assign(M.landmineExt, { gripZ: 4 });
  Object.assign(M.facePull, { gripZ: 8 }); Object.assign(M.abRoller, { gripZ: 8 }); Object.assign(M.curlBB, { gripZ: 17 });
  M.nineMin = Object.assign({}, M.jacks, { cues: ['60 Sek. Erwärmung, z. B. Hampelmann oder lockeres Hüpfen.', '3 Dehnübungen à 8 Wdh. in 2 Runden, danach 3 Minuten Intervalle mit dem Timer (Tab Stoppuhr → 9-Min-Workout).', 'Zum Schluss eine Cool-down-Übung mit 8 Wdh.'] });
  window.Moves = { M, moveKeyFor, play, svgFor, framePoses, poseAt, cuesFor: (key) => (M[key] || M.generic).cues };
})();
