// Übungsanimationen: gezeichnete Figur (grau), trainierte Muskeln rot, Geräte dunkel.
// Seitenansicht (Blick nach rechts) oder Frontansicht. Posen werden zwischen Keyframes interpoliert.
(function () {
  'use strict';
  const L = { uarm: 27, farm: 24, hand: 6, torso: 46, neck: 5, head: 9.5, thigh: 40, shin: 38, foot: 13 };
  const C = { near: '#C9CED5', far: '#A9B0B9', line: '#8E96A0', muscle: '#E2513F', muscleFar: '#B8483A', eq: '#30353C', eqLight: '#5B626B', floor: '#D7DBE0', bench: '#596069' };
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
  function capsule(p1, p2, r1, r2) {
    const len = dist(p1, p2) || 0.001;
    const dx = (p2.x - p1.x) / len; const dy = (p2.y - p1.y) / len;
    const nx = -dy; const ny = dx;
    const f = (v) => v.toFixed(2);
    return `M${f(p1.x + nx * r1)} ${f(p1.y + ny * r1)} L${f(p2.x + nx * r2)} ${f(p2.y + ny * r2)} A${f(r2)} ${f(r2)} 0 0 0 ${f(p2.x - nx * r2)} ${f(p2.y - ny * r2)} L${f(p1.x - nx * r1)} ${f(p1.y - ny * r1)} A${f(r1)} ${f(r1)} 0 0 0 ${f(p1.x + nx * r1)} ${f(p1.y + ny * r1)} Z`;
  }
  const pathEl = (d, fill, stroke = C.line, sw = 0.8) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const seg = (p1, p2, r1, r2, fill) => pathEl(capsule(p1, p2, r1, r2), fill);
  /** Muskel-Overlay: schmalere Kapsel, zur Seite `side` (+1 links der Laufrichtung) versetzt. */
  function muscle(p1, p2, r1, r2, side, color = C.muscle, shrink = 0.55, along = [0.12, 0.82]) {
    const len = dist(p1, p2) || 0.001;
    const dx = (p2.x - p1.x) / len; const dy = (p2.y - p1.y) / len;
    const nx = -dy * side; const ny = dx * side;
    const off = Math.max(r1, r2) * 0.42;
    const a = P(p1.x + dx * len * along[0] + nx * off, p1.y + dy * len * along[0] + ny * off);
    const b = P(p1.x + dx * len * along[1] + nx * off, p1.y + dy * len * along[1] + ny * off);
    return pathEl(capsule(a, b, r1 * shrink, r2 * shrink), color, 'none', 0);
  }
  const circle = (p, r, fill, stroke = 'none', sw = 0) => `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const line = (a, b, w, color = C.eq) => `<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rect = (x, y, w, h, fill, rot = 0, cx = x, cy = y, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${rot ? `transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;

  function dumbbell(h, a = 0, far = false) {
    // Kurzhantel seitlich: Scheibe als Kreis an der Hand
    const c = far ? C.eqLight : C.eq;
    return circle(h, 7.2, c) + circle(h, 2.6, far ? '#7B828B' : '#565D66');
  }
  const plateDisc = (p, r = 15, far = false) => circle(p, r, far ? C.eqLight : C.eq) + circle(p, r * 0.28, '#6B727B') + circle(p, 2, '#9AA1AA');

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
      j['toe' + s] = add(j['ank' + s], p['ft' + s] ?? 90, L.foot);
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

  function drawSide(p, m) {
    let j = sidePose(p);
    if (m.handsOnBar && m.barAt) {
      const bar = m.barAt(j, p);
      p = Object.assign({}, p, { handN: [bar.x, bar.y], handF: [bar.x, bar.y] });
      j = sidePose(p);
    }
    const T = new Set(m.target || []);
    const out = [];
    const limbArm = (s, col, mcol) => {
      out.push(seg(j.sh, j['elb' + s], 5.2, 4.2, col));
      if (T.has('biceps')) out.push(muscle(j.sh, j['elb' + s], 5.2, 4.2, p.bicepsSide ?? -1, mcol));
      if (T.has('triceps')) out.push(muscle(j.sh, j['elb' + s], 5.2, 4.2, -(p.bicepsSide ?? -1), mcol));
      out.push(seg(j['elb' + s], j['wr' + s], 4.1, 3.0, col));
      if (T.has('forearm')) out.push(muscle(j['elb' + s], j['wr' + s], 4.1, 3.0, 1, mcol, 0.6, [0.1, 0.6]));
      out.push(seg(j['wr' + s], j['hand' + s], 3.0, 3.2, col));
    };
    const limbLeg = (s, col, mcol) => {
      out.push(seg(j.hip, j['knee' + s], 7.4, 5.2, col));
      if (T.has('quads')) out.push(muscle(j.hip, j['knee' + s], 7.4, 5.2, p.quadSide ?? -1, mcol));
      if (T.has('hams')) out.push(muscle(j.hip, j['knee' + s], 7.4, 5.2, -(p.quadSide ?? -1), mcol));
      out.push(seg(j['knee' + s], j['ank' + s], 5.0, 3.4, col));
      if (T.has('calves')) out.push(muscle(j['knee' + s], j['ank' + s], 5.0, 3.4, -(p.quadSide ?? -1), mcol, 0.6, [0.1, 0.55]));
      out.push(seg(j['ank' + s], j['toe' + s], 3.2, 2.4, col));
    };
    const eqHands = (far) => {
      const s = far ? 'F' : 'N';
      if (m.eq === 'db' || (m.eq === 'db1' && !far)) out.push(dumbbell(j['hand' + s], 0, far));
      if (m.eq === 'plate' && !far) out.push(rect(j['hand' + s].x - 2.5, j['hand' + s].y - 4, 5, 26, C.eq, 0, 0, 0, 2));
    };
    // Hintergrund-Geräte
    if (m.scene) out.push(m.scene(j, p));
    // ferne Seite
    if (!m.hideFarLeg) limbLeg('F', C.far, C.muscleFar);
    if (!m.hideFarArm) { limbArm('F', C.far, C.muscleFar); eqHands(true); }
    // Rumpf
    const hipBack = add(j.hip, p.t, 2);
    out.push(seg(hipBack, j.sh, 9.5, 10.5, C.near));
    const front = 1; // Brust/Bauch liegt bei Blick nach rechts auf der Vorderseite
    if (T.has('chest')) out.push(muscle(add(j.hip, p.t, 22), j.sh, 7.5, 8.5, front, C.muscle, 0.55, [0.25, 0.85]));
    if (T.has('abs')) out.push(muscle(j.hip, j.sh, 8, 8, front, C.muscle, 0.55, [0.05, 0.55]));
    if (T.has('obliques')) out.push(muscle(j.hip, j.sh, 8, 8, front, C.muscle, 0.42, [0.1, 0.5]));
    if (T.has('back')) out.push(muscle(j.hip, j.sh, 9, 9.5, -front, C.muscle, 0.55, [0.2, 0.9]));
    if (T.has('lowback')) out.push(muscle(j.hip, j.sh, 9, 9, -front, C.muscle, 0.5, [0.0, 0.45]));
    if (T.has('glutes')) out.push(circle(add(add(j.hip, p.t + 90, -5.5), p.t, 1), 6.2, C.muscle));
    if (T.has('traps')) out.push(muscle(add(j.sh, p.t, -10), add(j.sh, p.t, 6), 5, 4, -front, C.muscle, 0.7, [0, 1]));
    // Kopf
    out.push(seg(j.sh, add(j.sh, p.t + (p.hd || 0), L.neck + 2), 3.6, 3.4, C.near));
    out.push(circle(j.headC, L.head, C.near, C.line, 0.8));
    out.push(circle(add(j.headC, p.t + (p.hd || 0) - 90, L.head - 2.6), 1.1, C.line));
    // Hantelstange (Stirnansicht) an der nahen Hand
    if (m.eq === 'bb') out.push(plateDisc(m.barAt ? m.barAt(j, p) : j.handN, m.plateR || 15, false));
    // nahe Seite
    limbLeg('N', C.near, C.muscle);
    limbArm('N', C.near, C.muscle);
    if (T.has('delts')) out.push(circle(add(j.sh, angTo(j.sh, j.elbN), 3), 4.6, C.muscle));
    eqHands(false);
    if (m.fg) out.push(m.fg(j, p));
    return out.join('');
  }

  // ---------- Frontansicht ----------
  function drawFront(p, m) {
    const T = new Set(m.target || []);
    const out = [];
    const ts = p.ts ?? 1; // Rumpf-Verkürzung (z. B. vorgebeugt)
    const pel = P(p.x ?? 100, p.y ?? 100);
    const neck = P(pel.x + (p.lean || 0), pel.y - L.torso * ts);
    const shY = neck.y + 4 - (p.shrug || 0);
    if (m.scene) out.push(m.scene(p, pel));
    const side = (s) => {
      const shP = P(neck.x + s * 15, shY);
      const hipP = P(pel.x + s * 8, pel.y);
      // Bein
      const la = p['leg' + (s < 0 ? 'L' : 'R')] ?? 4;
      const ka = p['knee' + (s < 0 ? 'L' : 'R')] ?? la;
      const knee = P(hipP.x + s * L.thigh * Math.sin(rad(la)) * (p.legS ?? 1), hipP.y + L.thigh * Math.cos(rad(la)) * (p.legS ?? 1));
      const ank = P(knee.x + s * L.shin * Math.sin(rad(ka)) * (p.legS ?? 1), knee.y + L.shin * Math.cos(rad(ka)) * (p.legS ?? 1));
      out.push(seg(hipP, knee, 7.2, 5.2, C.near));
      if (T.has('quads')) out.push(muscle(hipP, knee, 7.2, 5.2, 0, C.muscle, 0.55));
      out.push(seg(knee, ank, 5, 3.5, C.near));
      out.push(seg(ank, P(ank.x + s * 4, ank.y + 3), 3.2, 2.6, C.near));
      return { shP, hipP };
    };
    const L1 = side(-1); const R1 = side(1);
    // Rumpf (Trapez)
    const tw = 15; const hw = 10;
    out.push(pathEl(`M${neck.x - tw} ${shY - 1} Q${neck.x} ${shY - 6} ${neck.x + tw} ${shY - 1} L${pel.x + hw} ${pel.y + 3} Q${pel.x} ${pel.y + 7} ${pel.x - hw} ${pel.y + 3} Z`, C.near));
    if (T.has('abs')) out.push(rect(pel.x - 5, neck.y + (pel.y - neck.y) * 0.42, 10, (pel.y - neck.y) * 0.5, C.muscle, 0, 0, 0, 4));
    if (T.has('obliques')) { out.push(rect(pel.x - 10, neck.y + (pel.y - neck.y) * 0.5, 4, (pel.y - neck.y) * 0.38, C.muscle, 0, 0, 0, 2)); out.push(rect(pel.x + 6, neck.y + (pel.y - neck.y) * 0.5, 4, (pel.y - neck.y) * 0.38, C.muscle, 0, 0, 0, 2)); }
    if (T.has('chest')) out.push(rect(pel.x - 12, shY + 2, 24, (pel.y - neck.y) * 0.25, C.muscle, 0, 0, 0, 5));
    if (T.has('traps')) out.push(pathEl(`M${neck.x - 11} ${shY - 1} Q${neck.x} ${shY - 9 - (p.shrug || 0) * 0.3} ${neck.x + 11} ${shY - 1} Z`, C.muscle, 'none', 0));
    // Kopf (vorgebeugt: Kopf vor dem Oberkörper, tiefer)
    if (ts < 0.8) out.push(circle(P(neck.x, shY + 3), L.head, C.near, C.line, 0.8));
    else {
      out.push(seg(P(neck.x, shY), P(neck.x, shY - 8), 3.6, 3.4, C.near));
      out.push(circle(P(neck.x, shY - 8 - L.head + 1), L.head, C.near, C.line, 0.8));
    }
    // Arme
    for (const [s, B] of [[-1, L1], [1, R1]]) {
      const k = s < 0 ? 'L' : 'R';
      const a = p['a' + k] ?? 6; const f = p['f' + k] ?? a;
      const us = p['us' + k] ?? 1; const fs = p['fs' + k] ?? 1;
      const elb = P(B.shP.x + s * L.uarm * us * Math.sin(rad(a)), B.shP.y + L.uarm * us * Math.cos(rad(a)));
      const wr = P(elb.x + s * L.farm * fs * Math.sin(rad(f)), elb.y + L.farm * fs * Math.cos(rad(f)));
      if (T.has('delts')) out.push(circle(P(B.shP.x + s * 1, B.shP.y + 1), 6.4, C.muscle));
      out.push(seg(B.shP, elb, 5, 4.2, C.near));
      if (T.has('biceps') || T.has('triceps')) out.push(muscle(B.shP, elb, 5, 4.2, 0, C.muscle, 0.55));
      out.push(seg(elb, wr, 4.1, 3.2, C.near));
      out.push(circle(wr, 3.3, C.near, C.line, 0.8));
      if (T.has('delts')) out.push(circle(P(B.shP.x + s * 1.5, B.shP.y + 1.5), 4.6, C.muscle));
      if (m.eq === 'db' || (m.eq === 'db1' && s > 0)) out.push(rect(wr.x - 7, wr.y - 2.2, 14, 4.4, C.eq, 0, 0, 0, 2) + rect(wr.x - 9, wr.y - 5.5, 4, 11, C.eq, 0, 0, 0, 1.5) + rect(wr.x + 5, wr.y - 5.5, 4, 11, C.eq, 0, 0, 0, 1.5));
      if (m.eq === 'band' && m.bandTo) out.push(line(wr, m.bandTo(s, p), 1.4, C.eqLight));
    }
    if (m.fg) out.push(m.fg(p, pel));
    return out.join('');
  }

  // ---------- Szenen-Helfer ----------
  const floor = (y = GROUND) => line(P(-20, y), P(220, y), 2.4, C.floor);
  const bench = (x, y, w, h = 7, legs = true) => rect(x, y, w, h, C.bench, 0, 0, 0, 3) + (legs ? line(P(x + 8, y + h), P(x + 8, GROUND), 3, C.bench) + line(P(x + w - 8, y + h), P(x + w - 8, GROUND), 3, C.bench) : '');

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
  M.zottman = with_(M.curlAlt, { target: ['biceps', 'forearm'], frames: [{ d: 700, p: {} }, { d: 500, p: { fN: 158, fF: 158, aN: 12, aF: 12 } }, { d: 900, p: {} }],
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

  // Klimmzüge / Beinheben hängend
  const hangScene = () => line(P(40, 16), P(170, 16), 4, C.eq);
  M.pullup = { view: 'side', eq: 'none', target: ['back', 'biceps'], scene: hangScene,
    base: { x: 98, y: 120, t: 182, handN: [104, 16], handF: [104, 16], armBend: -1, thN: 10, shN: -62, thF: 16, shF: -58, ftN: 30, ftF: 30 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { y: 80, x: 96 } }],
    cues: ['Schulterbreit im Obergriff hängen, Schultern aktiv nach unten.', 'Brust zur Stange ziehen, bis das Kinn über der Stange ist.', 'Kontrolliert ganz ablassen, kein Schwung.'] };
  M.legRaise = { view: 'side', eq: 'none', target: ['abs'], scene: hangScene,
    base: { x: 98, y: 118, t: 182, handN: [100, 16], handF: [100, 16], armBend: -1, thN: 4, shN: -14, thF: 4, shF: -14, ftN: 40, ftF: 40 },
    frames: [{ d: 1000, p: {} }, { d: 1000, p: { thN: 98, shN: 92, thF: 98, shF: 92, ftN: 160, ftF: 160, x: 92 } }],
    cues: ['Ruhig hängen, Schultern aktiv.', 'Beine gestreckt oder angewinkelt bis Hüfthöhe heben.', 'Langsam ablassen, nicht schwingen.'] };
  M.dips = { view: 'side', eq: 'none', target: ['triceps', 'chest'],
    scene: () => line(P(60, 98), P(150, 98), 4, C.eq) + line(P(80, 98), P(80, 182), 3, C.bench) + line(P(130, 98), P(130, 182), 3, C.bench) + floor(),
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
    scene: () => line(P(10, 150), P(190, 150), 2.4, C.floor),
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
  function drawPose(m, p) { return m.view === 'front' ? drawFront(p, m) : drawSide(p, m); }

  function svgFor(m, p, size = 220) {
    return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" style="display:block;max-width:100%;height:auto">${drawPose(m, p)}</svg>`;
  }

  /** Startet die Animation in `el`. Gibt eine Stopp-Funktion zurück. */
  function play(el, key) {
    const m = M[key] || M.generic;
    const poses = framePoses(m);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0; let start = 0; let stopped = false;
    const tick = (ts) => {
      if (stopped) return;
      if (!start) start = ts;
      el.innerHTML = svgFor(m, poseAt(m, poses, ts - start));
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }

  M.nineMin = Object.assign({}, M.jacks, { cues: ['60 Sek. Erwärmung, z. B. Hampelmann oder lockeres Hüpfen.', '3 Dehnübungen à 8 Wdh. in 2 Runden, danach 3 Minuten Intervalle mit dem Timer (Tab Stoppuhr → 9-Min-Workout).', 'Zum Schluss eine Cool-down-Übung mit 8 Wdh.'] });
  window.Moves = { M, moveKeyFor, play, svgFor, framePoses, poseAt, cuesFor: (key) => (M[key] || M.generic).cues };
})();
