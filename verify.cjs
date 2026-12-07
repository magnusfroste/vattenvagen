/* verify.cjs – kontrollerar Vattenvägens faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['Det delas i små partiklar som sprids i hela vattnet', 'Det sjunker och ligger kvar på botten', 'Det flyter ovanpå som en olja'],
  ['Den sjunker och blir kvar på botten', 'Den löses upp som socker', 'Den försvinner helt'],
  ['Oljan samlar sig i droppar ovanpå vattnet', 'Oljan löses upp i vattnet', 'Oljan sjunker till botten'],
  ['Saltpartiklarna har spridit sig i hela vattnet', 'Saltet har sjunkit ännu djupare', 'Vattnet har dragit saltet till ytan'],
  ['Varmt vatten', 'Iskallt vatten', 'Vatten med olja i'],
  ['Rötterna tar upp det och det dras uppåt i stjälken', 'Löven suger vatten direkt ur luften', 'Vattnet hoppar mellan grenarna'],
  ['De blir röda, för färgen följer med vattnet upp', 'De blir blå', 'Ingenting händer med dem'],
  ['Mineraler och näring löses i vattnet och följer med upp', 'Vattnet värmer upp jorden', 'Vattnet gör rötterna tyngre'],
  ['Det avdunstar från bladen', 'Det stannar kvar i stjälken för alltid', 'Det blir socker i bladen'],
  ['Utan vatten tappar bladen spänsten och näringen slutar komma', 'Bladen har ätit upp sig själva', 'Rötterna fryser'],
  ['Vatten, med näring och syre löst i sig', 'Socker', 'Luft'],
  ['De renar blodet och bildar urin av vatten och avfall', 'De pumpar blodet runt kroppen', 'De fyller lungorna med luft'],
  ['Njurarna sparar vatten, så avfallet blir mer koncentrerat', 'Kroppen färgar urinen med socker', 'Njurarna slutar arbeta'],
  ['Den avdunstar från huden och kyler kroppen', 'Den värmer kroppen', 'Den stannar kvar och torkar aldrig'],
  ['Ungefär 60 procent', 'Ungefär 5 procent', 'Ungefär 95 procent']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    if (!FACIT[i]) { fel.push(`uppgift ${i + 1}: saknar facit`); return; }
    if (u.svar[u.ratt] !== FACIT[i][0]) fel.push(`uppgift ${i + 1}: rätt svar är inte facits första (${FACIT[i][0]})`);
    if (!u.svar.includes(FACIT[i][0])) fel.push(`uppgift ${i + 1}: facits svar finns inte bland korten`);
    const ratt = u.svar[u.ratt];
    const q = u.q.toLowerCase();
    if (q.includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/diffusion/i.test(text)) fel.push('att partiklarna sprids genom diffusion saknas');
if (!/olöst/.test(text)) fel.push('att sanden är olöst saknas');
if (!/olja och vatten stöter bort varandra|Olja löses inte i vatten/i.test(text)) fel.push('att olja inte löses i vatten saknas');
if (!/transpiration/i.test(text)) fel.push('transpirationen saknas');
if (!/avdunstar/.test(text)) fel.push('avdunstningen saknas');
if (!/njurarna/i.test(text) || !/urin/i.test(text)) fel.push('njurarna och urinen saknas');
if (!/60 procent/.test(text)) fel.push('att en vuxen kropp är ungefär 60 procent vatten saknas');
if (!/blodet är mest vatten|består mest av vatten/i.test(text)) fel.push('att blodet mest är vatten saknas');

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('KE.7-9.1.3')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
