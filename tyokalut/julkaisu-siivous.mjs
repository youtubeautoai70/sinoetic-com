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
//  6. Etusivun tekstiosio hakuroboteille (index.html:n <main id="teksti">, SOS WT-165) generoidaan sivu.html:stä: ensinäkymän otsikko ja
//     tekstit, palvelut, Näin se etenee, yhteystiedot mailto- ja tel-linkkeinä, alatunniste ja Tietosuoja-linkki. Demojen tekstit
//     (laskuri, Sointi One, chat), lomake ja napit jäävät pois. Käsin ylläpidettävää kopiota ei ole: lähteen index.html:ssä paikka on tyhjä.
//     Julkaisu pysähtyy, jos paikka ei ole tyhjä, jos sivu.html:n rakenne on muuttunut niin, ettei jotain kohtaa löydy, tai jos valmiin
//     etusivun osion teksti ei täsmää valmiin sivu.html:n tekstiin (tarkistus lukee tekstin eri reittiä kuin generointi).
//     Samalla tarkistetaan, että JSON-LD:n sähköposti ja puhelin ovat samat kuin sivulla ja virallinen nimi (legalName) näkyy
//     alatunnisteessa, että og:image-osoitteen jakokuva (jakokuva.jpg, tehdään reseptillä tyokalut/jakokuva.css) on julkaisussa
//     og:image:width/height-rivien kokoisena, ja sitemap.xml saa lastmod-päivät
//     (lähteen viimeisin git-commit kullekin osoitteelle, joten sama commit tuottaa saman tiedoston).
//  7. Valitsin --ilman-introa (Kapteeni 3.12.2026, SOS WT-163: ensimmäinen julkaisu ilman introa): etusivuksi index.html julkaistaan itse
//     sivu (siivottu sivu.html), ei introa. Intro ja sen tiedostot jäävät pois julkaisusta, mutta lähteeseen niistä ei kosketa. Jokaisen
//     lähteen tiedoston pitää olla julkaistavien (IJ_JULKAISTAAN) tai intron (IJ_INTRO) listalla, muuten rakennus pysähtyy. Sivun päähän
//     lisätään lähteen index.html:stä sellaisenaan theme-color, canonical, icon, og:-rivit, twitter:card ja JSON-LD (jokaisen pitää löytyä
//     lähteestä tasan kerran), ja sivun robots- ja googlebot-rivit (noindex) poistetaan. Laitteen ruudun osoitteen varaosoite
//     "sivu.html" vaihdetaan julkaisussa muotoon "./" (tasan yksi kohta), jolloin ruutu lataa saman tiedoston osoitteissa /, /index.html
//     ja file://…/index.html. Erillistä sivu.html:ää ei julkaista. Tekstiosiota main#teksti ei generoida (sivulla on teksti itsessään).
//     Ilman valitsinta työkalu toimii täsmälleen kuten ennenkin.
//
// Käyttö:  cd tyokalut && npm install && node julkaisu-siivous.mjs [--ilman-introa] <lähdekansio> <tyhjä kohdekansio>
//          (esim. node julkaisu-siivous.mjs .. ../../sinoetic-com-julkaisu)
// Riippuvuudet: html-minifier-terser 7.2.0 (MIT), terser 5.51.4 (BSD-2-Clause); kaikki alariippuvuudet MIT/BSD/0BSD.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { minify as htmlMinify } from 'html-minifier-terser';
import { minify as terserMinify } from 'terser';
import * as acorn from 'acorn';

const ARGIT = process.argv.slice(2), ILMAN_INTROA = ARGIT.includes('--ilman-introa');
const [LAHDE, KOHDE, ...YLIM] = ARGIT.filter(a => a !== '--ilman-introa');
if (!LAHDE || !KOHDE || YLIM.length || ARGIT.some(a => a.startsWith('--') && a !== '--ilman-introa')) { console.error('Käyttö: node julkaisu-siivous.mjs [--ilman-introa] <lähdekansio> <tyhjä kohdekansio>'); process.exit(2); }
const SIVU = ILMAN_INTROA ? 'index.html' : 'sivu.html';            // sivun tiedosto valmiissa julkaisussa
if (fs.existsSync(KOHDE) && fs.readdirSync(KOHDE).length) { console.error(`Kohdekansio ${KOHDE} ei ole tyhjä: ei kirjoiteta päälle.`); process.exit(2); }
// Jos rakennus pysähtyy virheeseen (esim. tekstiosion täsmäystarkistus), kohdekansioon jää selvä merkki: keskeneräistä kansiota ei julkaista.
function keskeyta(e) {
  const viesti = String((e && e.stack) || e);
  try { if (fs.existsSync(KOHDE)) fs.writeFileSync(path.join(KOHDE, 'VIRHE-EI-JULKAISTA.txt'), `Rakennus pysähtyi virheeseen. Tätä kansiota ei saa julkaista.\n\n${viesti}\n`); } catch (x) {}
  console.error(viesti); process.exit(1);
}
process.on('uncaughtException', keskeyta); process.on('unhandledRejection', keskeyta);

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

// ---------- 6. tekstiosio hakuroboteille ----------
// Pieni HTML-jäsennin sivuston omalle, hyvin muodostetulle HTML:lle: puu { tag, attr, lapset, vanhempi } ja tekstisolmut { teksti }.
const TYHJAT = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
function jasenna(html) {
  const juuri = { tag: '#juuri', attr: {}, lapset: [], vanhempi: null }; let nyt = juuri, i = 0;
  while (i < html.length) {
    if (html.startsWith('<!--', i)) { const j = html.indexOf('-->', i); i = j < 0 ? html.length : j + 3; continue; }
    if (html[i] === '<' && /[a-zA-Z\/!]/.test(html[i + 1] || '')) {
      let j = i + 1, lainaus = null;                                 // tagin loppu: '>' lainausmerkkien ulkopuolella
      for (; j < html.length; j++) { const c = html[j]; if (lainaus) { if (c === lainaus) lainaus = null; } else if (c === '"' || c === "'") lainaus = c; else if (c === '>') break; }
      if (j >= html.length) throw new Error('jäsennys: tagi ei pääty');
      const sis = html.slice(i + 1, j); i = j + 1;
      if (sis[0] === '!') continue;                                  // doctype
      if (sis[0] === '/') { const nimi = sis.slice(1).trim().toLowerCase(); let n = nyt; while (n && n.tag !== nimi) n = n.vanhempi; if (n && n.vanhempi) nyt = n.vanhempi; continue; }
      const nimi = sis.match(/^[^\s\/]+/)[0].toLowerCase(), attr = {};
      for (const m of sis.slice(nimi.length).matchAll(/([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g)) attr[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
      const solmu = { tag: nimi, attr, lapset: [], vanhempi: nyt }; nyt.lapset.push(solmu);
      if (nimi === 'script' || nimi === 'style') { const loppu = html.toLowerCase().indexOf('</' + nimi, i); i = loppu < 0 ? html.length : html.indexOf('>', loppu) + 1; continue; }
      if (!TYHJAT.has(nimi) && !sis.trimEnd().endsWith('/')) nyt = solmu;
      continue;
    }
    let j = html.indexOf('<', i + 1); if (j < 0) j = html.length;
    nyt.lapset.push({ teksti: html.slice(i, j), vanhempi: nyt }); i = j;
  }
  return juuri;
}
const luokat = (n) => (n.attr && n.attr.class ? n.attr.class.split(/\s+/) : []);
function sopii(n, osa) {                                             // osa = tag, .luokka, #tunniste tai niiden yhdistelmä (esim. footer.s-ala)
  if (!n.tag) return false;
  const m = osa.match(/^([a-z0-9]*)((?:[.#][A-Za-z0-9_-]+)*)$/); if (!m) throw new Error('valitsin: ' + osa);
  if (m[1] && n.tag !== m[1]) return false;
  for (const x of m[2].match(/[.#][A-Za-z0-9_-]+/g) || []) { if (x[0] === '#' ? n.attr.id !== x.slice(1) : !luokat(n).includes(x.slice(1))) return false; }
  return true;
}
function etsi(juuri, valitsin) {                                     // jälkeläisvalitsin "a b c", tulos dokumenttijärjestyksessä
  let joukko = [juuri];
  for (const osa of valitsin.trim().split(/\s+/)) {
    const uusi = []; const kay = (n) => { for (const l of n.lapset || []) { if (sopii(l, osa)) uusi.push(l); kay(l); } };
    for (const n of joukko) kay(n); joukko = [...new Set(uusi)];
  }
  return joukko;
}
// Mitä osioon EI oteta: demot, lomake, napit ja koristenumerot sekä ruudunlukijalta piilotetut osat.
const EI_OSIOON = ['b-alue', 'b-esim', 'b-valinta', 'w-koot', 's-nappi', 'p-nro', 's-vieritys', 'a-iso'];
function ohitetaan(n) {
  if (!n.tag) return false;
  if (['svg', 'canvas', 'form', 'script', 'style'].includes(n.tag) || n.attr['aria-hidden'] === 'true') return true;
  if (luokat(n).some(l => EI_OSIOON.includes(l))) return true;
  if (n.tag === 'span' && n.vanhempi && luokat(n.vanhempi).includes('s-luku')) return true;                             // osion numero 01–03
  if (n.tag === 'b' && n.vanhempi && n.vanhempi.vanhempi && luokat(n.vanhempi.vanhempi).includes('y-askel')) return true; // askeleen numero
  return false;
}
function tekstit(n, ulos = []) {                                     // näkyvät tekstisolmut järjestyksessä
  if (n.teksti !== undefined) { const t = n.teksti.replace(/\s+/g, ' ').trim(); if (t) ulos.push(t); return ulos; }
  if (ohitetaan(n)) return ulos;
  for (const l of n.lapset) tekstit(l, ulos); return ulos;
}
const tx = (n) => tekstit(n).join(' ');
const OSION_ALUEET = ['#alku .s-hero-sis', '#palvelut', '#eteneminen', '#yhteys'];
// Generointi: valitsimilla poimittu, siisti HTML samassa järjestyksessä kuin sivulla.
function teeTekstiosio(sivuHtml) {
  const d = jasenna(sivuHtml);
  const yksi = (juuri, v) => { const l = etsi(juuri, v); if (l.length !== 1) throw new Error(`tekstiosio: sivu.html:ssä kohta "${v}" löytyi ${l.length} kertaa (pitää olla 1)`); return l[0]; };
  const monta = (juuri, v, n) => { const l = etsi(juuri, v); if (l.length < n) throw new Error(`tekstiosio: sivu.html:ssä kohtia "${v}" on ${l.length} (vähintään ${n})`); return l; };
  const p = (juuri, v) => `<p>${tx(yksi(juuri, v))}</p>`;
  const linkki = (a) => `<a href="${a.attr.href}">${tx(a)}</a>`;
  const hero = yksi(d, '#alku .s-hero-sis'), palv = yksi(d, '#palvelut'), eten = yksi(d, '#eteneminen'), yht = yksi(d, '#yhteys'), ala = yksi(yht, 'footer.s-ala');
  const r = ['<main id="teksti">', '<header>', p(hero, '.s-kicker'), `<h1>${tx(yksi(hero, 'h1.s-ots'))}</h1>`, p(hero, '.s-ingressi'),
    '<ul>' + monta(hero, '.s-takuu li', 1).map(li => `<li>${tx(li)}</li>`).join('') + '</ul>', '</header>',
    '<section id="palvelut">', p(palv, '.s-otsikko .s-luku'), `<h2>${tx(yksi(palv, '.s-otsikko h2.s-h2'))}</h2>`, p(palv, '.s-otsikko .s-sivu')];
  for (const a of monta(palv, 'article.b-ruutu', 1)) r.push(`<article id="${a.attr.id}">`, p(a, '.b-ots .b-tunnus'), `<h3>${tx(yksi(a, '.b-ots h3'))}</h3>`, p(a, '.b-ots p'), '</article>');
  r.push('</section>', '<section id="eteneminen">', p(eten, '.p-vasen .s-luku'), `<h2>${tx(yksi(eten, '.p-vasen h2.s-h2'))}</h2>`, p(eten, '.p-vasen .s-sivu'), p(eten, '.p-vasen .p-huom'),
    '<ol>' + monta(eten, '.p-lista li', 1).map(li => `<li><h3>${tx(yksi(li, 'h3'))}</h3><p>${tx(yksi(li, '.p-teksti p'))}</p></li>`).join('\n') + '</ol>', '</section>');
  const vas = yksi(yht, '.y-vasen'), suora = yksi(vas, '.y-suora');
  r.push('<section id="yhteys">', p(vas, '.s-luku'), `<h2>${tx(yksi(vas, 'h2.s-h2'))}</h2>`, p(vas, '.s-sivu'),
    '<ol>' + monta(vas, '.y-askel li', 1).map(li => `<li>${tx(li)}</li>`).join('') + '</ol>', p(suora, 'p'),
    '<p>' + monta(suora, 'a', 2).map(linkki).join(' ') + '</p>', '</section>',
    '<footer>', `<p>${tx(yksi(ala, '.a-brandi a'))}</p>`, p(ala, '.a-brandi p'));
  for (const ryhma of monta(ala, '.a-linkit div', 1)) r.push(`<p>${tx(yksi(ryhma, 'b'))}</p>`, '<ul>' + monta(ryhma, 'a', 1).map(a => `<li>${linkki(a)}</li>`).join('') + '</ul>');
  const alarivi = yksi(ala, '.a-ala'); r.push(`<p>${tekstit(alarivi.lapset.find(l => l.tag === 'span')).join(' ')}</p>`, `<p>${linkki(yksi(alarivi, 'a'))}</p>`, '</footer>', '</main>');
  for (const a of etsi(jasenna(r.join('\n')), 'a')) {                // linkit: vain mailto, tel, tietosuoja.html ja osion omat ankkurit
    const h = a.attr.href || '';
    if (!/^(mailto:|tel:|tietosuoja\.html$)/.test(h) && !(h[0] === '#' && r.some(x => x.includes(`id="${h.slice(1)}"`)))) throw new Error(`tekstiosio: linkki ${h} ei johda mihinkään osiossa`);
  }
  return r.join('\n');
}
const TEKSTIN_PAIKKA = '<main id="teksti"></main>';
function lisaaTekstiosio(indexHtml, sivuHtml) {
  const n = indexHtml.split(TEKSTIN_PAIKKA).length - 1;
  if (n !== 1) throw new Error(`index.html: tyhjä paikka ${TEKSTIN_PAIKKA} löytyi ${n} kertaa (pitää olla 1). Tekstiosiota ei kirjoiteta käsin: se generoidaan sivu.html:stä.`);
  return indexHtml.replace(TEKSTIN_PAIKKA, () => teeTekstiosio(sivuHtml));
}
// Täsmäystarkistus valmiista tiedostoista: etusivun osion teksti = sivu.html:n alueiden näkyvä teksti (poislukien EI_OSIOON), sama järjestys.
function tarkistaTekstiosio(indexHtml, sivuHtml) {
  const osio = etsi(jasenna(indexHtml), 'main#teksti'); if (osio.length !== 1) throw new Error(`valmis index.html: main#teksti löytyi ${osio.length} kertaa`);
  const d = jasenna(sivuHtml), alueet = OSION_ALUEET.map(v => { const l = etsi(d, v); if (l.length !== 1) throw new Error(`valmis sivu.html: alue ${v} löytyi ${l.length} kertaa`); return l[0]; });
  const a = tx(osio[0]), b = alueet.map(tx).join(' ');
  if (a !== b) {
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    throw new Error(`Etusivun tekstiosio ei täsmää sivu.html:n tekstiin (merkistä ${i} alkaen).\n  etusivu:   …${a.slice(Math.max(0, i - 40), i + 80)}…\n  sivu.html: …${b.slice(Math.max(0, i - 40), i + 80)}…`);
  }
  if (!a.length) throw new Error('Etusivun tekstiosio on tyhjä');
  const h1 = etsi(osio[0], 'h1'); if (h1.length !== 1) throw new Error(`Etusivun tekstiosiossa on ${h1.length} h1-otsikkoa (pitää olla 1)`);
  return { merkkeja: a.length, h1: tx(h1[0]) };
}
// JSON-LD: sähköposti ja puhelin samat kuin sivu.html:n yhteystiedoissa.
function tarkistaJsonLd(indexHtml, sivuHtml) {
  const m = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); if (!m) throw new Error('index.html: JSON-LD-lohko puuttuu');
  const g = JSON.parse(m[1])['@graph'] || [], org = g.find(x => x['@type'] === 'Organization'), ws = g.find(x => x['@type'] === 'WebSite');
  if (!org || !ws) throw new Error('index.html: JSON-LD:stä puuttuu WebSite tai Organization');
  const suora = etsi(jasenna(sivuHtml), '#yhteys .y-suora a'), posti = suora.find(a => a.attr.href.startsWith('mailto:')), puh = suora.find(a => a.attr.href.startsWith('tel:'));
  if (!posti || !puh) throw new Error('sivu.html: yhteystietojen mailto- tai tel-linkki puuttuu');
  if (org.email !== posti.attr.href.slice(7) || org.email !== tx(posti)) throw new Error(`JSON-LD:n sähköposti ${org.email} ei ole sama kuin sivulla (${tx(posti)})`);
  if (org.telephone !== tx(puh) || org.telephone.replace(/\s/g, '') !== puh.attr.href.slice(4)) throw new Error(`JSON-LD:n puhelin ${org.telephone} ei ole sama kuin sivulla (${tx(puh)})`);
  // legalName (Sinoetic Oy, Kapteeni 2.12.2026) pitää näkyä myös sivun alatunnisteessa; vatID, address ja logo eivät kuulu mukaan.
  if (!org.legalName) throw new Error('JSON-LD: Organization-kohdasta puuttuu legalName');
  const alarivi = etsi(jasenna(sivuHtml), '.a-ala')[0]; if (!alarivi || !tx(alarivi).includes(org.legalName)) throw new Error(`JSON-LD:n legalName ${org.legalName} ei näy sivun alatunnisteessa (${alarivi ? tx(alarivi) : 'ei .a-ala'})`);
  const kielletyt = ['logo', 'vatID', 'taxID', 'address'].filter(k => k in org); if (kielletyt.length) throw new Error(`JSON-LD: kentät ${kielletyt.join(', ')} eivät kuulu mukaan (Kapteeni 2.12.2026)`);
  return { WebSite: ws.name + ' ' + ws.url, Organization: `${org.name} (${org.legalName}), ${org.email}, ${org.telephone}` };
}
// Jakokuva (Open Graph, Kapteeni 2.12.2026): og:image-osoitteen tiedosto on julkaisussa, ja sen mitat ovat samat kuin og:image:width/height.
function tarkistaJakokuva(indexHtml) {
  const meta = (p) => { const m = indexHtml.match(new RegExp(`<meta property="${p}" content="([^"]*)">`)); return m ? m[1] : null; };
  const osoite = meta('og:image'); if (!osoite) return 'ei og:image-riviä';
  const m = osoite.match(/^https:\/\/sinoetic\.com\/([A-Za-z0-9._-]+\.jpg)$/); if (!m) throw new Error(`og:image ${osoite}: odotettu https://sinoetic.com/<nimi>.jpg`);
  const tiedosto = path.join(KOHDE, m[1]); if (!fs.existsSync(tiedosto)) throw new Error(`og:image ${osoite}: tiedosto ${m[1]} puuttuu julkaisusta`);
  const d = fs.readFileSync(tiedosto); let i = 2, koko = null;
  while (i < d.length && d[i] === 0xFF) { const mk = d[i + 1], n = d.readUInt16BE(i + 2); if (mk >= 0xC0 && mk <= 0xC2) { koko = [d.readUInt16BE(i + 7), d.readUInt16BE(i + 5)]; break; } i += 2 + n; }
  if (!koko || String(koko[0]) !== meta('og:image:width') || String(koko[1]) !== meta('og:image:height')) throw new Error(`og:image ${m[1]}: mitat ${koko} eivät täsmää og:image:width/height-riveihin`);
  return `${m[1]} ${koko.join('x')}, ${d.length} tavua`;
}
// sitemap.xml: lastmod = lähteen viimeisin git-commit osoitteen tiedostoille (etusivu: kaikki paitsi tietosuoja.html ja työkalut).
function lisaaLastmod(xml) {
  const paiva = (...polut) => {
    let p; try { p = execFileSync('git', ['-C', LAHDE, 'log', '-1', '--format=%cs', '--', ...polut], { encoding: 'utf8' }).trim(); } catch (e) { p = ''; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p)) throw new Error(`sitemap: lastmod-päivää ei saatu gitistä (${polut.join(' ')}). Lähteen pitää olla git-työpuu.`);
    return p;
  };
  const POLUT = { 'https://sinoetic.com/': ['.', ':(exclude)tietosuoja.html', ':(exclude)tyokalut', ':(exclude)docs', ':(exclude)sitemap.xml', ':(exclude)robots.txt'], 'https://sinoetic.com/tietosuoja.html': ['tietosuoja.html'] };
  let n = 0;
  const ulos = xml.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, (_, loc) => { if (!POLUT[loc]) throw new Error(`sitemap: tuntematon osoite ${loc}`); n++; return `<url><loc>${loc}</loc><lastmod>${paiva(...POLUT[loc])}</lastmod></url>`; });
  if (n !== Object.keys(POLUT).length) throw new Error(`sitemap: osoitteita ${n}, odotettu ${Object.keys(POLUT).length}`);
  return ulos;
}

// ---------- 7. tila ilman introa (--ilman-introa) ----------
// Julkaistavat: sivu (sivu.html -> index.html), tietosuojaseloste ja sen fontti, jakokuva, verkkotunnus- ja hakukonetiedostot sekä kuvat/.
// Sivun fontti on sivu.html:n sisällä (base64); schibsted-grotesk.woff2 on tietosuoja.html:n fontti. Lista tarkistettu verkkopyynnöistä
// 3.12.2026: sivu lataa vain itsensä ja kuvat/-kansion kuvia, tietosuojaseloste vain itsensä ja fontin; kaikki muu on intron.
const IJ_JULKAISTAAN = ['sivu.html', 'tietosuoja.html', 'schibsted-grotesk.woff2', 'jakokuva.jpg', 'CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml'];
const IJ_JULKAISTAAN_KANSIOT = ['kuvat/'];
// Intro ja sen tiedostot (jäävät lähteeseen ennalleen). Lisäksi yllä EI_JULKAISTA-listan intron testivaihtoehdot.
const IJ_INTRO = new Map([
  ['index.html', 'intro (etusivuksi julkaistaan sivu.html nimellä index.html)'],
  ['alkunakyma-vanha.html', 'intro: vanha alkunäkymä'],
  ['geometria.js', 'intro: animaation geometria'],
  ['purku.js', 'intro: animaation purku'],
  ['laite-o.avif', 'intro: laitteen kuva'],
  ['laite-v.avif', 'intro: laitteen kuva'],
  ['pito.mp4', 'intro: video'],
  ['revontulet-60.mp4', 'intro: video'],
  ['sukellus.mp4', 'intro: video'],
  ['sukellus-a.webp', 'intro: sukelluksen kuva'],
  ['sukellus-b.webp', 'intro: sukelluksen kuva'],
  ['tausta-4k.avif', 'intro: taustakuva'],
  ['tausta-4k.json', 'intro: taustakuvan tiedot'],
  ['tausta-apu.png', 'intro: taustan apukuva'],
  ['video-60.mp4', 'intro: video'],
  ['video-60-29t.mp4', 'intro: video'],
  ['seuranta-60-29t.json', 'intro: seurantadata'],
  ['seuranta-sukellus-17.json', 'intro: seurantadata'],
]);
const IJ_INTRO_KANSIOT = [['k3/', 'intro: kohtauksen 3 kuvat ja palat']];
function ijLuokka(s) {                                               // null = julkaistaan, muuten syy; luokittelematon pysäyttää
  if (IJ_JULKAISTAAN.includes(s) || IJ_JULKAISTAAN_KANSIOT.some(k => s.startsWith(k))) return null;
  const syy = IJ_INTRO.get(s) || (IJ_INTRO_KANSIOT.find(([k]) => s.startsWith(k)) || [])[1];
  if (syy) return syy;
  throw new Error(`ilman introa: lähteen tiedosto ${s} ei ole julkaistavien (IJ_JULKAISTAAN) eikä intron (IJ_INTRO) listalla. Luokittele se ennen julkaisua.`);
}
// Lähteen index.html:stä sivun päähän sellaisenaan kopioitavat kohdat; jokaisen pitää löytyä lähteestä tasan kerran ja sen päästä.
const IJ_OG = ['og:type', 'og:site_name', 'og:locale', 'og:url', 'og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt'];
const IJ_INTRON_PAASTA = [
  ['theme-color', /<meta name="theme-color"[^>]*>/g],
  ['canonical', /<link rel="canonical"[^>]*>/g],
  ['icon', /<link rel="icon"[^>]*>/g],
  ...IJ_OG.map(p => [p, new RegExp(`<meta property="${p}"[^>]*>`, 'g')]),
  ['twitter:card', /<meta name="twitter:card"[^>]*>/g],
  ['JSON-LD', /<script type="application\/ld\+json">[\s\S]*?<\/script>/g],
];
// Sivun omasta päästä säilyvät (tarkistetaan valmiista index.html:stä sellaisenaan, kukin tasan kerran).
const IJ_SIVUN_PAASTA = [
  ['title', /<title>[^<]*<\/title>/g],
  ['description', /<meta name="description"[^>]*>/g],
  ['viewport', /<meta name="viewport"[^>]*>/g],
  ['format-detection', /<meta name="format-detection"[^>]*>/g],
  ['ruutu-skripti', /<script>if\(\/\[\?&\]ruutu=\/\.test\(location\.search\)\)document\.documentElement\.className="ruutu";<\/script>/g],
];
const IJ_POISTETTAVAT = [['robots', /<meta name="robots"[^>]*>/g], ['googlebot', /<meta name="googlebot"[^>]*>/g]];
const IJ_RUUDUN_OSOITE = ['||"sivu.html")+"?ruutu=eteneminen"', '||"./")+"?ruutu=eteneminen"'];
const IJ_KIELLETYT = ['__peAlusta', '__lento', 'kaappaus', 'html.kt ', 'proto-', 'id="v17"', 'id="v13', 'localStorage', 'sessionStorage', '?testi', 'sivu.html'];
const paaOsa = (html, mika) => {
  const i = html.indexOf('</head>'); if (i < 0 || html.indexOf('</head>', i + 1) >= 0) throw new Error(`ilman introa: ${mika}: </head> pitää löytyä tasan kerran`);
  return html.slice(0, i);
};
function tasanYksi(teksti, re, mika, nimi) {
  const l = teksti.match(re) || []; if (l.length !== 1) throw new Error(`ilman introa: ${mika}: ${nimi} löytyi ${l.length} kertaa (pitää olla 1)`);
  return l[0];
}
// sivu = sivu.html testityökalujen poiston jälkeen, intro = lähteen index.html sellaisenaan.
function teeEtusivuIlmanIntroa(sivu, intro) {
  const tehty = [], introPaa = paaOsa(intro, 'lähteen index.html');
  const og = (intro.match(/<meta property="og:/g) || []).length;
  if (og !== IJ_OG.length) throw new Error(`ilman introa: lähteen index.html:ssä on ${og} og:-riviä (odotettu ${IJ_OG.length})`);
  const lisattavat = IJ_INTRON_PAASTA.map(([nimi, re]) => {
    const r = tasanYksi(intro, re, 'lähteen index.html', nimi);
    if (!introPaa.includes(r)) throw new Error(`ilman introa: lähteen index.html: ${nimi} ei ole päässä (<head>)`);
    if ((sivu.match(re) || []).length) throw new Error(`ilman introa: sivu.html:ssä on jo oma ${nimi}`);
    return r;
  });
  for (const [nimi, re] of IJ_POISTETTAVAT) { const r = tasanYksi(paaOsa(sivu, 'sivu.html'), re, 'sivu.html', `<meta name="${nimi}">`); sivu = sivu.replace(r, () => ''); tehty.push(`sivu.html: poistettu ${r}`); }
  if (/noindex/i.test(sivu)) throw new Error('ilman introa: sivu.html:ään jäi sana noindex robots- ja googlebot-rivien poiston jälkeen');
  const n = sivu.split(IJ_RUUDUN_OSOITE[0]).length - 1;
  if (n !== 1) throw new Error(`ilman introa: sivu.html: laitteen ruudun osoite ${IJ_RUUDUN_OSOITE[0]} löytyi ${n} kertaa (pitää olla 1)`);
  sivu = sivu.replace(IJ_RUUDUN_OSOITE[0], () => IJ_RUUDUN_OSOITE[1]); tehty.push(`sivu.html: laitteen ruudun varaosoite ${IJ_RUUDUN_OSOITE[0]} -> ${IJ_RUUDUN_OSOITE[1]} (1 kohta)`);
  if (sivu.split('</title>').length - 1 !== 1) throw new Error('ilman introa: sivu.html: </title> pitää löytyä tasan kerran');
  sivu = sivu.replace('</title>', () => '</title>\n' + lisattavat.join('\n') + '\n');
  tehty.push(`lähteen index.html:stä sellaisenaan ${lisattavat.length} kohtaa </title>-rivin perään: ${IJ_INTRON_PAASTA.map(x => x[0]).join(', ')}`);
  return { s: sivu, tehty };
}
// Paikalliset tiedostoviittaukset (lainausmerkeissä tai url(...)-sulkeissa), base64-data pois laskuista.
function paikallisetViitteet(teksti) {
  const t = teksti.replace(/data:[a-z0-9.+\/-]+;base64,[A-Za-z0-9+\/=]+/gi, 'DATA');
  const re = /["'(]((?:\.\/)?[A-Za-z0-9._\/-]*?[A-Za-z0-9_-]\.(?:html|js|css|json|mp4|webm|webp|avif|jpg|jpeg|png|svg|woff2?|ico|txt|xml))(?:[?#][^"')]*)?["')]/g;
  return [...new Set([...t.matchAll(re)].map(m => m[1].replace(/^\.\//, '')))].sort();
}
// Valmiin julkaisun tarkistus: idx = valmis index.html, intro = lähteen index.html, sivu = lähteen sivu.html.
function tarkistaIlmanIntroa(idx, intro, sivu, julkaistut) {
  const paa = paaOsa(idx, 'valmis index.html');
  if (/noindex/i.test(idx)) throw new Error('valmis index.html: sana noindex esiintyy');
  for (const [nimi, re] of IJ_POISTETTAVAT) if ((idx.match(re) || []).length) throw new Error(`valmis index.html: <meta name="${nimi}"> jäi`);
  const kielletyt = IJ_KIELLETYT.filter(t => idx.includes(t)); if (kielletyt.length) throw new Error(`valmis index.html: kiellettyjä merkkijonoja: ${kielletyt.join(', ')}`);
  const og = (idx.match(/<meta property="og:/g) || []).length; if (og !== IJ_OG.length) throw new Error(`valmis index.html: og:-rivejä ${og} (odotettu ${IJ_OG.length})`);
  const rivit = [];
  for (const [nimi, re] of IJ_INTRON_PAASTA) {                       // lähteen index.html:n kohdat tavulleen sellaisenaan
    const r = tasanYksi(intro, re, 'lähteen index.html', nimi), n = idx.split(r).length - 1;
    if (n !== 1 || !paa.includes(r)) throw new Error(`valmis index.html: ${nimi} (lähteen index.html, sellaisenaan) löytyi ${n} kertaa${paa.includes(r) ? '' : ', ei päässä'} (pitää olla 1, päässä)`);
    rivit.push(nimi);
  }
  for (const [nimi, re] of IJ_SIVUN_PAASTA) {                        // sivun omat kohdat: siivous tiivistää viewport-rivin välilyönnit kuten ennenkin
    tasanYksi(sivu, re, 'sivu.html', nimi); tasanYksi(idx, re, 'valmis index.html', nimi); tasanYksi(paa, re, 'valmiin index.html:n pää', nimi);
    rivit.push(nimi);
  }
  const n = idx.split(IJ_RUUDUN_OSOITE[1]).length - 1; if (n !== 1) throw new Error(`valmis index.html: laitteen ruudun osoite ${IJ_RUUDUN_OSOITE[1]} löytyi ${n} kertaa (pitää olla 1)`);
  if (idx.includes('<main id="teksti"')) throw new Error('valmis index.html: main#teksti ei kuulu tilaan ilman introa');
  if (julkaistut.includes('sivu.html')) throw new Error('ilman introa: erillinen sivu.html päätyi julkaisuun');
  const ts = fs.readFileSync(path.join(KOHDE, 'tietosuoja.html'), 'utf8');
  if (!ts.includes('href="./"')) throw new Error('valmis tietosuoja.html: etusivun linkki href="./" puuttuu');
  const viitteet = {};
  for (const [f, t] of [['index.html', idx], ['tietosuoja.html', ts]]) {
    viitteet[f] = paikallisetViitteet(t); const puuttuu = viitteet[f].filter(v => !julkaistut.includes(v));
    if (puuttuu.length) throw new Error(`valmis ${f} viittaa tiedostoihin, joita ei julkaista: ${puuttuu.join(', ')}`);
  }
  return { paanKohdat: rivit, paa: paa.replace(/(<style[^>]*>)[\s\S]*?(<\/style>)/g, '$1…$2'), viitteet: Object.fromEntries(Object.entries(viitteet).map(([f, l]) => [f, l.filter(v => !v.startsWith('kuvat/')).concat(l.some(v => v.startsWith('kuvat/')) ? [`kuvat/ (${l.filter(v => v.startsWith('kuvat/')).length})`] : [])])) };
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
if (ILMAN_INTROA) {
  raportti.tila = 'ilman introa (--ilman-introa)';
  const puuttuu = IJ_JULKAISTAAN.filter(f => !tiedostot.includes(f)).concat(IJ_JULKAISTAAN_KANSIOT.filter(k => !tiedostot.some(t => t.startsWith(k))));
  if (puuttuu.length) throw new Error(`ilman introa: lähteestä puuttuu julkaistavia: ${puuttuu.join(', ')}`);
}
for (const s of tiedostot) {
  let syy = EI_JULKAISTA.get(s) || (s.toLowerCase().endsWith('.md') ? 'muistiinpano (.md)' : null);
  if (ILMAN_INTROA) syy = syy ? (/^(video|seuranta)/.test(s) ? 'intro: ' + syy : syy) : ijLuokka(s);
  if (syy) { raportti.poistettu.push({ tiedosto: s, koko: fs.statSync(path.join(LAHDE, s)).size, syy }); continue; }
  const nimi = ILMAN_INTROA && s === 'sivu.html' ? 'index.html' : s;   // tiedoston nimi julkaisussa
  const lahde = fs.readFileSync(path.join(LAHDE, s)); let ulos = lahde; const laskuri = { html: 0, css: 0, jsBlock: 0, jsRivi: 0 };
  if (/\.(html|js)$/i.test(s)) {
    let teksti = lahde.toString('utf8');
    if (TESTITYOKALUT[s]) { const r = poistaTestityokalut(s, teksti); teksti = r.s; raportti.testityokalut[s] = r.tehty; }
    if (s === 'index.html') teksti = lisaaTekstiosio(teksti, fs.readFileSync(path.join(LAHDE, 'sivu.html'), 'utf8'));
    if (nimi !== s) { const r = teeEtusivuIlmanIntroa(teksti, fs.readFileSync(path.join(LAHDE, 'index.html'), 'utf8')); teksti = r.s; raportti.etusivu = { lahde: s, muutokset: r.tehty }; }
    teksti = s.endsWith('.js') ? await siivoaJs(teksti, laskuri) : await siivoaHtml(teksti, laskuri);
    if (s.endsWith('.html') && laskeHtmlKommentit(teksti)) throw new Error(`${nimi}: HTML-kommentteja jäi`);
    ulos = Buffer.from(teksti, 'utf8');
    raportti.sanat[nimi] = sisaisetSanat(teksti);
  } else if (s === 'sitemap.xml') ulos = Buffer.from(lisaaLastmod(lahde.toString('utf8')), 'utf8');
  const kohde = path.join(KOHDE, nimi); fs.mkdirSync(path.dirname(kohde), { recursive: true }); fs.writeFileSync(kohde, ulos);
  raportti.tiedostot.push({ tiedosto: nimi, ...(nimi !== s ? { lahde: s } : {}), ennen: lahde.length, jalkeen: ulos.length, sha256: sha(ulos), kommentit: laskuri });
}

// ---------- 5. kuvakansio ----------
{
  const sivu = fs.readFileSync(path.join(KOHDE, SIVU), 'utf8');
  const viitteet = new Set(sivu.match(/kuvat\/[A-Za-z0-9._-]+\.(?:webp|jpg|png|avif)/g) || []);
  const mukana = new Set(raportti.tiedostot.map(t => t.tiedosto).filter(t => t.startsWith('kuvat/')));
  const puuttuu = [...viitteet].filter(v => !mukana.has(v)), ylim = [...mukana].filter(m => !viitteet.has(m));
  if (puuttuu.length) throw new Error(`${SIVU} viittaa kuviin, joita ei ole kansiossa kuvat/: ${puuttuu.join(', ')}`);
  if (ylim.length) throw new Error(`kansiossa kuvat/ on tiedostoja, joihin ${SIVU} ei viittaa: ${ylim.join(', ')}`);
  if (/data:image\/(?:webp|jpeg|png|avif);base64,/.test(sivu)) throw new Error(`${SIVU}: sivun sisäisiä base64-kuvia jäi`);
  raportti.kuvat = { kpl: mukana.size, tavua: raportti.tiedostot.filter(t => t.tiedosto.startsWith('kuvat/')).reduce((a, t) => a + t.jalkeen, 0) };
}

// ---------- 6. tekstiosio, JSON-LD ja sitemap valmiista tiedostoista ----------
{
  const idx = fs.readFileSync(path.join(KOHDE, 'index.html'), 'utf8');
  if (ILMAN_INTROA) {                                                 // sivu on itse etusivu: tekstiosiota ei ole, JSON-LD verrataan sivun omiin yhteystietoihin
    raportti.etusivu.tarkistus = tarkistaIlmanIntroa(idx, fs.readFileSync(path.join(LAHDE, 'index.html'), 'utf8'), fs.readFileSync(path.join(LAHDE, 'sivu.html'), 'utf8'), raportti.tiedostot.map(t => t.tiedosto));
    raportti.jsonld = tarkistaJsonLd(idx, idx); raportti.jakokuva = tarkistaJakokuva(idx);
  } else {
    const sivu = fs.readFileSync(path.join(KOHDE, 'sivu.html'), 'utf8');
    raportti.tekstiosio = tarkistaTekstiosio(idx, sivu); raportti.jsonld = tarkistaJsonLd(idx, sivu); raportti.jakokuva = tarkistaJakokuva(idx);
  }
  raportti.sitemap = [...fs.readFileSync(path.join(KOHDE, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1] + ' ' + m[2]);
}

// tuloste
const yht = (k) => raportti.tiedostot.reduce((a, t) => a + t[k], 0);
console.log(`Julkaistaan ${raportti.tiedostot.length} tiedostoa, ${yht('ennen')} -> ${yht('jalkeen')} tavua.`);
console.log(`Kuvakansio kuvat/: ${raportti.kuvat.kpl} tiedostoa, ${raportti.kuvat.tavua} tavua; kaikki ${SIVU}:n viittaukset löytyvät.`);
if (ILMAN_INTROA) {
  console.log('Tila ilman introa: etusivu index.html = siivottu sivu.html; intro ja sen tiedostot eivät ole julkaisussa, erillistä sivu.html:ää ei julkaista.');
  for (const x of raportti.etusivu.muutokset) console.log('  ' + x);
  const t = raportti.etusivu.tarkistus;
  console.log(`  tarkistettu valmiista index.html:stä: ei noindexiä eikä robots/googlebot-rivejä, päässä tasan kerran ${t.paanKohdat.join(', ')}; ruudun osoite "./" 1 kohta; ei main#teksti`);
  for (const [f, l] of Object.entries(t.viitteet)) console.log(`  ${f}: paikalliset viittaukset ${l.join(', ') || '-'} (kaikki julkaisussa)`);
} else console.log(`Etusivun tekstiosio: ${raportti.tekstiosio.merkkeja} merkkiä, h1 "${raportti.tekstiosio.h1}"; teksti täsmää sivu.html:n tekstiin.`);
console.log(`JSON-LD: WebSite ${raportti.jsonld.WebSite}; Organization ${raportti.jsonld.Organization}. Sitemap: ${raportti.sitemap.join('; ')}`);
console.log(`Jakokuva (og:image): ${raportti.jakokuva}.`);
console.log('Ei julkaista:'); for (const p of raportti.poistettu) console.log(`  ${p.tiedosto} (${p.koko} t): ${p.syy}`);
console.log('Siivotut tiedostot (kommentit: HTML / CSS / JS-lohko / JS-rivi):');
for (const t of raportti.tiedostot.filter(t => /\.(html|js)$/.test(t.tiedosto))) {
  const k = t.kommentit; console.log(`  ${t.tiedosto}: ${t.ennen} -> ${t.jalkeen} t; kommentit ${k.html} / ${k.css} / ${k.jsBlock} / ${k.jsRivi}`);
}
for (const [f, l] of Object.entries(raportti.testityokalut)) { console.log(`Testityökalut pois, ${f}:`); for (const x of l) console.log('  ' + x); }
console.log('Sisäiset sanat jäljellä (base64-data pois laskuista):');
for (const [f, o] of Object.entries(raportti.sanat)) { if (o.length) { console.log(`  ${f}: ${o.length}`); for (const x of o) console.log(`    ${x.sana}: …${x.konteksti}…`); } }
fs.writeFileSync(path.join(path.dirname(path.resolve(KOHDE)), path.basename(KOHDE) + '-raportti.json'), JSON.stringify(raportti, null, 1));
