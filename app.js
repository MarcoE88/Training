'use strict';
/* Sport – 5/3/1 Pervertor Trainingsplan (Web-App). Alle Daten bleiben lokal auf dem Gerät. */

const SEED = {"number":61,"name":"Zyklus 061","program":"5/3/1 Pervertor","roundingStep":2.5,"barWeight":0.0,"pervertorSets":5,"notes":"Gewichte = nur Scheiben (Stange ~17 kg und Kurzhantelgriffe je 6 kg nicht mitgezählt). Plus-Sätze: sauber so viele Wdh. wie möglich, 1–2 Wdh. vor Muskelversagen stoppen.","mainLifts":[{"name":"Kniebeuge","oneRepMax":155.0,"trainingMax":140.0,"previousTrainingMax":135.0,"increment":5.0,"order":0},{"name":"Bankdrücken","oneRepMax":95.0,"trainingMax":85.0,"previousTrainingMax":82.5,"increment":2.5,"order":1},{"name":"Kreuzheben","oneRepMax":160.0,"trainingMax":145.0,"previousTrainingMax":140.0,"increment":5.0,"order":2},{"name":"Military Press","oneRepMax":60.0,"trainingMax":55.0,"previousTrainingMax":52.5,"increment":2.5,"order":3}],"days":[{"weekday":1,"name":"Kniebeuge","mainLift":"Kniebeuge","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"HIIT","kind":"cardio","sets":1,"reps":"10","unit":"Min.","weight":0.0,"increment":2.5,"remark":"30/60 Sek.","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Boxing","kind":"cardio","sets":1,"reps":"15","unit":"Min.","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Romanian Deadlift","kind":"assistance","sets":3,"reps":"8","unit":"","weight":105.0,"increment":5.0,"remark":"kontrolliert","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Bulgarian Split Squat","kind":"assistance","sets":3,"reps":"8","unit":"","weight":0.0,"increment":2.5,"remark":"je Bein","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"KH-Shrugs","kind":"assistance","sets":3,"reps":"12","unit":"","weight":30.0,"increment":2.5,"remark":"je Hand, oben 1 Sek. halten","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":2,"name":"Bankdrücken","mainLift":"Bankdrücken","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Joggen","kind":"cardio","sets":1,"reps":"10","unit":"km","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Klimmzüge","kind":"assistance","sets":4,"reps":"6-10","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"KH-Schrägbankdrücken","kind":"assistance","sets":3,"reps":"8-12","unit":"","weight":22.5,"increment":2.5,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Landmine Extensions","kind":"assistance","sets":3,"reps":"15","unit":"","weight":45.0,"increment":5.0,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Reverse Curls LH (Obergriff)","kind":"assistance","sets":3,"reps":"10-12","unit":"","weight":25.0,"increment":5.0,"remark":"Brachialis","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Hanging Leg Raises","kind":"assistance","sets":3,"reps":"12","unit":"","weight":0.0,"increment":2.5,"remark":"vom Freitag hierher","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":3,"name":"Military Press","mainLift":"Military Press","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"HIIT","kind":"cardio","sets":1,"reps":"10","unit":"Min.","weight":0.0,"increment":2.5,"remark":"30/60 Sek.","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Landmine Row","kind":"assistance","sets":4,"reps":"10","unit":"","weight":35.0,"increment":5.0,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Dips","kind":"assistance","sets":3,"reps":"20","unit":"","weight":5.0,"increment":2.5,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Farmer's Walk KH","kind":"assistance","sets":3,"reps":"40","unit":"m","weight":30.0,"increment":2.5,"remark":"je Hand; Trapez + Griff","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Suitcase Carry KH","kind":"assistance","sets":3,"reps":"30","unit":"m","weight":30.0,"increment":2.5,"remark":"je Seite, aufrecht bleiben","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":4,"name":"Kreuzheben","mainLift":"Kreuzheben","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Joggen","kind":"cardio","sets":1,"reps":"10","unit":"km","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Frontkniebeuge","kind":"assistance","sets":3,"reps":"10","unit":"","weight":12.5,"increment":5.0,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Einarmiges Rudern","kind":"assistance","sets":3,"reps":"12","unit":"","weight":32.5,"increment":2.5,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Shrugs LH","kind":"assistance","sets":3,"reps":"12","unit":"","weight":100.0,"increment":5.0,"remark":"oben 1 Sek. halten","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Zottman Curls","kind":"assistance","sets":3,"reps":"10","unit":"","weight":12.5,"increment":2.5,"remark":"Brachialis, langsam ablassen","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":5,"name":"Core","mainLift":"","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"HIIT","kind":"cardio","sets":1,"reps":"10","unit":"Min.","weight":0.0,"increment":2.5,"remark":"30/60 Sek.","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Boxing","kind":"cardio","sets":1,"reps":"15","unit":"Min.","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Wipers","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Hip Raise Twists","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Plank Get Ups","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Plank Back Reach","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Dead Bug","kind":"assistance","sets":3,"reps":"12","unit":"","weight":0.0,"increment":2.5,"remark":"je Seite, unterer Rücken am Boden","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Ab Roller","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Crunches","kind":"assistance","sets":3,"reps":"20","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Hollow Hold","kind":"assistance","sets":3,"reps":"1","unit":"Min.","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"V-Ups","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Liegendes Beinheben","kind":"assistance","sets":3,"reps":"15","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Superman Hold","kind":"assistance","sets":3,"reps":"30","unit":"Sek.","weight":0.0,"increment":2.5,"remark":"Boden","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":6,"name":"Schultern & Unterarme","mainLift":"","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Joggen","kind":"cardio","sets":1,"reps":"10","unit":"km","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Boxing","kind":"cardio","sets":1,"reps":"15","unit":"Min.","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Seitheben","kind":"assistance","sets":3,"reps":"20","unit":"","weight":7.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Frontheben","kind":"assistance","sets":3,"reps":"15","unit":"","weight":7.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Reverse Flys","kind":"assistance","sets":3,"reps":"20","unit":"","weight":7.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Face Pulls","kind":"assistance","sets":3,"reps":"20","unit":"","weight":17.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"YTW Raises","kind":"assistance","sets":2,"reps":"10","unit":"","weight":2.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"External Rotations","kind":"assistance","sets":3,"reps":"15","unit":"","weight":2.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Nackendrücken","kind":"assistance","sets":2,"reps":"12","unit":"","weight":12.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Trizepsdrücken stehend","kind":"assistance","sets":3,"reps":"15","unit":"","weight":12.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"KH-Kickbacks","kind":"assistance","sets":3,"reps":"15","unit":"","weight":7.5,"increment":2.5,"remark":"Trizeps seitlicher Kopf, oben 1 Sek. halten","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Wrist Curls","kind":"assistance","sets":3,"reps":"20","unit":"","weight":12.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Reverse Wrist Curls","kind":"assistance","sets":3,"reps":"20","unit":"","weight":7.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Plate Pinch Hold","kind":"assistance","sets":3,"reps":"30","unit":"Sek.","weight":12.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Cross-Body Hammer Curls","kind":"assistance","sets":3,"reps":"10","unit":"","weight":15.0,"increment":2.5,"remark":"Brachialis, je Arm","deloadSets":2,"deloadReps":"","tmLift":"","tmPercent":0.0}]},{"weekday":7,"name":"Arme","mainLift":"","exercises":[{"name":"9 Minute Workout","kind":"cardio","sets":0,"reps":"","unit":"","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Joggen","kind":"cardio","sets":1,"reps":"10","unit":"km","weight":0.0,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Dumbbell Complex","kind":"assistance","sets":3,"reps":"8","unit":"","weight":2.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Hang Cleans","kind":"assistance","sets":3,"reps":"8","unit":"","weight":35.0,"increment":5.0,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Arnold Press","kind":"assistance","sets":3,"reps":"12","unit":"","weight":22.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Biceps Curls","kind":"assistance","sets":3,"reps":"12","unit":"","weight":22.5,"increment":2.5,"remark":"","deloadSets":0,"deloadReps":"","tmLift":"","tmPercent":0.0},{"name":"Hammer Curls","kind":"assistance","sets":4,"reps":"8-10","unit":"","weight":22.5,"increment":2.5,"remark":"","deloadSets":3,"deloadReps":"12","tmLift":"","tmPercent":0.0},{"name":"Enges Bankdrücken","kind":"assistance","sets":3,"reps":"8","unit":"","weight":50.0,"increment":5.0,"remark":"","deloadSets":2,"deloadReps":"","tmLift":"Bankdrücken","tmPercent":0.6}]}]};
const APP_VERSION = 22;
const STORE_KEY = 'sport531.v1';

const WAVE = [
  { title: '5er-Woche', percents: [0.65, 0.75, 0.85], reps: ['5', '5', '5+'], perv: 0, pervReps: 5 },
  { title: '3er-Woche', percents: [0.70, 0.80, 0.90], reps: ['3', '3', '3+'], perv: 1, pervReps: 3 },
  { title: '5/3/1-Woche', percents: [0.75, 0.85, 0.95], reps: ['5', '3', '1+'], perv: 2, pervReps: 1 },
  { title: 'Deload', percents: [0.40, 0.50, 0.60], reps: ['5', '5', '5'], perv: null, pervReps: 0 },
];
const WEEKDAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const LIFT_COLORS = ['#F4542E', '#2E86F4', '#2EAF6A', '#9B59D0', '#F0A800'];
const UNITS = [['', 'Wdh.'], ['Min.', 'Minuten'], ['Sek.', 'Sekunden'], ['m', 'Meter'], ['km', 'Kilometer']];

// ---------- Hilfsfunktionen ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const round2 = (n) => Math.round(n * 1000) / 1000;
const fmt = (n, max = 2) => Number(n || 0).toLocaleString('de-DE', { maximumFractionDigits: max });
const fmtIn = (n, max = 2) => Number(n || 0).toLocaleString('de-DE', { maximumFractionDigits: max, useGrouping: false });
const LB = 2.20462262;
const isImp = () => !!(state.settings && state.settings.units === 'imperial');
const wUnit = () => (isImp() ? 'lb' : 'kg');
const toW = (k) => (isImp() ? Number(k || 0) * LB : Number(k || 0));
const fromW = (v) => (isImp() ? round2(v / LB) : v);
const wDec = () => (isImp() ? 1 : 2);
const kg = (n) => `${fmt(toW(n), wDec())} ${wUnit()}`;
/** Strecken im imperialen System umrechnen (km → mi, m → yd). */
function distDisp(reps, unit) {
  if (!isImp() || !/^\s*[\d.,]+\s*$/.test(String(reps))) return [reps, unit];
  if (unit === 'km') return [fmt(parseNum(reps) * 0.621371, 1), 'mi'];
  if (unit === 'm') return [fmt(parseNum(reps) * 1.09361, 0), 'yd'];
  return [reps, unit];
}
const signedKg = (n) => `${n > 0 ? '+' : ''}${kg(n)}`;
const pct = (p) => `${fmt(Math.round(p * 1000) / 10, 1)} %`;
const pad3 = (n) => String(n).padStart(3, '0');
const parseNum = (v) => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const roundDown = (w, step) => (step > 0 ? Math.floor(w / step + 1e-9) * step : w);
const wave = (w) => WAVE[Math.min(Math.max(w, 1), 4) - 1];
const weekdayName = (d) => WEEKDAYS[d - 1] || `Tag ${d}`;

const parseDate = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const weekdayToday = () => ((new Date().getDay() + 6) % 7) + 1;
const mondayThisWeek = () => addDays(today(), -(weekdayToday() - 1));
const fmtDate = (d) => (d instanceof Date ? d : new Date(d)).toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' });
const localDateTime = (d = new Date()) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 16); };

// ---------- Speicher ----------
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && Array.isArray(s.cycles)) return s;
  } catch (e) { /* leer */ }
  return { version: 1, cycles: [], logs: [] };
}
let state = load();
// Korrekturen an bereits gespeicherten Daten
state.cycles.forEach((c) => { if (c.notes) c.notes = c.notes.replace(/ABgerundet/g, 'abgerundet'); });
state.body = state.body || [];
state.drafts = state.drafts || {};
state.settings = state.settings || { units: 'metric' };
if (!state.settings.runPace) state.settings.runPace = 6.5;
// Zyklus 061: Am Sonntag fehlten in der Excel „9 Minute Workout“ und Joggen – einmalig ergänzen.
state.migrations = state.migrations || {};
if (!state.migrations.sunday061) {
  state.cycles.filter((c) => c.number === 61).forEach((c) => c.days.filter((d) => d.weekday === 7).forEach((d) => {
    const add = [];
    if (!d.exercises.some((e) => /9 minute workout/i.test(e.name))) add.push({ name: '9 Minute Workout', kind: 'cardio', sets: 0, reps: '', unit: '', weight: 0, increment: 2.5, remark: '', deloadSets: 0, deloadReps: '', tmLift: '', tmPercent: 0 });
    if (!d.exercises.some((e) => /^joggen$/i.test(e.name))) add.push({ name: 'Joggen', kind: 'cardio', sets: 1, reps: '10', unit: 'km', weight: 0, increment: 2.5, remark: '', deloadSets: 0, deloadReps: '', tmLift: '', tmPercent: 0, unitFixed: true });
    d.exercises.unshift(...add.map((e) => ({ id: uid(), ...e, startWeight: 0 })));
  }));
  state.migrations.sunday061 = true;
}
// Joggen wurde früher fälschlich in Minuten geführt – es sind Kilometer.
state.cycles.forEach((c) => c.days.forEach((d) => d.exercises.forEach((e) => {
  if (/^(joggen|laufen)$/i.test(e.name) && e.unit === 'Min.' && !e.remark && !e.unitFixed) { e.unit = 'km'; e.unitFixed = true; }
})));
function save() {
  try { if (ui.session && ui.session.touched) ui.session.savedAt = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); } catch (e) { /* UI noch nicht bereit */ }
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { toast('Speichern nicht möglich'); }
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

// ---------- Fachlogik ----------
const cycleById = (id) => state.cycles.find((c) => c.id === id);
const dayById = (c, id) => c && c.days.find((d) => d.id === id);
const liftByName = (c, name) => c && c.lifts.find((l) => l.name === name);
const sortedCycles = () => [...state.cycles].sort((a, b) => a.startDate.localeCompare(b.startDate));
const sortedDays = (c) => [...c.days].sort((a, b) => a.weekday - b.weekday);

const cycleStart = (c) => parseDate(c.startDate);
const cycleEnd = (c) => addDays(cycleStart(c), c.durationWeeks * 7);
const cycleLastDay = (c) => addDays(cycleEnd(c), -1);
const isUpcoming = (c) => today() < cycleStart(c);
const isExpired = (c) => today() >= cycleEnd(c);
const currentWeek = (c) => Math.min(Math.max(Math.floor(daysBetween(cycleStart(c), today()) / 7) + 1, 1), c.durationWeeks);
const daysRemaining = (c) => Math.max(daysBetween(today(), cycleEnd(c)), 0);
const cycleProgress = (c) => Math.min(Math.max((Date.now() - cycleStart(c)) / (cycleEnd(c) - cycleStart(c)), 0), 1);

function currentCycle() {
  const list = sortedCycles().reverse();
  return list.find((c) => cycleStart(c) <= today()) || list[list.length - 1] || null;
}
function successor(c) {
  return sortedCycles().find((x) => x.startDate > c.startDate) || null;
}

function liftSets(c, lift, week) {
  const s = wave(week);
  const sets = s.percents.map((p, i) => ({
    id: i, label: `Satz ${i + 1}`, sets: 1, reps: s.reps[i],
    weight: roundDown(lift.trainingMax * p, c.roundingStep), percent: p,
    plus: s.reps[i].endsWith('+'), perv: false,
  }));
  if (s.perv !== null && c.pervertorSets > 0) {
    sets.push({ id: 3, label: 'Pervertor', sets: c.pervertorSets, reps: String(s.pervReps),
      weight: sets[s.perv].weight, percent: s.percents[s.perv], plus: false, perv: true });
  }
  return sets;
}
// ---------- Kalorien-Schätzung (MET-Methode mit gemessenem Grundumsatz) ----------
// kcal = MET × (Grundumsatz / 24) × Stunden. Ohne Grundumsatz: 1 kcal je kg Körpergewicht und Stunde.
// MET-Werte nach dem Compendium of Physical Activities (Ainsworth u. a.).
function energyBase(at = new Date()) {
  const first = (key) => bodyList().find((m) => m[key] != null) || null;
  // Werte zum Zeitpunkt; gab es da noch keine Messung, die erste spätere.
  const w = bodyValueAt('weight', at) || first('weight');
  const b = bodyValueAt('bmr', at) || first('bmr');
  if (!w && !b) return null;
  const perHour = b ? b.bmr / 24 : w.weight;
  return { perHour, weight: w ? w.weight : null, bmr: b ? b.bmr : null, date: (b || w).date };
}
const RUN_MET = [[6.4, 6.0], [8.0, 8.3], [8.4, 9.0], [9.7, 9.8], [10.8, 10.5], [11.3, 11.0], [12.1, 11.8], [12.9, 12.3], [13.8, 12.8], [14.5, 14.5], [16.1, 16.0]];
function runMet(kmh) {
  if (kmh <= RUN_MET[0][0]) return RUN_MET[0][1];
  for (let i = 1; i < RUN_MET.length; i++) {
    const [x1, y1] = RUN_MET[i - 1]; const [x2, y2] = RUN_MET[i];
    if (kmh <= x2) return y1 + ((kmh - x1) / (x2 - x1)) * (y2 - y1);
  }
  return RUN_MET[RUN_MET.length - 1][1];
}
const runPace = () => (state.settings && state.settings.runPace) || 6.5; // min/km
const avgReps = (r) => { const n = String(r || '').match(/\d+(?:[.,]\d+)?/g); return n ? n.map(parseNum).reduce((a, b) => a + b, 0) / n.length : 10; };
/** Geschätzte Dauer (Min.) und MET einer Übung inkl. Satzpausen. */
function exEnergy(c, ex, w) {
  const sets = Math.max(exSets(ex, w) || 0, 1);
  const reps = exReps(ex, w);
  const n = avgReps(reps);
  const name = ex.name || '';
  if (/9 minute workout/i.test(name)) return { min: 9, met: 5.5 }; // 1 Min. Erwärmung, Dehnen, 3 Min. Intervalle, Cool-down
  if (ex.kind === 'cardio') {
    let min = ex.unit === 'Min.' ? n * sets : ex.unit === 'Sek.' ? (n * sets) / 60 : 0;
    let met = /hiit/i.test(name) ? 8.0 : /box/i.test(name) ? 5.5 : /seil/i.test(name) ? 11.0 : /ruder/i.test(name) ? 7.0 : /rad|ergometer|bike/i.test(name) ? 6.8 : 7.0;
    if (ex.unit === 'km' || ex.unit === 'm') {
      const km = (ex.unit === 'km' ? n : n / 1000) * sets;
      min = km * runPace();
      met = /jogg|lauf|run/i.test(name) ? runMet(60 / runPace()) : met;
    }
    if (!min) min = 10;
    return { min, met };
  }
  // Kraft/Assistenz: Arbeitszeit + Pause je Satz
  if (ex.unit === 'Min.') return { min: sets * (n + 1), met: 4.0 };
  if (ex.unit === 'Sek.') return { min: sets * (n / 60 + 1), met: 4.0 };
  if (ex.unit === 'm' || ex.unit === 'km') return { min: sets * ((ex.unit === 'km' ? n * 1000 : n) / 1.0 / 60 + 1.5), met: 6.5 };
  return { min: sets * ((n * 4) / 60 + 1.25), met: 5.0 };
}
/** Hauptübung: 3 Sätze mit je ~2,5 Min. Pause, Pervertor-Sätze mit ~1,5 Min. Pause. */
function liftEnergy(c, lift, w) {
  const min = liftSets(c, lift, w).reduce((t, st) => t + st.sets * ((avgReps(st.reps) * 4) / 60 + (st.perv ? 1.5 : 2.5)), 0);
  return { min, met: 6.0 };
}
const kcalOf = (e, base) => (base ? e.met * base.perHour * (e.min / 60) : 0);
const fmtKcal = (k) => `≈ ${fmt(Math.round(k / 5) * 5, 0)} kcal`;
function dayEnergy(c, d, w) {
  const base = energyBase();
  if (!base) return null;
  const parts = dayExercises(c, d, w).map((ex) => exEnergy(c, ex, w));
  const lift = liftByName(c, d.mainLift);
  if (lift) parts.push(liftEnergy(c, lift, w));
  return { kcal: parts.reduce((t, e) => t + kcalOf(e, base), 0), min: parts.reduce((t, e) => t + e.min, 0), base };
}
/** Kalorien eines gespeicherten Trainings (alle Einträge eines Tages). */
function logKcal(entries) {
  const l0 = entries[0];
  const base = energyBase(new Date(l0.date));
  if (!base) return null;
  const c = state.cycles.find((x) => x.number === l0.cycleNumber);
  const day = c && c.days.find((d) => d.weekday === l0.weekday);
  let kcal = 0; let min = 0;
  for (const l of entries) {
    let e;
    if (l.isMainLift) {
      const lift = c && liftByName(c, l.exerciseName);
      if (lift) {
        const all = liftSets(c, lift, l.week);
        e = liftEnergy(c, lift, l.week);
        e = { ...e, min: e.min * Math.min(l.sets / all.length, 1) };
      } else e = { min: l.sets * 3, met: 6.0 };
    } else {
      const planEx = (day && day.exercises.find((x) => x.name === l.exerciseName)) || (c && c.days.flatMap((x) => x.exercises).find((x) => x.name === l.exerciseName));
      const ex = { kind: 'assistance', unit: '', ...(planEx || {}), name: l.exerciseName, sets: l.sets, reps: l.reps, deloadSets: 0, deloadReps: '' };
      e = exEnergy(c, ex, l.week);
    }
    kcal += kcalOf(e, base); min += e.min;
  }
  return { kcal, min, base };
}
/** Gespeicherte Trainings, je Tag gruppiert (neueste zuerst). */
function loggedSessions() {
  const groups = new Map();
  for (const l of state.logs) {
    const k = `${l.cycleNumber}|${l.week}|${l.weekday ?? ''}|${l.weekday != null ? '' : String(l.date).slice(0, 10)}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(l);
  }
  return [...groups.values()].map((entries) => {
    const c = state.cycles.find((x) => x.number === entries[0].cycleNumber);
    const day = c && c.days.find((d) => d.weekday === entries[0].weekday);
    return { entries, date: new Date(entries[0].date), name: day ? day.name : entries[0].exerciseName, cycle: c, energy: logKcal(entries) };
  }).sort((a, b) => b.date - a.date);
}

const exKcalText = (c, ex, w) => { const base = energyBase(); return base ? fmtKcal(kcalOf(exEnergy(c, ex, w), base)) : ''; };
function energyGroup(c, d, w) {
  const e = dayEnergy(c, d, w);
  if (!e) return group('', row('<span class="sub">🔥 Für eine Kalorien-Schätzung im Tab „Körper“ eine Messung eintragen.</span>'));
  const basis = [e.base.weight ? kg(e.base.weight) : '', e.base.bmr ? `Grundumsatz ${fmt(e.base.bmr, 0)} kcal` : ''].filter(Boolean).join(', ');
  return group('', row(`<span class="grow"><span class="bold">🔥 ${fmtKcal(e.kcal)}</span><div class="tiny">ca. ${fmt(Math.round(e.min / 5) * 5, 0)} Min. Training</div></span>`),
    `Grobe Schätzung inkl. Grundumsatz während des Trainings. Basis: letzte Messung vom ${fmtDate(e.base.date)} (${basis}); Joggen mit ${fmtIn(runPace(), 1)} Min./km.`);
}

const platesPerSide = (c, w) => Math.max((w - (c.barWeight || 0)) / 2, 0);

const exSets = (ex, w) => (w === 4 && ex.deloadSets > 0 ? ex.deloadSets : ex.sets);
const exReps = (ex, w) => (w === 4 && ex.deloadReps ? ex.deloadReps : ex.reps);
function exWeight(c, ex) {
  if (ex.tmLift) {
    const lift = liftByName(c, ex.tmLift);
    if (lift) return roundDown(lift.trainingMax * ex.tmPercent, c.roundingStep);
  }
  return ex.weight || 0;
}
function exSummary(c, ex, w) {
  const parts = [];
  const s = exSets(ex, w);
  const r = exReps(ex, w);
  const [rd, ud] = distDisp(r, ex.unit);
  const unit = ud ? ` ${ud}` : '';
  if (s === 1 && ex.unit) parts.push(`${rd}${unit}`);
  else if (s > 0) parts.push(r ? `${s} × ${rd}${unit}` : `${s} Sätze`);
  const wt = exWeight(c, ex);
  if (wt > 0) parts.push(kg(wt));
  return parts.join(' · ');
}

// ---------- Übungen kurzfristig verschieben ----------
// c.exMoves[w][Übungs-ID] = ID des Trainingstags, an dem die Übung in Woche w gemacht wird.
const exMove = (c, w, exId) => { const t = c.exMoves && c.exMoves[w] && c.exMoves[w][exId]; return t && dayById(c, t) ? t : null; };
const homeDay = (c, ex) => c.days.find((d) => d.exercises.includes(ex)) || null;
/** Übungen eines Tages in Woche w: eigene (ohne weggeschobene) plus hierher verschobene. */
function dayExercises(c, d, w) {
  const own = d.exercises.filter((e) => { const t = exMove(c, w, e.id); return !t || t === d.id; });
  const guests = [];
  c.days.forEach((o) => { if (o !== d) o.exercises.forEach((e) => { if (exMove(c, w, e.id) === d.id) guests.push(e); }); });
  return own.concat(guests);
}
/** Vom Tag d in Woche w weggeschobene Übungen mit Zieltag. */
const movedAway = (c, d, w) => d.exercises.map((e) => ({ ex: e, to: exMove(c, w, e.id) })).filter((x) => x.to && x.to !== d.id).map((x) => ({ ex: x.ex, to: dayById(c, x.to) }));
function setExMove(c, ex, w, targetId, all) {
  const home = homeDay(c, ex);
  const weeks = all ? Array.from({ length: c.durationWeeks - w + 1 }, (_, i) => w + i) : [w];
  c.exMoves = c.exMoves || {};
  for (const ww of weeks) {
    const o = c.exMoves[ww] = c.exMoves[ww] || {};
    if (!targetId || (home && targetId === home.id)) delete o[ex.id]; else o[ex.id] = targetId;
    if (!Object.keys(o).length) delete c.exMoves[ww];
  }
}
const dayShort = (c, d, w) => weekdayName(dayWeekday(c, d, w)).slice(0, 2);

// ---------- Werte der Vorwoche ----------
/** Jüngster gespeicherter Eintrag dieser Übung vor Woche w im selben Zyklus. */
function prevLog(c, ex, w) {
  if (!ex.name) return null;
  return state.logs.filter((l) => !l.isMainLift && l.cycleNumber === c.number && l.week < w && l.exerciseName === ex.name)
    .sort((a, b) => b.week - a.week || String(b.date).localeCompare(String(a.date)))[0] || null;
}
const usePrev = () => state.settings.usePrev !== false;
/** Startwerte einer Übung im Training: Plan oder – falls vorhanden – die tatsächlich gemachten Werte der Vorwoche. */
function initEntry(c, ex, w, mode = usePrev()) {
  const plan = { done: false, sets: exSets(ex, w), reps: exReps(ex, w), weight: exWeight(c, ex), progress: false, src: 'plan' };
  const l = mode ? prevLog(c, ex, w) : null;
  if (!l) return plan;
  // Wurde letzte Woche „obere Wdh. geschafft“ gemeldet, ist die Steigerung schon im Plan → übernehmen.
  const inc = ex.increment || 2.5;
  const progressed = l.progress === true || (l.progress === undefined && !ex.tmLift && l.weight > 0 && Math.abs(ex.weight - round2(l.weight + inc)) < 0.01);
  const weight = progressed ? round2(l.weight + inc) : l.weight;
  // In der Deload-Woche bleibt die reduzierte Satzzahl aus dem Plan.
  const sets = w === 4 && ex.deloadSets > 0 ? Math.min(ex.deloadSets, l.sets) : l.sets;
  return { ...plan, sets, reps: l.reps, weight, src: 'prev', prevWeek: l.week };
}
const sameAsPlan = (c, ex, e, w) => e.sets === exSets(ex, w) && String(e.reps) === String(exReps(ex, w)) && Math.abs((e.weight || 0) - exWeight(c, ex)) < 0.01;
function entrySummary(c, ex, e, w) {
  const tmp = { ...ex, sets: e.sets, reps: e.reps, deloadSets: 0, deloadReps: '', tmLift: '', weight: e.weight };
  return exSummary(c, tmp, w);
}

/** Woche 3: 1+-Satz geschafft? null = nicht protokolliert. */
function week3Result(c, lift) {
  const logs = state.logs.filter((l) => l.isMainLift && l.exerciseName === lift.name && l.cycleNumber === c.number && l.week === 3 && l.plusReps >= 0);
  if (!logs.length) return null;
  return logs.some((l) => l.plusReps >= 1);
}

function importSeed(startDate) {
  const s = SEED;
  const c = {
    id: uid(), number: s.number, name: s.name, program: s.program, startDate,
    durationWeeks: 4, roundingStep: s.roundingStep, barWeight: s.barWeight, pervertorSets: s.pervertorSets, notes: s.notes,
    lifts: s.mainLifts.map((l) => ({ id: uid(), name: l.name, trainingMax: l.trainingMax, increment: l.increment,
      oneRepMax: l.oneRepMax, previousTrainingMax: l.previousTrainingMax, success: true, order: l.order })),
    days: s.days.map((d) => ({ id: uid(), weekday: d.weekday, name: d.name, mainLift: d.mainLift,
      exercises: d.exercises.map((e) => ({ id: uid(), ...e, startWeight: e.weight })) })),
  };
  state.cycles.push(c);
  save();
  return c;
}

function createCycle(draft, prev) {
  const c = {
    id: uid(), number: draft.number, name: draft.name.trim() || `Zyklus ${pad3(draft.number)}`,
    program: prev ? prev.program : '5/3/1 Pervertor', startDate: draft.startDate,
    durationWeeks: prev ? prev.durationWeeks : 4, roundingStep: prev ? prev.roundingStep : 2.5,
    barWeight: prev ? prev.barWeight : 0, pervertorSets: prev ? prev.pervertorSets : 5, notes: prev ? prev.notes : '',
    lifts: draft.lifts.map((l, i) => ({
      id: uid(), name: l.name, increment: l.increment, oneRepMax: l.oneRepMax || 0, success: true, order: i,
      trainingMax: prev && l.success ? round2(l.trainingMax + l.increment) : l.trainingMax,
      previousTrainingMax: prev ? l.trainingMax : 0,
    })),
    days: [],
  };
  if (prev && draft.copyDays) {
    c.days = prev.days.map((d) => ({ ...d, id: uid(), exercises: d.exercises.map((e) => ({ ...e, id: uid(), startWeight: e.weight })) }));
  } else {
    c.days = draft.lifts.map((l, i) => ({ id: uid(), weekday: i + 1, name: l.name, mainLift: l.name, exercises: [] }));
  }
  state.cycles.push(c);
  save();
  return c;
}

function newExercise(kind) {
  return { id: uid(), name: '', kind, sets: kind === 'cardio' ? 1 : 3, reps: '10', unit: kind === 'cardio' ? 'Min.' : '',
    weight: 0, increment: 2.5, tmLift: '', tmPercent: 0, deloadSets: 0, deloadReps: '', remark: '' };
}

// ---------- UI-Zustand & Bindungen ----------
const ui = { planWeek: {}, trainWeek: {}, session: null, draft: null, historyMode: 'main', historyEx: null,
  pendingExercise: null, importDate: isoDate(mondayThisWeek()), lastRoute: '' };
const bindings = new Map();
const bind = (obj) => { const id = `b${bindings.size + 1}`; bindings.set(id, obj); return id; };

// ---------- Bausteine ----------
const group = (title, inner, foot = '') =>
  `<section class="group">${title ? `<h2>${title}</h2>` : ''}<div class="card">${inner}</div>${foot ? `<p class="foot">${foot}</p>` : ''}</section>`;
const row = (inner, href) => (href
  ? `<a class="row link" href="${href}">${inner}<span class="chev">›</span></a>`
  : `<div class="row">${inner}</div>`);
const seg = (options, current, action, extra = '') =>
  `<div class="seg">${options.map(([v, l]) => `<button data-action="${action}" data-value="${v}" ${extra} class="${String(v) === String(current) ? 'on' : ''}">${l}</button>`).join('')}</div>`;

function input(label, obj, key, type = 'text', placeholder = '') {
  let value = obj[key];
  if (type === 'pct') value = fmtIn((value || 0) * 100, 1);
  else if (type === 'num' || type === 'int') value = fmtIn(value);
  else if (type === 'w') value = fmtIn(toW(value), wDec());
  const attrs = type === 'date' ? 'type="date"'
    : type === 'num' || type === 'pct' || type === 'w' ? 'type="text" inputmode="decimal"'
      : type === 'int' ? 'type="text" inputmode="numeric"' : 'type="text"';
  const r = type === 'date' ? 'data-r="1"' : '';
  return `<label class="row field"><span>${label}</span><input ${attrs} ${r} data-b="${bind(obj)}" data-f="${key}" data-t="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}"></label>`;
}
function textInput(obj, key, placeholder, cls = 'wide') {
  return `<label class="row field"><input type="text" class="${cls}" data-b="${bind(obj)}" data-f="${key}" data-t="text" value="${esc(obj[key])}" placeholder="${esc(placeholder)}"></label>`;
}
function textarea(obj, key, placeholder) {
  return `<label class="row field"><textarea data-b="${bind(obj)}" data-f="${key}" data-t="text" placeholder="${esc(placeholder)}">${esc(obj[key])}</textarea></label>`;
}
function select(label, obj, key, options, type = 'text') {
  return `<label class="row field"><span>${label}</span><select data-r="1" data-b="${bind(obj)}" data-f="${key}" data-t="${type}">${options.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(obj[key]) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
}
function toggle(label, obj, key, sub = '') {
  return `<label class="row"><span class="grow">${label}${sub ? `<div class="tiny">${sub}</div>` : ''}</span><span class="switch"><input type="checkbox" data-r="1" data-b="${bind(obj)}" data-f="${key}" ${obj[key] ? 'checked' : ''}><i></i></span></label>`;
}
function stepper(label, obj, key, delta, { min = 0, unit = 'kg', type = 'num' } = {}) {
  if (unit === 'kg') { unit = wUnit(); type = 'w'; }
  const b = bind(obj);
  return `<div class="row field"><span>${label}</span><div class="stepper">
    <button class="round" data-action="inc" data-b="${b}" data-f="${key}" data-d="${-delta}" data-min="${min}">−</button>
    <input type="text" inputmode="${type === 'int' ? 'numeric' : 'decimal'}" data-b="${b}" data-f="${key}" data-t="${type}" value="${esc(type === 'w' ? fmtIn(toW(obj[key]), wDec()) : fmtIn(obj[key]))}">
    <button class="round" data-action="inc" data-b="${b}" data-f="${key}" data-d="${delta}" data-min="${min}">+</button>
    ${unit ? `<span class="muted">${unit}</span>` : ''}</div></div>`;
}

function badge(c) {
  if (isUpcoming(c)) return '<span class="badge upcoming">Geplant</span>';
  if (isExpired(c)) return '<span class="badge done">Abgeschlossen</span>';
  return '<span class="badge active">Aktiv</span>';
}

function statusCard(c) {
  let body = '';
  if (isUpcoming(c)) {
    body = `<div class="big">Startet in ${daysBetween(today(), cycleStart(c))} Tagen</div>`;
  } else if (!isExpired(c)) {
    const w = currentWeek(c);
    const rem = daysRemaining(c);
    body = `<div class="big">Woche ${w} von ${c.durationWeeks} · ${wave(w).title}</div>
      <div class="progress"><div style="width:${Math.round(cycleProgress(c) * 100)}%"></div></div>
      <div class="sub">${rem === 1 ? 'Noch 1 Tag' : `Noch ${rem} Tage`} bis zur Anpassung</div>`;
  } else {
    body = `<div class="big">Zyklus beendet</div>`;
  }
  return `<div class="row status"><div style="display:flex;justify-content:space-between;align-items:center">
      <span class="sub">${fmtDate(cycleStart(c))} – ${fmtDate(cycleLastDay(c))}</span>${badge(c)}</div>${body}</div>`;
}

/** Gewichtsangaben („110 kg“) in bereits escaptem Text fett setzen. */
const boldKg = (html) => html.replace(/(\d[\d.,]*(?:\s|&nbsp;|\u00a0)?(?:kg|lb))/g, '<b>$1</b>');

function setRow(c, s, { check = null } = {}) {
  const per = platesPerSide(c, s.weight);
  return `<div class="row">
    ${check !== null ? `<button class="check ${check ? 'on' : ''}" data-action="main-done" data-id="${s.id}">${check ? '✓' : ''}</button>` : ''}
    <div class="grow"><div>${s.label}</div><div class="tiny">${s.perv ? `@ Gewicht ${pct(s.percent)}` : pct(s.percent)}</div></div>
    <div class="right num"><div class="bold">${s.sets} × ${s.reps} · ${kg(s.weight)}</div>
    ${per > 0 ? `<div class="tiny">je Seite ${kg(per)}</div>` : ''}</div></div>`;
}

/** Wochentag eines Trainingstags in Woche w (0 = Ruhetag). Abweichungen gelten je Woche. */
const dayPos = (c, d, w) => { const o = c.weekPlan && c.weekPlan[w]; return o && o[d.id] !== undefined ? o[d.id] : d.weekday; };
const dayWeekday = (c, d, w) => dayPos(c, d, w) || d.weekday;
const weekDate = (c, w, wd) => { const st = cycleStart(c); const sw = ((st.getDay() + 6) % 7) + 1; return addDays(st, (w - 1) * 7 + ((wd - sw + 7) % 7)); };
const isTodayDate = (d) => isoDate(d) === isoDate(today());
const shortDate = (d) => d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) ;
function setDayPos(c, d, w, target) {
  const weeks = ui.schedAll ? Array.from({ length: c.durationWeeks - w + 1 }, (_, i) => w + i) : [w];
  c.weekPlan = c.weekPlan || {};
  const setRaw = (x, ww, v) => {
    const o = c.weekPlan[ww] = c.weekPlan[ww] || {};
    if (v === x.weekday) delete o[x.id]; else o[x.id] = v;
    if (!Object.keys(o).length) delete c.weekPlan[ww];
  };
  for (const ww of weeks) {
    const cur = dayPos(c, d, ww);
    if (target !== 0) {
      const other = c.days.find((x) => x !== d && dayPos(c, x, ww) === target);
      if (other) setRaw(other, ww, cur === 0 ? d.weekday : cur);
    }
    setRaw(d, ww, target);
  }
}
/** Alle 7 Wochentage einer Woche, mit Trainingstagen und Ruhetagen. */
function weekRows(c, w, hrefFn, training = false) {
  const out = [];
  for (let wd = 1; wd <= 7; wd++) {
    const here = c.days.filter((d) => (dayPos(c, d, w) || d.weekday) === wd);
    if (!here.length) {
      const date = weekDate(c, w, wd);
      out.push(row(`<div class="grow"><div class="title">${weekdayName(wd)} <span class="tiny">${shortDate(date)}</span>${isTodayDate(date) ? ' <span class="badge today">Heute</span>' : ''}</div>
        <div class="sub">😴 Ruhetag</div></div>`));
    }
    here.sort((a, b) => (dayPos(c, a, w) === 0) - (dayPos(c, b, w) === 0)).forEach((d) => out.push(dayRow(c, d, w, hrefFn(d), training)));
  }
  return out.join('');
}

const dayLogs = (c, d, w) => state.logs.filter((l) => l.cycleNumber === c.number && l.week === w && l.weekday === d.weekday);
const draftKey = (c, d, w) => `${c.id}-${d.id}-${w}`;

function dayRow(c, d, w, href, highlightToday = false) {
  const lift = liftByName(c, d.mainLift);
  let info = `${dayExercises(c, d, w).length} Übungen`;
  if (lift) {
    const top = liftSets(c, lift, w)[2];
    info = `${esc(lift.name)}: ${top.reps} @ ${kg(top.weight)}`;
  }
  const en = dayEnergy(c, d, w);
  if (en) info += ` · ${fmtKcal(en.kcal)}`;
  const pos = dayPos(c, d, w);
  const wd = pos || d.weekday;
  const date = weekDate(c, w, wd);
  let todayBadge = ` <span class="tiny">${shortDate(date)}</span>`;
  if (isTodayDate(date)) todayBadge += ' <span class="badge today">Heute</span>';
  if (pos === 0) {
    return row(`<div class="grow"><div class="title">${weekdayName(wd)}${todayBadge} <span class="badge done">Ruhetag</span></div>
      <div class="sub">😴 ${esc(d.name)} entfällt diese Woche</div></div>`, href);
  }
  if (pos !== d.weekday) todayBadge += ` <span class="badge deload">verschoben von ${weekdayName(d.weekday).slice(0, 2)}</span>`;
  if (highlightToday) {
    const draft = state.drafts[draftKey(c, d, w)];
    if (draft && draft.touched) todayBadge += ' <span class="badge upcoming">Begonnen</span>';
    else if (dayLogs(c, d, w).length) todayBadge += ' <span class="badge active">✓ Erledigt</span>';
  }
  return row(`<div class="grow"><div class="title">${weekdayName(wd)}${todayBadge}</div>
    <div class="sub">${esc(d.name)}</div><div class="tiny num">${info}</div></div>`, href);
}

// ---------- Übungs-Animationen ----------
const demoBtn = (name, cls = '') => (window.Moves && name
  ? `<button class="demo-btn ${cls}" data-action="demo" data-n="${esc(name)}" aria-label="Ausführung ansehen">▶</button>` : '');
let demoStop = null;
function closeDemo() {
  if (demoStop) { demoStop(); demoStop = null; }
  const el = document.getElementById('demo-sheet');
  if (el) el.remove();
}
function openDemo(name) {
  closeDemo();
  const key = Moves.moveKeyFor(name);
  const m = Moves.M[key];
  const tags = { biceps: 'Bizeps', triceps: 'Trizeps', forearm: 'Unterarme', quads: 'Oberschenkel vorne', hams: 'Beinbeuger', calves: 'Waden',
    chest: 'Brust', abs: 'Bauch', obliques: 'seitl. Bauch', back: 'Rücken', lowback: 'unterer Rücken', glutes: 'Gesäß', traps: 'Nacken', delts: 'Schultern' };
  const muscles = [...new Set((m.target || []).map((t) => tags[t]).filter(Boolean))];
  const el = document.createElement('div');
  el.id = 'demo-sheet';
  el.innerHTML = `<div class="demo-backdrop" data-action="demo-close"></div>
    <div class="demo-panel" role="dialog" aria-label="${esc(name)}">
      <div class="demo-head"><div class="grow"><div class="bold">${esc(name)}</div>
        ${muscles.length ? `<div class="tiny"><span class="demo-dot"></span>${esc(muscles.join(' · '))}</div>` : ''}</div>
        <button class="demo-x" data-action="demo-close" aria-label="Schließen">✕</button></div>
      <div class="demo-stage"></div>
      <ol class="demo-cues">${Moves.cuesFor(key).map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      ${key === 'generic' ? '<p class="tiny">Für diese Übung gibt es noch keine eigene Animation.</p>' : ''}
    </div>`;
  document.body.appendChild(el);
  demoStop = Moves.play(el.querySelector('.demo-stage'), key);
}
window.addEventListener('hashchange', closeDemo);

/** Hinweis am ursprünglichen Tag: Übung ist diese Woche verschoben (mit Zurückholen). */
const movedRow = (c, ex, to, w) => `<div class="row moved"><div class="grow"><div class="muted">${esc(ex.name)}</div>
  <div class="tiny">↪ diese Woche am ${weekdayName(dayWeekday(c, to, w))} (${esc(to.name)})</div></div>
  <button class="textbtn" data-action="ex-move" data-c="${c.id}" data-e="${ex.id}" data-w="${w}" data-to="">Zurückholen</button></div>`;
/** Auswahl-Blatt: Übung in Woche w auf einen anderen Tag legen. */
function openMoveSheet(c, exId, w) {
  closeDemo();
  const ex = c.days.flatMap((x) => x.exercises).find((x) => x.id === exId);
  if (!ex) return;
  const home = homeDay(c, ex);
  const cur = exMove(c, w, ex.id) || home.id;
  const days = c.days.filter((x) => dayPos(c, x, w) !== 0).sort((a, b) => dayWeekday(c, a, w) - dayWeekday(c, b, w));
  const btn = (x) => `<button class="row link movepick ${x.id === cur ? 'on' : ''}" data-action="ex-move" data-c="${c.id}" data-e="${ex.id}" data-w="${w}" data-to="${x.id}">
    <span class="grow"><span class="bold">${weekdayName(dayWeekday(c, x, w))}</span> <span class="tiny">${shortDate(weekDate(c, w, dayWeekday(c, x, w)))}</span>
    <div class="tiny">${esc(x.name)}${x === home ? ' · laut Plan' : ''}</div></span>${x.id === cur ? '<span class="bold" style="color:var(--accent)">✓</span>' : ''}</button>`;
  const el = document.createElement('div');
  el.id = 'demo-sheet';
  el.innerHTML = `<div class="demo-backdrop" data-action="demo-close"></div>
    <div class="demo-panel" role="dialog" aria-label="Verschieben">
      <div class="demo-head"><div class="grow"><div class="bold">${esc(ex.name)}</div><div class="tiny">In Woche ${w} an welchem Tag?</div></div>
        <button class="demo-x" data-action="demo-close" aria-label="Schließen">✕</button></div>
      <div class="card" style="margin-top:12px">${days.map(btn).join('')}</div>
      ${w < c.durationWeeks ? `<label class="row card" style="margin-top:10px"><span class="grow">Auch für alle folgenden Wochen<div class="tiny">Woche ${w}–${c.durationWeeks} dieses Zyklus</div></span>
        <span class="switch"><input type="checkbox" id="move-all"><i></i></span></label>` : ''}
      <p class="tiny" style="margin:12px 4px 0">Der Grundplan bleibt unverändert. Sätze, Wiederholungen und Gewicht nimmt die Übung mit.</p>
    </div>`;
  document.body.appendChild(el);
}
function exerciseRow(c, ex, w, href, from = null) {
  const summary = exSummary(c, ex, w);
  let deload = w === 4 && (ex.deloadSets > 0 || ex.deloadReps) ? ' <span class="badge deload">Deload</span>' : '';
  if (from) deload += ` <span class="badge upcoming">von ${dayShort(c, from, w)}</span>`;
  return row(`<div class="grow"><div>${esc(ex.name || 'Neue Übung')}${deload}</div>
    ${summary ? `<div class="sub num">${boldKg(esc(summary))}</div>` : ''}
    ${ex.remark || energyBase() ? `<div class="tiny">${[esc(ex.remark || ''), exKcalText(c, ex, w)].filter(Boolean).join(' · ')}</div>` : ''}</div>${demoBtn(ex.name)}`, href);
}

function weekSeg(c, current, action) {
  const opts = [];
  for (let w = 1; w <= c.durationWeeks; w++) opts.push([w, `W${w}`]);
  return seg(opts, current, action, `data-c="${c.id}"`);
}

// ---------- Diagramm ----------
function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(raw || 1));
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) || p * 10;
}
function lineChart(series, xLabel, opts = {}) {
  const pts = series.flatMap((s) => s.points);
  if (!pts.length) return '';
  const W = 340, H = 200, pl = 38, pr = 12, pt = 12, pb = 26;
  let x0 = Math.min(...pts.map((p) => p.x)), x1 = Math.max(...pts.map((p) => p.x));
  if (x0 === x1) { x0 -= 1; x1 += 1; }
  let y0 = Math.min(...pts.map((p) => p.y)), y1 = Math.max(...pts.map((p) => p.y));
  const pad = (y1 - y0) * 0.15 || 5;
  y0 = Math.max(0, y0 - pad); y1 += pad;
  const step = niceStep((y1 - y0) / 4);
  const sx = (x) => pl + ((x - x0) / (x1 - x0)) * (W - pl - pr);
  const sy = (y) => pt + (1 - (y - y0) / (y1 - y0)) * (H - pt - pb);
  let svg = '';
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) {
    svg += `<line class="grid" x1="${pl}" x2="${W - pr}" y1="${sy(y)}" y2="${sy(y)}"/><text class="axis" x="${pl - 6}" y="${sy(y) + 3}" text-anchor="end">${fmt(y)}</text>`;
  }
  const xs = [...new Set(pts.map((p) => p.x))].sort((a, b) => a - b);
  const every = Math.ceil(xs.length / 6);
  xs.forEach((x, i) => {
    if (i % every === 0 || i === xs.length - 1) svg += `<text class="axis" x="${sx(x)}" y="${H - 8}" text-anchor="middle">${esc(xLabel(x))}</text>`;
  });
  for (const mk of opts.markers || []) {
    svg += `<line x1="${sx(mk.x)}" x2="${sx(mk.x)}" y1="${pt}" y2="${H - pb}" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>`
      + `<text class="axis" x="${sx(mk.x) + 3}" y="${pt + 8}">${esc(mk.label)}</text>`;
  }
  for (const s of series) {
    const p = [...s.points].sort((a, b) => a.x - b.x);
    if (p.length > 1) svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" points="${p.map((q) => `${sx(q.x)},${sy(q.y)}`).join(' ')}"/>`;
    svg += p.map((q) => `<circle cx="${sx(q.x)}" cy="${sy(q.y)}" r="3.5" fill="${s.color}"/>`).join('');
  }
  const legend = series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}">${svg}</svg>${legend}</div>`;
}

// ---------- Ansichten ----------
const VIEWS = {};

VIEWS.plan = () => {
  const c = currentCycle();
  if (!c) {
    return { tab: 'plan', title: 'Trainingsplan', action: '<a class="act" href="#/cycles">Zyklen</a>', body: `
      <div class="empty"><div class="icon">🏋️</div><h2>Noch kein Trainingsplan</h2>
      <p>Übernimm deinen Plan „Workout Cycle 061 – 5/3/1 Pervertor“ oder lege einen leeren Zyklus an.</p></div>
      <a class="btn" href="#/import">Zyklus 061 übernehmen</a>
      <button class="btn secondary" data-action="xlsx-pick">Excel-Plan importieren (.xlsx)</button>
      <a class="btn secondary" href="#/new-cycle">Leeren Zyklus anlegen</a>
      <p class="hint" style="margin-top:16px">Hast du eine Sicherung? Unter „Zyklen“ → „Daten importieren“.</p>` };
  }
  return cycleDetail(c, 'plan');
};

VIEWS.cycle = (id) => {
  const c = cycleById(id);
  if (!c) return VIEWS.cycles();
  return cycleDetail(c, 'plan', '#/cycles');
};

function unitsGroup() {
  return `<section class="group"><h2>Maßeinheiten</h2>${seg([['metric', 'Metrisch (kg, km)'], ['imperial', 'Imperial (lb, mi)']], state.settings.units || 'metric', 'units')}
    <p class="foot">Nur die Anzeige wird umgerechnet. Der Plan und der Bericht für Claude bleiben in kg.</p></section>`;
}

function cycleDetail(c, tab, back = null) {
  const w = ui.planWeek[c.id] || currentWeek(c);
  const next = successor(c);
  let notice = '';
  if (isExpired(c) && !next) {
    notice = `<div class="row banner"><div class="head">🔔 Zyklus beendet – Zeit zum Anpassen!</div>
      <div class="sub" style="margin:4px 0 10px">Lass Claude mit deinem Bericht die Excel für den nächsten Zyklus anpassen und importiere sie hier.</div>
      <a class="btn" href="#/report/${c.id}">1. Bericht für Claude</a>
      <button class="btn secondary" data-action="xlsx-pick">2. Neue Excel importieren</button>
      <a class="btn secondary" href="#/new-cycle/${c.id}">Oder in der App planen</a></div>`;
  } else if (next && !isExpired(c)) {
    notice = row(`<span class="sub">📅 ${esc(next.name)} startet am ${fmtDate(cycleStart(next))}.</span>`);
  }
  const lifts = [...c.lifts].sort((a, b) => a.order - b.order).map((l) =>
    row(`<span class="grow">${esc(l.name)}</span><span class="num">TM ${kg(l.trainingMax)}</span><span class="tiny">${signedKg(l.increment)}</span>`,
      `#/lift/${c.id}/${l.id}`)).join('');
  const days = c.days.length ? weekRows(c, w, (d) => `#/day/${c.id}/${d.id}/${w}`) : '';
  return {
    tab, back, title: c.name,
    action: back ? '' : '<a class="act" href="#/cycles">Zyklen</a>',
    body: `
      ${group('', statusCard(c) + notice)}
      ${group('Trainingsmax', lifts, `Hauptgewichte = TM × Wochen-%, abgerundet auf ${kg(c.roundingStep)}. Steigerung nach erfolgreichem Zyklus.`)}
      <section class="group"><h2>Woche ${w} · ${wave(w).title}</h2>${weekSeg(c, w, 'plan-week')}
        <div class="card">${days || row('<span class="muted">Keine Trainingstage</span>')}</div></section>
      ${group('', `
        ${row('<span class="grow">Zyklus bearbeiten</span>', `#/settings/${c.id}`)}
        ${row('<span class="grow">Bericht für Claude</span><span class="tiny">für die Excel-Anpassung</span>', `#/report/${c.id}`)}
        <div class="row"><button class="textbtn" data-action="xlsx-pick">📄 Angepasste Excel importieren</button></div>
        ${row('<span class="grow">Nächsten Zyklus in der App planen</span>', `#/new-cycle/${c.id}`)}
        <div class="row"><button class="textbtn" data-action="add-day" data-c="${c.id}">＋ Trainingstag hinzufügen</button></div>`)}
      ${unitsGroup()}
      ${c.notes ? group('Hinweise', `<div class="row sub">${esc(c.notes)}</div>`) : ''}`,
  };
}

VIEWS.import = () => ({
  tab: 'plan', back: '#/plan', title: 'Zyklus 061 übernehmen',
  body: `
    ${group('', input('Start (Montag Woche 1)', ui, 'importDate', 'date'),
    'Übernommen werden die Trainingsmaxe (KB 140, BD 85, KH 145, MP 55 kg), alle 7 Trainingstage mit Kondition und Assistenz sowie die Deload-Anpassungen für Woche 4.')}
    <button class="btn" data-action="import-seed">Übernehmen</button>`,
});

VIEWS.day = (cId, dId, wStr) => {
  const c = cycleById(cId);
  const d = dayById(c, dId);
  if (!d) return VIEWS.plan();
  const w = Number(wStr) || 1;
  const lift = liftByName(c, d.mainLift);
  const section = (kind, title) => {
    const items = dayExercises(c, d, w).filter((e) => e.kind === kind);
    const away = movedAway(c, d, w).filter((x) => x.ex.kind === kind);
    return group(title, items.map((e) => { const h = homeDay(c, e); return exerciseRow(c, e, w, `#/exercise/${c.id}/${h.id}/${e.id}/${w}`, h !== d ? h : null); }).join('')
      + away.map((x) => movedRow(c, x.ex, x.to, w)).join('')
      + `<div class="row"><button class="textbtn" data-action="add-ex" data-kind="${kind}" data-c="${c.id}" data-d="${d.id}" data-w="${w}">＋ ${title} hinzufügen</button></div>`);
  };
  const liftOptions = [['', 'Keine'], ...c.lifts.map((l) => [l.name, l.name])];
  return {
    tab: 'plan', back: `#/cycle-home/${c.id}`, title: `${weekdayName(dayWeekday(c, d, w))} · W${w}`,
    body: `
      ${weekSeg(c, w, 'day-week')}
      ${energyGroup(c, d, w)}
      ${(() => {
        const pos = dayPos(c, d, w);
        const opts = WEEKDAYS.map((n, i) => {
          const other = c.days.find((x) => x !== d && dayPos(c, x, w) === i + 1);
          return `<option value="${i + 1}" ${pos === i + 1 ? 'selected' : ''}>${n} · ${shortDate(weekDate(c, w, i + 1))}${other ? ` (tauschen mit ${esc(other.name)})` : ''}</option>`;
        }).join('');
        return group(`Woche ${w} planen`,
          `<label class="row field"><span>Trainieren am</span><select data-sched="1" data-c="${c.id}" data-d="${d.id}" data-w="${w}" ${pos === 0 ? 'disabled' : ''}>${opts}</select></label>`
          + `<div class="row"><button class="textbtn" data-action="rest-day" data-c="${c.id}" data-d="${d.id}" data-w="${w}">${pos === 0 ? '💪 Ruhetag aufheben' : '😴 Als Ruhetag markieren'}</button></div>`
          + toggle('Auch für alle folgenden Wochen', ui, 'schedAll', `Woche ${w}–${c.durationWeeks} dieses Zyklus`),
          'Wählst du einen Tag, an dem schon ein anderes Training liegt, werden die beiden getauscht. Gespeicherte Trainings bleiben erhalten.');
      })()}
      ${group('', textInput(d, 'name', 'Bezeichnung')
        + select('Wochentag (Grundplan)', d, 'weekday', WEEKDAYS.map((n, i) => [i + 1, n]), 'int')
        + select('Hauptübung', d, 'mainLift', liftOptions))}
      ${section('cardio', 'Kondition')}
      ${lift ? group(`Hauptübung · ${esc(lift.name)} (TM ${kg(lift.trainingMax)})${energyBase() ? ` · ${fmtKcal(kcalOf(liftEnergy(c, lift, w), energyBase()))}` : ''}${demoBtn(lift.name, 'h')}`,
        liftSets(c, lift, w).map((s) => setRow(c, s)).join(''),
        w < 4 ? 'Plus-Satz: sauber so viele Wdh. wie möglich, 1–2 Wdh. vor Muskelversagen stoppen.' : 'Deload-Woche: keine Pervertor-Sätze.') : ''}
      ${section('assistance', 'Assistenz')}
      <button class="btn danger" data-action="del-day" data-c="${c.id}" data-d="${d.id}">Trainingstag löschen</button>`,
  };
};

// Zurück aus einem Tag: zum Zyklus (Plan oder Zyklen-Tab).
VIEWS['cycle-home'] = (cId) => {
  const c = cycleById(cId);
  if (c && currentCycle() && currentCycle().id === c.id) { location.replace('#/plan'); return VIEWS.plan(); }
  location.replace(`#/cycle/${cId}`);
  return VIEWS.cycle(cId);
};

VIEWS.exercise = (cId, dId, eId, wStr) => {
  const c = cycleById(cId);
  const d = dayById(c, dId);
  const ex = d && d.exercises.find((e) => e.id === eId);
  if (!ex) return VIEWS.plan();
  const w = Number(wStr) || 1;
  const liftOpts = [['', 'Nein – festes Gewicht'], ...c.lifts.map((l) => [l.name, l.name])];
  const logs = state.logs.filter((l) => l.exerciseName === ex.name && ex.name).slice(-10).reverse();
  const weightPart = ex.tmLift
    ? row(`<span class="grow">Gewicht</span><span class="num">${kg(exWeight(c, ex))}</span>`)
      + input('Anteil vom TM (%)', ex, 'tmPercent', 'pct')
    : stepper('Gewicht', ex, 'weight', ex.increment || 2.5)
      + select('Steigerung', ex, 'increment', [[1.25, signedKg(1.25)], [2.5, `${signedKg(2.5)} (KH)`], [5, `${signedKg(5)} (LH)`]], 'num');
  return {
    tab: 'plan', back: `#/day/${c.id}/${d.id}/${w}`, title: ex.name || 'Neue Übung',
    body: `
      ${group('', textInput(ex, 'name', 'Name der Übung'))}
      ${seg([['cardio', 'Kondition'], ['assistance', 'Assistenz']], ex.kind, 'ex-kind', `data-b="${bind(ex)}"`)}
      ${group('Umfang', stepper('Sätze', ex, 'sets', 1, { unit: '', type: 'int' })
        + input('Wiederholungen', ex, 'reps', 'text', 'z. B. 8-10')
        + select('Einheit', ex, 'unit', UNITS))}
      ${group('Gewicht', weightPart + select('Aus Trainingsmax', ex, 'tmLift', liftOpts),
        ex.tmLift ? 'Das Gewicht wird aus dem Trainingsmax berechnet und steigt mit ihm.'
          : '0 kg = ohne Gewicht. Schaffst du in allen Sätzen die obere Wdh.-Zahl, steigt das Gewicht nächste Woche um die Steigerung.')}
      ${group('Woche 4 (Deload)', input('Sätze (0 = wie sonst)', ex, 'deloadSets', 'int')
        + input('Wiederholungen', ex, 'deloadReps', 'text', 'wie sonst'))}
      ${group('Bemerkung', textarea(ex, 'remark', 'z. B. je Seite, oben 1 Sek. halten'))}
      ${(() => {
        const home = homeDay(c, ex);
        const cur = exMove(c, w, ex.id) || home.id;
        const opts = c.days.filter((x) => dayPos(c, x, w) !== 0).sort((a, b) => dayWeekday(c, a, w) - dayWeekday(c, b, w))
          .map((x) => `<option value="${x.id}" ${x.id === cur ? 'selected' : ''}>${weekdayName(dayWeekday(c, x, w))} · ${esc(x.name)}${x === home ? ' (Plan)' : ''}</option>`).join('');
        return group(`Woche ${w}: an anderem Tag machen`,
          `<label class="row field"><span>Tag</span><select data-exmove="1" data-c="${c.id}" data-e="${ex.id}" data-w="${w}">${opts}</select></label>`
          + toggle('Auch für alle folgenden Wochen', ui, 'moveAll', `Woche ${w}–${c.durationWeeks} dieses Zyklus`),
          'Der Grundplan bleibt unverändert; die Übung erscheint nur in dieser Woche am gewählten Tag (im Plan und im Training).');
      })()}
      ${group('Reihenfolge', `<div class="row"><button class="textbtn" data-action="move-ex" data-dir="-1" data-c="${c.id}" data-d="${d.id}" data-e="${ex.id}">↑ Nach oben</button>
        <span class="grow"></span><button class="textbtn" data-action="move-ex" data-dir="1" data-c="${c.id}" data-d="${d.id}" data-e="${ex.id}">↓ Nach unten</button></div>`)}
      ${logs.length ? group('Zuletzt trainiert', logs.map((l) => row(`<span class="grow sub">${fmtDate(l.date)} · W${l.week}</span>
        <span class="num">${l.sets} × ${esc(l.reps)}${l.weight > 0 ? ` · ${kg(l.weight)}` : ''}</span>`)).join('')) : ''}
      <button class="btn danger" data-action="del-ex" data-c="${c.id}" data-d="${d.id}" data-e="${ex.id}" data-w="${w}">Übung löschen</button>`,
  };
};

VIEWS.lift = (cId, lId) => {
  const c = cycleById(cId);
  const l = c && c.lifts.find((x) => x.id === lId);
  if (!l) return VIEWS.plan();
  const from1rm = roundDown((l.oneRepMax || 0) * 0.85, c.roundingStep);
  const weeks = [1, 2, 3, 4].map((w) => group(`Woche ${w} · ${wave(w).title}`, liftSets(c, l, w).map((s) => setRow(c, s)).join(''))).join('');
  return {
    tab: 'plan', back: `#/cycle-home/${c.id}`, title: l.name,
    body: `
      ${group('', textInput(l, 'name', 'Name')
        + stepper('Trainingsmax', l, 'trainingMax', l.increment || 2.5)
        + select('Steigerung je Zyklus', l, 'increment', [[2.5, signedKg(2.5)], [5, signedKg(5)]], 'num')
        + toggle('1+-Satz in Woche 3 geschafft', l, 'success'),
      `Nächster Zyklus: TM ${kg(l.success ? l.trainingMax + l.increment : l.trainingMax)}`)}
      ${group('1RM', input(`1RM (${wUnit()})`, l, 'oneRepMax', 'w')
        + (l.oneRepMax > 0 ? `<div class="row"><button class="textbtn" data-action="tm-from-1rm" data-b="${bind(l)}" data-v="${from1rm}">TM = 85 % vom 1RM (${kg(from1rm)})</button></div>` : ''))}
      ${weeks}`,
  };
};

VIEWS.settings = (cId) => {
  const c = cycleById(cId);
  if (!c) return VIEWS.cycles();
  return {
    tab: 'plan', back: `#/cycle-home/${c.id}`, title: 'Zyklus bearbeiten',
    body: `
      ${group('Zyklus', input('Name', c, 'name') + input('Nummer', c, 'number', 'int') + input('Programm', c, 'program')
        + input('Start', c, 'startDate', 'date') + select('Dauer', c, 'durationWeeks', [[1, '1 Woche'], [2, '2 Wochen'], [3, '3 Wochen'], [4, '4 Wochen']], 'int'))}
      ${group('Hauptübungen', select('Abrunden auf', c, 'roundingStep', [1, 1.25, 2.5, 5].map((v) => [v, kg(v)]), 'num')
        + input(`Stangengewicht (${wUnit()})`, c, 'barWeight', 'w')
        + stepper('Pervertor-Sätze', c, 'pervertorSets', 1, { unit: '', type: 'int' }),
      'Stangengewicht 0 = Gewichte zählen nur die Scheiben.')}
      ${group('Hinweise', textarea(c, 'notes', 'Notizen'))}
      <button class="btn danger" data-action="del-cycle" data-c="${c.id}">Zyklus löschen</button>`,
  };
};

VIEWS['new-cycle'] = (fromId) => {
  const prev = fromId ? cycleById(fromId) : sortedCycles().slice(-1)[0] || null;
  const key = `new-${prev ? prev.id : 'none'}`;
  if (!ui.draft || ui.draft.key !== key) {
    const number = (prev ? prev.number : Math.max(0, ...state.cycles.map((c) => c.number))) + 1;
    ui.draft = {
      key, number, name: `Zyklus ${pad3(number)}`, copyDays: true,
      startDate: prev ? isoDate(new Date(Math.max(cycleEnd(prev), today()))) : isoDate(mondayThisWeek()),
      lifts: prev
        ? [...prev.lifts].sort((a, b) => a.order - b.order).map((l) => {
          const logged = week3Result(prev, l);
          return { name: l.name, trainingMax: l.trainingMax, increment: l.increment, oneRepMax: l.oneRepMax,
            success: logged === null ? l.success : logged, logged };
        })
        : [['Kniebeuge', 100, 5], ['Bankdrücken', 60, 2.5], ['Military Press', 40, 2.5], ['Kreuzheben', 110, 5]]
          .map(([name, trainingMax, increment]) => ({ name, trainingMax, increment, oneRepMax: 0, success: false, logged: null })),
    };
  }
  const dr = ui.draft;
  const lifts = dr.lifts.map((l) => {
    if (!prev) {
      return `<div class="row field"><input type="text" class="wide" data-b="${bind(l)}" data-f="name" data-t="text" value="${esc(l.name)}">
        <input type="text" inputmode="decimal" style="max-width:70px" data-b="${bind(l)}" data-f="trainingMax" data-t="w" value="${fmtIn(toW(l.trainingMax), wDec())}"><span class="muted">${wUnit()}</span></div>`;
    }
    const newTm = l.success ? l.trainingMax + l.increment : l.trainingMax;
    return `<div class="row" style="display:block">
      <div style="display:flex;align-items:center;gap:8px"><span class="title grow">${esc(l.name)}</span>
        <span class="muted num">${kg(l.trainingMax)}</span><span class="muted">→</span>
        <span class="bold num ${l.success ? 'green' : ''}">${kg(newTm)}</span></div>
      <label style="display:flex;align-items:center;margin-top:8px"><span class="grow sub">1+-Satz geschafft (${signedKg(l.increment)})</span>
        <span class="switch"><input type="checkbox" data-r="1" data-b="${bind(l)}" data-f="success" ${l.success ? 'checked' : ''}><i></i></span></label>
      ${l.logged !== null ? `<div class="tiny">Laut Protokoll in Woche 3 ${l.logged ? '' : 'nicht '}geschafft</div>` : ''}</div>`;
  }).join('');
  return {
    tab: 'plan', back: prev ? `#/cycle-home/${prev.id}` : '#/plan', title: 'Neuer Zyklus',
    body: `
      ${group('Zyklus', input('Name', dr, 'name') + input('Nummer', dr, 'number', 'int') + input('Start', dr, 'startDate', 'date'))}
      ${group('Trainingsmax', lifts, prev
        ? 'Regel: Schaffst du in Woche 3 mindestens 1 Wdh. im 1+-Satz, steigt das TM (Bankdrücken/Military Press +2,5 kg, Kniebeuge/Kreuzheben +5 kg). Sonst bleibt es gleich.'
        : 'Trainingsmax ≈ 85 % deines 1RM.')}
      ${prev ? group('', toggle(`Tage & Übungen aus ${esc(prev.name)} übernehmen`, dr, 'copyDays'),
        'Assistenz-Gewichte werden mit dem aktuellen Stand übernommen. Danach kannst du im Plan Übungen tauschen, hinzufügen oder Gewichte ändern.') : ''}
      <button class="btn" data-action="create-cycle" data-prev="${prev ? prev.id : ''}">Zyklus anlegen</button>`,
  };
};

VIEWS.training = () => {
  const c = currentCycle();
  if (!c || !c.days.length) {
    return { tab: 'training', title: 'Training', body: `<div class="empty"><div class="icon">💪</div><h2>Kein Trainingstag</h2><p>Lege zuerst im Tab „Plan“ einen Zyklus an.</p></div>` };
  }
  const w = ui.trainWeek[c.id] || currentWeek(c);
  const days = weekRows(c, w, (d) => `#/workout/${c.id}/${d.id}/${w}`, true);
  return {
    tab: 'training', title: 'Training',
    body: `
      ${group(`${esc(c.name)} · ${esc(c.program)}`, statusCard(c))}
      <section class="group"><h2>Woche ${w} · ${wave(w).title}</h2>${weekSeg(c, w, 'train-week')}<div class="card">${days}</div></section>`,
  };
};

VIEWS.workout = (cId, dId, wStr) => {
  const c = cycleById(cId);
  const d = dayById(c, dId);
  if (!d) return VIEWS.training();
  const w = Number(wStr) || 1;
  const lift = liftByName(c, d.mainLift);
  const sets = lift ? liftSets(c, lift, w) : [];
  const plusSet = sets.find((s) => s.plus);
  const key = draftKey(c, d, w);
  const saved = dayLogs(c, d, w);
  if (!state.drafts[key]) {
    const savedMain = saved.find((l) => l.isMainLift);
    state.drafts[key] = {
      key, date: saved.length ? localDateTime(new Date(saved[0].date)) : localDateTime(),
      mainDone: savedMain ? sets.slice(0, savedMain.sets).map((x) => x.id) : [],
      plusReps: savedMain && savedMain.plusReps >= 0 ? savedMain.plusReps : (plusSet ? parseInt(plusSet.reps, 10) : 0),
      entries: Object.fromEntries(dayExercises(c, d, w).map((ex) => {
        const l = saved.find((x) => !x.isMainLift && x.exerciseName === ex.name);
        return [ex.id, l ? { done: true, sets: l.sets, reps: l.reps, weight: l.weight, progress: !!l.progress, src: 'log' } : initEntry(c, ex, w)];
      })),
    };
  }
  const s = state.drafts[key];
  const exs = dayExercises(c, d, w);
  exs.forEach((ex) => { if (!s.entries[ex.id]) s.entries[ex.id] = initEntry(c, ex, w); });
  ui.session = s;
  const total = exs.length + sets.length;
  const done = exs.filter((ex) => s.entries[ex.id] && s.entries[ex.id].done).length + s.mainDone.length;
  const prevAvail = exs.some((ex) => prevLog(c, ex, w));

  const entryView = (ex) => {
    const e = s.entries[ex.id];
    if (!e) return '';
    const differs = !sameAsPlan(c, ex, e, w);
    const sub = [differs ? entrySummary(c, ex, e, w) : exSummary(c, ex, w), ex.remark, exKcalText(c, ex, w)].filter(Boolean).join(' · ');
    const home = homeDay(c, ex);
    const tags = (home && home !== d ? ` <span class="badge upcoming">von ${dayShort(c, home, w)}</span>` : '')
      + (e.src === 'prev' ? ` <span class="badge deload">wie W${e.prevWeek}</span>` : '');
    const planNote = differs ? `<div class="tiny muted">Plan: ${esc(exSummary(c, ex, w) || '–')}</div>` : '';
    let details = '';
    if (e.done && ex.kind === 'assistance') {
      const b = bind(e);
      details = `<div class="details">
        <div class="line"><input type="text" inputmode="numeric" data-b="${b}" data-f="sets" data-t="int" value="${e.sets}"> ×
          <input type="text" data-b="${b}" data-f="reps" data-t="text" value="${esc(e.reps)}"> ${ex.unit ? esc(ex.unit) : 'Wdh.'}</div>
        ${e.weight > 0 || ex.weight > 0 ? `<div class="line">
          <button class="round" data-action="inc" data-b="${b}" data-f="weight" data-d="${-(ex.increment || 2.5)}" data-min="0">−</button>
          <input type="text" inputmode="decimal" data-b="${b}" data-f="weight" data-t="w" style="font-weight:700" value="${fmtIn(toW(e.weight), wDec())}">
          <button class="round" data-action="inc" data-b="${b}" data-f="weight" data-d="${ex.increment || 2.5}" data-min="0">+</button> ${wUnit()}</div>
          ${!ex.tmLift ? `<div class="line"><label><span class="switch"><input type="checkbox" data-r="1" data-b="${b}" data-f="progress" ${e.progress ? 'checked' : ''}><i></i></span>
            Obere Wdh. geschafft → nächste Woche ${signedKg(ex.increment || 2.5)}</label></div>` : ''}` : ''}
      </div>`;
    }
    return `<div class="row entry"><div class="top">
      <button class="check ${e.done ? 'on' : ''}" data-action="toggle-done" data-e="${ex.id}">${e.done ? '✓' : ''}</button>
      <div class="grow"><div>${esc(ex.name)}${tags}</div>${sub ? `<div class="tiny num">${boldKg(esc(sub))}</div>` : ''}${planNote}</div>
      <button class="demo-btn mv" data-action="ex-move-sheet" data-c="${c.id}" data-e="${ex.id}" data-w="${w}" aria-label="Auf anderen Tag verschieben">↪</button>${demoBtn(ex.name)}</div>${details}</div>`;
  };

  const cardio = exs.filter((e) => e.kind === 'cardio');
  const assistance = exs.filter((e) => e.kind === 'assistance');
  const away = movedAway(c, d, w);
  let main = '';
  if (lift) {
    const e1rm = plusSet && s.plusReps > 0 ? plusSet.weight * (1 + s.plusReps / 30) : 0;
    main = group(`Hauptübung · ${esc(lift.name)}${energyBase() ? ` · ${fmtKcal(kcalOf(liftEnergy(c, lift, w), energyBase()))}` : ''}${demoBtn(lift.name, 'h')}`,
      sets.map((st) => setRow(c, st, { check: s.mainDone.includes(st.id) })).join('')
      + (plusSet ? `<div class="row field"><span>Wdh. im ${plusSet.reps}-Satz</span><div class="stepper">
          <button class="round" data-action="plus" data-d="-1">−</button><span class="num bold" style="min-width:28px;text-align:center">${s.plusReps}</span>
          <button class="round" data-action="plus" data-d="1">+</button></div></div>` : '')
      + (e1rm ? row(`<span class="grow sub">Geschätztes 1RM</span><span class="num">${kg(e1rm)}</span>`) : ''),
      w === 3 ? `Mindestens 1 Wdh. im 1+-Satz → im nächsten Zyklus TM ${signedKg(lift.increment)}.` : '');
  }
  return {
    tab: 'training', back: '#/training', title: `${weekdayName(dayWeekday(c, d, w))} · W${w}`,
    action: '<button class="act" data-action="all-done">Alle</button>',
    body: `
      ${energyGroup(c, d, w)}
      ${group('', `<label class="row field"><span>Datum</span><input type="datetime-local" data-b="${bind(s)}" data-f="date" data-t="text" value="${esc(s.date)}"></label>
        <div class="row" style="display:block"><div class="sub">${done} von ${total} erledigt</div>
        <div class="progress"><div style="width:${total ? Math.round((done / total) * 100) : 0}%"></div></div></div>`
        + (prevAvail ? `<div class="row field"><span>Vorgaben</span>${seg([['prev', 'Vorwoche'], ['plan', 'Plan']], usePrev() ? 'prev' : 'plan', 'prev-mode')}</div>` : ''),
        saved.length ? `✓ Gespeichert am ${new Date(saved[0].date).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })}. Erneutes Speichern ersetzt diesen Eintrag.`
          : (s.touched ? `✓ Zwischenstand automatisch gesichert${s.savedAt ? ` (${s.savedAt})` : ''}. Zum Abschließen unten „Training speichern“ tippen.`
            : 'Abgehakte Übungen werden sofort gesichert, auch wenn du den Tab wechselst oder die App schließt.'))}
      ${cardio.length ? group('Kondition', cardio.map(entryView).join('')) : ''}
      ${main}
      ${assistance.length ? group('Assistenz', assistance.map(entryView).join('')) : ''}
      ${away.length ? group('Diese Woche verschoben', away.map((x) => movedRow(c, x.ex, x.to, w)).join('')) : ''}
      <button class="btn" data-action="save-workout" ${done ? '' : 'disabled'}>✓ Training speichern</button>
      ${s.touched ? '<button class="btn secondary" data-action="discard-workout">Änderungen verwerfen</button>' : ''}`,
  };
};

VIEWS.history = () => {
  const modeSeg = seg([['main', 'Hauptübungen'], ['assistance', 'Assistenz'], ['kcal', 'Kalorien']], ui.historyMode, 'hist-mode');
  const cycles = sortedCycles();
  if (!cycles.length) {
    return { tab: 'history', title: 'Verlauf', body: `<div class="empty"><div class="icon">📈</div><h2>Noch kein Verlauf</h2><p>Lege einen Zyklus an und speichere Trainings.</p></div>` };
  }
  let body = modeSeg;
  if (ui.historyMode === 'kcal') {
    const sessions = loggedSessions();
    if (!sessions.length) {
      body += group('', row('<span class="muted">Noch keine gespeicherten Trainings</span>'));
    } else if (!energyBase()) {
      body += group('', row('<span class="sub">🔥 Für die Kalorien bitte im Tab „Körper“ eine Messung eintragen.</span>'));
    } else {
      const mondayOf = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return addDays(x, -(((x.getDay() + 6) % 7))); };
      const weeks = new Map();
      sessions.forEach((se) => { const k = mondayOf(se.date).getTime(); weeks.set(k, (weeks.get(k) || 0) + (se.energy ? se.energy.kcal : 0)); });
      const thisWeek = weeks.get(mondayOf(new Date()).getTime()) || 0;
      const lastWeek = weeks.get(addDays(mondayOf(new Date()), -7).getTime()) || 0;
      const total = sessions.reduce((t, se) => t + (se.energy ? se.energy.kcal : 0), 0);
      const pts = [...weeks.entries()].sort((a, b) => a[0] - b[0]).map(([x, y]) => ({ x, y: Math.round(y) }));
      const tile = (label, v) => `<div style="background:var(--card);border-radius:12px;padding:10px 12px"><div class="tiny">${label}</div><div class="bold num" style="font-size:17px;white-space:nowrap">${fmtKcal(v)}</div></div>`;
      body += `<section class="group"><h2>Verbrannt (geschätzt)</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          ${tile('Diese Woche', thisWeek)}${tile('Letzte Woche', lastWeek)}${tile(`Gesamt (${sessions.length})`, total)}</div></section>`
        + (pts.length > 1 ? group('Je Woche', lineChart([{ name: 'kcal', color: LIFT_COLORS[2], points: pts }],
          (x) => new Date(x).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }))) : '')
        + group('Trainings', sessions.map((se) => row(`<div class="grow"><div>${fmtDate(se.date)} · ${esc(se.name)}</div>
            <div class="tiny">${se.entries[0].weekday ? `${weekdayName(se.entries[0].weekday).slice(0, 2)} · ` : ''}Z${pad3(se.entries[0].cycleNumber)} W${se.entries[0].week} · ${se.entries.length} Übungen${se.energy ? ` · ca. ${fmt(Math.round(se.energy.min / 5) * 5, 0)} Min.` : ''}</div></div>
            <span class="bold num">${se.energy ? fmtKcal(se.energy.kcal) : '–'}</span>`)).join(''),
        'Geschätzt aus den gespeicherten Übungen und der jeweils letzten Körpermessung vor dem Training (inkl. Grundumsatz). Joggen mit dem Tempo aus „Körper → Kalorien-Schätzung“.');
    }
  } else if (ui.historyMode === 'main') {
    const labels = [];
    const first = cycles[0];
    const hasPrev = first.lifts.some((l) => l.previousTrainingMax > 0);
    if (hasPrev) labels.push(pad3(first.number - 1));
    cycles.forEach((c) => labels.push(pad3(c.number)));
    const names = [...new Set(cycles.flatMap((c) => [...c.lifts].sort((a, b) => a.order - b.order).map((l) => l.name)))];
    const series = names.map((name, i) => {
      const points = [];
      if (hasPrev) { const l = liftByName(first, name); if (l && l.previousTrainingMax > 0) points.push({ x: 0, y: toW(l.previousTrainingMax) }); }
      cycles.forEach((c, ci) => { const l = liftByName(c, name); if (l) points.push({ x: ci + (hasPrev ? 1 : 0), y: toW(l.trainingMax) }); });
      return { name, color: LIFT_COLORS[i % LIFT_COLORS.length], points };
    });
    const latest = currentCycle() || cycles[cycles.length - 1];
    const current = [...latest.lifts].sort((a, b) => a.order - b.order).map((l) => row(`<span class="grow">${esc(l.name)}</span>
      ${l.previousTrainingMax > 0 && l.previousTrainingMax !== l.trainingMax ? `<span class="muted num">${kg(l.previousTrainingMax)} →</span>` : ''}
      <span class="bold num">${kg(l.trainingMax)}</span>`)).join('');
    const plusLogs = state.logs.filter((l) => l.isMainLift && l.plusReps >= 0).slice().reverse();
    body += group('Trainingsmax je Zyklus', lineChart(series, (x) => labels[x] || ''))
      + group(`Aktuell (${esc(latest.name)})`, current)
      + (plusLogs.length ? group('Plus-Sätze', plusLogs.map((l) => {
        const e1rm = l.plusReps > 0 && l.weight > 0 ? l.weight * (1 + l.plusReps / 30) : 0;
        return row(`<div class="grow"><div>${esc(l.exerciseName)}</div><div class="tiny">${fmtDate(l.date)} · Z${pad3(l.cycleNumber)} W${l.week}</div></div>
          <div class="right num"><div>${l.plusReps} × ${kg(l.weight)}</div>${e1rm ? `<div class="tiny">1RM ≈ ${kg(e1rm)}</div>` : ''}</div>`);
      }).join('')) : '');
  } else {
    const planned = cycles.flatMap((c) => c.days.flatMap((d) => d.exercises.filter((e) => e.kind === 'assistance').map((e) => e.name)));
    const logged = state.logs.filter((l) => !l.isMainLift).map((l) => l.exerciseName);
    const names = [...new Set([...planned, ...logged])].filter(Boolean).sort((a, b) => a.localeCompare(b, 'de'));
    if (!names.includes(ui.historyEx)) ui.historyEx = names[0] || '';
    const entries = state.logs.filter((l) => l.exerciseName === ui.historyEx);
    const withWeight = entries.filter((l) => l.weight > 0);
    body += group('', select('Übung', ui, 'historyEx', names.map((n) => [n, n])))
      + (withWeight.length ? group('Gewicht', lineChart([{ name: ui.historyEx, color: LIFT_COLORS[0],
        points: withWeight.map((l) => ({ x: new Date(l.date).getTime(), y: toW(l.weight) })) }],
      (x) => new Date(x).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }))) : '')
      + group(`Trainings (${entries.length})`, entries.length
        ? entries.slice().reverse().map((l) => row(`<span class="grow sub">${fmtDate(l.date)} · W${l.week}</span>
          <span class="num">${l.sets} × ${esc(l.reps)}${l.weight > 0 ? ` · ${kg(l.weight)}` : ''}</span>`)).join('')
        : row('<span class="muted">Noch nicht protokolliert</span>'));
  }
  return { tab: 'history', title: 'Verlauf', body };
};

VIEWS.cycles = () => {
  const list = sortedCycles().reverse().map((c) => {
    const short = { Kniebeuge: 'KB', 'Bankdrücken': 'BD', 'Military Press': 'MP', Kreuzheben: 'KH' };
    const tm = [...c.lifts].sort((a, b) => a.order - b.order).map((l) => `${short[l.name] || l.name.slice(0, 3)} ${fmt(toW(l.trainingMax), 1)}`).join(' · ');
    return row(`<div class="grow"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="title">${esc(c.name)}</span>${badge(c)}</div>
      <div class="sub">${fmtDate(cycleStart(c))} – ${fmtDate(cycleLastDay(c))} · ${c.durationWeeks} Wochen</div>
      <div class="tiny num">${esc(c.program)} · TM: ${tm}</div></div>`, `#/cycle/${c.id}`);
  }).join('');
  return {
    tab: 'plan', back: '#/plan', title: 'Zyklen',
    body: `
      ${group('', list || row('<span class="muted">Noch keine Zyklen</span>'))}
      <button class="btn" data-action="xlsx-pick">📄 Excel-Plan importieren</button>
      <a class="btn secondary" href="#/new-cycle">＋ Neuer Zyklus in der App</a>
      ${group('Daten', `
        <div class="row"><button class="textbtn" data-action="export">⬆︎ Sicherung exportieren</button></div>
        <div class="row"><button class="textbtn" data-action="import-file">⬇︎ Sicherung importieren</button></div>
        <div class="row"><button class="textbtn danger" data-action="reset-all">Alle Daten löschen</button></div>`,
      'Alle Daten liegen nur auf diesem Gerät. Exportiere ab und zu eine Sicherung (z. B. in die Dateien-App oder iCloud Drive).')}
      <p class="hint">${state.logs.length} gespeicherte Trainingseinträge · ${state.cycles.length} Zyklen · ${(state.body || []).length} Körpermessungen · App-Version ${APP_VERSION}</p>`,
  };
};

// ---------- Aktionen ----------
const go = (hash) => { location.hash = hash; };

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2300);
}

const ACTIONS = {
  demo: (ds) => openDemo(ds.n),
  'demo-close': () => closeDemo(),
  'plan-week': (d) => { ui.planWeek[d.c] = Number(d.value); render(); },
  'rest-day': (d) => {
    const c = cycleById(d.c); const day = dayById(c, d.d); const w = Number(d.w);
    const pos = dayPos(c, day, w);
    setDayPos(c, day, w, pos === 0 ? day.weekday : 0);
    save(); render();
    toast(pos === 0 ? 'Ruhetag aufgehoben' : 'Als Ruhetag markiert');
  },
  units: (d) => { state.settings.units = d.value; save(); render(); },
  'train-week': (d) => { ui.trainWeek[d.c] = Number(d.value); render(); },
  'day-week': (d) => { const [, cId, dId] = route(); location.replace(`#/day/${cId}/${dId}/${d.value}`); },
  'hist-mode': (d) => { ui.historyMode = d.value; render(); },
  inc: (d) => {
    const obj = bindings.get(d.b);
    if (!obj) return;
    obj[d.f] = Math.max(round2((Number(obj[d.f]) || 0) + Number(d.d)), Number(d.min || 0));
    save(); render();
  },
  'ex-kind': (d) => { const ex = bindings.get(d.b); if (ex) { ex.kind = d.value; save(); render(); } },
  'tm-from-1rm': (d) => { const l = bindings.get(d.b); if (l) { l.trainingMax = Number(d.v); save(); render(); } },
  'add-day': (d) => {
    const c = cycleById(d.c);
    const used = new Set(c.days.map((x) => x.weekday));
    const weekday = [1, 2, 3, 4, 5, 6, 7].find((x) => !used.has(x)) || 7;
    const day = { id: uid(), weekday, name: 'Neuer Tag', mainLift: '', exercises: [] };
    c.days.push(day);
    save();
    go(`#/day/${c.id}/${day.id}/${ui.planWeek[c.id] || currentWeek(c)}`);
  },
  'del-day': (d) => {
    const c = cycleById(d.c);
    if (!confirm('Trainingstag mit allen Übungen löschen?')) return;
    c.days = c.days.filter((x) => x.id !== d.d);
    save();
    go(`#/cycle-home/${c.id}`);
  },
  'add-ex': (d) => {
    const day = dayById(cycleById(d.c), d.d);
    const ex = newExercise(d.kind);
    const lastSame = day.exercises.map((e) => e.kind).lastIndexOf(d.kind);
    if (d.kind === 'cardio' && lastSame >= 0) day.exercises.splice(lastSame + 1, 0, ex);
    else if (d.kind === 'cardio') day.exercises.unshift(ex);
    else day.exercises.push(ex);
    ui.pendingExercise = { c: d.c, d: d.d, e: ex.id };
    save();
    go(`#/exercise/${d.c}/${d.d}/${ex.id}/${d.w}`);
  },
  'del-ex': (d) => {
    const day = dayById(cycleById(d.c), d.d);
    if (!confirm('Übung löschen? Gespeicherte Trainings bleiben im Verlauf.')) return;
    day.exercises = day.exercises.filter((e) => e.id !== d.e);
    save();
    go(`#/day/${d.c}/${d.d}/${d.w}`);
  },
  'move-ex': (d) => {
    const day = dayById(cycleById(d.c), d.d);
    const list = day.exercises;
    const i = list.findIndex((e) => e.id === d.e);
    const dir = Number(d.dir);
    let j = i + dir;
    while (j >= 0 && j < list.length && list[j].kind !== list[i].kind) j += dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    save(); toast(dir < 0 ? 'Nach oben verschoben' : 'Nach unten verschoben');
  },
  'import-seed': () => {
    if (!SEED) return;
    importSeed(ui.importDate || isoDate(mondayThisWeek()));
    toast('Zyklus 061 übernommen');
    go('#/plan');
  },
  'create-cycle': (d) => {
    const prev = d.prev ? cycleById(d.prev) : null;
    const c = createCycle(ui.draft, prev);
    ui.draft = null;
    toast(`${c.name} angelegt`);
    go('#/plan');
  },
  'del-cycle': (d) => {
    const c = cycleById(d.c);
    if (!confirm(`${c.name} löschen? Gespeicherte Trainings bleiben im Verlauf.`)) return;
    state.cycles = state.cycles.filter((x) => x.id !== c.id);
    save();
    go('#/cycles');
  },
  'prev-mode': (d) => {
    state.settings.usePrev = d.value === 'prev';
    const [, cId, dId, wStr] = route();
    const c = cycleById(cId); const day = dayById(c, dId); const w = Number(wStr);
    // noch nicht abgehakte Übungen neu vorbelegen
    dayExercises(c, day, w).forEach((ex) => { const e = ui.session.entries[ex.id]; if (!e || !e.done) ui.session.entries[ex.id] = initEntry(c, ex, w); });
    save(); render();
    toast(usePrev() ? 'Werte der Vorwoche übernommen' : 'Werte aus dem Plan');
  },
  'ex-move-sheet': (d) => openMoveSheet(cycleById(d.c), d.e, Number(d.w)),
  'ex-move': (d) => {
    const c = cycleById(d.c); const w = Number(d.w);
    const ex = c.days.flatMap((x) => x.exercises).find((x) => x.id === d.e);
    if (!ex) return;
    const allChk = document.getElementById('move-all');
    setExMove(c, ex, w, d.to || null, !!(allChk && allChk.checked));
    closeDemo(); save(); render();
    const t = d.to && dayById(c, d.to);
    toast(t && t !== homeDay(c, ex) ? `${ex.name} → ${weekdayName(dayWeekday(c, t, w))}` : `${ex.name} wieder am geplanten Tag`);
  },
  'toggle-done': (d) => { const e = ui.session.entries[d.e]; e.done = !e.done; ui.session.touched = true; save(); render(); },
  'main-done': (d) => {
    const id = Number(d.id);
    const s = ui.session;
    s.mainDone = s.mainDone.includes(id) ? s.mainDone.filter((x) => x !== id) : [...s.mainDone, id];
    s.touched = true;
    save();
    render();
  },
  plus: (d) => { ui.session.plusReps = Math.max(0, Math.min(30, ui.session.plusReps + Number(d.d))); ui.session.touched = true; save(); render(); },
  'all-done': () => {
    const [, cId, dId, wStr] = route();
    const c = cycleById(cId);
    const day = dayById(c, dId);
    const lift = liftByName(c, day.mainLift);
    Object.values(ui.session.entries).forEach((e) => { e.done = true; });
    ui.session.mainDone = lift ? liftSets(c, lift, Number(wStr)).map((s) => s.id) : [];
    ui.session.touched = true;
    save();
    render();
  },
  'save-workout': () => {
    const [, cId, dId, wStr] = route();
    const c = cycleById(cId);
    const day = dayById(c, dId);
    const w = Number(wStr);
    const s = ui.session;
    const date = new Date(s.date || Date.now()).toISOString();
    // Bereits gespeicherten Eintrag dieses Tages ersetzen statt doppeln.
    const old = new Set(dayLogs(c, day, w).map((l) => l.id));
    state.logs = state.logs.filter((l) => !old.has(l.id));
    for (const ex of dayExercises(c, day, w)) {
      const e = s.entries[ex.id];
      if (!e || !e.done) continue;
      state.logs.push({ id: uid(), date, cycleNumber: c.number, week: w, weekday: day.weekday, exerciseName: ex.name, sets: e.sets,
        reps: e.reps, weight: e.weight, isMainLift: false, plusReps: -1, progress: !!e.progress });
      if (e.progress && !ex.tmLift) ex.weight = round2(e.weight + (ex.increment || 2.5));
    }
    const lift = liftByName(c, day.mainLift);
    if (lift && s.mainDone.length) {
      const sets = liftSets(c, lift, w);
      const top = sets[2];
      const plusSet = sets.find((x) => x.plus);
      const plusDone = plusSet ? s.mainDone.includes(plusSet.id) : false;
      state.logs.push({ id: uid(), date, cycleNumber: c.number, week: w, weekday: day.weekday, exerciseName: lift.name, sets: s.mainDone.length,
        reps: top.reps, weight: top.weight, isMainLift: true, plusReps: plusDone ? s.plusReps : -1 });
      if (w === 3 && plusDone) lift.success = s.plusReps >= 1;
    }
    delete state.drafts[s.key];
    ui.session = null;
    save();
    toast('Training gespeichert 💪');
    go('#/training');
  },
  'discard-workout': () => {
    if (!confirm('Abgehakte Übungen dieses Tages verwerfen?')) return;
    delete state.drafts[ui.session.key];
    ui.session = null;
    save();
    render();
  },
  export: async () => {
    const json = JSON.stringify(state, null, 2);
    const name = `Sport-Sicherung-${isoDate(new Date())}.json`;
    const file = new File([json], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  'import-file': () => document.getElementById('file-import').click(),
  'reset-all': () => {
    if (!confirm('Wirklich ALLE Zyklen und Trainings löschen?')) return;
    state = { version: 1, cycles: [], logs: [], body: [], drafts: {}, settings: state.settings };
    save();
    go('#/plan');
    render();
  },
};

// ---------- Ereignisse ----------
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el.dataset, el); }
});

function applyInput(el, isChange) {
  const obj = bindings.get(el.dataset.b);
  if (!obj) return;
  const t = el.dataset.t;
  let v;
  if (el.type === 'checkbox') v = el.checked;
  else if (t === 'num') v = parseNum(el.value);
  else if (t === 'int') v = Math.round(parseNum(el.value));
  else if (t === 'pct') v = parseNum(el.value) / 100;
  else if (t === 'numnull') v = el.value.trim() === '' ? null : parseNum(el.value);
  else if (t === 'w') v = fromW(parseNum(el.value));
  else if (t === 'wnull') v = el.value.trim() === '' ? null : fromW(parseNum(el.value));
  else v = el.value;
  if (v === null) delete obj[el.dataset.f]; else obj[el.dataset.f] = v;
  save();
  if (isChange && el.dataset.r) render();
}
document.addEventListener('input', (e) => { if (e.target.dataset && e.target.dataset.b) applyInput(e.target, false); });
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset && el.dataset.exmove) {
    const c = cycleById(el.dataset.c); const w = Number(el.dataset.w);
    const ex = c.days.flatMap((x) => x.exercises).find((x) => x.id === el.dataset.e);
    setExMove(c, ex, w, el.value, !!ui.moveAll);
    save();
    // Übung gehört weiter zu ihrem Grundplan-Tag → Seite bleibt gültig
    render();
    toast(el.value === homeDay(c, ex).id ? 'Wieder am geplanten Tag' : `Verschoben auf ${weekdayName(dayWeekday(c, dayById(c, el.value), w))}`);
    return;
  }
  if (el.dataset && el.dataset.sched) {
    const c = cycleById(el.dataset.c); const day = dayById(c, el.dataset.d);
    setDayPos(c, day, Number(el.dataset.w), Number(el.value));
    save(); render(); toast('Wochenplan geändert');
    return;
  }
  if (el.dataset && el.dataset.b) applyInput(el, true);
});

document.getElementById('file-import').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || !Array.isArray(data.cycles) || !Array.isArray(data.logs)) throw new Error('Format');
    data.body = data.body || [];
    data.drafts = data.drafts || {};
    data.settings = data.settings || { units: 'metric' };
    if (!confirm(`Sicherung mit ${data.cycles.length} Zyklen und ${data.logs.length} Trainingseinträgen importieren? Aktuelle Daten werden ersetzt.`)) return;
    state = data;
    save();
    toast('Sicherung importiert');
    go('#/plan');
    render();
  } catch (err) {
    alert('Die Datei ist keine gültige Sport-Sicherung.');
  }
});

// ---------- Excel-Import (.xlsx) ----------
// Liest „Workout_Cycle_0xx.xlsx“ (Blätter „Übersicht“ und „Start“) ohne externe Bibliotheken.

async function unzip(buffer) {
  const dv = new DataView(buffer);
  const u8 = new Uint8Array(buffer);
  let eocd = -1;
  for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Keine gültige Excel-Datei (.xlsx).');
  const count = dv.getUint16(eocd + 10, true);
  let off = dv.getUint32(eocd + 16, true);
  const files = {};
  for (let n = 0; n < count && dv.getUint32(off, true) === 0x02014b50; n++) {
    const nameLen = dv.getUint16(off + 28, true);
    const extraLen = dv.getUint16(off + 30, true);
    const commentLen = dv.getUint16(off + 32, true);
    const name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nameLen));
    files[name] = { method: dv.getUint16(off + 10, true), size: dv.getUint32(off + 20, true), local: dv.getUint32(off + 42, true) };
    off += 46 + nameLen + extraLen + commentLen;
  }
  return {
    async text(name) {
      const f = files[name];
      if (!f) return null;
      const start = f.local + 30 + dv.getUint16(f.local + 26, true) + dv.getUint16(f.local + 28, true);
      const data = u8.subarray(start, start + f.size);
      let out = data;
      if (f.method === 8) {
        if (typeof DecompressionStream === 'undefined') throw new Error('Dieses Gerät kann die Excel-Datei nicht entpacken (iOS 16.4 oder neuer nötig).');
        const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        out = new Uint8Array(await new Response(stream).arrayBuffer());
      } else if (f.method !== 0) {
        throw new Error('Unbekanntes Kompressionsverfahren in der Excel-Datei.');
      }
      return new TextDecoder().decode(out);
    },
  };
}

const xmlDoc = (text) => new DOMParser().parseFromString(text, 'application/xml');
const tags = (node, name) => Array.from(node.getElementsByTagNameNS('*', name));
const colIndex = (letters) => letters.split('').reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);

async function readWorkbook(buffer) {
  const zip = await unzip(buffer);
  const shared = [];
  const sst = await zip.text('xl/sharedStrings.xml');
  if (sst) tags(xmlDoc(sst), 'si').forEach((si) => shared.push(tags(si, 't').map((t) => t.textContent).join('')));
  const wb = xmlDoc(await zip.text('xl/workbook.xml'));
  const rels = xmlDoc(await zip.text('xl/_rels/workbook.xml.rels'));
  const targets = {};
  tags(rels, 'Relationship').forEach((r) => { targets[r.getAttribute('Id')] = r.getAttribute('Target'); });
  const sheets = {};
  for (const s of tags(wb, 'sheet')) {
    const rid = s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    let target = targets[rid] || '';
    target = target.startsWith('/') ? target.slice(1) : `xl/${target}`;
    const xml = await zip.text(target);
    if (!xml) continue;
    const cells = new Map();
    let maxRow = 0;
    for (const c of tags(xmlDoc(xml), 'c')) {
      const ref = c.getAttribute('r');
      const m = /^([A-Z]+)(\d+)$/.exec(ref || '');
      if (!m) continue;
      const t = c.getAttribute('t');
      const v = tags(c, 'v')[0];
      let value = null;
      if (t === 'inlineStr') value = tags(c, 't').map((x) => x.textContent).join('');
      else if (v) {
        const raw = v.textContent;
        if (t === 's') value = shared[Number(raw)] ?? '';
        else if (t === 'str' || t === 'e') value = raw;
        else if (t === 'b') value = raw === '1';
        else value = raw === '' ? null : Number(raw);
      }
      if (value === '') value = null;
      const row = Number(m[2]);
      maxRow = Math.max(maxRow, row);
      cells.set(`${colIndex(m[1])}:${row}`, value);
    }
    sheets[s.getAttribute('name')] = { get: (col, row) => cells.get(`${col}:${row}`) ?? null, maxRow };
  }
  return sheets;
}

const DAY_NAMES = { monday: 1, montag: 1, tuesday: 2, dienstag: 2, wednesday: 3, mittwoch: 3, thursday: 4, donnerstag: 4,
  friday: 5, freitag: 5, saturday: 6, samstag: 6, sunday: 7, sonntag: 7 };
const CARDIO_RE = /minute workout|hiit|joggen|laufen|boxing|boxen|seilspringen|rudergerät|ergometer|cardio/i;
const LH_RE = /\bLH\b|romanian deadlift|hang clean|landmine|enges bankdrücken|frontkniebeuge|langhantel/i;
const LIFT_ALIASES = { kb: 'Kniebeuge', bd: 'Bankdrücken', bank: 'Bankdrücken', kh: 'Kreuzheben', mp: 'Military Press', military: 'Military Press', ohp: 'Military Press' };
const numOrNull = (v) => (typeof v === 'number' ? v : (v != null && v !== '' && !Number.isNaN(parseNum(v)) && /^\s*[\d.,]+\s*$/.test(String(v)) ? parseNum(v) : null));
const str = (v) => (v == null ? '' : typeof v === 'number' ? fmt(v) : String(v).trim());

function splitUnit(remark, name) {
  const r = str(remark);
  for (const [word, unit] of [['Minuten', 'Min.'], ['Minute', 'Min.'], ['Sekunden', 'Sek.'], ['Kilometer', 'km'], ['km', 'km'], ['Meter', 'm']]) {
    if (r.startsWith(word)) return [unit, r.slice(word.length).replace(/^[\s,]+/, '')];
  }
  if (/^(joggen|laufen)$/i.test(name)) return ['km', r];
  if (/^hiit$/i.test(name)) return ['Min.', r];
  return ['', r];
}

/** Liest Plan + Einstellungen aus der Excel-Datei. */
function parsePlanWorkbook(sheets, fileName) {
  const names = Object.keys(sheets);
  const start = sheets.Start || sheets[names.find((n) => /start|einstellung/i.test(n))];
  const over = sheets['Übersicht'] || sheets[names.find((n) => /übersicht|uebersicht|plan/i.test(n))];
  if (!start || !over) throw new Error('Blätter „Übersicht“ und „Start“ nicht gefunden.');

  // --- Einstellungen & Trainingsmaxe (Blatt „Start“) ---
  const settings = { roundingStep: 2.5, barWeight: 0, pervertorSets: 5, basis: '' };
  let headerRow = 0;
  for (let r = 1; r <= start.maxRow; r++) {
    const label = str(start.get(2, r));
    const val = start.get(3, r);
    if (/^abrunden/i.test(label)) settings.roundingStep = numOrNull(val) || 2.5;
    else if (/^stangengewicht/i.test(label)) settings.barWeight = numOrNull(val) || 0;
    else if (/pervertor/i.test(label) && numOrNull(val) !== null) settings.pervertorSets = numOrNull(val);
    else if (/^tm-basis/i.test(label)) settings.basis = str(val);
    else if (/^übung$/i.test(label) && !headerRow) headerRow = r;
  }
  if (!headerRow) throw new Error('Tabelle der Hauptübungen im Blatt „Start“ nicht gefunden.');
  const headers = [];
  for (let c = 2; c <= 12; c++) headers[c] = str(start.get(c, headerRow)).toLowerCase();
  const col = (re) => headers.findIndex((h) => h && re.test(h));
  const cOneRm = col(/1rm \(kg\)|^1rm/), cPct = col(/tm-%/), cPrev = col(/^tm zyklus|vorher/), cOk = col(/geschafft/),
    cInc = col(/steigerung/), cTm = col(/dieser zyklus|^tm$/);
  const lifts = [];
  for (let r = headerRow + 1; r <= headerRow + 10; r++) {
    const name = str(start.get(2, r));
    if (!name) break;
    const oneRm = numOrNull(start.get(cOneRm, r)) || 0;
    const tmPct = numOrNull(start.get(cPct, r)) || 0.85;
    const prev = numOrNull(start.get(cPrev, r)) || 0;
    const ok = /^ja/i.test(str(start.get(cOk, r)));
    const inc = numOrNull(start.get(cInc, r)) || (/kniebeuge|kreuzheben/i.test(name) ? 5 : 2.5);
    let tm = cTm > 0 ? numOrNull(start.get(cTm, r)) : null;
    // Formel nachrechnen, falls die Datei keine berechneten Werte enthält.
    if (!tm) {
      if (/1rm/i.test(settings.basis) || !prev) tm = roundDown(oneRm * tmPct, settings.roundingStep);
      else tm = ok ? prev + inc : prev;
    }
    lifts.push({ name, trainingMax: tm, increment: inc, oneRepMax: oneRm, previousTrainingMax: prev, order: lifts.length });
  }
  if (!lifts.length) throw new Error('Keine Hauptübungen im Blatt „Start“ gefunden.');
  const liftNames = new Set(lifts.map((l) => l.name));

  const rules = [];
  for (let r = headerRow; r <= start.maxRow; r++) {
    const t = str(start.get(2, r));
    if (t.startsWith('•')) rules.push(t.replace(/ABgerundet/g, 'abgerundet'));
  }

  // --- Titel / Nummer ---
  let title = '';
  for (let r = 1; r <= 5 && !title; r++) for (let c = 1; c <= 4 && !title; c++) {
    const t = str(start.get(c, r)) || str(over.get(c, r));
    if (/zyklus|cycle|workout/i.test(t)) title = t;
  }
  const numMatch = /(?:cycle|zyklus)[\s_-]*0*(\d+)/i.exec(title) || /(?:cycle|zyklus)[\s_-]*0*(\d+)/i.exec(fileName || '') || /0*(\d{2,3})/.exec(fileName || '');
  const number = numMatch ? Number(numMatch[1]) : null;
  const progMatch = /5\/3\/1[^()\n]*/i.exec(title);
  const program = progMatch ? progMatch[0].replace(/\(.*$/, '').trim() : '5/3/1';

  // --- Wochenblöcke (Blatt „Übersicht“) ---
  const weekRows = [];
  for (let r = 1; r <= over.maxRow; r++) {
    for (let c = 1; c <= 3; c++) {
      const m = /^(?:week|woche)\s*(\d)/i.exec(str(over.get(c, r)));
      if (m) { weekRows.push({ row: r, week: Number(m[1]) }); break; }
    }
  }
  if (!weekRows.length) throw new Error('Keine Wochenblöcke („Week 1“ …) im Blatt „Übersicht“ gefunden.');
  const blocks = {};
  weekRows.forEach((wr, i) => {
    const end = i + 1 < weekRows.length ? weekRows[i + 1].row - 1 : over.maxRow;
    const days = {};
    for (let c = 2; c <= 80; c++) {
      const wd = DAY_NAMES[str(over.get(c, wr.row)).toLowerCase()];
      if (!wd) continue;
      const items = [];
      for (let r = wr.row + 1; r <= end; r++) {
        const name = str(over.get(c, r));
        if (!name || /^(exercise|übung)$/i.test(name)) continue;
        items.push({ name, sets: over.get(c + 1, r), reps: over.get(c + 2, r), weight: over.get(c + 3, r), remark: over.get(c + 4, r) });
      }
      days[wd] = items;
    }
    blocks[wr.week] = days;
  });
  const weeks = Object.keys(blocks).map(Number).sort((a, b) => a - b);
  const base = blocks[weeks[0]];
  const deload = blocks[4] || null;
  const alt = blocks[2] || {};

  const days = Object.keys(base).map(Number).sort((a, b) => a - b).map((wd) => {
    const items = base[wd];
    const mainLift = (items.find((it) => liftNames.has(it.name)) || {}).name || '';
    const exercises = items.filter((it) => !liftNames.has(it.name)).map((it) => {
      const isBlock = /minute workout/i.test(it.name);
      const [unit, remark0] = splitUnit(it.remark, it.name);
      let remark = remark0;
      if (!remark) {
        const other = (alt[wd] || []).find((x) => x.name === it.name);
        if (other) remark = splitUnit(other.remark, it.name)[1];
      }
      let tmLift = '';
      let tmPercent = 0;
      const tmMatch = /(\d+(?:[.,]\d+)?)\s*%\s*(?:vom|des|von)\s+([A-Za-zÄÖÜäöüß]+)[\s-]*TM/i.exec(remark);
      if (tmMatch) {
        const key = tmMatch[2].toLowerCase();
        const lift = lifts.find((l) => l.name.toLowerCase() === key) || lifts.find((l) => l.name === LIFT_ALIASES[key])
          || lifts.find((l) => l.name.toLowerCase().startsWith(key));
        if (lift) {
          tmLift = lift.name;
          tmPercent = parseNum(tmMatch[1]) / 100;
          remark = remark.replace(tmMatch[0], '').replace(/^[\s,;]+|[\s,;]+$/g, '');
        }
      }
      const sets = isBlock ? 0 : (numOrNull(it.sets) || 0);
      const reps = isBlock ? '' : str(it.reps);
      const ex = {
        id: uid(), name: it.name, kind: CARDIO_RE.test(it.name) ? 'cardio' : 'assistance', sets, reps, unit,
        weight: numOrNull(it.weight) || 0, increment: LH_RE.test(it.name) ? 5 : 2.5, tmLift, tmPercent,
        deloadSets: 0, deloadReps: '', remark,
      };
      ex.startWeight = ex.weight;
      const d4 = deload && (deload[wd] || []).find((x) => x.name === it.name);
      if (d4 && !isBlock) {
        const s4 = numOrNull(d4.sets) || 0;
        if (s4 && s4 !== sets) ex.deloadSets = s4;
        const r4 = str(d4.reps);
        // Nur echte Deload-Änderungen: Woche 2 entspricht noch Woche 1, erst Woche 4 weicht ab.
        // (Klimmzüge „6-10“ → ab Woche 2 „10“ ist Fortschritt, kein Deload.)
        const w2 = (alt[wd] || []).find((x) => x.name === it.name);
        const sameInW2 = !w2 || str(w2.reps) === reps;
        if (r4 && r4 !== reps && sameInW2) ex.deloadReps = r4;
      }
      return ex;
    });
    return { id: uid(), weekday: wd, name: mainLift || '', mainLift, exercises };
  }).filter((d) => d.mainLift || d.exercises.length);

  return {
    number, program, settings, lifts, days, fileName,
    notes: rules.length ? rules.join('\n') : 'Gewichte = nur Scheiben (Stange und Kurzhantelgriffe nicht mitgezählt).',
  };
}

/** Unterschiede zwischen importiertem Plan und einem bestehenden Zyklus. */
function planDiff(parsed, c) {
  if (!c) return [];
  const lines = [];
  parsed.lifts.forEach((l) => {
    const old = liftByName(c, l.name);
    if (!old) lines.push(`➕ Hauptübung ${l.name} (TM ${kg(l.trainingMax)})`);
    else if (old.trainingMax !== l.trainingMax) lines.push(`🏋️ ${l.name}: TM ${kg(old.trainingMax)} → ${kg(l.trainingMax)}`);
  });
  for (const d of parsed.days) {
    const od = c.days.find((x) => x.weekday === d.weekday);
    const oldEx = od ? od.exercises : [];
    const changes = [];
    d.exercises.forEach((e) => {
      const o = oldEx.find((x) => x.name === e.name);
      if (!o) { changes.push(`➕ ${e.name} (${exSummary({ ...c, lifts: parsed.lifts, roundingStep: parsed.settings.roundingStep }, e, 1)})`); return; }
      const diffs = [];
      if (o.sets !== e.sets || String(o.reps) !== String(e.reps)) diffs.push(`${o.sets}×${o.reps} → ${e.sets}×${e.reps}`);
      if (!e.tmLift && (o.weight || 0) !== (e.weight || 0)) diffs.push(`${kg(o.weight || 0)} → ${kg(e.weight || 0)}`);
      if (diffs.length) changes.push(`✏️ ${e.name}: ${diffs.join(', ')}`);
    });
    oldEx.filter((o) => !d.exercises.some((e) => e.name === o.name)).forEach((o) => changes.push(`➖ ${o.name}`));
    if (od && od.mainLift !== d.mainLift) changes.push(`Hauptübung: ${od.mainLift || '–'} → ${d.mainLift || '–'}`);
    if (changes.length) lines.push(`<b>${weekdayName(d.weekday)}</b><br>${changes.map(esc).join('<br>')}`);
  }
  c.days.filter((od) => !parsed.days.some((d) => d.weekday === od.weekday)).forEach((od) => lines.push(`➖ ${weekdayName(od.weekday)} entfällt`));
  return lines;
}

function applyParsedPlan(parsed, opts) {
  const prev = currentCycle();
  const dayName = (d) => {
    if (d.mainLift) return d.mainLift;
    const old = prev && prev.days.find((x) => x.weekday === d.weekday);
    if (old && old.name && old.name !== 'Training') return old.name;
    const seedDay = SEED && SEED.days.find((x) => x.weekday === d.weekday && !x.mainLift);
    return seedDay ? seedDay.name : 'Training';
  };
  const days = parsed.days.map((d) => ({
    ...d, name: dayName(d),
    exercises: d.exercises.map((e) => {
      const old = prev && prev.days.flatMap((x) => x.exercises).find((x) => x.name === e.name);
      return old ? { ...e, increment: old.increment } : e;
    }),
  }));
  const lifts = parsed.lifts.map((l) => ({ id: uid(), ...l, success: true }));
  const existing = opts.replaceId ? cycleById(opts.replaceId) : null;
  if (existing) {
    Object.assign(existing, {
      program: parsed.program, startDate: opts.startDate, roundingStep: parsed.settings.roundingStep,
      barWeight: parsed.settings.barWeight, pervertorSets: parsed.settings.pervertorSets, notes: parsed.notes, lifts, days,
    });
    save();
    return existing;
  }
  const number = opts.number;
  const c = {
    id: uid(), number, name: `Zyklus ${pad3(number)}`, program: parsed.program, startDate: opts.startDate, durationWeeks: 4,
    roundingStep: parsed.settings.roundingStep, barWeight: parsed.settings.barWeight, pervertorSets: parsed.settings.pervertorSets,
    notes: parsed.notes, lifts, days,
  };
  state.cycles.push(c);
  save();
  return c;
}

VIEWS.xlsx = () => {
  const imp = ui.xlsx;
  if (!imp) return VIEWS.cycles();
  const p = imp.parsed;
  const target = p.number != null ? state.cycles.find((c) => c.number === p.number) : null;
  const compare = target || currentCycle();
  const diff = planDiff(p, compare);
  const lifts = p.lifts.map((l) => row(`<span class="grow">${esc(l.name)}</span><span class="num">TM ${kg(l.trainingMax)}</span>
    <span class="tiny">${l.previousTrainingMax ? `vorher ${kg(l.previousTrainingMax)}` : ''}</span>`)).join('');
  const days = p.days.map((d) => row(`<div class="grow"><div class="title">${weekdayName(d.weekday)}</div>
    <div class="sub">${d.mainLift ? `${esc(d.mainLift)} · ` : ''}${d.exercises.length} Übungen</div></div>`)).join('');
  return {
    tab: 'plan', back: '#/cycles', title: 'Excel-Import',
    body: `
      ${group('Datei', row(`<div class="grow"><div class="title">${esc(p.fileName)}</div>
        <div class="sub">${p.number != null ? `Zyklus ${pad3(p.number)} · ` : ''}${esc(p.program)} · ${p.days.length} Tage · ${p.days.reduce((n, d) => n + d.exercises.length, 0)} Übungen</div></div>`))}
      ${group('Trainingsmax', lifts, `Abrunden auf ${kg(p.settings.roundingStep)} · ${p.settings.pervertorSets} Pervertor-Sätze`)}
      ${compare ? group(`Änderungen gegenüber ${esc(compare.name)}`, diff.length
        ? diff.map((l) => `<div class="row" style="display:block;font-size:15px">${l}</div>`).join('')
        : row('<span class="muted">Keine Änderungen am Plan</span>')) : ''}
      ${group('Trainingstage', days)}
      ${group('Übernehmen', (target ? '' : input('Nummer', imp, 'number', 'int')) + input('Start (Montag Woche 1)', imp, 'startDate', 'date'),
        target ? `${esc(target.name)} existiert bereits und wird mit dem Plan aus der Excel-Datei aktualisiert. Gespeicherte Trainings bleiben erhalten.`
          : 'Wird als neuer Zyklus angelegt.')}
      <button class="btn" data-action="xlsx-apply" data-replace="${target ? target.id : ''}">${target ? `${esc(target.name)} aktualisieren` : 'Als neuen Zyklus anlegen'}</button>`,
  };
};

async function handleXlsxFile(file) {
  try {
    const sheets = await readWorkbook(await file.arrayBuffer());
    const parsed = parsePlanWorkbook(sheets, file.name);
    const latest = sortedCycles().slice(-1)[0];
    const existing = parsed.number != null ? state.cycles.find((c) => c.number === parsed.number) : null;
    const number = parsed.number != null ? parsed.number : (latest ? latest.number + 1 : 1);
    const startDate = existing ? existing.startDate
      : latest ? isoDate(new Date(Math.max(cycleEnd(latest), today()))) : isoDate(mondayThisWeek());
    ui.xlsx = { parsed, number, startDate };
    go('#/xlsx');
    render();
  } catch (err) {
    alert(`Import fehlgeschlagen: ${err.message}`);
  }
}

// ---------- Bericht für Claude ----------
function cycleReport(c) {
  const units = state.settings.units;
  state.settings.units = 'metric';
  try { return cycleReportMetric(c); } finally { state.settings.units = units; }
}
function cycleReportMetric(c) {
  const logs = state.logs.filter((l) => l.cycleNumber === c.number);
  const lines = [];
  lines.push(`# Trainingsbericht ${c.name} (${c.program})`);
  lines.push(`Zeitraum: ${fmtDate(cycleStart(c))} – ${fmtDate(cycleLastDay(c))} · Stand: ${fmtDate(new Date())}${isExpired(c) ? ' · abgeschlossen' : ` · Woche ${currentWeek(c)} von ${c.durationWeeks}`}`);
  lines.push('');
  lines.push('## Hauptübungen (Plus-Sätze)');
  lines.push('| Übung | TM | W1 5+ | W2 3+ | W3 1+ | 1RM geschätzt | 1+ geschafft |');
  lines.push('|---|---|---|---|---|---|---|');
  [...c.lifts].sort((a, b) => a.order - b.order).forEach((l) => {
    const plus = [1, 2, 3].map((w) => {
      const hit = logs.filter((x) => x.isMainLift && x.exerciseName === l.name && x.week === w && x.plusReps >= 0).slice(-1)[0];
      return hit ? `${hit.plusReps} × ${kg(hit.weight)}` : '–';
    });
    const e1rm = Math.max(0, ...logs.filter((x) => x.isMainLift && x.exerciseName === l.name && x.plusReps > 0).map((x) => x.weight * (1 + x.plusReps / 30)));
    const res = week3Result(c, l);
    lines.push(`| ${l.name} | ${kg(l.trainingMax)} | ${plus.join(' | ')} | ${e1rm ? `${fmt(e1rm, 1)} kg` : '–'} | ${res === null ? (l.success ? 'Ja (manuell)' : 'Nein (manuell)') : res ? 'Ja' : 'Nein'} |`);
  });
  lines.push('');
  lines.push('## Assistenz – Gewichtsänderungen in diesem Zyklus');
  const changed = [];
  sortedDays(c).forEach((d) => d.exercises.forEach((e) => {
    if (e.kind !== 'assistance' || e.tmLift) return;
    const startW = e.startWeight ?? e.weight;
    if (startW !== e.weight) changed.push(`- ${weekdayName(d.weekday)} · ${e.name}: ${kg(startW)} → ${kg(e.weight)}`);
  }));
  lines.push(...(changed.length ? changed : ['- keine']));
  lines.push('');
  const bodyLines = bodyReportLines(c);
  if (bodyLines.length) {
    lines.push('## Körperzusammensetzung (Fitdays-Waage)');
    lines.push(...bodyLines);
    lines.push('');
  }
  lines.push('## Trainingseinheiten');
  for (let w = 1; w <= c.durationWeeks; w++) {
    const done = [...new Set(logs.filter((x) => x.week === w && x.weekday).map((x) => x.weekday))].sort();
    lines.push(`- Woche ${w}: ${done.length ? done.map((d) => weekdayName(d).slice(0, 2)).join(', ') : '–'}`);
  }
  lines.push('');
  lines.push(`Bitte erstelle auf dieser Grundlage die Excel-Datei für ${pad3(c.number + 1)} im gleichen Format wie Workout_Cycle_${pad3(c.number)}.xlsx `
    + '(Blätter „Übersicht“ und „Start“, Wochenblöcke „Week 1–4“, Spalten Exercise/Sets/Reps/Weight/Remark je Wochentag). '
    + 'Trage im Blatt „Start“ bei „geschafft?“ Ja/Nein laut Bericht ein und übernimm die neuen Assistenz-Gewichte.');
  return lines.join('\n');
}

VIEWS.report = (cId) => {
  const c = cycleById(cId);
  if (!c) return VIEWS.plan();
  ui.reportText = cycleReport(c);
  return {
    tab: 'plan', back: `#/cycle-home/${c.id}`, title: 'Bericht für Claude',
    body: `
      <p class="hint">Kopiere den Bericht und füge ihn in Claude (Projekt „Sport“) ein, damit Claude die Excel-Datei für den nächsten Zyklus anpasst.</p>
      <button class="btn" data-action="copy-report">Bericht kopieren</button>
      <button class="btn secondary" data-action="share-report">Teilen …</button>
      ${group('Vorschau', `<div class="row"><pre style="white-space:pre-wrap;font-size:12px;margin:0;font-family:ui-monospace,Menlo,monospace">${esc(ui.reportText)}</pre></div>`)}`,
  };
};

Object.assign(ACTIONS, {
  'xlsx-pick': () => document.getElementById('xlsx-import').click(),
  'xlsx-apply': (d) => {
    const imp = ui.xlsx;
    const c = applyParsedPlan(imp.parsed, { replaceId: d.replace || null, startDate: imp.startDate, number: imp.number });
    ui.xlsx = null;
    toast(`${c.name} übernommen`);
    go('#/plan');
  },
  'copy-report': async () => {
    try { await navigator.clipboard.writeText(ui.reportText); toast('Bericht kopiert'); } catch (e) { alert('Kopieren nicht möglich – bitte „Teilen“ verwenden.'); }
  },
  'share-report': async () => {
    if (navigator.share) { try { await navigator.share({ text: ui.reportText }); } catch (e) { /* abgebrochen */ } } else ACTIONS['copy-report']();
  },
});

document.getElementById('xlsx-import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (file) handleXlsxFile(file);
});

// ---------- Körperzusammensetzung (Fitdays / Apple Health / CSV / manuell) ----------
const BODY_FIELDS = [
  // key, Bezeichnung, Einheit, Nachkommastellen, besser wenn: 1 höher / -1 niedriger / 0 neutral
  ['weight', 'Gewicht', 'kg', 1, 0],
  ['bodyFat', 'Körperfett', '%', 1, -1],
  ['muscle', 'Muskelmasse', 'kg', 1, 1],
  ['skeletalMuscle', 'Skelettmuskel', '%', 1, 1],
  ['water', 'Körperwasser', '%', 1, 1],
  ['visceral', 'Viszeralfett', '', 1, -1],
  ['fatMass', 'Fettmasse', 'kg', 1, -1],
  ['subcutaneousFat', 'Unterhautfett', '%', 1, -1],
  ['bone', 'Knochenmasse', 'kg', 1, 0],
  ['protein', 'Protein', '%', 1, 1],
  ['bmr', 'Grundumsatz', 'kcal', 0, 0],
  ['bmi', 'BMI', '', 1, 0],
  ['leanMass', 'Fettfreie Masse', 'kg', 1, 1],
  ['metabolicAge', 'Körperalter', 'J.', 0, -1],
];
const bodyField = (key) => BODY_FIELDS.find((f) => f[0] === key);
const bodyIsW = (key) => bodyField(key)[2] === 'kg';
const bodyUnit = (key) => (bodyIsW(key) ? wUnit() : bodyField(key)[2]);
const bodyDisp = (key, v) => (bodyIsW(key) ? toW(v) : v);
const bodyVal = (key, v) => {
  const f = bodyField(key);
  const u = bodyUnit(key);
  return v == null ? '–' : `${fmt(bodyDisp(key, v), f[3])}${u ? ` ${u}` : ''}`;
};
const bodyList = () => (state.body || []).slice().sort((a, b) => a.date.localeCompare(b.date));

function minuteKey(d) { const x = new Date(d); x.setSeconds(0, 0); return x.toISOString(); }

/** Messungen zusammenführen (gleiche Minute = gleiche Messung). */
function mergeBody(measurements) {
  state.body = state.body || [];
  const byKey = new Map(state.body.map((m) => [minuteKey(m.date), m]));
  let added = 0;
  let updated = 0;
  for (const m of measurements) {
    if (!m.date || Number.isNaN(new Date(m.date).getTime())) continue;
    const key = minuteKey(m.date);
    const existing = byKey.get(key);
    if (existing) {
      let changed = false;
      for (const [k] of BODY_FIELDS) if (m[k] != null && existing[k] !== m[k]) { existing[k] = m[k]; changed = true; }
      if (changed) updated++;
    } else {
      const entry = { id: uid(), date: new Date(m.date).toISOString(), source: m.source || '' };
      for (const [k] of BODY_FIELDS) if (m[k] != null) entry[k] = m[k];
      state.body.push(entry);
      byKey.set(key, entry);
      added++;
    }
  }
  save();
  return { added, updated };
}

// --- Apple Health (export.zip / export.xml), wird gestreamt gelesen ---
async function zipEntryStream(file, wanted) {
  const tailSize = Math.min(file.size, 65557 + 20);
  const tailStart = file.size - tailSize;
  const tail = new DataView(await file.slice(tailStart).arrayBuffer());
  let e = -1;
  for (let i = tailSize - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('Keine gültige ZIP-Datei.');
  let count = tail.getUint16(e + 10, true);
  let cdSize = tail.getUint32(e + 12, true);
  let cdOff = tail.getUint32(e + 16, true);
  if ((cdOff === 0xFFFFFFFF || count === 0xFFFF || cdSize === 0xFFFFFFFF) && e >= 20 && tail.getUint32(e - 20, true) === 0x07064b50) {
    const z64 = Number(tail.getBigUint64(e - 12, true));
    const z = new DataView(await file.slice(z64, z64 + 56).arrayBuffer());
    count = Number(z.getBigUint64(32, true));
    cdSize = Number(z.getBigUint64(40, true));
    cdOff = Number(z.getBigUint64(48, true));
  }
  const cd = new DataView(await file.slice(cdOff, cdOff + cdSize).arrayBuffer());
  const u8 = new Uint8Array(cd.buffer);
  let p = 0;
  for (let n = 0; n < count && p + 46 <= cd.byteLength; n++) {
    const method = cd.getUint16(p + 10, true);
    let csize = cd.getUint32(p + 20, true);
    let usize = cd.getUint32(p + 24, true);
    const nl = cd.getUint16(p + 28, true);
    const xl = cd.getUint16(p + 30, true);
    const cl = cd.getUint16(p + 32, true);
    let local = cd.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
    let q = p + 46 + nl;
    const xend = q + xl;
    while (q + 4 <= xend) {
      const id = cd.getUint16(q, true);
      const size = cd.getUint16(q + 2, true);
      if (id === 1) {
        let r = q + 4;
        if (usize === 0xFFFFFFFF) { usize = Number(cd.getBigUint64(r, true)); r += 8; }
        if (csize === 0xFFFFFFFF) { csize = Number(cd.getBigUint64(r, true)); r += 8; }
        if (local === 0xFFFFFFFF) { local = Number(cd.getBigUint64(r, true)); }
      }
      q += 4 + size;
    }
    if (wanted.test(name)) {
      const lh = new DataView(await file.slice(local, local + 30).arrayBuffer());
      const start = local + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
      const blob = file.slice(start, start + csize);
      if (method === 0) return blob.stream();
      if (typeof DecompressionStream === 'undefined') throw new Error('iOS 16.4 oder neuer nötig.');
      return blob.stream().pipeThrough(new DecompressionStream('deflate-raw'));
    }
    p = xend + cl;
  }
  throw new Error('In der ZIP-Datei wurde keine export.xml gefunden.');
}

const HEALTH_TYPES = {
  HKQuantityTypeIdentifierBodyMass: 'weight',
  HKQuantityTypeIdentifierBodyFatPercentage: 'bodyFat',
  HKQuantityTypeIdentifierBodyMassIndex: 'bmi',
  HKQuantityTypeIdentifierLeanBodyMass: 'leanMass',
};

function healthDate(s) {
  const m = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) ([+-]\d{2})(\d{2})$/.exec(s || '');
  return m ? new Date(`${m[1]}T${m[2]}${m[3]}:${m[4]}`) : new Date(s);
}

async function scanHealthXml(stream, progress) {
  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();
  const re = /<Record\b[^>]*\btype="(HKQuantityTypeIdentifier(?:BodyMassIndex|BodyMass|BodyFatPercentage|LeanBodyMass))"[^>]*>/g;
  const rows = [];
  let buf = '';
  let chars = 0;
  const handle = (chunk) => {
    if (chunk.indexOf('HKQuantityTypeIdentifierBody') < 0 && chunk.indexOf('HKQuantityTypeIdentifierLeanBodyMass') < 0) return;
    for (const m of chunk.matchAll(re)) {
      const a = Object.fromEntries([...m[0].matchAll(/(\w+)="([^"]*)"/g)].map((x) => [x[1], x[2]]));
      rows.push(a);
    }
  };
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    chars += value.length;
    const cut = buf.lastIndexOf('\n');
    if (cut < 0) continue;
    handle(buf.slice(0, cut));
    buf = buf.slice(cut + 1);
    if (progress) progress(chars);
  }
  handle(buf);
  const byKey = new Map();
  for (const a of rows) {
    const key = HEALTH_TYPES[a.type];
    let v = parseFloat(a.value);
    if (!key || !Number.isFinite(v)) continue;
    if (key === 'weight' || key === 'leanMass') {
      if (a.unit === 'lb') v *= 0.45359237;
      else if (a.unit === 'g') v /= 1000;
      v = Math.round(v * 100) / 100;
    }
    if (key === 'bodyFat' && v <= 1) v = Math.round(v * 1000) / 10;
    const d = healthDate(a.startDate);
    if (Number.isNaN(d.getTime())) continue;
    const mk = minuteKey(d);
    const entry = byKey.get(mk) || { date: d.toISOString(), source: a.sourceName || 'Apple Health' };
    entry[key] = key === 'bmi' ? Math.round(v * 10) / 10 : v;
    byKey.set(mk, entry);
  }
  return { measurements: [...byKey.values()], sources: [...new Set(rows.map((r) => r.sourceName).filter(Boolean))] };
}

// --- CSV (Fitdays, Health-Export-Apps, eigene Tabellen) ---
function parseCsvText(text) {
  text = text.replace(/^﻿/, '');
  const firstLine = text.split(/\r?\n/)[0];
  const delim = [';', '\t', ','].map((d) => [d, firstLine.split(d).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') quoted = false; else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}

function parseAnyDate(s) {
  s = String(s || '').trim();
  let m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T,]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s);
  if (m) return new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 12), +(m[5] || 0), +(m[6] || 0));
  m = /^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})(?:[ T,]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s);
  if (m) {
    let [day, month] = [+m[1], +m[2]];
    if (month > 12 && day <= 12) [day, month] = [month, day];
    let year = +m[3];
    if (year < 100) year += 2000;
    return new Date(year, month - 1, day, +(m[4] || 12), +(m[5] || 0), +(m[6] || 0));
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

const CSV_COLUMNS = [
  ['visceral', /viszeral|visceral/i],
  ['skeletalMuscle', /skelett|skeletal/i],
  ['subcutaneousFat', /unterhaut|subcutan|subkutan/i],
  ['leanMass', /fettfrei|lean|fat.?free/i],
  ['fatMass', /fettmasse|fat.?mass/i],
  ['bodyFat', /körperfett|koerperfett|body.?fat|fettanteil|fat.?rate|^fett/i],
  ['muscle', /muskel|muscle/i],
  ['water', /wasser|water/i],
  ['bone', /knochen|bone/i],
  ['protein', /protein|eiweiß/i],
  ['bmr', /grundumsatz|bmr|basal/i],
  ['bmi', /\bbmi\b/i],
  ['metabolicAge', /stoffwechselalter|metabolic.?age|körperalter|body.?age/i],
  ['weight', /gewicht|weight|body.?mass|masse/i],
];

function parseBodyCsv(text) {
  const rows = parseCsvText(text);
  if (rows.length < 2) throw new Error('Die CSV-Datei enthält keine Messungen.');
  const header = rows[0].map((h) => h.trim());
  const dateCol = header.findIndex((h) => /datum|date|zeitpunkt|messzeit|time|start/i.test(h) && !/uhrzeit|^time$|^zeit$/i.test(h));
  const timeCol = header.findIndex((h) => /^(uhrzeit|zeit|time)$/i.test(h));
  if (dateCol < 0) throw new Error('Keine Datumsspalte gefunden (z. B. „Datum“ oder „Date“).');
  const map = {};
  header.forEach((h, i) => {
    if (i === dateCol || i === timeCol) return;
    const hit = CSV_COLUMNS.find(([key, re]) => re.test(h) && map[key] === undefined);
    if (hit) map[hit[0]] = i;
  });
  if (!Object.keys(map).length) throw new Error('Keine bekannten Messwerte (Gewicht, Körperfett …) in der CSV gefunden.');
  const out = [];
  for (const r of rows.slice(1)) {
    const d = parseAnyDate(timeCol >= 0 ? `${r[dateCol]} ${r[timeCol]}` : r[dateCol]);
    if (!d) continue;
    const m = { date: d.toISOString(), source: 'CSV' };
    for (const [key, i] of Object.entries(map)) {
      const raw = String(r[i] || '').replace(/[^\d,.-]/g, '');
      if (!raw) continue;
      let v = parseNum(raw);
      if (key === 'bodyFat' && v > 0 && v <= 1) v *= 100;
      if (v) m[key] = Math.round(v * 100) / 100;
    }
    if (Object.keys(m).length > 2) out.push(m);
  }
  return { measurements: out, columns: Object.keys(map).map((k) => bodyField(k)[1]) };
}

async function handleBodyFile(file) {
  const name = file.name.toLowerCase();
  const status = document.createElement('div');
  status.className = 'toast';
  status.style.animation = 'none';
  status.textContent = 'Import läuft …';
  document.body.appendChild(status);
  try {
    let result;
    let info = '';
    if (name.endsWith('.zip') || name.endsWith('.xml')) {
      const stream = name.endsWith('.zip') ? await zipEntryStream(file, /(^|\/)export\.xml$/i) : file.stream();
      const scan = await scanHealthXml(stream, (chars) => { status.textContent = `Lese Health-Export … ${fmt(chars / 1e6, 0)} Mio. Zeichen`; });
      result = mergeBody(scan.measurements);
      info = scan.sources.length ? `Quellen: ${scan.sources.join(', ')}` : '';
    } else {
      const parsed = parseBodyCsv(await file.text());
      result = mergeBody(parsed.measurements);
      info = `Spalten: ${parsed.columns.join(', ')}`;
    }
    status.remove();
    alert(`Import abgeschlossen: ${result.added} neue, ${result.updated} aktualisierte Messungen.${info ? `\n${info}` : ''}`);
    go('#/body');
    render();
  } catch (err) {
    status.remove();
    alert(`Import fehlgeschlagen: ${err.message}`);
  }
}

/** Messung, die einem Datum am nächsten liegt (max. ±10 Tage). */
function bodyNear(date, maxDays = 10) {
  const t = new Date(date).getTime();
  let best = null;
  for (const m of state.body || []) {
    const dt = Math.abs(new Date(m.date).getTime() - t);
    if (dt <= maxDays * 86400000 && (!best || dt < best.dt)) best = { m, dt };
  }
  return best ? best.m : null;
}

/** Letzter Wert eines Feldes bis einschließlich Datum. */
function bodyValueAt(key, beforeDate) {
  const t = new Date(beforeDate).getTime();
  const list = bodyList().filter((m) => m[key] != null && new Date(m.date).getTime() <= t);
  return list.length ? list[list.length - 1] : null;
}

function deltaText(key, delta) {
  const f = bodyField(key);
  if (delta == null || Math.abs(delta) < 1e-9) return '<span class="tiny">±0</span>';
  const good = f[4] === 0 ? null : (delta > 0) === (f[4] > 0);
  const cls = good === null ? 'muted' : good ? 'green' : 'red';
  return `<span class="tiny ${cls}">${delta > 0 ? '+' : ''}${fmt(bodyDisp(key, delta), f[3])}${bodyUnit(key) ? ` ${bodyUnit(key)}` : ''}</span>`;
}

VIEWS.body = () => {
  const list = bodyList();
  const actions = `
    <a class="btn" href="#/body-edit/new">＋ Messung eintragen</a>
    <button class="btn secondary" data-action="body-import">⬇︎ CSV-Datei importieren</button>`;
  if (!list.length) {
    return {
      tab: 'body', title: 'Körper',
      body: `<div class="empty"><div class="icon">⚖️</div><h2>Noch keine Messungen</h2>
        <p>Übernimm die Werte deiner Fitdays-Waage – kopieren &amp; einfügen, von Hand oder als CSV.</p></div>
        ${actions}
        ${group('So kommen die Fitdays-Werte in die App', `
          <div class="row" style="display:block"><div class="title">Kopieren &amp; Einfügen</div>
          <div class="sub">1. In Fitdays die Messung öffnen und die Werte kopieren.<br>
          2. Hier „＋ Messung eintragen“ → „Aus Zwischenablage einfügen“.<br>
          3. Erkannte Werte prüfen → speichern.</div></div>
          <div class="row" style="display:block"><div class="title">Von Hand</div>
          <div class="sub">Gewicht, Körperfett, Muskelmasse, Viszeralfett, Grundumsatz … einfach abtippen.</div></div>
          <div class="row" style="display:block"><div class="title">CSV-Datei</div>
          <div class="sub">Falls Fitdays eine Tabelle exportiert: Spalten wie „Datum“, „Gewicht“, „Körperfett“ werden automatisch erkannt.</div></div>`)}`,
    };
  }

  const latest = list[list.length - 1];
  const ref = (key) => {
    const target = new Date(new Date(latest.date).getTime() - 30 * 86400000);
    const r = bodyValueAt(key, target) || list.find((m) => m[key] != null);
    return r && r !== latest ? r[key] : null;
  };
  const available = BODY_FIELDS.filter(([k]) => list.some((m) => m[k] != null));
  const tiles = available.map(([k, label]) => {
    const last = bodyValueAt(k, latest.date);
    if (!last) return '';
    const before = ref(k);
    return `<div style="background:var(--card);border-radius:12px;padding:10px 12px">
      <div class="tiny" style="color:var(--muted)">${label}</div>
      <div class="bold num" style="font-size:20px">${bodyVal(k, last[k])}</div>
      ${before != null ? `${deltaText(k, last[k] - before)} <span class="tiny">/ 30 T.</span>` : '<span class="tiny">&nbsp;</span>'}</div>`;
  }).join('');

  if (!available.some(([k]) => k === ui.bodyMetric)) ui.bodyMetric = available[0][0];
  const metric = ui.bodyMetric;
  const ranges = [['30', '30 T.'], ['90', '90 T.'], ['365', '1 J.'], ['all', 'Alle']];
  const range = ui.bodyRange || '90';
  const since = range === 'all' ? 0 : Date.now() - Number(range) * 86400000;
  const pts = list.filter((m) => m[metric] != null && new Date(m.date).getTime() >= since)
    .map((m) => ({ x: new Date(m.date).getTime(), y: bodyDisp(metric, m[metric]) }));
  const markers = sortedCycles().map((c) => ({ x: cycleStart(c).getTime(), label: pad3(c.number) }))
    .filter((mk) => pts.length && mk.x >= pts[0].x && mk.x <= pts[pts.length - 1].x);
  const chart = pts.length
    ? lineChart([{ name: bodyField(metric)[1], color: LIFT_COLORS[1], points: pts }],
      (x) => new Date(x).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }), { markers })
    : row('<span class="muted">Keine Werte im Zeitraum</span>');

  const cycleRows = sortedCycles().map((c) => {
    const keys = ['weight', 'bodyFat', 'muscle'].filter((k) => available.some(([a]) => a === k));
    const startM = keys.map((k) => bodyValueAt(k, addDays(cycleStart(c), 1)) || null);
    const endDate = isExpired(c) ? cycleEnd(c) : new Date();
    const endM = keys.map((k) => bodyValueAt(k, endDate));
    if (!endM.some(Boolean)) return '';
    const cells = keys.map((k, i) => {
      const a = startM[i] && new Date(startM[i].date) >= addDays(cycleStart(c), -10) ? startM[i][k] : null;
      const b = endM[i] && new Date(endM[i].date) >= cycleStart(c) ? endM[i][k] : null;
      if (b == null) return '';
      return `<div class="num"><span class="tiny">${bodyField(k)[1]}</span> ${bodyVal(k, b)} ${a != null ? deltaText(k, b - a) : ''}</div>`;
    }).join('');
    return cells ? row(`<div class="grow"><div class="title">${esc(c.name)}</div><div class="tiny">${fmtDate(cycleStart(c))} – ${fmtDate(cycleLastDay(c))}</div></div><div class="right">${cells}</div>`) : '';
  }).join('');

  const recent = list.slice(-15).reverse().map((m) => row(`<div class="grow"><div>${new Date(m.date).toLocaleString('de-DE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
    <div class="tiny">${esc(m.source || '')}</div></div>
    <div class="right num"><div>${m.weight != null ? bodyVal('weight', m.weight) : ''}</div><div class="tiny">${m.bodyFat != null ? `KF ${bodyVal('bodyFat', m.bodyFat)}` : ''}</div></div>`,
  `#/body-edit/${m.id}`)).join('');

  return {
    tab: 'body', title: 'Körper',
    action: '<a class="act" href="#/body-edit/new">＋</a>',
    body: `
      <section class="group"><h2>Aktuell · ${fmtDate(latest.date)}</h2>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">${tiles}</div></section>
      <section class="group"><h2>Verlauf</h2>
        ${seg(available.slice(0, 4).map(([k, l]) => [k, l]), metric, 'body-metric')}
        ${available.length > 4 ? `<div class="card" style="margin-bottom:10px">${select('Weitere Werte', ui, 'bodyMetric', available.map(([k, l]) => [k, l]))}</div>` : ''}
        ${seg(ranges, range, 'body-range')}
        <div class="card">${chart}</div>
        <p class="foot">Senkrechte Linien = Start eines Trainingszyklus.</p></section>
      ${cycleRows ? group('Je Trainingszyklus', cycleRows, 'Veränderung vom Zyklusstart bis zum Ende (bzw. heute).') : ''}
      ${group(`Messungen (${list.length})`, recent)}
      ${actions}
      ${group('Kalorien-Schätzung', input('Joggen-Tempo (Min. je km)', state.settings, 'runPace', 'num'),
        'Die kcal je Übung und Trainingstag werden aus deiner letzten Messung (Grundumsatz, sonst Gewicht) und typischen MET-Werten geschätzt. 6,5 = 6:30 Min./km.')}`,
  };
};

VIEWS['body-edit'] = (id) => {
  let m = id && id !== 'new' ? (state.body || []).find((x) => x.id === id) : null;
  if (!m) {
    if (!ui.bodyDraft || id !== 'new') ui.bodyDraft = { date: localDateTime() };
    m = ui.bodyDraft;
  }
  const isNew = !m.id;
  const dateObj = isNew ? m : { get date() { return localDateTime(new Date(m.date)); }, set date(v) { m.date = new Date(v).toISOString(); } };
  const fields = BODY_FIELDS.map(([k, label]) => `<label class="row field"><span>${label}${bodyUnit(k) ? ` (${bodyUnit(k)})` : ''}</span>
    <input type="text" inputmode="decimal" data-b="${bind(m)}" data-f="${k}" data-t="${bodyIsW(k) ? 'wnull' : 'numnull'}" value="${m[k] != null ? esc(fmtIn(bodyDisp(k, m[k]), 2)) : ''}" placeholder="–"></label>`).join('');
  return {
    tab: 'body', back: '#/body', title: isNew ? 'Neue Messung' : 'Messung',
    body: `
      ${group('', `<label class="row field"><span>Zeitpunkt</span><input type="datetime-local" data-b="${bind(dateObj)}" data-f="date" data-t="text" value="${esc(dateObj.date)}"></label>`)}
      ${isNew ? group('Aus Fitdays übernehmen', `<div class="row"><button class="textbtn" data-action="body-image">📷 Fitdays-Bericht (Bild) einlesen</button></div>
        ${ui.ocrStatus ? `<div class="row"><span class="sub">${esc(ui.ocrStatus)}</span></div>` : ''}
        <div class="row"><button class="textbtn" data-action="body-paste">📋 Aus Zwischenablage einfügen</button></div>
        ${textarea(m, 'pasteText', 'Oder hier einfügen: In Fitdays Werte kopieren, hier lange drücken → „Einsetzen“')}
        <div class="row"><button class="textbtn" data-action="body-parse">Werte erkennen</button></div>`,
      'Bild: In Fitdays den Analysebericht als Bild speichern oder teilen, dann hier auswählen. Das Bild wird nur auf dem iPhone gelesen, nichts wird hochgeladen. Erkannte Werte erscheinen unten – bitte kurz prüfen.') : ''}
      ${group('Werte aus Fitdays', fields, 'Leere Felder werden nicht gespeichert.')}
      ${isNew ? '<button class="btn" data-action="body-save">Messung speichern</button>'
        : `<button class="btn" data-action="body-done">Fertig</button><button class="btn danger" data-action="body-del" data-id="${m.id}">Messung löschen</button>`}`,
  };
};

Object.assign(ACTIONS, {
  'body-import': () => document.getElementById('body-import').click(),
  'body-metric': (d) => { ui.bodyMetric = d.value; render(); },
  'body-range': (d) => { ui.bodyRange = d.value; render(); },
  'body-save': () => {
    const m = ui.bodyDraft;
    const entry = { date: new Date(m.date || Date.now()).toISOString(), source: m.source || 'Manuell' };
    for (const [k] of BODY_FIELDS) if (m[k] != null) entry[k] = m[k];
    if (Object.keys(entry).length <= 2) { alert('Bitte mindestens einen Wert eintragen.'); return; }
    mergeBody([entry]);
    ui.bodyDraft = null;
    toast('Messung gespeichert');
    go('#/body');
  },
  'body-done': () => { save(); go('#/body'); },
  'body-del': (d) => {
    if (!confirm('Messung löschen?')) return;
    state.body = (state.body || []).filter((x) => x.id !== d.id);
    save();
    go('#/body');
  },
});

document.getElementById('body-import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (file) handleBodyFile(file);
});

/** Abschnitt für den Bericht an Claude. */
function bodyReportLines(c) {
  const keys = ['weight', 'bodyFat', 'muscle', 'water', 'visceral'];
  const endDate = isExpired(c) ? cycleEnd(c) : new Date();
  const lines = [];
  for (const k of keys) {
    const s = bodyValueAt(k, addDays(cycleStart(c), 1));
    const e = bodyValueAt(k, endDate);
    if (!e || new Date(e.date) < addDays(cycleStart(c), -10)) continue;
    const startOk = s && new Date(s.date) >= addDays(cycleStart(c), -10);
    lines.push(`- ${bodyField(k)[1]}: ${startOk ? `${bodyVal(k, s[k])} → ` : ''}${bodyVal(k, e[k])}${startOk ? ` (${e[k] - s[k] > 0 ? '+' : ''}${fmt(e[k] - s[k], 1)})` : ''}`);
  }
  return lines;
}

// ---------- Stoppuhr (wie iOS) ----------
const SW_KEY = 'sport531.stopwatch';
const sw = (() => {
  try { const s = JSON.parse(localStorage.getItem(SW_KEY)); if (s && Array.isArray(s.laps)) return s; } catch (e) { /* leer */ }
  return { running: false, startedAt: 0, elapsed: 0, laps: [] };
})();
const swSave = () => { try { localStorage.setItem(SW_KEY, JSON.stringify(sw)); } catch (e) { /* voll */ } };
const swTotal = () => sw.elapsed + (sw.running ? Date.now() - sw.startedAt : 0);
const swLapsSum = () => sw.laps.reduce((a, b) => a + b, 0);
const swCurrentLap = () => swTotal() - swLapsSum();

function swFormat(ms) {
  const cs = Math.floor(ms / 10) % 100;
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000);
  const two = (n) => String(n).padStart(2, '0');
  return `${h ? `${h}:${two(m)}` : two(m)}:${two(s)},${two(cs)}`;
}

let wakeLock = null;
async function swWakeLock() {
  try {
    const active = sw.running || (typeof iv !== 'undefined' && iv.running);
    if (active && document.visibilityState === 'visible' && 'wakeLock' in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!active && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (e) { wakeLock = null; }
}
document.addEventListener('visibilitychange', swWakeLock);

function swLapRows() {
  const n = sw.laps.length;
  let best = -1;
  let worst = -1;
  if (n >= 2) {
    best = sw.laps.indexOf(Math.min(...sw.laps));
    worst = sw.laps.indexOf(Math.max(...sw.laps));
  }
  const rows = [];
  if (sw.running || swTotal() > 0) {
    rows.push(`<div class="sw-lap head"><span>Runde</span><span>Rundenzeit</span><span>Gesamt</span></div>`);
    rows.push(`<div class="sw-lap"><span>Runde ${n + 1}</span><span id="sw-lap-current">${swFormat(swCurrentLap())}</span><span id="sw-lap-total" class="muted">${swFormat(swTotal())}</span></div>`);
  }
  let cum = swLapsSum();
  for (let i = n - 1; i >= 0; i--) {
    const cls = i === best ? 'green' : i === worst ? 'red' : '';
    rows.push(`<div class="sw-lap ${cls}"><span>Runde ${i + 1}</span><span>${swFormat(sw.laps[i])}</span><span class="muted">${swFormat(cum)}</span></div>`);
    cum -= sw.laps[i];
  }
  if (n >= 2) {
    const avg = swLapsSum() / n;
    rows.push(`<div class="sw-stats"><span>Schnellste <b class="green">${swFormat(sw.laps[best])}</b></span><span>Ø <b>${swFormat(avg)}</b></span><span>Langsamste <b class="red">${swFormat(sw.laps[worst])}</b></span></div>`);
  }
  return rows.join('');
}

// ---------- Intervall-Timer für den 3-Minuten-Teil des 9-Minuten-Workouts ----------
const IV_KEY = 'sport531.interval';
const IV_MODES = [
  { id: 1, work: 40, rest: 20 },
  { id: 2, work: 45, rest: 15 },
  { id: 3, work: 50, rest: 10 },
  { id: 4, work: 60, rest: 0 },
];
const IV_ROUNDS = 3;
const IV_EXERCISES = 1; // 3 Runden à 1 Minute = 3 Minuten (Erwärmung, Dehnen, Cool-down ohne Timer)
const IV_PREP = 5;
const iv = (() => {
  try { const s = JSON.parse(localStorage.getItem(IV_KEY)); if (s && s.mode) return s; } catch (e) { /* leer */ }
  return { mode: 1, running: false, startedAt: 0, elapsed: 0 };
})();
const ivSave = () => { try { localStorage.setItem(IV_KEY, JSON.stringify(iv)); } catch (e) { /* voll */ } };
const ivMode = () => IV_MODES.find((m) => m.id === iv.mode) || IV_MODES[0];
const ivSlot = () => ivMode().work + ivMode().rest;
const ivTotalSec = () => IV_PREP + IV_ROUNDS * IV_EXERCISES * ivSlot();
const ivElapsed = () => iv.elapsed + (iv.running ? Date.now() - iv.startedAt : 0);
/** Aktueller Abschnitt aus der verstrichenen Zeit. */
function ivState(ms = ivElapsed()) {
  const m = ivMode();
  const t = ms / 1000;
  const total = ivTotalSec();
  if (t >= total) return { phase: 'done', left: 0, len: 1, round: IV_ROUNDS, ex: IV_EXERCISES, totalLeft: 0, key: 'done' };
  if (t < IV_PREP) return { phase: 'prep', left: IV_PREP - t, len: IV_PREP, round: 1, ex: 1, totalLeft: total - t, key: 'prep' };
  const u = t - IV_PREP;
  const idx = Math.floor(u / ivSlot());
  const within = u - idx * ivSlot();
  const round = Math.floor(idx / IV_EXERCISES) + 1;
  const ex = (idx % IV_EXERCISES) + 1;
  const work = within < m.work;
  return { phase: work ? 'work' : 'rest', left: work ? m.work - within : ivSlot() - within, len: work ? m.work : m.rest, round, ex, idx, totalLeft: total - t, key: `${idx}-${work ? 'w' : 'r'}` };
}
const ivFmt = (sec) => { const s = Math.ceil(sec - 1e-6); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const IV_LABEL = { prep: 'Bereit machen', work: 'Workout', rest: 'Pause', done: 'Geschafft! 💪' };

// Töne (Web Audio; wird beim Start-Tippen freigeschaltet)
let ivAudio = null;
function ivBeep(freq = 880, dur = 0.12, vol = 0.25) {
  try {
    if (!ivAudio) ivAudio = new (window.AudioContext || window.webkitAudioContext)();
    if (ivAudio.state === 'suspended') ivAudio.resume();
    const o = ivAudio.createOscillator(); const g = ivAudio.createGain();
    o.frequency.value = freq; o.type = 'sine';
    g.gain.setValueAtTime(vol, ivAudio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ivAudio.currentTime + dur);
    o.connect(g); g.connect(ivAudio.destination);
    o.start(); o.stop(ivAudio.currentTime + dur + 0.02);
  } catch (e) { /* kein Ton */ }
  if (navigator.vibrate) navigator.vibrate(dur * 1000);
}
let ivLastKey = null; let ivLastCount = null;
function ivSounds(st) {
  if (st.key !== ivLastKey) {
    if (ivLastKey !== null) {
      if (st.phase === 'work') ivBeep(1175, 0.45, 0.35);
      else if (st.phase === 'rest') ivBeep(523, 0.45, 0.3);
      else if (st.phase === 'done') { ivBeep(1175, 0.2); setTimeout(() => ivBeep(1397, 0.2), 250); setTimeout(() => ivBeep(1760, 0.5), 500); }
    }
    ivLastKey = st.key; ivLastCount = null;
  }
  const c = Math.ceil(st.left);
  if (st.phase !== 'done' && c <= 3 && c >= 1 && c !== ivLastCount && st.len > 3) { ivBeep(880, 0.1); ivLastCount = c; }
}

function intervalView() {
  const st = ivState();
  const m = ivMode();
  const started = iv.running || ivElapsed() > 0;
  const R = 92; const CIRC = 2 * Math.PI * R;
  const frac = st.phase === 'done' ? 1 : 1 - st.left / st.len;
  const modes = IV_MODES.map((x) => `<button class="iv-mode ${x.id === iv.mode ? 'on' : ''}" data-action="iv-mode" data-value="${x.id}" ${started ? 'disabled' : ''}>
      <b>Modus ${x.id}</b><span>${x.work} s Workout</span><span>${x.rest ? `${x.rest} s Pause` : 'ohne Pause'}</span></button>`).join('');
  const left = started && !iv.running ? '<button class="sw-btn gray" data-action="iv-reset">Zurück&shy;setzen</button>' : '<button class="sw-btn gray" disabled>Zurück&shy;setzen</button>';
  const right = st.phase === 'done' ? '<button class="sw-btn green" data-action="iv-reset">Neu</button>'
    : iv.running ? '<button class="sw-btn red" data-action="iv-toggle">Pause</button>'
      : `<button class="sw-btn green" data-action="iv-toggle">${started ? 'Weiter' : 'Start'}</button>`;
  return `
    <div class="iv-modes">${modes}</div>
    <div class="iv-ring ${st.phase}" id="iv-ring-wrap">
      <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${R}" class="track"/>
        <circle id="iv-ring" cx="100" cy="100" r="${R}" class="bar" stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="${(CIRC * (1 - frac)).toFixed(1)}" transform="rotate(-90 100 100)"/></svg>
      <div class="iv-center">
        <div class="iv-phase" id="iv-phase">${IV_LABEL[st.phase]}</div>
        <div class="iv-time" id="iv-time">${st.phase === 'done' ? '3:00' : ivFmt(st.left)}</div>
        <div class="iv-sub" id="iv-sub">${st.phase === 'done' ? '3 Runden abgeschlossen' : `Runde ${st.round}/${IV_ROUNDS}`}</div>
      </div>
    </div>
    <div class="iv-total">Gesamt verbleibend <b id="iv-total">${ivFmt(st.totalLeft)}</b></div>
    <div class="sw-buttons">${left}${right}</div>
    <p class="hint">Timer für das 3-Minuten-Workout: 3 Runden à 1 Minute (${m.work} s Workout${m.rest ? ` + ${m.rest} s Pause` : ''}). Töne bei Wechsel und 3-2-1-Countdown, der Bildschirm bleibt an.</p>
    ${group('Ablauf 9-Minuten-Workout', [
      ['1', '60 Sek. Erwärmung'],
      ['2', '3 Dehnübungen à 8 Wdh., 2 Runden'],
      ['3', '3-Minuten-Workout mit diesem Timer'],
      ['4', 'Cool-down-Übung, 8 Wdh.'],
    ].map(([n, t]) => row(`<span class="bold num" style="width:22px">${n}</span><span class="grow">${t}</span>`)).join(''))}`;
}

VIEWS.stopwatch = () => {
  const modeSeg = seg([['watch', 'Stoppuhr'], ['interval', '9-Min-Workout']], ui.swView || iv.view || 'watch', 'sw-view');
  if ((ui.swView || iv.view) === 'interval') {
    return { tab: 'stopwatch', title: '3-Minuten-Workout', body: modeSeg + intervalView() };
  }
  const total = swTotal();
  const left = sw.running
    ? '<button class="sw-btn gray" data-action="sw-lap">Runde</button>'
    : total > 0 ? '<button class="sw-btn gray" data-action="sw-reset">Zurücksetzen</button>'
      : '<button class="sw-btn gray" disabled>Runde</button>';
  const right = sw.running
    ? '<button class="sw-btn red" data-action="sw-toggle">Stopp</button>'
    : '<button class="sw-btn green" data-action="sw-toggle">Start</button>';
  return {
    tab: 'stopwatch', title: 'Stoppuhr',
    body: `
      ${modeSeg}
      <div class="sw-time" id="sw-time">${swFormat(total)}</div>
      <div class="sw-buttons">${left}${right}</div>
      <div class="sw-laps">${swLapRows()}</div>`,
  };
};

Object.assign(ACTIONS, {
  'sw-toggle': () => {
    if (sw.running) { sw.elapsed = swTotal(); sw.running = false; } else { sw.startedAt = Date.now(); sw.running = true; }
    swSave(); swWakeLock(); render();
  },
  'sw-lap': () => { if (!sw.running) return; sw.laps.push(swCurrentLap()); swSave(); render(); },
  'sw-reset': () => { if (sw.running) return; sw.elapsed = 0; sw.laps = []; swSave(); render(); },
  'sw-view': (d) => { ui.swView = d.value; iv.view = d.value; ivSave(); render(); },
  'iv-mode': (d) => { if (iv.running || ivElapsed() > 0) return; iv.mode = Number(d.value); ivSave(); render(); },
  'iv-toggle': () => {
    if (iv.running) { iv.elapsed = ivElapsed(); iv.running = false; } else { iv.startedAt = Date.now(); iv.running = true; ivBeep(660, 0.08, 0.15); }
    ivLastKey = ivState().key;
    ivSave(); swWakeLock(); render();
  },
  'iv-reset': () => { iv.running = false; iv.elapsed = 0; iv.startedAt = 0; ivLastKey = null; ivSave(); swWakeLock(); render(); },
});

// Laufende Anzeige aktualisieren, ohne die Seite neu aufzubauen.
(function swTick() {
  if (sw.running) {
    const t = document.getElementById('sw-time');
    if (t) t.textContent = swFormat(swTotal());
    const l = document.getElementById('sw-lap-current');
    if (l) l.textContent = swFormat(swCurrentLap());
    const p = document.getElementById('sw-pill-time');
    if (p) p.textContent = swFormat(swTotal());
    const lt = document.getElementById('sw-lap-total');
    if (lt) lt.textContent = swFormat(swTotal());
  }
  if (iv.running) {
    const st = ivState();
    const prevKey = ivLastKey;
    ivSounds(st);
    if (st.phase === 'done') { iv.running = false; iv.elapsed = ivTotalSec() * 1000; ivSave(); swWakeLock(); render(); }
    else if (prevKey !== st.key && location.hash.startsWith('#/stopwatch')) render();
    else {
      const t = document.getElementById('iv-time'); if (t) t.textContent = ivFmt(st.left);
      const tot = document.getElementById('iv-total'); if (tot) tot.textContent = ivFmt(st.totalLeft);
      const ring = document.getElementById('iv-ring');
      if (ring) { const c = 2 * Math.PI * 92; ring.setAttribute('stroke-dashoffset', (c * (st.left / st.len)).toFixed(1)); }
      const pill = document.getElementById('iv-pill-time'); if (pill) pill.textContent = `${IV_LABEL[st.phase]} ${ivFmt(st.left)}`;
    }
  }
  requestAnimationFrame(swTick);
}());

// ---------- Fitdays-Werte aus kopiertem Text erkennen ----------
const PASTE_RULES = [
  ['visceral', /viszeral|visceral/i],
  ['skeletalMuscle', /skelett|skeletal/i],
  ['subcutaneousFat', /unterhaut|subcutan|subkutan/i],
  ['leanMass', /fettfrei|lean|fat.?free/i],
  ['metabolicAge', /körperalter|koerperalter|stoffwechselalter|metabolic.?age|body.?age/i],
  ['bmr', /grundumsatz|\bbmr\b|basal|stoffwechselrate/i],
  ['protein', /protein|eiweiß|eiweiss/i],
  ['bone', /knochen|bone/i],
  ['water', /wasser|water|hydration/i],
  ['bmi', /\bbmi\b/i],
  ['fatMass', /fettmasse|fat.?mass/i],
  ['bodyFat', /körperfett|koerperfett|body.?fat|fettanteil|fettrate|fat.?rate|^\s*fett\b/i],
  ['muscle', /muskel|muscle/i],
  ['weight', /gewicht|weight/i],
];

/** Fitdays-„Analysebericht zur Körperzusammensetzung“ (Bild per Texterkennung oder kopierter Text). */
function parseFitdaysReport(text) {
  const t = String(text || '');
  const num = (v) => parseNum(v);
  const r = {};
  const rowRe = /(Gewicht|Fettmasse|Knochenmasse|Proteinmasse|Wassergewicht|Muskelmasse|Skelettmuskel)\s+(\d+[.,]\d+)\s*\(\s*\d+[.,]?\d*\s*-\s*\d+[.,]?\d*\s*\)\s*(\d+[.,]\d+)?/g;
  const rows = {};
  let m;
  while ((m = rowRe.exec(t))) if (!rows[m[1]]) rows[m[1]] = { kg: num(m[2]), pct: m[3] != null ? num(m[3]) : null };
  if (!rows.Gewicht) return null;
  r.source = 'Fitdays-Bericht';
  r.weight = rows.Gewicht.kg;
  if (rows.Fettmasse) { r.fatMass = rows.Fettmasse.kg; r.bodyFat = Math.round((rows.Fettmasse.kg / r.weight) * 1000) / 10; }
  if (rows.Knochenmasse) r.bone = rows.Knochenmasse.kg;
  if (rows.Muskelmasse) r.muscle = rows.Muskelmasse.kg;
  if (rows.Proteinmasse) r.protein = rows.Proteinmasse.pct != null ? rows.Proteinmasse.pct : Math.round((rows.Proteinmasse.kg / r.weight) * 1000) / 10;
  if (rows.Wassergewicht) r.water = rows.Wassergewicht.pct != null ? rows.Wassergewicht.pct : Math.round((rows.Wassergewicht.kg / r.weight) * 1000) / 10;
  if (rows.Skelettmuskel) r.skeletalMuscle = rows.Skelettmuskel.pct != null ? rows.Skelettmuskel.pct : Math.round((rows.Skelettmuskel.kg / r.weight) * 1000) / 10;
  const one = (re, key) => { const x = re.exec(t); if (x) r[key] = num(x[1]); };
  one(/Viszeral\S*\s+Fett\S*\s+(\d+(?:[.,]\d+)?)/i, 'visceral');
  one(/Grundumsatz\s+(\d{3,5})/i, 'bmr');
  one(/Fettfreie[sn]?\s+Körpergewicht\s+(\d+[.,]\d+)/i, 'leanMass');
  one(/Unterhautfett\s+(\d+[.,]\d+)/i, 'subcutaneousFat');
  one(/Körperalter\s+(\d{1,3})\b/i, 'metabolicAge');
  const h = /Höhe\s*:?\s*(\d{3})\s*cm/i.exec(t);
  if (h) r.bmi = Math.round((r.weight / (num(h[1]) / 100) ** 2) * 10) / 10;
  const d = /Testzeit\s*:?\s*(\d{1,2})[./](\d{1,2})[./](\d{4})\s+(\d{1,2}):(\d{2})/i.exec(t);
  if (d) {
    // Fitdays (deutsch): Tag/Monat/Jahr
    let [day, mon] = [Number(d[1]), Number(d[2])];
    if (mon > 12 && day <= 12) [day, mon] = [mon, day];
    r.date = localDateTime(new Date(Number(d[3]), mon - 1, day, Number(d[4]), Number(d[5])));
  }
  return r;
}

function parseFitdaysText(text) {
  const report = parseFitdaysReport(text);
  if (report) return report;
  const lines = String(text || '').split(/\r?\n|\s{3,}|\t|;|\|/).map((l) => l.trim()).filter(Boolean);
  const result = {};
  const numRe = /(-?\d+(?:[.,]\d+)?)/;
  lines.forEach((line, i) => {
    const rule = PASTE_RULES.find(([, re]) => re.test(line));
    if (!rule) return;
    const [key] = rule;
    if (result[key] != null) return;
    // Zahl in derselben Zeile (nach der Bezeichnung) oder in der nächsten Zeile
    const afterLabel = line.replace(rule[1], ' ');
    let src = numRe.test(afterLabel) ? afterLabel : null;
    if (!src) for (let j = i + 1; j <= i + 2 && j < lines.length; j++) if (numRe.test(lines[j]) && !PASTE_RULES.some(([, re]) => re.test(lines[j]))) { src = lines[j]; break; }
    if (!src) return;
    let v = parseNum(numRe.exec(src)[1]);
    const hasPct = /%/.test(src);
    const hasKg = /kg/i.test(src);
    // Fettmasse in kg ist nicht der Körperfettanteil; Muskelrate in % nicht die Muskelmasse.
    if (key === 'bodyFat' && hasKg && !hasPct) return;
    if (key === 'muscle' && hasPct && !/masse|mass/i.test(line)) return; // Muskelrate (%) ist keine Muskelmasse
    if ((key === 'weight' || key === 'muscle' || key === 'bone' || key === 'leanMass') && /\blbs?\b/i.test(src)) v = Math.round(v * 0.45359237 * 100) / 100;
    if ((key === 'weight' || key === 'muscle' || key === 'bone' || key === 'leanMass') && /\bjin\b|斤/i.test(src)) v /= 2;
    result[key] = v;
  });
  const dm = /(\d{4}-\d{2}-\d{2}|\d{1,2}[./]\d{1,2}[./]\d{2,4})(?:\D{1,3}(\d{1,2}:\d{2}))?/.exec(text || '');
  if (dm) {
    const d = parseAnyDate(dm[2] ? `${dm[1]} ${dm[2]}` : dm[1]);
    if (d) result.date = localDateTime(d);
  }
  return result;
}

function applyPastedText(text) {
  const parsed = parseFitdaysText(text);
  const keys = Object.keys(parsed).filter((k) => k !== 'date' && k !== 'source');
  if (!keys.length) { alert('Im eingefügten Text wurden keine bekannten Werte gefunden (z. B. „Gewicht 79,3 kg“). Schick mir gern ein Beispiel, dann passe ich die Erkennung an.'); return; }
  ui.bodyDraft = { ...(ui.bodyDraft || {}), ...parsed, pasteText: text };
  render();
  toast(`${keys.length} Werte erkannt – bitte prüfen`);
  return keys.length;
}

Object.assign(ACTIONS, {
  'body-paste': async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) { applyPastedText(text); return; }
      alert('Die Zwischenablage ist leer. Kopiere die Werte in Fitdays und versuche es erneut – oder füge sie unten ins Textfeld ein.');
    } catch (e) {
      alert('Kein Zugriff auf die Zwischenablage. Tippe ins Textfeld unten, halte gedrückt und wähle „Einsetzen“.');
    }
  },
  'body-image': () => document.getElementById('body-image').click(),
  'body-parse': () => applyPastedText((ui.bodyDraft && ui.bodyDraft.pasteText) || ''),
});

// ---------- Texterkennung für Fitdays-Berichte (läuft lokal, Dateien liegen in ./ocr) ----------
let ocrLoader = null;
function loadOcr() {
  if (window.Tesseract) return Promise.resolve();
  if (!ocrLoader) {
    ocrLoader = new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      sc.src = 'ocr/tesseract.min.js';
      sc.onload = resolve;
      sc.onerror = () => { ocrLoader = null; reject(new Error('Texterkennung konnte nicht geladen werden')); };
      document.head.appendChild(sc);
    });
  }
  return ocrLoader;
}
function setOcrStatus(text) {
  ui.ocrStatus = text;
  if (location.hash.startsWith('#/body-edit/new')) render();
}
async function readReportImage(file) {
  setOcrStatus('⏳ Texterkennung wird geladen …');
  try {
    await loadOcr();
    const worker = await Tesseract.createWorker('deu', 1, {
      workerPath: 'ocr/worker.min.js', corePath: 'ocr/core', langPath: 'ocr/lang', workerBlobURL: false,
      logger: (msg) => { if (msg.status === 'recognizing text') setOcrStatus(`⏳ Bild wird gelesen … ${Math.round(msg.progress * 100)} %`); },
    });
    const res = await worker.recognize(file);
    await worker.terminate();
    setOcrStatus('');
    const n = applyPastedText(res.data.text);
    if (!n) return;
  } catch (e) {
    setOcrStatus('');
    alert(`Das Bild konnte nicht gelesen werden (${e.message || e}). Beim ersten Mal ist eine Internetverbindung nötig.`);
  }
}
document.getElementById('body-image').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (file) readReportImage(file);
});

// ---------- Router ----------
const route = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);

const TAB_ICONS = {
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10h7M8.5 14h7M8.5 18h4"/></svg>',
  training: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6.5 12h11"/><rect x="3.5" y="8" width="3" height="8" rx="1"/><rect x="17.5" y="8" width="3" height="8" rx="1"/><path d="M2 10.5v3M22 10.5v3"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
  body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9a5 5 0 0 1 8 0"/><path d="M12 9.5l1.5-2"/></svg>',
  stopwatch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.5h4M12 2.5V6M18.5 6.5l1.5-1.5"/></svg>',
  cycles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',
};
const TABS = [['plan', 'Plan'], ['training', 'Training'], ['stopwatch', 'Stoppuhr'], ['body', 'Körper'], ['history', 'Verlauf']];

function render() {
  bindings.clear();
  const [name, ...args] = route();
  const view = (VIEWS[name] || VIEWS.plan)(...args);
  document.getElementById('app').innerHTML = `
    <header class="bar">${view.back ? `<a class="back" href="${view.back}">‹ Zurück</a>` : '<span></span>'}
      <h1>${esc(view.title)}</h1>${view.action || '<span></span>'}</header>
    <main>${view.body}</main>
    ${sw.running && view.tab !== 'stopwatch' ? `<a class="sw-pill" href="#/stopwatch">⏱ <span id="sw-pill-time">${swFormat(swTotal())}</span></a>` : ''}
    ${iv.running && view.tab !== 'stopwatch' ? `<a class="sw-pill iv ${ivState().phase}" href="#/stopwatch" style="${sw.running ? 'bottom:calc(env(safe-area-inset-bottom) + 112px)' : ''}">⏲ <span id="iv-pill-time">${IV_LABEL[ivState().phase]} ${ivFmt(ivState().left)}</span></a>` : ''}
    <nav class="tabs">${TABS.map(([id, label]) => `<a href="#/${id}" class="${view.tab === id ? 'on' : ''}">${TAB_ICONS[id]}<span>${label}</span></a>`).join('')}</nav>`;
}

window.addEventListener('hashchange', () => {
  // Leere, neu angelegte Übung beim Verlassen wieder entfernen.
  const p = ui.pendingExercise;
  if (p && !location.hash.includes(p.e)) {
    const day = dayById(cycleById(p.c), p.d);
    const ex = day && day.exercises.find((e) => e.id === p.e);
    if (ex && !ex.name.trim()) { day.exercises = day.exercises.filter((e) => e.id !== p.e); save(); }
    ui.pendingExercise = null;
  }
  if (!location.hash.startsWith('#/workout')) {
    // Nur begonnene Trainings behalten; unberührte werden beim nächsten Öffnen frisch aus dem Plan erzeugt.
    Object.keys(state.drafts).forEach((k) => { if (!state.drafts[k].touched) delete state.drafts[k]; });
    ui.session = null;
  }
  if (!location.hash.startsWith('#/new-cycle')) ui.draft = null;
  if (!location.hash.startsWith('#/xlsx')) ui.xlsx = null;
  if (!location.hash.startsWith('#/body-edit/new')) { ui.bodyDraft = null; ui.ocrStatus = ''; }
  render();
  window.scrollTo(0, 0);
});

// Start im Tab „Training“ (ohne Zyklus im Plan, um einen anzulegen)
if (!location.hash) location.replace(state.cycles.length ? '#/training' : '#/plan');
render();

const hadController = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    // Beim Zurückkehren in die App nach einer neuen Version suchen.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
  // Neue Version aktiv → einmal neu laden (nicht mitten in einer Eingabe).
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded || !hadController) return;
    reloaded = true;
    save();
    location.reload();
  });
}
