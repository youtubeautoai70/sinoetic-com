# sinoetic.com v13 – suunnitelma (SOS WT-163, V0)

Päivitetty 1.12.2026. Haara `v13-ulkoasu` (pohjana `sivusto-lahde` b1b15a8 = julkaistun sivuston kommentoitu lähde). EI julkaisua.

## Lähtötilanne

- **Tuorein sivu.html:** `sivusto-lahde:sivu.html` (sama kuin `sivu-v16:sivu/sivu.html`, sha256 `b1dafb11…`). Julkaistu gh-pages `dc54c19` on tästä skriptillä siivottu versio.
- **Hyväksytty prototyyppi** `_vertailu/v13/sinoetic-v13b.html` on v17:n sivu.html (`4c2d547`) ja kaksi lisäystä:
  - tyylilohko `<style id="proto-v12">` (noin 140 riviä ohituksia, paljon `!important`-merkintöjä) ennen `</head>`-tagia
  - skripti `<script id="proto-projektikortti">`, joka rakentaa Näin se etenee -listasta projektikortin
- v17:n ja nykyisen lähteen ainoa ero on robots-tagi (`noindex, indexifembedded`). Prototyyppi pätee siis sellaisenaan nykyiseen lähteeseen.

## Miten tyylit yhdistetään (V1)

Tavoite: lopputulos näyttää ja toimii samalta kuin prototyyppi, mutta tyylit ovat siistit. Alkuperäisiä sääntöjä muutetaan mieluummin kuin pinotaan ohituksia.

1. **Värit ja muuttujat alkuperäisiin sääntöihin:**
   - `:root`: `--ak` 125 240 196 → 127 227 208. Uudet muuttujat `--syva`, `--muste`, `--muste2`, `--muste3`, `--rako`, `--gap`, `--vali`, `--kulma`, `--kortti` ja `--varjo` samaan sääntöön.
   - Sivun tausta valkoiseksi suoraan `html,body`- ja `body`-säännöissä. Osioiden (`.s-palv`, `.s-pros`, `.s-yht`) tumma tausta ja `::before`-viivat poistetaan niiden omista säännöistä.
   - Liukuvärit pois teksteistä niiden omista säännöistä (`.s-ots2`, `.s-h2 em`, `.en-r2`, `.w-ots2`): tilalle yksivärinen teksti.
   - Toimintanapit (`.s-nappi-p`, `.s-nappi-v`) brändisävyllä omissa säännöissään, ilman hehkua.
   - Osioiden välit (`#palvelut .s-kehys` …) ja korttien väli (`.b-ruudukko`) suoraan nykyisiin sääntöihin, myös v17:n puhelinsääntöön. Näin `!important`-ohituksia ei tarvita.
2. **Uudet osat omaan lohkoonsa** `<style id="v13">` (projektikortti `.pp-*`, ensinäkymäkortti, kelluva yläpalkki, korttien yhteinen kulma ja varjo, alatunnisteen täysleveä musta tausta). `!important` vain, jos alkuperäinen sääntö käyttää sitä tai inline-tyyli ohittaa muuten.
3. **Ensinäkymä omaan selkeään lohkoonsa** `<style id="v13-ensinakyma">`, koska sen tekstit ja asettelu vaihtuvat vielä:
   - Tähdet (`.s-piirros`) ja valokeila (`.s-valo`) piilotetaan **opacity:0:lla, ei display:none:lla**. display:none jo latautuessa hajottaa revontulen muodon.
   - Revontuli (`.s-gl`) 50 % peittävyydellä ja `scale(1.1)`.
   - Vierityskuvake pois, pienemmät tekstit, ylämerkki sivun omalla fontilla, nappi- ja lupausrivin hillintä.
   - `.w-kick` (Verkkosivut-kortin pikkusivun ylämerkki) sivun omalla fontilla.
4. **Varmistus:** jokaisen elementin laskettu tyyli (`getComputedStyle`) verrataan prototyyppiin kooissa 1440×790, 1280×600@1,5 ja 390×844, ja kuvat otetaan rinnakkain. Ero = virhe.
5. **Tekstit ennallaan.** Projektikortin omat tekstit ("Projekti", "Yrityksesi uudet verkkosivut", "Vaihe x / 4") otetaan prototyypistä, ja ne merkitään raporttiin tarkistettaviksi (Jerry).

## Projektikortti (V2), Sointi One (V3) ja keittiölaskuri (V4)

- **V2:** Prototyypin projektikortti siistitään sivun omaksi skriptiksi, ja sivun vanha Näin se etenee -listan elävä logiikka (`pe-elava`, ajastin ja valo) poistetaan, ettei kaksi skriptiä aja päällekkäin.
  - Ehdot: eteneminen alkaa, kun kortista näkyy vähintään 60 %. Se **pysähtyy ja jatkuu samasta kohdasta**, myös edistymispalkki (prototyypissä vaihe alkoi alusta).
  - Vaiheen kesto: 1,5 s + sanat / 3 s, vähintään 5 s ja enintään 12 s. Viimeisen vaiheen jälkeen +2,5 s.
  - Klikattavat vaiheet ja näppäimistö toimivat.
  - Jos kortti on puhelimella näkymää korkeampi, 60 %:n ehto lasketaan myös näkymän korkeudesta, ettei eteneminen jää alkamatta.
- **V3:** Mitataan nykyiset vaiheajat sivun omasta skriptistä ja ajonaikaisesti. Muutetaan vain ajoitusarvoja ja aloitusehto (50 % näkyvissä). Taulukko ennen ja jälkeen.
- **V4:** Hintalaskuri-kortin keittiödemo kokeiltavaksi:
  - Kävijän klikkaus, kosketus tai näppäin pysäyttää automaattiesittelyn.
  - Kuva ja hinta päivittyvät.
  - Kortin koko ja skaalaus säilyvät, ja puhelimella vieritys toimii (ei `touch-action: none`, ei preventDefaultia vieritykselle).
- **V5:** vain suunnitelma ja kysymys tiedostoon `docs/avoimet-kysymykset.md`. Suunnitelma on alla omassa osiossaan.

## V5: tallilaskuri välilehdeksi (Keittiö / Autotalli) – vain suunnitelma

Ei toteutettu. Toteutus alkaa vasta, kun Kapteeni on vastannut kysymyksiin 1 ja 2 (`docs/avoimet-kysymykset.md`).

**Nykytila (todennettu 1.12. haarassa `v13-ulkoasu`):**

- Hintalaskuri-kortissa (`#lk`) on jo kaksi laskuria:
  - `LkKeittio` (keittiö)
  - `LkTalli`: "Talliyritys", osoiterivi `demo.sinoetic.com/tallilaskuri`, valinnat katto × verhous × sävy, pohjahinta 14 900 €, kuvat sivun sisällä base64:nä
- `LkOhjaus` vuorottelee niitä automaattisesti valokeilasiirtymällä (`vaihda`). Sillä on myös valmis `nayta(kumpi)`.
- V4:n jälkeen kävijän ensimmäinen klikkaus pysäyttää vuorottelun. Sen jälkeen kävijä ei pääse toiseen laskuriin, ja juuri tämän välilehti korjaa.
- Kuva nykyisestä tallinäkymästä (vanha tumma ulkoasu, `v13-ennen`): `_vertailu/v13/kuvat/v5-tallidemo-nykyinen-1280x600at1.5.png`.

**Suunnitelma:**

1. **Pohja.** Kapteeni vahvistaa, onko nykyinen `LkTalli` se pohja, jota tehtävä tarkoittaa ("Näppärän tallidemo"), vai tuleeko uusi pohja. Jos uusi, sen kuvat ja tekstit tuodaan samaan `LkTalli`-rakenteeseen (`VA`, `KASIS`, `rivit`, kuva-avaimet `katto-verhous-sävy`), ja kuvat pysyvät sivun sisällä.
2. **Tunnistettavuus.** Ennen toteutusta tarkistetaan yhdessä Kapteenin kanssa, ettei mistään näy Näppärää:
   - yrityksen nimi, logo, osoite tai puhelinnumero
   - tuotemallien nimet
   - täsmälleen samat hinnat ja mitat kuin Näppärän hinnastossa (nyt 9 × 6,5 m, 12 500 € + valinnat)
   - kuvissa näkyvä ympäristö
   - tiedostonimet tai metatiedot base64-kuvissa (EXIF)

   Code ei arvioi tätä yksin.
3. **Välilehdet.**
   - Rakenne on `role="tablist"`, kaksi `role="tab"`-painiketta ("Keittiö", "Autotalli") ja `aria-selected`/`aria-controls`.
   - Laskurit ovat `role="tabpanel"`. Näppäimistöllä nuolinäppäimet siirtyvät välilehdestä toiseen, ja Enter tai välilyönti valitsee.
   - Sijainti päätetään Kapteenin kanssa (kysymys 2). Vaihtoehdot:
     - (a) välilehdet demon selainkehyksen yläpuolella kortin tekstin alla, jolloin kortti kasvaa noin 40 px
     - (b) välilehdet selainkehyksen osoiterivin kohdalla, jolloin kortin koko ei muutu, mutta osoiterivi lyhenee
     - (c) välilehdet kehyksen sisällä demosivun ylävalikon paikalla. Silloin kortin koko säilyy, mutta näkyvä demosivu muuttuu.

     Tehtävän "kortin koko ja skaalaus ennallaan" puoltaa vaihtoehtoa b tai c.
4. **Toiminta.**
   - Esittelyn aikana valittu välilehti seuraa näkyvää laskuria (vuorottelu jatkuu kuten nyt).
   - Välilehden klikkaus on kävijän toiminto: esittely ja vuorottelu pysähtyvät (V4:n `kayttaja()`), ja valittu laskuri tulee näkyviin samalla valokeilasiirtymällä (`vaihda`).
   - Kummankin laskurin valinnat säilyvät välilehteä vaihdettaessa.
5. **Tekstit.** Välilehtien tekstit "Keittiö" ja "Autotalli" ovat tehtävänannosta. Muita uusia tekstejä ei lisätä, ja mahdolliset aria-nimet merkitään Jerrylle tarkistettaviksi.
6. **Testaus toteutuksen jälkeen (kerran):**
   - välilehden klikkaus, kosketus ja näppäimistö
   - esittely pysähtyy
   - valinnat säilyvät
   - kortin mitat ennen ja jälkeen samat (vaihtoehto b tai c)
   - puhelimella 390 px välilehdet mahtuvat, eikä vieritys esty

## Jatko V6–V10 (1.12.2026, toteutettu)

Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-jatko` (Perämies 1.12.). Yllä oleva V5-suunnitelma (välilehdet osoiterivillä) korvautui Kapteenin hyväksymällä prototyypillä v3.

- **V6:** `tila-v13` yhdistetty haaraan `landing-v1` (`--no-ff`).
- **V7, laskuri:**
  - Automaattinen esittely on poistettu kokonaan (käsikirjoitukset, osoitin, ilmoitus, vuorottelu ja irtoava tarjouskortti).
  - Vihje "Kokeile itse" on kuvan keskellä (`.lk-vihje`).
  - Napit Keittiö / Autotalli ovat kortin otsikkorivillä laskurin ulkopuolella (`.b-otsrivi`, `.b-valinta`).
  - Tarjousnappi avaa myyjän näkymän (`.lk-myyja`), jonka tiedot tulevat laskurin tilasta.
  - Työtason lähikuva (`.lk-lahi`) ladataan vasta Työtaso-vaiheessa.
- **V8, tekstit:** ylämerkki, pääotsikko, alateksti, Palvelut-otsikko ja title. Verkkosivut-kortin pikkusivu samoilla teksteillä. index.html:stä vain title.
- **V9, kuvat:** sivun 59 base64-kuvaa ovat tiedostoina kansiossa `kuvat/` (fontit jäävät sivun sisään).
  - Sointi One: `loading="lazy"`.
  - Laskuri: perustilan kuvat, kun kortti on noin 600 px:n päässä näkyvästä alueesta; muut tyhjäkäynnillä tai ensimmäisestä kosketuksesta; tallin naapuriyhdistelmät Autotalli-napista.
  - Vanha kuva pysyy, kunnes uusi on ladattu ja purettu (`LkValmiit`).
  - Tallille kuva jokaiselle 36 yhdistelmälle (avoin kysymys 1).
- **V10, tekstiosio hakuroboteille (WT-165):**
  - Lähteen index.html:ssä on tyhjä `<main id="teksti"></main>`. Julkaisuskripti `tyokalut/julkaisu-siivous.mjs` täyttää sen sivu.html:stä ja pysähtyy, jos teksti ei täsmää.
  - Generointi on siivousskriptin laajennus eikä erillinen vaihe, koska julkaisu on jo yksi komento, skripti käsittelee molemmat tiedostot ja täsmäystarkistus voidaan tehdä valmiista tiedostoista samassa ajossa.
  - JSON-LD (WebSite ja Organization) on index.html:ssä, ja skripti tarkistaa sähköpostin ja puhelimen sivua vasten.
  - Sitemapin `lastmod` tulee lähteen viimeisimmästä git-commitista.

## Jatko 2: V11–V13 (1.12.2026, toteutettu)

Tehtävänanto: Perämiehen "CODE-TEHTÄVÄ: sinoetic.com v13, jatko 2 (V11–V13)". Kapteeni hyväksyi molemmat prototyypit.

- **V11, Näin se etenee (vaihtoehto C):**
  - Otsikkokortti on koko leveydellä (`.p-vasen`), ja sen alla on yksi kortti, jossa on neljä avautuvaa paneelia (`ol.p-lista`).
  - Vaiheet ovat sivun HTML:ssä: otsikoissa on painikkeet (`aria-expanded`), ja ilman JavaScriptiä kaikki näkyvät auki. Skripti lisää luokan `.elava`.
  - Vaihe vaihtuu lukuajan mukaan (1,5 s + sanat / 3, 5–12 s), pysähtyy kun osio ei näy, ja neljännen jälkeen on 2,6 s:n tauko.
  - Yksi animaatio per vaihe hoitaa sekä palkin että ajastuksen.
  - Puhelimella paneelit ovat allekkain, ja kortin korkeus pysyy samana vaiheesta toiseen.
  - Vanha projektikortti (skripti, tyylit ja tilamerkit) on poistettu.
- **V12, Verkkosivut-kortin laite:**
  - Selainikkunan ja pikkusivun tilalla on yksi laite (`.w-laite`), joka muuttuu läppäristä tabletiksi ja puhelimeksi.
  - Ruudulla on sivu itse upotettuna osoitteella `sivu.html?ruutu=eteneminen`. Upotustila `html.ruutu` piilottaa ensinäkymän ja palvelukortit, eikä käynnistä demoja, WebGL-taustaa eikä laitetta.
  - Kehys luodaan vasta, kun kortti lähestyy näkyvää aluetta.
  - Sivu itse valittiin pienoiskopion sijaan, koska sisältö pysyy silloin aina samana kuin oikea sivu ja sivun omat mediakyselyt toimivat laitteen leveydellä ilman toista tyylikopiota.
  - Osoitteessa on kyselyosa eikä ankkuri, koska osa selaimista ei lataa kehykseen samaa osoitetta kuin sivulla itsellään.
- **V13:** avoimet kysymykset päivitetty, ja rakennus `tyokalut/julkaisu-siivous.mjs` ajettu väliaikaiseen kansioon (täsmäystarkistus läpi).

## Jatko 3: V14–V17 (2.12.2026, toteutettu)

Tehtävänanto: Perämiehen "CODE-TEHTÄVÄ: sinoetic.com v13, jatko 3 (V14–V17)" (SOS WT-163 ja WT-161). Ei ulkoasumuutoksia.

- **V14, tekstit:** pääotsikko ja title "Kotisivut ja tekoälyratkaisut yrityksille", meta description, Palvelut-osion kuvaus, korttien tunnisteet ja tekstit (Konfiguraattori, AI-chatbot, Kotisivut), lomakkeen vaihtoehdot, alatunnisteen linkit ja rivi sekä laskurin merkintä. Lomake tunnistaa demovalinnan tekstistä "Kotisivut", ja taivutustaulussa `ELAT` on uudet avaimet. Tunnisteet ja ankkurit (`#hintalaskuri`, `#tekoalymyyja`, `#verkkosivut`, `#verkkokauppa`) ovat ennallaan.
- **V15, yhtiötiedot (WT-161):** Sinoetic Oy, Y-tunnus 3673486-6 alatunnisteissa ja tietosuojaselosteen kohdassa 1 (Helsinki, ei katuosoitetta). JSON-LD:ssä `legalName`. Julkaisuskripti tarkistaa, että sama nimi näkyy sivun alatunnisteessa.
- **V16, jakotiedot:** `jakokuva.jpg` (1200 × 630) tehdään sivusta itse reseptillä `tyokalut/jakokuva.css`. index.html:ssä on Open Graph- ja Twitter-rivit, ja `theme-color` on #FFFFFF. Julkaisuskripti tarkistaa, että og:image-tiedosto on julkaisussa oikean kokoisena.
  - Revontulen kuvio riippuu piirtäjästä (kohinan `fract(sin())`-tiiviste) ja ajasta sivun latauksesta. Kuva tehdään siksi oikealla näytönohjaimella noin 3,7 s latauksen jälkeen. Ohjelmistopiirrolla (SwiftShader) hehku jää oikeassa reunassa himmeäksi.
- **V17:** avoimet kysymykset päivitetty (6 avointa), rakennus väliaikaiseen kansioon (143 tiedostoa, tekstiosio 3 055 merkkiä, täsmäys läpi).

## Riskit

- **Intro-animaatio (lukittu, index.html ja k3/):**
  - Kohtaus 3 rakentaa ensinäkymän valmiista kuvapaloista (`k3/<koko>/pala-*.png`, `jatko.png`). Ne on kuvattu vanhasta tummasta ensinäkymästä: ylämerkin kehys, liukuväriotsikko, isommat tekstit ja tumma sivu ensinäkymän alla.
  - Lopussa kehykseen jää uusi v13-sivu: valkoinen tausta, ensinäkymä korttina reunavälin kanssa ja pienemmät tekstit.
  - Odotettavissa: palat laskeutuvat oikeaan kohtaan (paikka mitataan elävästä sivusta), mutta niiden ulkoasu vaihtuu laskeutuessa. Ruudun lisäala ja `jatko.png` ovat tummia, vaikka sivu on valkoinen.
  - Tätä ei muuteta. Vaikutus mitataan ja kuvataan raportissa, ja pienin mahdollinen muutos ehdotetaan (esim. kuvapalat uudesta sivusta).
- **Puhelin:** index.html näyttää sivu.html:n kehyksessä (k3-suora), ja kehyksen tausta on #04070A. Valkoinen sivu kehyksessä on kunnossa, mutta selainpalkkien theme-color (#04070A) jää tummaksi valkoisen sivun yläpuolelle. Kysymys kirjataan.
- **Ensinäkymäkortti ja revontuli:** WebGL-kangas skaalautuu kortin kokoon. Revontulen muoto todennetaan kuvista (`opacity`, ei `display:none`).
- **Julkaisuskripti:** siivousskripti (`tyokalut/julkaisu-siivous.mjs`) olettaa tietyt testityökalujen ankkurit. Jos V2 poistaa `proto-pe`-skriptin ja `pe-elava`-tyylit lähteestä, skriptin sivu.html-ankkurit (`?testi`, `proto-pe`) päivitetään samalla, ja skripti ajetaan koeluontoisesti (ei julkaisua).
- **Tarkistustyökalut:** aiemmat työkalut ovat arkistossa (`_arkisto/sinoetic-com/_vertailu/`). Kopiot ovat kansiossa `_vertailu/siivous/tyokalut/`. Uudet v13-työkalut tulevat kansioon `_vertailu/v13/` (gitignoressa).
