/* ================= ATELIERS : moteur des feuilles « façon tableur » =================
   Les données (ACC, DOSS, wbModel) sont dans src/data/ateliers.js.
   Chaque champ porte data-f="chemin" ; une feuille se lit en un objet plat {chemin: valeur}. */
S.wb=S.wb||{};
const CATS={AI:'Actifs immobilisés',AC:'Actifs circulants',CP:'Capitaux propres',DET:'Dettes'};
const CRS={CH:{E:'Charges d’exploitation',F:'Charges financières',I:'Impôts'},PR:{E:'Produits d’exploitation',F:'Produits financiers'}};
const accLabel=k=>(ACC[k].p?ACC[k].p+' ':'')+ACC[k].n;
const nrmA=s=>norm(s).replace(/[’'`]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
let ACCIDX=null;
/* texte saisi -> comptes possibles (nom, autre nom ou numéro PCMN) */
function resolveAcc(s){
  if(!ACCIDX){ACCIDX={};for(const k in ACC){[ACC[k].n,accLabel(k),...(ACC[k].al||[])].forEach(x=>{const y=nrmA(x);(ACCIDX[y]=ACCIDX[y]||[]).includes(k)||(ACCIDX[y]=ACCIDX[y]||[]).push(k)})}}
  const t=nrmA(s);if(!t)return [];if(ACCIDX[t])return ACCIDX[t];
  const m=t.match(/^(\d{2,4})(?:\s+(.*))?$/);
  if(m){const d=m[1],rest=m[2]||'';if(rest&&ACCIDX[rest])return ACCIDX[rest];
    return Object.keys(ACC).filter(k=>{const p=ACC[k].p;return p&&(d===p||d.startsWith(p)||(p.startsWith(d)&&d.length>=2))})}
  return [];
}
/* parmi les comptes possibles, garde celui qu'on attend (ou son équivalent accepté) */
function pickAcc(d,s,exp){
  const c=resolveAcc(s);if(!c.length)return null;
  const hit=c.find(k=>k in exp);if(hit)return hit;
  if(d.alt)for(const e in d.alt)if(e in exp&&c.some(k=>d.alt[e].includes(k)))return e;
  return c[0];
}
const numv=x=>x===undefined||x===''?null:parseNum(x);
const near=(a,b)=>Math.abs((a||0)-b)<0.006;
const vEsc=(V,f)=>esc(V[f]||'').replace(/"/g,'&quot;');
const iAcc=(V,f)=>`<input class="wa" data-f="${f}" data-c="a" list="acclist" value="${vEsc(V,f)}" placeholder="Compte" autocomplete="off" spellcheck="false" aria-label="Compte">`;
const numDisp=(V,f)=>{const x=V[f];if(x===undefined||x==='')return '';const n=parseNum(x);return n===null?vEsc(V,f):fmt(n)};
const iNum=(V,f,c,ph)=>`<input class="wn" data-f="${f}" data-c="${c||'n'}" inputmode="decimal" value="${numDisp(V,f)}" placeholder="${ph||''}" autocomplete="off" aria-label="${ph||'Montant'}">`;
const iSel=(V,f,opts,lab)=>`<select class="ws" data-f="${f}" aria-label="${lab||''}">${opts.map(([v,l])=>`<option value="${v}"${(V[f]||'')===v?' selected':''}>${l}</option>`).join('')}</select>`;
const DEL='<button class="wdel" type="button" data-delrow="1" aria-label="Supprimer la ligne" title="Supprimer la ligne">×</button>';
function rowHTML(kind,f,V){
  if(kind==='am')return `<div class="wr am">${iAcc(V,f+'.a')}${iNum(V,f+'.v','v','Montant')}${DEL}</div>`;
  if(kind==='as')return `<div class="wr as">${iAcc(V,f+'.a')}${iSel(V,f+'.s',[['','+ / −'],['+','+'],['-','−']],'Augmente ou diminue')}${iSel(V,f+'.dc',[['','D / C'],['D','débit'],['C','crédit']],'Débit ou crédit')}${DEL}</div>`;
  if(kind==='g')return `<div class="wr am">${iSel(V,f+'.s',GRIDS,'Grille')}${iNum(V,f+'.v','v','Montant')}${DEL}</div>`;
  if(kind==='j')return `<div class="wr j">${iAcc(V,f+'.a')}${iNum(V,f+'.d','d','Débit')}${iNum(V,f+'.c','c','Crédit')}${DEL}</div>`;
  return `<div class="wr n">${iNum(V,f+'.v',f.endsWith('.d')||/\.d\.\d+$/.test(f)?'td':'tc','')}${DEL}</div>`;
}
const GRIDS=[['','grille'],...['00','01','02','03','44','45','46','47','48','49','54','55','56','57','59','61','62','63','64','71','72','81','82','83','84','85','86','87','88'].map(c=>[c,c])];
function listHTML(V,L,kind,def){const n=Math.max(def,+(V[L+'#n']||0));let h='';for(let i=0;i<n;i++)h+=rowHTML(kind,L+'.'+i,V);return `<div class="wl" data-l="${L}" data-k="${kind}">${h}</div>`}
const addBtn=(L,txt)=>`<button class="wadd" data-addrow="${L}" type="button">${txt||'+ ligne'}</button>`;
const wrows=(V,L)=>{const n=+(V[L+'#n']||0),r=[];for(let i=0;i<n;i++){const f=L+'.'+i;r.push({f,dc:V[f+'.dc']||'',a:V[f+'.a']||'',v:numv(V[f+'.v']),d:numv(V[f+'.d']),c:numv(V[f+'.c']),s:V[f+'.s']||''})}return r};
const filled=r=>r.a||r.v!==null||r.d!==null||r.c!==null||r.s||r.dc;
function wbSheets(d){
  const m=wbModel(d),s=[];if(d.qs)s.push(['qs','Questions']);
  if(!d.given&&Object.keys(m.bo.AI).length+Object.keys(m.bo.AC).length)s.push(['bo',d.ops.length?'Bilan initial':'Bilan']);
  if(d.ops.length)s.push(['tab','Tableau des opérations'],['jnl','Journal'],['T','Grand livre (T)'],['bal','Balance']);
  if(d.ops.some(o=>o.g))s.push(['g','Grilles TVA']);
  if(m.ch.length||m.pr.length)s.push(['cr','Compte de résultats']);
  if(d.ops.length)s.push(['bf','Bilan final']);
  return d.only?s.filter(x=>x[0]==='qs'||d.only.includes(x[0])):s;
}
/* ---------- rendu des feuilles ---------- */
const AIDE=`<details class="waide"><summary>Rappel : quand mettre au <span class="dh">débit</span> ou au <span class="ch2">crédit</span> ?</summary><table><tr><th>Type de compte</th><th>Augmente au</th><th>Diminue au</th><th>Solde normal</th></tr><tr><td>Actif (immeuble, CCB, caisse, clients…)</td><td class="dh">débit</td><td class="ch2">crédit</td><td class="dh">débiteur</td></tr><tr><td>Passif (capital, dettes, fournisseurs…)</td><td class="ch2">crédit</td><td class="dh">débit</td><td class="ch2">créditeur</td></tr><tr><td>Charges (achats, SBD, intérêts…)</td><td class="dh">débit</td><td></td><td class="dh">débiteur</td></tr><tr><td>Produits (ventes…)</td><td class="ch2">crédit</td><td></td><td class="ch2">créditeur</td></tr></table><p class="note">Dans chaque écriture : total des débits = total des crédits.</p></details>`;
function sheetHTML(d,sh,V){
  const m=wbModel(d);const h=sheetHTML0(d,sh,V,m);return ['tab','jnl','T','bal'].includes(sh)?AIDE+h:h}
function sheetHTML0(d,sh,V,m){
  if(sh==='qs')return `<div class="wqs">${d.qs.map((q,i)=>`<div class="wq"><span>${q.q}</span><span class="wqi">${iNum(V,'qs.'+i,'q','Ta réponse')}<span class="unit">${q.unit||''}</span></span></div>`).join('')}</div>`;
  if(sh==='bo'||sh==='bf'){const E=sh==='bo'?m.bo:m.bf,sec=s=>`<div class="wsec"><div class="wsh"><b>${CATS[s]}</b>${iNum(V,sh+'.s'+s,'t','Sous-total')}</div>${listHTML(V,sh+'.'+s,'am',2)}${addBtn(sh+'.'+s)}</div>`;
    return `<div class="wbil"><div class="wcol"><h4>Actif</h4>${sec('AI')}${sec('AC')}<div class="wtot"><b>Total actif</b>${iNum(V,sh+'.tA','t','Total')}</div></div><div class="wcol"><h4>Passif</h4>${sec('CP')}${sec('DET')}<div class="wtot"><b>Total passif</b>${iNum(V,sh+'.tP','t','Total')}</div></div></div>`}
  if(sh==='g')return `<p class="note">Pour chaque pièce : les grilles de la déclaration TVA touchées et leur montant (une ligne par grille). Opérations : achats 81 marchandises, 82 services et biens divers, 83 biens d’investissement, TVA 59 ; notes de crédit reçues 85, TVA 63 ; ventes 01 (6 %), 02 (12 %), 03 (21 %), TVA 54 ; notes de crédit émises 49, TVA 64.</p><div class="wtabs">${d.ops.map((o,i)=>o.g?`<div class="wtab"><div class="wop"><b>${i+1}.</b> ${o.l}</div>${listHTML(V,'g.'+i,'g',2)}${addBtn('g.'+i)}</div>`:'').join('')}</div>`;
  if(sh==='tab')return `<p class="note">Pour chaque opération : les comptes touchés, s’ils augmentent (+) ou diminuent (−), et s’ils sont mouvementés au débit ou au crédit. Puis : l’opération est-elle productive (elle modifie le résultat) et que devient le total du bilan ?</p><div class="wtabs">${d.ops.map((o,i)=>`<div class="wtab"><div class="wop"><b>${i+1}.</b> ${o.l}</div>${listHTML(V,'tab.'+i,'as',2)}${addBtn('tab.'+i)}<div class="wtq"><label>Productive ? ${iSel(V,'tab.'+i+'.p',[['','—'],['o','oui'],['n','non']],'Productive')}</label><label>Total du bilan ${iSel(V,'tab.'+i+'.t',[['','—'],['+','augmente'],['-','diminue'],['=','ne change pas']],'Total du bilan')}</label></div></div>`).join('')}</div>`;
  if(sh==='jnl')return `<div class="wjs">${d.ops.map((o,i)=>`<div class="wjb"><div class="wop"><b>${i+1}.</b> ${o.l}</div><div class="wjh"><span>Compte</span><span class="dh">Débit</span><span class="ch2">Crédit</span></div>${listHTML(V,'jnl.'+i,'j',2)}${addBtn('jnl.'+i)}</div>`).join('')}</div>`;
  if(sh==='T')return `<p class="note">Ouvre chaque compte avec son solde de départ (actif au débit, passif au crédit), reporte les opérations, totalise et calcule le solde.</p><div class="wts">${m.keys.map(k=>`<div class="wt"><div class="wth">${accLabel(k)}</div><div class="wtc"><span class="dh">D · Débit</span><span class="ch2">Crédit · C</span></div><div class="wtb"><div>${listHTML(V,'T.'+k+'.d','n',2)}${addBtn('T.'+k+'.d','+')}</div><div>${listHTML(V,'T.'+k+'.c','n',2)}${addBtn('T.'+k+'.c','+')}</div></div><div class="wtf">${iNum(V,'T.'+k+'.td','ttd','Total D')}${iNum(V,'T.'+k+'.tc','ttc','Total C')}</div><div class="wtsol"><span>Solde</span>${iNum(V,'T.'+k+'.sv','sv','')}${iSel(V,'T.'+k+'.ss',[['','—'],['D','débiteur'],['C','créditeur'],['0','soldé (0)']],'Sens du solde')}</div></div>`).join('')}</div>`;
  if(sh==='bal')return `<div class="scroll"><table class="wbal"><tr><th>Compte</th><th class="dh">Total débit</th><th class="ch2">Total crédit</th><th class="dh">Solde débiteur</th><th class="ch2">Solde créditeur</th></tr>${m.keys.map(k=>`<tr><td>${accLabel(k)}</td>${['td','tc','sd','sc'].map(c=>`<td>${iNum(V,'bal.'+k+'.'+c,c,'')}</td>`).join('')}</tr>`).join('')}<tr class="wbt"><td><b>Totaux</b></td>${['td','tc','sd','sc'].map(c=>`<td>${iNum(V,'bal.T.'+c,c,'')}</td>`).join('')}</tr></table></div>`;
  if(sh==='cr'){const sec=(side,s)=>`<div class="wsec"><div class="wsh"><b>${CRS[side][s]}</b></div>${listHTML(V,'cr.'+side+s,'am',1)}${addBtn('cr.'+side+s)}</div>`;
    return `<div class="wbil"><div class="wcol"><h4>Charges</h4>${sec('CH','E')}${sec('CH','F')}${sec('CH','I')}<div class="wtot"><b>Total charges</b>${iNum(V,'cr.tCH','t','Total')}</div></div><div class="wcol"><h4>Produits</h4>${sec('PR','E')}${sec('PR','F')}<div class="wtot"><b>Total produits</b>${iNum(V,'cr.tPR','t','Total')}</div></div></div><div class="wres"><b>Résultat de l’exercice</b>${iSel(V,'cr.rs',[['','—'],['B','bénéfice'],['P','perte']],'Bénéfice ou perte')}${iNum(V,'cr.rv','t','Montant')}</div>`}
  return '';
}
/* ---------- correction ---------- */
function gradeSheet(d,sh,V){
  const m=wbModel(d),G={good:0,total:0,marks:{},msgs:[]};
  const one=(f,val,exp)=>{G.total++;const ok=near(val??0,exp)&&(val!==null||Math.abs(exp)<0.006);G.marks[f]=ok?'g':'b';if(ok)G.good++;return ok};
  /* lignes compte + montant, cumulées par compte */
  const group=(L,exp,label,others)=>{
    const rs=wrows(V,L).filter(filled);const grp={};
    rs.forEach(r=>{r.k=pickAcc(d,r.a,exp);if(r.k)(grp[r.k]=grp[r.k]||[]).push(r)});
    let good=0;const n=Object.keys(exp).length;
    for(const k in exp){const g=grp[k];if(g&&near(sumA(g.map(r=>r.v||0)),exp[k])){good++;g.forEach(r=>r.ok=1)}}
    G.total+=n;G.good+=good;rs.forEach(r=>G.marks[r.f]=r.ok?'g':'b');
    const bad=rs.filter(r=>!r.ok);
    bad.forEach(r=>{if(!r.k)G.msgs.push(`${label} : « ${esc(r.a||'?')} » n’est pas un compte reconnu.`);else if(others&&others(r.k))G.msgs.push(`${label} : ${ACC[r.k].n} n’est pas à sa place ici.`)});
    if(good<n||bad.length)G.msgs.push(`${label} : ${good} compte${good>1?'s':''} juste${good>1?'s':''} sur ${n}${bad.length?`, ${bad.length} ligne${bad.length>1?'s':''} fausse${bad.length>1?'s':''} ou en trop`:''}.`);
    return {grp,rs};
  };
  if(sh==='qs')d.qs.forEach((q,i)=>one('qs.'+i,numv(V['qs.'+i]),q.ans));
  if(sh==='bo'||sh==='bf'){const E=sh==='bo'?m.bo:m.bf;
    ['AI','AC','CP','DET'].forEach(s=>{
      let exp=E[s];
      /* résultat reporté : on accepte « résultat » seul ou ajouté au résultat reporté */
      if(s==='CP'&&'res' in exp&&'benrep' in exp){const rs=wrows(V,sh+'.CP').filter(filled);if(!rs.some(r=>pickAcc(d,r.a,exp)==='res')){exp={...exp};exp.benrep=r2(exp.benrep+exp.res);delete exp.res;G.total++;G.good++}}
      group(sh+'.'+s,exp,CATS[s],k=>['AI','AC','CP','DET'].some(o=>o!==s&&k in E[o]));
      one(sh+'.s'+s,numv(V[sh+'.s'+s]),sumA(Object.values(E[s])));
    });
    one(sh+'.tA',numv(V[sh+'.tA']),sumA([...Object.values(E.AI),...Object.values(E.AC)]));
    one(sh+'.tP',numv(V[sh+'.tP']),sumA([...Object.values(E.CP),...Object.values(E.DET)]));
  }
  if(sh==='tab')d.ops.forEach((o,i)=>{
    const exp={},side={};o.e.forEach(([k,v])=>{exp[k]=((v>0)===debNat(k))?'+':'-';side[k]=v>0?'D':'C'});
    const rs=wrows(V,'tab.'+i).filter(filled);const seen=new Set();let good=0;
    rs.forEach(r=>{const k=pickAcc(d,r.a,exp);if(k&&k in exp&&!seen.has(k)&&exp[k]===r.s&&side[k]===r.dc){seen.add(k);good++;G.marks[r.f]='g'}else G.marks[r.f]='b'});
    G.total+=Object.keys(exp).length;G.good+=good;
    const prod=o.e.some(([k])=>['CH','PR'].includes(ACC[k].cat))?'o':'n';
    const da=r2(o.e.filter(([k])=>['AI','AC'].includes(ACC[k].cat)).reduce((s,[,v])=>s+v,0));
    const tot=da>0.004?'+':da<-0.004?'-':'=';
    G.total+=2;const p=V['tab.'+i+'.p']===prod,t=V['tab.'+i+'.t']===tot;G.marks['tab.'+i+'.p']=p?'g':'b';G.marks['tab.'+i+'.t']=t?'g':'b';G.good+=p+t;
    if(good<Object.keys(exp).length||rs.length>good||!p||!t)G.msgs.push(`Opération ${i+1} : à revoir${good<Object.keys(exp).length||rs.length>good?' (comptes, + / − ou débit / crédit)':''}${!p?' (productive ?)':''}${!t?' (total du bilan)':''}.`);
  });
  if(sh==='g')d.ops.forEach((o,i)=>{if(!o.g)return;
    const rs=wrows(V,'g.'+i).filter(filled),grp={};rs.forEach(r=>{if(r.s)(grp[r.s]=grp[r.s]||[]).push(r)});
    let good=0;const n=Object.keys(o.g).length;
    for(const c in o.g){const g=grp[c];if(g&&near(sumA(g.map(r=>r.v||0)),o.g[c])){good++;g.forEach(r=>r.ok=1)}}
    G.total+=n;G.good+=good;rs.forEach(r=>G.marks[r.f]=r.ok?'g':'b');
    if(good<n||rs.some(r=>!r.ok))G.msgs.push(`Pièce ${i+1} : ${good} grille${good>1?'s':''} juste${good>1?'s':''} sur ${n}.`);
  });
  if(sh==='jnl')d.ops.forEach((o,i)=>{
    const exp={};o.e.forEach(([k,v])=>{const key=k+(v>0?'|d':'|c');exp[key]=r2((exp[key]||0)+Math.abs(v))});
    const expK={};o.e.forEach(([k])=>expK[k]=1);
    const rs=wrows(V,'jnl.'+i).filter(filled);const grp={};
    rs.forEach(r=>{const side=r.d!==null&&r.c===null?'d':r.c!==null&&r.d===null?'c':null;const k=pickAcc(d,r.a,expK);r.key=k&&side?k+'|'+side:null;r.val=side==='d'?r.d:r.c;if(r.key)(grp[r.key]=grp[r.key]||[]).push(r)});
    let good=0;for(const key in exp){const g=grp[key];if(g&&near(sumA(g.map(r=>r.val||0)),exp[key])){good++;g.forEach(r=>r.ok=1)}}
    G.total+=Object.keys(exp).length;G.good+=good;rs.forEach(r=>G.marks[r.f]=r.ok?'g':'b');
    const sd=sumA(rs.map(r=>r.d||0)),sc=sumA(rs.map(r=>r.c||0));
    if(rs.length&&!near(sd,sc))G.msgs.push(`Opération ${i+1} : écriture déséquilibrée (débit ${fmt(sd)} ≠ crédit ${fmt(sc)}).`);
    else if(good<Object.keys(exp).length||rs.some(r=>!r.ok))G.msgs.push(`Opération ${i+1} : ${good} ligne${good>1?'s':''} juste${good>1?'s':''} sur ${Object.keys(exp).length}.`);
  });
  if(sh==='T')m.keys.forEach(k=>{
    let bad=0;
    ['d','c'].forEach(side=>{const left=m.T[k][side].slice();const rs=wrows(V,'T.'+k+'.'+side).filter(r=>r.v!==null);
      rs.forEach(r=>{const j=left.findIndex(x=>near(r.v,x));if(j>=0){left.splice(j,1);G.marks[r.f]='g';G.good++}else{G.marks[r.f]='b';bad++}});G.total+=m.T[k][side].length;bad+=left.length});
    const b=m.bal[k];
    if(!one('T.'+k+'.td',numv(V['T.'+k+'.td']),b.td))bad++;
    if(!one('T.'+k+'.tc',numv(V['T.'+k+'.tc']),b.tc))bad++;
    G.total++;const ss=V['T.'+k+'.ss']||'',sv=numv(V['T.'+k+'.sv']);
    const ok=b.sd?ss==='D'&&near(sv,b.sd):b.sc?ss==='C'&&near(sv,b.sc):(ss==='0'||(ss===''&&sv!==null&&near(sv,0)));
    G.marks['T.'+k+'.sv']=G.marks['T.'+k+'.ss']=ok?'g':'b';if(ok)G.good++;else bad++;
    if(bad)G.msgs.push(`${ACC[k].n} : à revoir.`);
  });
  if(sh==='bal'){m.keys.forEach(k=>['td','tc','sd','sc'].forEach(c=>one('bal.'+k+'.'+c,numv(V['bal.'+k+'.'+c]),m.bal[k][c])));
    ['td','tc','sd','sc'].forEach(c=>one('bal.T.'+c,numv(V['bal.T.'+c]),sumA(m.keys.map(k=>m.bal[k][c]))));
    const t=sumA(m.keys.map(k=>m.bal[k].td));G.msgs.push(`Contrôle : total débit = total crédit = ${fmt(t)} ; total des soldes débiteurs = total des soldes créditeurs.`)}
  if(sh==='cr'){
    [['CH','E'],['CH','F'],['CH','I'],['PR','E'],['PR','F']].forEach(([side,s])=>group('cr.'+side+s,m.crE[side][s],CRS[side][s],k=>Object.keys(m.crE).some(sd=>Object.keys(m.crE[sd]).some(o=>(sd!==side||o!==s)&&k in m.crE[sd][o]))));
    one('cr.tCH',numv(V['cr.tCH']),m.totCH);one('cr.tPR',numv(V['cr.tPR']),m.totPR);
    G.total++;const rs=V['cr.rs']||'',rv=numv(V['cr.rv']),R=m.resultat;
    const ok=near(Math.abs(rv??NaN),Math.abs(R))&&(R>0?rs==='B':R<0?rs==='P':true);G.marks['cr.rs']=G.marks['cr.rv']=ok?'g':'b';if(ok)G.good++;
    if(!ok)G.msgs.push('Résultat : à revoir (produits − charges ; bénéfice si positif, perte si négatif).');
  }
  G.ok=G.good===G.total&&!Object.values(G.marks).includes('b');
  return G;
}
/* ---------- solution ---------- */
const am=v=>fmt(v);
function solutionHTML(d,sh){
  const m=wbModel(d);
  const lines=o=>Object.entries(o).map(([k,v])=>`<tr><td>${accLabel(k)}</td><td class="r">${am(v)}</td></tr>`).join('');
  const twoCol=(Lh,L,Rh,R,lt,rt)=>`<div class="wbil wsol"><div class="wcol"><h4>${Lh}</h4>${L}<div class="wtot"><b>Total</b><span>${am(lt)}</span></div></div><div class="wcol"><h4>${Rh}</h4>${R}<div class="wtot"><b>Total</b><span>${am(rt)}</span></div></div></div>`;
  const secT=(t,o)=>`<div class="wsec"><div class="wsh"><b>${t}</b><span>${am(sumA(Object.values(o)))}</span></div><table class="wst">${lines(o)}</table></div>`;
  if(sh==='qs')return d.qs.map(q=>`<p><b>${q.q}</b><br>${fmt(q.ans)} ${q.unit||''}. ${q.sol||''}</p>`).join('');
  if(sh==='bo'||sh==='bf'){const E=sh==='bo'?m.bo:m.bf;return twoCol('Actif',secT(CATS.AI,E.AI)+secT(CATS.AC,E.AC),'Passif',secT(CATS.CP,E.CP)+secT(CATS.DET,E.DET),sumA([...Object.values(E.AI),...Object.values(E.AC)]),sumA([...Object.values(E.CP),...Object.values(E.DET)]))+(sh==='bf'&&'res' in E.CP?`<p class="note">Résultat de l’exercice : ${am(E.CP.res)} € (${E.CP.res>=0?'bénéfice':'perte'}), repris dans les capitaux propres.</p>`:'')}
  if(sh==='tab')return `<div class="scroll"><table><tr><th>Op.</th><th>Comptes touchés</th><th>Productive</th><th>Total du bilan</th></tr>${d.ops.map((o,i)=>{const prod=o.e.some(([k])=>['CH','PR'].includes(ACC[k].cat));const da=r2(o.e.filter(([k])=>['AI','AC'].includes(ACC[k].cat)).reduce((s,[,v])=>s+v,0));return `<tr><td>${i+1}</td><td>${o.e.map(([k,v])=>`${ACC[k].n} ${((v>0)===debNat(k))?'+':'−'} (${v>0?'débit':'crédit'})`).join(' · ')}</td><td>${prod?'oui':'non'}</td><td>${da>0.004?'augmente':da<-0.004?'diminue':'ne change pas'}</td></tr>`}).join('')}</table></div>`;
  if(sh==='g'){const tot={};d.ops.forEach(o=>o.g&&Object.entries(o.g).forEach(([c,v])=>tot[c]=r2((tot[c]||0)+v)));
    return `<div class="scroll"><table><tr><th>Pièce</th><th>Grilles</th></tr>${d.ops.map((o,i)=>o.g?`<tr><td>${i+1}. ${o.l}</td><td>${Object.entries(o.g).map(([c,v])=>`[${c}] ${am(v)}`).join(' · ')}</td></tr>`:'').join('')}<tr class="wbt"><td><b>Total du mois</b></td><td>${Object.keys(tot).sort().map(c=>`[${c}] ${am(tot[c])}`).join(' · ')}</td></tr></table></div>`}
  if(sh==='jnl')return `<div class="scroll"><table><tr><th>Op.</th><th>Compte</th><th class="r">Débit</th><th class="r">Crédit</th></tr>${d.ops.map((o,i)=>o.e.slice().sort((a,b)=>b[1]-a[1]).map(([k,v],j)=>`<tr${j?'':' class="wsep"'}><td>${j?'':i+1}</td><td>${v<0?'&nbsp;&nbsp;&nbsp;à ':''}${accLabel(k)}</td><td class="r">${v>0?am(v):''}</td><td class="r">${v<0?am(-v):''}</td></tr>`).join('')).join('')}</table></div>`;
  if(sh==='T')return `<div class="wts">${m.keys.map(k=>{const b=m.bal[k],n=Math.max(m.T[k].d.length,m.T[k].c.length);let rows='';for(let i=0;i<n;i++)rows+=`<tr><td class="r">${m.T[k].d[i]!==undefined?am(m.T[k].d[i]):''}</td><td class="r">${m.T[k].c[i]!==undefined?am(m.T[k].c[i]):''}</td></tr>`;return `<div class="wt"><div class="wth">${accLabel(k)}</div><table class="wtt"><tr><th>Débit</th><th>Crédit</th></tr>${rows}<tr class="wbt"><td class="r">${am(b.td)}</td><td class="r">${am(b.tc)}</td></tr></table><div class="note">Solde ${b.sd?'débiteur '+am(b.sd):b.sc?'créditeur '+am(b.sc):'nul (compte soldé)'}</div></div>`}).join('')}</div>`;
  if(sh==='bal')return `<div class="scroll"><table><tr><th>Compte</th><th class="r">Total D</th><th class="r">Total C</th><th class="r">Solde D</th><th class="r">Solde C</th></tr>${m.keys.map(k=>`<tr><td>${accLabel(k)}</td>${['td','tc','sd','sc'].map(c=>`<td class="r">${m.bal[k][c]?am(m.bal[k][c]):''}</td>`).join('')}</tr>`).join('')}<tr class="wbt"><td><b>Totaux</b></td>${['td','tc','sd','sc'].map(c=>`<td class="r"><b>${am(sumA(m.keys.map(k=>m.bal[k][c])))}</b></td>`).join('')}</tr></table></div>`;
  if(sh==='cr'){const R=m.resultat;return twoCol('Charges',['E','F','I'].filter(s=>Object.keys(m.crE.CH[s]).length).map(s=>secT(CRS.CH[s],m.crE.CH[s])).join(''),'Produits',['E','F'].filter(s=>Object.keys(m.crE.PR[s]).length).map(s=>secT(CRS.PR[s],m.crE.PR[s])).join(''),m.totCH,m.totPR)+`<p><b>${R>=0?'Bénéfice':'Perte'} de l’exercice : ${am(Math.abs(R))} €</b> (produits ${am(m.totPR)} − charges ${am(m.totCH)}).</p>`}
  return '';
}
/* ---------- écrans ---------- */
const wbState=id=>S.wb[id]||(S.wb[id]={v:{},r:{}});
function wbPct(d){const sh=wbSheets(d),st=S.wb[d.id];if(!st)return 0;return Math.round(sh.reduce((s,[k])=>s+(st.r[k]||0),0)/sh.length)}
const chDoss=(c,ch)=>C[c].id==='compta'?DOSS.filter(d=>d.ch===ch):[];
/* liste des grilles d'un chapitre */
function renderAteliers(ds){
  $('zone').innerHTML=`<p class="note">Chaque dossier se remplit feuille par feuille, comme dans un tableur : Entrée ou les flèches pour descendre, Tab pour avancer. Ton travail est sauvegardé automatiquement.</p><div class="wgrid">${ds.map(d=>{const p=wbPct(d),sh=wbSheets(d);return `<button class="wcard" data-wbo="${d.id}"><b>${d.t}</b><span class="note">${d.src}</span><span class="wchips">${sh.map(([k,l])=>{const r=(S.wb[d.id]||{r:{}}).r[k];return `<i class="${r===100?'ok':r?'mid':''}" title="${l}${r!==undefined?' : '+r+' %':''}">${l}</i>`}).join('')}</span><span class="sbar" style="--cc:var(--c)"><i style="width:${p}%"></i></span></button>`}).join('')}</div>`;
}
/* un dossier ouvert */
function renderDossier(){
  const d=DOSS.find(x=>x.id===cur.wb.id);const sh=wbSheets(d);if(!sh.some(([k])=>k===cur.wb.sh))cur.wb.sh=sh[0][0];
  const st=wbState(d.id),V=st.v[cur.wb.sh]||{};
  $('sheet').innerHTML=`<div class="head"><div><h2>${d.t}</h2><div class="src">${C[cur.c].chapters[d.ch].title} · ${d.src}</div></div><button class="btn ghost" data-wbback="1">← Retour au chapitre</button></div>
  <details class="wintro" open><summary>Énoncé</summary><div class="txt">${d.intro}</div></details>
  <div class="modes wmodes" role="tablist">${sh.map(([k,l])=>{const r=st.r[k];return `<button class="mode" role="tab" aria-selected="${k===cur.wb.sh}" data-ws="${k}">${l}${r!==undefined?` <small>${r} %</small>`:''}</button>`}).join('')}</div>
  <div id="zone"><div id="wbz" class="wbz">${sheetHTML(d,cur.wb.sh,V)}</div><div class="row wbtn"><button class="btn" id="wbgo">Corriger la feuille</button><button class="btn ghost" id="wbsol">Voir la solution</button><button class="btn ghost" id="wbclr">Effacer la feuille</button></div><div id="wbfb" aria-live="polite"></div></div>`;
  if(!$('acclist'))document.body.insertAdjacentHTML('beforeend',`<datalist id="acclist">${Object.keys(ACC).map(k=>`<option value="${accLabel(k)}">`).join('')}</datalist>`);
  document.querySelector('.wrap').classList.add('solo');
}
function wbCollect(){const V={};document.querySelectorAll('#wbz [data-f]').forEach(i=>{if(i.value!=='')V[i.dataset.f]=i.value});document.querySelectorAll('#wbz .wl').forEach(l=>V[l.dataset.l+'#n']=String(l.children.length));return V}
let wbT=null;
function wbSave(){if(!cur.wb)return;const st=wbState(cur.wb.id),v=wbCollect();if(JSON.stringify(v)===JSON.stringify(st.v[cur.wb.sh]||{}))return;st.v[cur.wb.sh]=v;(st.t=st.t||{})[cur.wb.sh]=Date.now();save()}
function wbGrade(){
  const d=DOSS.find(x=>x.id===cur.wb.id);wbSave();const V=wbState(d.id).v[cur.wb.sh];
  const G=gradeSheet(d,cur.wb.sh,V);
  document.querySelectorAll('#wbz .g,#wbz .b').forEach(e=>e.classList.remove('g','b'));
  for(const f in G.marks){const el=document.querySelector(`#wbz [data-f="${f}"]`);if(el)el.classList.add(G.marks[f]);else document.querySelectorAll(`#wbz [data-f^="${f}."]`).forEach(x=>x.classList.add(G.marks[f]))}
  const pct=G.total?Math.round(100*G.good/G.total):0;const st=wbState(d.id);st.r[cur.wb.sh]=Math.max(st.r[cur.wb.sh]||0,G.ok?100:Math.min(pct,99));save();
  const sm=document.querySelector(`[data-ws="${cur.wb.sh}"]`);if(sm)sm.innerHTML=sm.textContent.replace(/\s*\d+ %$/,'')+` <small>${st.r[cur.wb.sh]} %</small>`;
  $('wbfb').innerHTML=`<div class="fb"><b class="${G.ok?'ok':'ko'}">${G.ok?'Feuille juste. Passe à la suivante.':`${G.good} case${G.good>1?'s':''} juste${G.good>1?'s':''} sur ${G.total} (${pct} %).`}</b>${G.msgs.length?`<ul class="jres">${G.msgs.slice(0,12).map(x=>`<li>${x}</li>`).join('')}${G.msgs.length>12?`<li>… et ${G.msgs.length-12} autres remarques.</li>`:''}</ul>`:''}<p class="note">Vert = juste, rouge = faux ou en trop. Corrige les cases rouges puis recorrige.</p></div>`;
}
/* événements propres aux ateliers, appelés depuis le gestionnaire général */
function wbClick(b){
  if(b.dataset.wbo){cur.wb={id:b.dataset.wbo,sh:null};render();window.scrollTo({top:0});return true}
  if(b.dataset.wbback){cur.wb=null;render();return true}
  if(b.dataset.ws){wbSave();cur.wb.sh=b.dataset.ws;render();return true}
  if(b.dataset.addrow){const l=document.querySelector(`#wbz .wl[data-l="${b.dataset.addrow}"]`);l.insertAdjacentHTML('beforeend',rowHTML(l.dataset.k,l.dataset.l+'.'+l.children.length,{}));l.lastElementChild.querySelector('input,select').focus();wbSave();return true}
  if(b.dataset.delrow){const row=b.closest('.wr'),l=row.parentElement;
    if(l.children.length<=1)row.querySelectorAll('input,select').forEach(x=>{x.value='';x.classList.remove('g','b')});
    else{row.remove();[...l.children].forEach((r,i)=>r.querySelectorAll('[data-f]').forEach(x=>{x.dataset.f=l.dataset.l+'.'+i+x.dataset.f.slice(x.dataset.f.indexOf('.',l.dataset.l.length+1))}))}
    wbSave();return true}
  if(b.id==='wbgo'){wbGrade();return true}
  if(b.id==='wbsol'){const d=DOSS.find(x=>x.id===cur.wb.id);$('wbfb').innerHTML=`<div class="fb"><b>Solution</b>${solutionHTML(d,cur.wb.sh)}</div>`;$('wbfb').scrollIntoView({block:'nearest'});return true}
  if(b.id==='wbclr'){if(b.dataset.sure){const st=wbState(cur.wb.id);st.v[cur.wb.sh]={};(st.t=st.t||{})[cur.wb.sh]=Date.now();save();render()}else{b.dataset.sure=1;b.textContent='Confirmer : tout effacer ?'}return true}
  return false;
}
document.addEventListener('input',ev=>{if(ev.target.closest&&ev.target.closest('#wbz')){clearTimeout(wbT);wbT=setTimeout(wbSave,400);ev.target.classList.remove('g','b')}});
document.addEventListener('change',ev=>{if(ev.target.closest&&ev.target.closest('#wbz'))wbSave()});
document.addEventListener('focusout',ev=>{const t=ev.target;if(t.classList&&t.classList.contains('wn')&&t.closest('#wbz')&&t.value.trim()){const x=parseNum(t.value);if(x!==null)t.value=fmt(x)}});
/* navigation façon tableur : Entrée / ↓ = case suivante de la même colonne, ↑ = précédente */
document.addEventListener('keydown',ev=>{
  const t=ev.target;if(!t.closest||!t.closest('#wbz')||t.tagName!=='INPUT')return;
  if(!['Enter','ArrowDown','ArrowUp'].includes(ev.key))return;
  if(t.classList.contains('wa')&&ev.key!=='Enter')return; /* laisse les flèches à la liste de comptes */
  /* Entrée sur la dernière ligne d'une liste : ajoute une ligne, comme un tableur */
  if(ev.key==='Enter'){const row=t.closest('.wr'),l=row&&row.parentElement;if(l&&l.classList.contains('wl')&&row===l.lastElementChild&&(t.value.trim()||[...row.querySelectorAll('input')].some(x=>x.value.trim()))){
    ev.preventDefault();const idx=[...row.querySelectorAll('input,select')].indexOf(t);l.insertAdjacentHTML('beforeend',rowHTML(l.dataset.k,l.dataset.l+'.'+l.children.length,{}));const nf=l.lastElementChild.querySelectorAll('input,select')[t.classList.contains('wn')&&l.dataset.k!=='n'?idx:0];(nf||l.lastElementChild.querySelector('input')).focus();wbSave();return}}
  const all=[...document.querySelectorAll('#wbz input')],i=all.indexOf(t),c=t.dataset.c;
  const up=ev.key==='ArrowUp';let n=null;
  if(up){for(let j=i-1;j>=0;j--)if(all[j].dataset.c===c){n=all[j];break}}
  else{for(let j=i+1;j<all.length;j++)if(all[j].dataset.c===c){n=all[j];break}if(!n&&ev.key==='Enter')n=all[i+1]}
  if(n){ev.preventDefault();n.focus();n.select&&n.select()}
});
