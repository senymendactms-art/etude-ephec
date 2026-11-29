// Vérifie les données de l'app après `python3 build.py`.
// Usage : node tools/valider.js
// Contrôle : chaque chapitre a une fiche, les QCM ont une bonne réponse valide,
// les exercices numériques ont une réponse chiffrée, les fiches existent pour chaque chapitre.
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '_script.js'), 'utf8');
try { new Function(src); } catch (e) { console.log('Erreur de syntaxe dans le moteur JS : ' + e.message); process.exit(1); }
const data = src.split('/* ---------- state ---------- */')[0].replace(/^\s*\{/, '');
let report;
eval(data + `;
report = (() => {
  const errs = [];
  let ex = 0, quiz = 0;
  C.forEach(c => {
    const fiches = (typeof FICHES !== 'undefined' && FICHES[c.id]) || [];
    if (fiches.length !== c.chapters.length) errs.push(c.id + ' : ' + fiches.length + ' fiches pour ' + c.chapters.length + ' chapitres');
    c.chapters.forEach((h, ci) => {
      const where = c.id + ' / ' + h.title;
      if (!h.att || !h.body || !h.src) errs.push(where + ' : att, body ou src manquant');
      (h.quiz || []).forEach((q, qi) => { quiz++; if (!(q.a >= 0 && q.a < q.o.length)) errs.push(where + ' : QCM ' + (qi + 1) + ' sans bonne réponse valide'); });
      (h.ex || []).forEach((e, ei) => {
        ex++;
        if (e.t === 'num' && typeof e.ans !== 'number') errs.push(where + ' : exercice ' + (ei + 1) + ' sans réponse chiffrée');
        if (e.t === 'txt' && !e.ans.length) errs.push(where + ' : exercice ' + (ei + 1) + ' sans réponse acceptée');
        if (!e.sol) errs.push(where + ' : exercice ' + (ei + 1) + ' sans correction');
        if (e.t === 'jnl') e.blocks.forEach((bk, bi) => {
          const d = bk.e.reduce((s, l) => s + l[1], 0), cr = bk.e.reduce((s, l) => s + l[2], 0);
          if (Math.abs(d - cr) > 0.005) errs.push(where + ' : écriture ' + (ei + 1) + '.' + (bi + 1) + ' déséquilibrée (' + d + ' ≠ ' + cr + ')');
          bk.e.forEach(l => { if (!(l[1] > 0) === !(l[2] > 0)) errs.push(where + ' : écriture ' + (ei + 1) + ' : une ligne doit avoir soit un débit, soit un crédit'); });
        });
      });
    });
  });
  const A = o => Object.values(o).reduce((s, x) => s + x, 0);
  DOSS.forEach(d => {
    d.ops.forEach((o, i) => { const s = r2(o.e.reduce((t, e) => t + e[1], 0)); if (Math.abs(s) > 0.005) errs.push('atelier ' + d.id + ' : opération ' + (i + 1) + ' déséquilibrée (' + s + ')'); o.e.forEach(([k]) => { if (!ACC[k]) errs.push('atelier ' + d.id + ' : compte inconnu ' + k); }); });
    for (const k in d.open) if (!ACC[k]) errs.push('atelier ' + d.id + ' : compte inconnu ' + k);
    const m = wbModel(d);
    ['bo', 'bf'].forEach(b => { const x = m[b]; const a = r2(A(x.AI) + A(x.AC)), p = r2(A(x.CP) + A(x.DET)); if (Math.abs(a - p) > 0.005) errs.push('atelier ' + d.id + ' : ' + b + ' déséquilibré (' + a + ' ≠ ' + p + ')'); });
  });
  return { errs, ex, quiz, dossiers: DOSS.length, cours: C.length, chapitres: C.reduce((a, c) => a + c.chapters.length, 0) };
})();`);
console.log(`${report.cours} cours, ${report.chapitres} chapitres, ${report.ex} exercices, ${report.quiz} questions de quiz, ${report.dossiers} ateliers`);
if (report.errs.length) { console.log('\nProblèmes :\n- ' + report.errs.join('\n- ')); process.exit(1); }
console.log('Aucun problème détecté.');
