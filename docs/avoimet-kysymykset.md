# Avoimet kysymykset – sinoetic.com v13 (SOS WT-163, WT-165 ja WT-161)

Päivitetty 3.12.2026 jatkon 6 välitavoitteiden V23–V24 jälkeen, haara `v13-ulkoasu`. Vastaukset antaa Kapteeni, ellei toisin mainita. Code ei ole arvannut näitä. Kohtien numerot ovat samat kuin aiemmissa versioissa, ja uudet kohdat jatkavat numerointia.

## Avoimet

- **1. Intron sovitus uusiin teksteihin ja v13-ulkoasuun (tehdään viimeisenä, Kapteenin päätös 1.12.).**
  - Kapteenin päätös 3.12.2026 klo 10.30: ensimmäinen julkaisu tehdään ilman introa, intro sovitetaan ja palautetaan myöhemmin. Julkaisutyökalussa on tätä varten valitsin `--ilman-introa` (V23): etusivuksi julkaistaan sivu itse, ja intro tiedostoineen pysyy lähteessä ennallaan. Kohta jää avoimeksi.
  - Kapteeni valitsee A:n tai B:n vasta silloin, kun sovitus tehdään.
  - Intro näyttää yhä lauseen "Jos sen voi kuvitella, sen voi rakentaa.", ja se vaihtuu sukelluksen lopussa lennosta sivun otsikkoon. Valkoinen reunus ja tähtipöly näkyvät sukelluksessa.
  - Huom.: sivun pääotsikko on nyt "Kotisivut ja tekoälyratkaisut yrityksille." (V14, 2.12.).
  - Vaihtoehdot: A (lause pysyy introssa, loppuun hallittu ristihäivytys, noin 2–4 h) tai B (intro kokoaa uuden otsikon, noin 5–9 h). Arviot ja kohdat ovat raportissa `_vertailu/v13/RAPORTTI-v13-jatko.md`.
- **8. Verkkosivut-kortin laite oikealla puhelimella (ennen julkaisua).**
  - Ruudulla on sivu itse upotettuna. Vaihdon aikana upotetun sivun leveys muuttuu joka kuvalla, mikä asettelee sen uudelleen.
  - Tietokoneen taustaselaimella tämä toimi virheittä, mutta sulavuutta oikealla puhelimella ei ole mitattu. Jos se nykii, vaihtoehto on kevyt pienoiskopio (tehtävänannon vaihtoehto 2).
  - V18 (2.12.): laitteen ulkoasu ja siirtymä korjattiin Kapteenin 2.12. palautteen mukaan (koneen kulmat ja näppäimistö, puhelimen ruudun kulmat, siirtymän ajoitus). Sisältö näkyy koko vaihdon ajan (Kapteenin valinta B), joten upotettu sivu asetellaan uudelleen joka ruudulla vaihdon ajan. Jos se nykii oikealla puhelimella, asia palaa Kapteenille.
  - V20 (2.12.): puhelinleveydellä upotetun kopion reunavälejä levennettiin (390 px:ssä yläpalkki 14 px ja kortit 30 px reunasta), ja sivu alkaa laitteen saarekkeen alta (Kapteenin valinta A 2.12.). Kone ja tabletti sekä oikea sivu eivät muuttuneet. Kohta jää avoimeksi.
- **9. Välilehden kuvake** odottaa logon valintaa. Nyt kuvake on tyhjä (`<link rel="icon" href="data:,">`).
- **10. Analytiikka:** päätetään Cloudflare-siirron yhteydessä. Nyt sivulla ei ole analytiikkaa.
- **11. AI-chatbot kokeiltavaksi:** tehdään omana tehtävänään julkaisun jälkeen.
- **13. Demojen pysähtyminen oikeassa taustavälilehdessä (tarkistetaan ennen julkaisua).**
  - V21 (2.12.): demojen kellot käyvät vain, kun näyttö on näkyvissä ja välilehti on esillä, ja tekoälyavustajan kierros peruu edellisen kierroksen ajastimet (Kapteenin havainto: seitsemän samaa asiakkaan viestiä peräkkäin).
  - Testattu vain jäljiteltynä (`document.hidden` ja `visibilitychange` taustaselaimessa). Oikeaa taustavälilehteä oikeassa Chromessa (ja puhelimella) ei ole kokeiltu.
- **14. Englanninkielinen versio** tehdään omana tehtävänään ensimmäisen julkaisun jälkeen (Kapteeni 3.12.2026).

## Ratkaistut (3.12.2026)

- **12. Tietosuojaselosteen päiväys:** tarkistettu julkaisupäivänä, nyt "Päivitetty 3.12.2026" (V25).

## Ratkaistut (Kapteeni 2.12.2026)

- **2. Pääotsikko puhelimella:** saa olla kolmella rivillä. Otsikko vaihtui (V14): puhelimella rivit ovat "Kotisivut ja" / "tekoälyratkaisut" / "yrityksille.", fonttikoko ennallaan.
- **3. Vihje "Kokeile itse" pienessä laskurissa:** kelpaa nykyisellä oletuksella (suurennettu vihje, häviää painalluksesta).
- **4. Tekstit:** päivitetty (V14): pääotsikko ja title, meta description, Palvelut-osion kuvaus, korttien tunnisteet ja tekstit, lomakkeen vaihtoehdot, alatunnisteen linkit ja rivi sekä laskurin merkintä.
- **5. Puhelimen selainpalkki:** valkoinen, `theme-color` #FFFFFF (V16).
- **6. Yhtiötiedot (WT-161):** Sinoetic Oy, Y-tunnus 3673486-6, ei katuosoitetta (V15). JSON-LD:ssä on `legalName`, ei `vatID`-, `address`- eikä `logo`-kenttää.
- **7. Näin se etenee tablettileveydellä 761–980 px:** nykyinen ratkaisu kelpaa (suljetun paneelin otsikko 14 px ja sivureunus 14 px).
- **Työtason lähikuva:** hyväksytty.
- **Jakokuva:** hyväksytty. Kuva tehdään sivusta itse (`jakokuva.jpg`, resepti `tyokalut/jakokuva.css`), eikä siihen eikä jakotietoihin tule tekoälytyökalujen nimiä (V16).

## Ratkaistut (Kapteeni 1.12.2026)

- **Tallin 27 lisäkuvaa** samasta kuvasarjasta: hyväksytty 1.12. klo 17.53.
- **Värimaailma** pysyy nykyisenä (brändisävy 127 227 208). `sivu-vari-testi.html` oli vain kokeilu.
- **Intron sovitus** tehdään viimeisenä (ks. avoin kohta 1).
- **Näin se etenee:** vaihtoehto C, avautuvat vaiheet (V11, 1.12. klo 19.13). Projektikortti poistui, joten kysymys sen pysähtymisestä alle 60 %:ssa poistui myös.
- **Ilman JavaScriptiä** Näin se etenee -vaiheet näkyvät kaikki auki, koska ne ovat nyt sivun HTML:ssä (V11).
- **Verkkosivut-kortti:** laitenäkymät prototyypin v2 mukaan (V12, 1.12. klo 18.16).
- Tallilaskurin pohja: sivulla jo oleva Talliyritys-laskuri, luvut 9 × 6,5 m ja 14 900 € jäävät.
- Napit Keittiö / Autotalli: laskurin ulkopuolelle kortin otsikkoriville (prototyyppi v3).
- Tarjousnappi: avaa myyjän näkymän (prototyyppi v3), ei yhteydenottolomaketta.
- Kuvake: iso piste kuvan keskellä ja teksti "Kokeile itse" (prototyyppi v3).
- Työtason lähikuva: K1-prototyypin mukaan, kuvat erillisinä tiedostoina.
- Puhelin: laskuri skaalataan kokonaisena kuten ennen.
- Sointi One: automaattinen esittely jäi V3:n ajoituksiin (ensimmäinen liike 1,5 s).
- Tekstit: Kapteenin valitsemat viisi kohtaa (V8). Erillistä Jerryn kierrosta ei tarvita tässä tehtävässä.
- `tila-v13` yhdistetty haaraan `landing-v1` (`9ecec3f`).
- WT-165: tekstiosio etusivulle, kävijä ilman JavaScriptiä saa nähdä tekstisivun, lukittua index.html:ää sai muuttaa nimetyillä riveillä.
