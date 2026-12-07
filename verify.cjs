/* verify.cjs – kontrollerar Mekanismens faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['Motsols', 'Medsols', 'Det står stilla'],
  ['Medsols', 'Motsols', 'Det står stilla'],
  ['Motsols', 'Medsols', 'Det står stilla'],
  ['Nej, aldrig', 'Ja, om de är lika stora', 'Ja, om man snurrar fort'],
  ['Tre varv', 'Ett varv', 'Tio varv'],
  ['Medsols', 'Motsols', 'Det står stilla'],
  ['Motsols', 'Medsols', 'Det står stilla'],
  ['Framåt, medsols', 'Bakåt, motsols', 'Det står stilla'],
  ['Kedjan griper tag i tänderna och slirar inte', 'Kedjan är lättare att måla', 'Kedjan behövs för att styra'],
  ['långsammare men med större kraft', 'lika fort med samma kraft', 'snabbare men med mindre kraft'],
  ['Längst ut på spettet', 'Nära stenen', 'Precis vid stödet'],
  ['Din kraft verkar på en längre arm', 'Spettet blir tyngre då', 'Stenen blir lättare då'],
  ['Lika stor kraft', 'Halva kraften', 'Dubbelt så stor kraft'],
  ['Halva kraften', 'Lika stor kraft', 'Dubbelt så stor kraft'],
  ['Större kraft men lägre fart', 'Mindre kraft men högre fart', 'Samma kraft och samma fart']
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
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/olika håll/i.test(text)) fel.push('att kugghjul i ingrepp går åt olika håll saknas');
if (!/30 kuggar/i.test(text)) fel.push('kuggtalet 30 saknas');
if (!/tre varv/i.test(text)) fel.push('att det lilla hjulet snurrar tre varv saknas');
if (!/rak rem/i.test(text)) fel.push('den raka remmen saknas');
if (!/korsade remmen/i.test(text)) fel.push('att en korsad rem byter håll saknas');
if (!/griper tag i tänderna/i.test(text)) fel.push('att kedjan griper tag i tänder saknas');
if (!/längre arm/i.test(text)) fel.push('hävstångens längre arm saknas');
if (!/fast rulle/i.test(text)) fel.push('den fasta rullen saknas');
if (!/rörlig rulle/i.test(text)) fel.push('den rörliga rullen saknas');
if (!/halva kraften/i.test(text)) fel.push('att en rörlig rulle halverar kraften saknas');
if (!/lägre fart/i.test(text)) fel.push('att ett stort hjul ger lägre fart saknas');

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
const citat = 'Föremål som innehåller rörliga delar och hur de rörliga delarna är sammanfogade med hjälp av olika mekanismer för att överföra och förstärka krafter.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('TK.4-6.2.2')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
