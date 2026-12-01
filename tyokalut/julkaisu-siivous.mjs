// sinoetic.com – julkaisuversion siivous (SOS WT-164, 1.12.2026). Ajetaan ennen jokaista julkaisua.
//
// Lähde = haara sivusto-lahde (koko sivusto kommentteineen ja testityökaluineen). Kohde = uusi tyhjä kansio, jonka sisältö
// kopioidaan julkaisuhaaraan (gh-pages). Lähteeseen ei kirjoiteta mitään, eikä kohteesta poisteta mitään (tyhjä kansio vaaditaan).
//
// Mitä tehdään:
//  1. Julkaisusta jätetään pois tiedostot, joita sivu ei tarvitse: tyokalut/, .git, node_modules, .gitignore, *.md sekä
//     testiparametrien takana olevat vaihtoehtoversiot (EI_JULKAISTA alla).
//  2. Testityökalut ja kehitysjäänteet poistetaan kokonaan (TESTITYOKALUT alla, jokainen kohta tarkistetaan tarkasti: rivit ja määrät):
//     index.html: ?testi-tila, testipalkki, merkintä, toistohistoria, selaimeen tallentaminen ja testiajo (window.K3_TESTI).
//     sivu.html: testikoukku ?lento, kuvakaappaustilojen CSS ja sisäiset tunnisteet (v17, v13). (v13: vanha ?testi-koukku ja proto-pe poistettiin
//     lähteestä Näin se etenee -listan vanhan logiikan mukana ja proto-lisat laskurin automaattisen esittelyn mukana.)
//     alkunakyma-vanha.html: testinäppäin R ja käyttämättömän prototyyppinapin tyyli.
//     Animaation testikoukut (?k3loppu, ?k3t, ?k3d, ?f, #kohtaus3, window.__k3, dataset.valmis) jäävät: tarkistustyökalut käyttävät niitä.
//  3. Kaikista .html- ja .js-tiedostoista poistetaan HTML-, CSS- ja JS-kommentit:
//     - HTML: html-minifier-terser (removeComments), välilyöntejä ei tiivistetä (collapseWhitespace: false), ei automaattisia tageja.
//     - JS: terser { mangle: false, compress: false, kommentit pois }: muuttujia ei nimetä uudelleen eikä logiikkaa tiivistetä,
//       vain kommentit ja ylimääräiset välilyönnit lähtevät.
//     - CSS: oma pieni lukija, joka poistaa vain /* … */ -kommentit merkkijonojen ulkopuolelta (ei muuta CSS:ää).
//  4. Lopuksi tarkistukset: ei kommentteja, ei localStoragea, sessionStoragea eikä ?testi-tilaa, ja luettelo sisäisistä sanoista.
//  5. Kuvakansio kuvat/ (sivu.html:n kuvat erillisinä tiedostoina) kopioidaan sellaisenaan. Julkaisu pysähtyy, jos sivu.html viittaa
//     kuvaan, jota kansiossa ei ole, jos kansiossa on kuva, johon sivu ei viittaa, tai jos sivulle on jäänyt sisäisiä base64-kuvia.
//
// Käyttö:  cd tyokalut && npm install && node julkaisu-siivous.mjs <lähdekansio> <tyhjä kohdekansio>
//          (esim. node julkaisu-siivous.mjs .. ../../sinoetic-com-julkaisu)
// Riippuvuudet: html-minifier-terser 7.2.0 (MIT), terser 5.51.4 (BSD-2-Clause); kaikki alariippuvuudet MIT/BSD/0BSD.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { minify as htmlMinify } from 'html-minifier-terser';
import { minify as terserMinify } from 'terser';
import * as acorn from 'acorn';

const [, , LAHDE, KOHDE] = process.argv;
if (!LAHDE || !KOHDE) { console.error('Käyttö: node julkaisu-siivous.mjs <lähdekansio> <tyhjä kohdekansio>'); process.exit(2); }
if (fs.existsSync(KOHDE) && fs.readdirSync(KOHDE).length) { console.error(`Kohdekansio ${KOHDE} ei ole tyhjä: ei kirjoiteta päälle.`); process.exit(2); }

// ---------- 1. mitä ei julkaista ----------
const EI_JULKAISTA_KANSIOT = new Set(['tyokalut', '.git', 'node_modules']);
const EI_JULKAISTA = new Map([
  ['.git', 'git-tiedosto (worktree)'],
  ['.gitignore', 'työkalujen asetus'],
  ['video-60-29.mp4', 'vain testiparametrilla ?veto=29'],
  ['seuranta-60-29.json', 'vain testiparametrilla ?veto=29'],
  ['seuranta-60.json', 'vain testiparametrilla ?veto=49 (vanha 4,95 s:n vetäytyminen)'],
  ['seuranta-sukellus.json', 'vain testiparametrilla ?suk=14 (vanha 1,4 s:n sukellus)'],
  ['seuranta-sukellus-23.json', 'vain testiparametrilla ?suk=23'],
]);

// ---------- 2. testityökalut pois (index.html ja alkunakyma-vanha.html) ----------
// rivit(alku, loppu, n, seuraava): poistaa kokonaiset rivit ensimmäisestä rivistä, joka alkaa merkkijonolla alku (oltava yksikäsitteinen),
// ensimmäiseen sen jälkeiseen riviin, joka alkaa merkkijonolla loppu; rivejä pitää olla tasan n. seuraava = lisäksi poistettava seuraava rivi.
// pala(vanha, uusi): korvaa tekstin, jonka pitää esiintyä tasan kerran.
const TESTITYOKALUT = {
  'index.html': [
    ['rivit', '.ohje,.merkinta{', '.ohje button,.ohje a{', 15, null, 'CSS: testipalkki, merkintä ja toistohistoria'],
    ['rivit', '.ohje{left:auto;', '.ohje{left:auto;', 1, null, 'CSS: testipalkin paikka'],
    ['rivit', '.ohje .hajot{', '.ohje button[aria-pressed=', 3, null, 'CSS: valitsimet testipalkissa'],
    ['rivit', '/* v16: testityökalut', 'html:not(.testi) #ohje', 2, null, 'CSS: ?testi-kytkin'],
    ['rivit', '<div class="merkinta" id="merkinta">', '</div>', 7, null, 'HTML: merkintä, testipalkki ja toistohistoria'],
    ['rivit', '  // v16: testityökalut ja selaimeen tallentaminen', '  var TESTI = q.has("testi");', 2, null, 'JS: ?testi-kytkin'],
    ['pala', 'if (v == null && window.K3_VALITSIN) { try { v = localStorage.getItem("k3veto"); } catch (e) {} } ', '', 'JS: kestovalitsimen luku selaimesta (vetäytyminen)'],
    ['pala', 'if (v == null && window.K3_VALITSIN) { try { v = localStorage.getItem("k3suk"); } catch (e) {} } ', '', 'JS: kestovalitsimen luku selaimesta (sukellus)'],
    ['pala', '    $("merkinta").classList.toggle("nakyy", !leikattu && Ge.eiVideota(W, H));\n', '', 'JS: merkinnän näyttö (sovita)'],
    ['pala', '    $("merkinta").classList.remove("nakyy");\n', '', 'JS: merkinnän piilotus (huone)'],
    ['pala', '$("merkinta").classList.remove("nakyy"); nakyma.style.display = "none";', 'nakyma.style.display = "none";', 'JS: merkinnän piilotus (suoraanSivulle)'],
    ['rivit', '  // ---------- toistohistoria', '  $("tyhjenna").addEventListener', 24, null, 'JS: toistohistoria (localStorage) ja sen napit'],
    ['rivit', '  $("uudelleen").addEventListener', '  $("k3uudelleen").addEventListener', 2, null, 'JS: napit Toista alusta ja Toista siirtymä'],
    ['pala', 'TESTI_F || !!window.K3_TESTI || q3t', 'TESTI_F || q3t', 'JS: testiajon ehto (window.K3_TESTI)'],
    ['pala', ', HAJOAVAIN = "sinoetic-k3-hajo"', '', 'JS: hajoamistavan tallennusavain'],
    ['rivit', '    if (window.K3_TESTI && TH < 0) {', '    if (window.K3_TESTI && TH < 0) {', 1, null, 'JS: testiajon käynnistys'],
    ['rivit', '    if (TH >= 0 && window.K3_TESTI) (function', '    if (TH >= 0 && window.K3_TESTI) (function', 1, null, 'JS: testiajon mittari'],
    ['rivit', '    function testiTulos() {', '      el.textContent = rivit.join(', 19, '    }', 'JS: testiajon tulos ja TESTI-paneeli'],
    ['rivit', '            if (TF.norae) {', '              et.textContent = "body::after', 2, null, 'JS: testiajon tyyli (k3testicss)'],
    ['rivit', '      $("ohjeteksti").textContent', '      if (tilasto.rivi) tallennaToisto();', 3, null, 'JS: testipalkin näyttö ja toiston tallennus'],
    ['rivit', '      if (TH >= 0 && window.K3_TESTI) setTimeout(testiJatka', '      if (TH >= 0 && window.K3_TESTI) setTimeout(testiJatka', 1, null, 'JS: testiajon jatko'],
    ['rivit', '    (function () {                                              // v8: kestovalitsin', '    })();', 15, null, 'JS: kestovalitsin (localStorage)'],
    ['rivit', '    (function () {                                              // hajoamistavan valitsin', '    })();', 9, null, 'JS: hajoamistavan valitsin (localStorage)'],
  ],
  'alkunakyma-vanha.html': [
    ['pala', "  addEventListener('keydown',function(e){if(e.key==='r'||e.key==='R')arm();});\n", '', 'JS: testinäppäin R (välähdyksen ajastus alusta)'],
    ['rivit', '.proto{position:fixed;right:10px;bottom:10px;', '.proto{position:fixed;right:10px;bottom:10px;', 1, null, 'CSS: prototyyppinapin tyyli (nappia ei ole sivulla)'],
    ['rivit', '.proto{background:rgba(15,22,38,.86);color:#fff}', '.proto{background:rgba(15,22,38,.86);color:#fff}', 1, null, 'CSS: prototyyppinapin vaalea tyyli (nappia ei ole sivulla)'],
  ],
  'sivu.html': [
    ['rivit', '  if(/[?&]lento\\b/.test(location.search))window.__lento=', '  if(/[?&]lento\\b/.test(location.search))window.__lento=', 1, null, 'JS: testikoukku ?lento (window.__lento)'],
    ['rivit', 'html.kaappaus,html.kaappaus body,html.kaappaus .ens{', 'html.kt .en-rae{', 3, null, 'CSS: kuvakaappaustilat html.kaappaus ja html.kt (mikään ei lisää luokkia)'],
    ['pala', '<style id="v17">', '<style>', 'HTML: tyylilohkon tunniste v17 (ei viittauksia)'],
    ['pala', '<style id="v13">', '<style>', 'HTML: tyylilohkon tunniste v13 (ei viittauksia)'],
    ['pala', '<style id="v13-ensinakyma">', '<style>', 'HTML: tyylilohkon tunniste v13-ensinakyma (ei viittauksia)'],
  ],
};
// Näitä ei saa jäädä index.html:ään testityökalujen poiston jälkeen.
const EI_SAA_JAADA = ['localStorage', 'sessionStorage', 'K3_VALITSIN', 'q.has("testi")', 'html.testi', '"ohje', '"merkinta', '"toistot', '"hajot', 'tallennaToisto',
  'naytaToistot', 'lueToistot', 'testiJatka', 'testiTulos', 'window.K3_TESTI)', 'window.K3_TESTI &&', '!!window.K3_TESTI', 'k3testi', 'sinoetic-kohtaus3-toistot', 'sinoetic-k3-hajo'];

function poistaTestityokalut(nimi, s) {
  const tehty = [];
  for (const k of TESTITYOKALUT[nimi] || []) {
    if (k[0] === 'pala') {
      const [, vanha, uusi, selite] = k; const n = s.split(vanha).length - 1;
      if (n !== 1) throw new Error(`${nimi}: "${vanha.slice(0, 60)}" esiintyy ${n} kertaa (pitää olla 1)`);
      s = s.replace(vanha, () => uusi); tehty.push(`${selite} (1 kohta)`);
    } else {
      const [, alku, loppu, n, seuraava, selite] = k; const rivit = s.split('\n');
      const a = rivit.map((r, i) => r.startsWith(alku) ? i : -1).filter(i => i >= 0);
      if (a.length !== 1) throw new Error(`${nimi}: rivin alku "${alku.slice(0, 60)}" löytyi ${a.length} kertaa (pitää olla 1)`);
      let b = a[0]; while (b < rivit.length && !rivit[b].startsWith(loppu)) b++;
      if (b >= rivit.length) throw new Error(`${nimi}: loppuriviä "${loppu.slice(0, 60)}" ei löytynyt`);
      if (b - a[0] + 1 !== n) throw new Error(`${nimi}: "${alku.slice(0, 40)}" … "${loppu.slice(0, 40)}" on ${b - a[0] + 1} riviä (odotettu ${n})`);
      let m = n; if (seuraava !== null) { if (rivit[b + 1] !== seuraava) throw new Error(`${nimi}: rivin "${loppu.slice(0, 40)}" jälkeen ei ole "${seuraava}"`); m++; }
      rivit.splice(a[0], m); s = rivit.join('\n'); tehty.push(`${selite} (${m} riviä)`);
    }
  }
  const kielletyt = nimi === 'index.html' ? EI_SAA_JAADA : nimi === 'sivu.html' ? ['__peAlusta', '__lento', 'kaappaus', 'html.kt ', 'proto-', 'id="v17"', 'id="v13', 'localStorage', 'sessionStorage']
    : nimi === 'alkunakyma-vanha.html' ? ['.proto{', "e.key==='r'", 'localStorage', 'sessionStorage'] : [];
  const jaljella = kielletyt.filter(t => s.includes(t));
  if (jaljella.length) throw new Error(`${nimi}: testi- tai kehitysjäänteitä jäi: ${jaljella.join(', ')}`);
  return { s, tehty };
}

// ---------- 3. kommenttien poisto ----------
function poistaCssKommentit(css, laskuri) {
  let out = '', i = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === '"' || c === "'") {                                   // merkkijono sellaisenaan
      let j = i + 1; while (j < css.length && css[j] !== c) { if (css[j] === '\\') j++; if (css[j] === '\n') break; j++; }
      out += css.slice(i, j + 1); i = j + 1;
    } else if (c === '/' && css[i + 1] === '*') {
      const j = css.indexOf('*/', i + 2); if (j < 0) throw new Error('CSS-kommentti ei pääty');
      laskuri.css++; i = j + 2;
    } else { out += c; i++; }
  }
  return out.split('\n').filter(r => r.trim() !== '').join('\n');  // kommentista tyhjäksi jääneet rivit pois
}
function laskeJsKommentit(koodi, laskuri) {
  try { acorn.parse(koodi, { ecmaVersion: 'latest', allowReturnOutsideFunction: true, onComment: (block) => { block ? laskuri.jsBlock++ : laskuri.jsRivi++; } }); }
  catch (e) { throw new Error('JS ei jäsenny ennen siivousta: ' + e.message); }
}
const TERSER = { mangle: false, compress: false, ecma: 2020, format: { comments: false, ascii_only: false } };
async function siivoaJs(koodi, laskuri) {
  laskeJsKommentit(koodi, laskuri);
  const r = await terserMinify(koodi, TERSER); if (r.code === undefined) throw new Error('terser ei tuottanut koodia');
  return r.code;
}
function laskeHtmlKommentit(html) {                                // HTML-kommentit skriptien ja tyylien ulkopuolella
  return (html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '').match(/<!--/g) || []).length;
}
async function siivoaHtml(html, laskuri) {
  laskuri.html += laskeHtmlKommentit(html);
  return htmlMinify(html, {
    removeComments: true, collapseWhitespace: false, conservativeCollapse: false, caseSensitive: true, keepClosingSlash: true,
    includeAutoGeneratedTags: false, decodeEntities: false, removeAttributeQuotes: false, removeRedundantAttributes: false,
    removeScriptTypeAttributes: false, removeStyleLinkTypeAttributes: false, sortAttributes: false, sortClassName: false,
    minifyCSS: (css) => poistaCssKommentit(css, laskuri),
    minifyJS: async (js, inline) => {
      if (inline) { const t = js.trim(); return t.includes('/*') || t.includes('//') ? siivoaJs(t, laskuri) : js; }
      return siivoaJs(js, laskuri);
    },
  });
}

// ---------- 4. tarkistukset ----------
const SISAISET = [/Perämies/gi, /Peramies/gi, /Kapteeni/gi, /Sebu/g, /Claude/gi, /\bCode\b/g, /Higgsfield/gi, /\b(WT|KT)-\d+/g, /\bv(1[0-7]|[1-9])\b/g, /kaappaus/gi, /proto/gi, /testi/gi];
function sisaisetSanat(teksti) {
  const t = teksti.replace(/data:[a-z0-9.+\/-]+;base64,[A-Za-z0-9+\/=]+/gi, 'DATA');   // base64-data ei ole tekstiä
  const osumat = [];
  for (const re of SISAISET) for (const m of t.matchAll(re)) osumat.push({ sana: m[0], konteksti: t.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, ' ') });
  return osumat;
}

// ---------- ajo ----------
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const tiedostot = [];
(function kay(d, suht) {
  for (const n of fs.readdirSync(d)) {
    const f = path.join(d, n), s = suht ? suht + '/' + n : n, st = fs.statSync(f);
    if (st.isDirectory()) { if (!EI_JULKAISTA_KANSIOT.has(n)) kay(f, s); continue; }
    tiedostot.push(s);
  }
})(LAHDE, '');
tiedostot.sort();

const raportti = { poistettu: [], tiedostot: [], sanat: {}, testityokalut: {} };
for (const s of tiedostot) {
  const syy = EI_JULKAISTA.get(s) || (s.toLowerCase().endsWith('.md') ? 'muistiinpano (.md)' : null);
  if (syy) { raportti.poistettu.push({ tiedosto: s, koko: fs.statSync(path.join(LAHDE, s)).size, syy }); continue; }
  const lahde = fs.readFileSync(path.join(LAHDE, s)); let ulos = lahde; const laskuri = { html: 0, css: 0, jsBlock: 0, jsRivi: 0 };
  if (/\.(html|js)$/i.test(s)) {
    let teksti = lahde.toString('utf8');
    if (TESTITYOKALUT[s]) { const r = poistaTestityokalut(s, teksti); teksti = r.s; raportti.testityokalut[s] = r.tehty; }
    teksti = s.endsWith('.js') ? await siivoaJs(teksti, laskuri) : await siivoaHtml(teksti, laskuri);
    if (s.endsWith('.html') && laskeHtmlKommentit(teksti)) throw new Error(`${s}: HTML-kommentteja jäi`);
    ulos = Buffer.from(teksti, 'utf8');
    raportti.sanat[s] = sisaisetSanat(teksti);
  }
  const kohde = path.join(KOHDE, s); fs.mkdirSync(path.dirname(kohde), { recursive: true }); fs.writeFileSync(kohde, ulos);
  raportti.tiedostot.push({ tiedosto: s, ennen: lahde.length, jalkeen: ulos.length, sha256: sha(ulos), kommentit: laskuri });
}

// ---------- 5. kuvakansio ----------
{
  const sivu = fs.readFileSync(path.join(KOHDE, 'sivu.html'), 'utf8');
  const viitteet = new Set(sivu.match(/kuvat\/[A-Za-z0-9._-]+\.(?:webp|jpg|png|avif)/g) || []);
  const mukana = new Set(raportti.tiedostot.map(t => t.tiedosto).filter(t => t.startsWith('kuvat/')));
  const puuttuu = [...viitteet].filter(v => !mukana.has(v)), ylim = [...mukana].filter(m => !viitteet.has(m));
  if (puuttuu.length) throw new Error(`sivu.html viittaa kuviin, joita ei ole kansiossa kuvat/: ${puuttuu.join(', ')}`);
  if (ylim.length) throw new Error(`kansiossa kuvat/ on tiedostoja, joihin sivu.html ei viittaa: ${ylim.join(', ')}`);
  if (/data:image\/(?:webp|jpeg|png|avif);base64,/.test(sivu)) throw new Error('sivu.html: sivun sisäisiä base64-kuvia jäi');
  raportti.kuvat = { kpl: mukana.size, tavua: raportti.tiedostot.filter(t => t.tiedosto.startsWith('kuvat/')).reduce((a, t) => a + t.jalkeen, 0) };
}

// tuloste
const yht = (k) => raportti.tiedostot.reduce((a, t) => a + t[k], 0);
console.log(`Julkaistaan ${raportti.tiedostot.length} tiedostoa, ${yht('ennen')} -> ${yht('jalkeen')} tavua.`);
console.log(`Kuvakansio kuvat/: ${raportti.kuvat.kpl} tiedostoa, ${raportti.kuvat.tavua} tavua; kaikki sivu.html:n viittaukset löytyvät.`);
console.log('Ei julkaista:'); for (const p of raportti.poistettu) console.log(`  ${p.tiedosto} (${p.koko} t): ${p.syy}`);
console.log('Siivotut tiedostot (kommentit: HTML / CSS / JS-lohko / JS-rivi):');
for (const t of raportti.tiedostot.filter(t => /\.(html|js)$/.test(t.tiedosto))) {
  const k = t.kommentit; console.log(`  ${t.tiedosto}: ${t.ennen} -> ${t.jalkeen} t; kommentit ${k.html} / ${k.css} / ${k.jsBlock} / ${k.jsRivi}`);
}
for (const [f, l] of Object.entries(raportti.testityokalut)) { console.log(`Testityökalut pois, ${f}:`); for (const x of l) console.log('  ' + x); }
console.log('Sisäiset sanat jäljellä (base64-data pois laskuista):');
for (const [f, o] of Object.entries(raportti.sanat)) { if (o.length) { console.log(`  ${f}: ${o.length}`); for (const x of o) console.log(`    ${x.sana}: …${x.konteksti}…`); } }
fs.writeFileSync(path.join(path.dirname(path.resolve(KOHDE)), path.basename(KOHDE) + '-raportti.json'), JSON.stringify(raportti, null, 1));
