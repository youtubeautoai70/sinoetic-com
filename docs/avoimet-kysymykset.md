# Avoimet kysymykset – sinoetic.com v13 (SOS WT-163 ja WT-165)

Päivitetty 1.12.2026 välitavoitteiden V11–V13 jälkeen, haara `v13-ulkoasu`. Vastaukset antaa Kapteeni, ellei toisin mainita. Code ei ole arvannut näitä: kohdissa, joissa työ piti tehdä, on käytetty alla kerrottua oletusta, ja se on helppo perua.

## Avoimet

1. **Intron sovitus uusiin teksteihin ja v13-ulkoasuun (tehdään viimeisenä, Kapteenin päätös 1.12.).**
   - Intro näyttää yhä lauseen "Jos sen voi kuvitella, sen voi rakentaa.", ja se vaihtuu sukelluksen lopussa lennosta sivun uuteen otsikkoon. Valkoinen reunus ja tähtipöly näkyvät sukelluksessa.
   - Vielä valittava: A (lause pysyy introssa, loppuun hallittu ristihäivytys, noin 2–4 h) vai B (intro kokoaa uuden otsikon, noin 5–9 h). Arviot ja kohdat ovat raportissa `_vertailu/v13/RAPORTTI-v13-jatko.md`.
2. **Pääotsikko puhelimella kolmella rivillä.** Alle noin 430 px:n leveydellä rivit ovat "Kotisivut ja" / "konfiguraattorit" / "yrityksille.". Sana ei katkea eikä mikään vuoda yli. Hyväksytäänkö, vai pienennetäänkö puhelimen otsikkoa?
3. **Vihje "Kokeile itse" pienessä laskurissa (oletus).** Vihje suurenee pienessä laskurissa, jotta teksti on puhelimella luettava (noin 10 px eikä 6 px), ja häviää painalluksesta eikä kosketuksen alusta. Peruminen: yksi CSS-arvo (`.lk-vihje`, `scale(...)`).
4. **Tekstit, joita ei ole vielä muutettu (käydään läpi myöhemmin).** Vanhaa sanastoa on yhä: kuvausteksti (meta description), Palvelut-osion kuvausteksti, korttien tunnisteet ja tekstit, lomakkeen vaihtoehdot, alatunnisteen rivi "Verkkosivut ja tekoälyratkaisut yrityksille." ja alatunnisteen linkit sekä laskurin sisäinen merkintä "Hintalaskuri · Sinoetic". Etusivun tekstiosio generoidaan sivusta, joten se päivittyy itsestään.
5. **Puhelimen selainpalkin väri.** `theme-color` on #04070A (tumma), mutta sivu on valkoinen ja ensinäkymä tumma kortti. Pidetäänkö tumma palkki, vai vaihdetaanko valkoiseksi?
6. **Yhtiötiedot (WT-161).** JSON-LD:ssä ei ole `legalName`-, `vatID`-, `address`- eikä `logo`-kenttää. Etusivun tekstiosiossa näkyy alatunnisteen rivi sellaisenaan ("© 2026 Sinoetic · Arvilommi Group, Y-tunnus 3630340-9"). Se vaihtuu, kun alatunniste vaihdetaan.
7. **Näin se etenee, tablettileveys 761–980 px (V11, oletus).** Rivissä olevat suljetut paneelit ovat näillä leveyksillä kapeita (sisäleveys 80–110 px). Jotta otsikot mahtuvat, suljetun paneelin otsikko on 14 px (muuten 15–18 px) ja paneelin sivureunus 14 px. Vaihtoehto olisi näyttää paneelit allekkain jo alle 900 px:n leveydellä, mutta silloin Verkkosivut-kortin tabletti näyttäisi saman näkymän kuin puhelin. Kelpaako nykyinen?
8. **Verkkosivut-kortin laite oikealla puhelimella (V12).** Ruudulla on sivu itse upotettuna. Vaihdon aikana upotetun sivun leveys muuttuu joka kuvalla, mikä asettelee sen uudelleen. Tietokoneen taustaselaimella tämä toimi virheittä, mutta sulavuutta oikealla puhelimella ei ole mitattu. Jos se nykii, vaihtoehto on kevyt pienoiskopio (tehtävänannon vaihtoehto 2).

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
