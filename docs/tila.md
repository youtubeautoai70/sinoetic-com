# Tila

Tähän kirjataan vain todennettu tila commit-tunnisteineen.

## 3.12.2026 klo 11.43 – WT-163: v13-sivu julkaistu sinoetic.comiin ilman introa

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-julkaisu-ilman-introa.md` (Perämies 3.12.). Kapteenin julkaisulupa 3.12.2026 klo 11.37. Ei generointeja, 0 krediittiä.
- Commitit (kaikki pushattu, yhdistykset `--no-ff`, ei squashia, rebasea eikä force pushia):
  - `7b592ea` (`v13-ulkoasu`) V25: tietosuojaselosteen päiväys "Päivitetty 3.12.2026" (1 kohta); avoin kohta 12 ratkaistuihin
  - `0ebb299` (`sivusto-lahde`): `merge --no-ff origin/v13-ulkoasu`, puu = `v13-ulkoasu` `7b592ea`
  - `980e328` (haara `julkaisu-ilman-introa`, ei pushattu): rakennus `node julkaisu-siivous.mjs --ilman-introa` `origin/gh-pages`:n päälle, 95 tiedostoa
  - `2a6bb3a` (`gh-pages`): `merge --no-ff julkaisu-ilman-introa`, push klo 11.43.10. Pages-rakennus `built` klo 11.43.37.
- Intro (`index.html` `fd5bff8b…5370`) ja `sivu.html` (`0b570df7…70f8`) ennallaan lähteessä. `sivu-v16`:een ei viety mitään.
- **Todennettu ennen pushia:**
  - Rakennus = koerakennus `_vertailu/v13/julkaisu-ilman-introa/` 93 tiedostossa tavu tavulta. Erot vain `tietosuoja.html`:n päiväysrivissä ja `sitemap.xml`:n `/tietosuoja.html`-lastmodissa (2026-12-02 → 2026-12-03). Tiedostoja 95.
  - Julkaisuhaaran commitin 95 tiedostoa = rakennus tavu tavulta.
- **Todennettu julkaisun jälkeen** (klo 11.44–11.55, kertakäyttöinen kyselyosa):
  - **HTTP:** verkosta haetut `/`, `/index.html`, `/tietosuoja.html`, `/jakokuva.jpg`, `/robots.txt`, `/sitemap.xml`, `CNAME`, fontti ja näytekuva vastaavat rakennusta tavu tavulta (200). `/sivu.html`, `/alkunakyma-vanha.html`, `/geometria.js`, `/video-60.mp4` ja `/k3/…` palauttavat 404:n. `http://` ohjautuu `https://`:ään.
  - **Varmenne:** Let's Encrypt (sinoetic.com ja www.sinoetic.com), voimassa 23.2.2027 asti, TLS 1.3. Selain ja urllib ilman varmennevirheitä.
  - **Lähdekoodi:** canonical 1, og:-rivejä 10, JSON-LD 1, noindex 0, robots- ja googlebot-rivejä 0.
  - **Selain** (taustaselain ohjelmistopiirrolla), `/` ja `/index.html` leveyksillä 1280 ja 390:
    - uusi sivu, ei introa
    - 0 konsoli- ja JS-virhettä, 0 epäonnistunutta pyyntöä, 0 4xx-vastausta, 0 ulkoista pyyntöä
    - laitteen ruutu lataa sivun (`?ruutu=eteneminen`, luokka ruutu), ja koon vaihto saavuttaa kohdekoon 1,0–2,5 s:ssa
  - **Tietosuojaseloste:** aukeaa alatunnisteesta, päiväys "Päivitetty 3.12.2026", Sinoetic Oy mainittu. Etusivun linkki palaa sivulle.
- **Todentamatta:** oikea puhelin ja näytönohjain julkaistulla sivulla, Safari ja Firefox, jakokuvan esikatselu jakopalveluissa, hakukoneiden indeksointi.
- Palautus tarvittaessa: `git revert -m 1 2a6bb3a` haarassa `gh-pages` ja `git push origin gh-pages`.
- Raportti: `_vertailu/v13/RAPORTTI-v13-julkaisu-ilman-introa.md` (ei repossa).

## 3.12.2026 klo 11.20 – WT-163: v13 jatko 6, V23–V24 työhaarassa, julkaisutyökaluun tila ilman introa (EI julkaistu)

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-jatko-6.md` (Perämies 3.12. klo 10.35; Kapteenin päätös 3.12. klo 10.30: ensimmäinen julkaisu ilman introa ja ilman englantia). Ei generointeja, 0 krediittiä. Ei julkaisua eikä yhdistyksiä.
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `6dd0d88` V23: `tyokalut/julkaisu-siivous.mjs`, valitsin `--ilman-introa`
  - `0012c4e` V24: avoimet kysymykset (kohta 1: Kapteenin päätös 3.12.; uusi kohta 14: englanninkielinen versio)
- Lähteen sivustotiedostot ennallaan (`dd82e92..0012c4e` muutti vain `tyokalut/`- ja `docs/`-kansioita): intro `index.html` sha256 `fd5bff8b2bfdd3712ee447a348c978246978fddb3d7a7eb23b3ff7f082655370`, `sivu.html` `0b570df74c9b08843d0e499d6ae0d2e0e8386fcdcb35afa8dfc746d9377970f8`.
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu:**
  - **Vanha tila (ilman valitsinta):** rakennus ennen muutosta ja sen jälkeen: 143 tiedostoa, tiivisteet, raportti.json ja tuloste tavu tavulta samat.
  - **Tila ilman introa:** 95 tiedostoa, 5 672 764 tavua: `index.html` (= siivottu `sivu.html`), `tietosuoja.html`, `schibsted-grotesk.woff2`, `jakokuva.jpg`, `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml` ja `kuvat/` (87). Intro ja sen 53 tiedostoa (17,47 Mt) sekä erillinen `sivu.html` eivät ole mukana. Lista on tarkistettu verkkopyynnöistä: sivu lataa vain itsensä ja `kuvat/`-kuvia, tietosuojaseloste vain itsensä ja fontin.
  - **index.html:n pää:** title, description, viewport, format-detection ja ruutu-skripti sekä lähteen index.html:stä sellaisenaan theme-color, canonical, icon, 10 og:-riviä, twitter:card ja JSON-LD, kukin tasan kerran. Ei robots- eikä googlebot-riviä; sana noindex esiintyy 0 kertaa. Ero vanhan rakennuksen `sivu.html`:ään on vain nämä päärivit ja laitteen ruudun varaosoite `"./"`. Muut 94 tiedostoa ovat tavu tavulta samat kuin vanhassa rakennuksessa (sitemap lastmod 2026-12-02).
  - **Pikatarkistus** (http-palvelin, taustaselain ohjelmistopiirrolla): `/` ja `/index.html` leveyksillä 1280 ja 390 sekä `file://…/index.html`.
    - 0 konsoli- ja JS-virhettä, 0 epäonnistunutta pyyntöä, 0 4xx-vastausta.
    - Laitteen ruutu lataa saman tiedoston (`./?ruutu=eteneminen`, `index.html?ruutu=eteneminen`); koot 390, 834 ja 1440 px vaihtuvat.
    - Verkkokauppa ja tekoälymyyjä käynnistyvät näkyviin tullessa. Laite vaihtaa kokoa itsestään 2 s näkyviin tulon jälkeen. Konfiguraattori ei liiku itsestään (tarkoituksella) ja reagoi painallukseen.
    - `tietosuoja.html` aukeaa alatunnisteesta uuteen välilehteen ja palaa etusivulle (sivulle, ei introon).
- **Todentamatta:** täysi testaus (Perämies koerakennuksesta), oikea näytönohjain ja puhelin, Safari ja Firefox, oikea taustavälilehti (avoin kohta 13), jakokuvan esikatselu jakopalveluissa, julkaisu itse.
- Koerakennus ja katselukopio: `_vertailu/v13/julkaisu-ilman-introa/` (ei repossa).
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (8 kpl: 1, 8, 9, 10, 11, 12, 13 ja uusi 14).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko-6.md` (ei repossa).

## 2.12.2026 klo 20.20 – WT-163: v13 jatko 5, V20–V22 työhaarassa (EI julkaistu)

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-jatko-5.md` (Perämies 2.12. klo 18.30; Kapteenin valinta A klo 16.36 ja hyväksyntä klo 18.16). Ei generointeja, 0 krediittiä. Ei julkaisua eikä yhdistyksiä. index.html:ään, tietosuoja.html:ään, jakokuva.jpg:hen, kuvat/-kansioon ja laitteen skriptiin ja tyyleihin (`.w-…`) ei koskettu.
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `f8cecc4` V20: Verkkosivut-kortin puhelin, upotetun kopion reunavälit ja saarekkeen tila; `sivu.html` sha256 `2bd190d4d9efb35bc14911b7fcc7ad3aeec177352ff522598199e6e9b1af2324` = malli `puhelin-v5-malli.html`
  - `8233490` V21: demot pysähtyvät taustavälilehdessä, tekoälyavustajan kierros peruu vanhat ajastimet; `sivu.html` sha256 `0b570df74c9b08843d0e499d6ae0d2e0e8386fcdcb35afa8dfc746d9377970f8` = malli `seuraava-tehtava-malli.html`
  - `dd82e92` V22: avoimet kysymykset (kohta 8 täydennetty, uusi kohta 13)
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu (pikatarkistus, taustaselain ohjelmistopiirrolla, 1280×600@1,5, sivu tiedostosta, 0 konsoli- ja JS-virhettä):**
  - **V20, puhelin:** upotetun sivun leveys 390 px, yläpalkki 14 px ja kortit 30 px reunasta (ennen 8 ja 20 px), saarekkeen tila 46 px; yläpalkin yläreuna 6,3 px saarekkeen alapuolella, saareke ei osu Pyydä demo -nappiin (ennen osui).
  - **V20, kone ja tabletti:** samat kuin ennen (kone 1440 px: 16 ja 72 px; tabletti 834 px: 10 ja 41,7 px), saarekkeen tila 0. Oikea sivu ilman `?ruutu=` leveyksillä 390, 834, 1280 ja 1440 täsmälleen sama kuin ennen.
  - **V20, portaattomuus:** leveyspyyhkäisy 390–1440 px yhden pikselin askelin: yläpalkin yläreuna muuttuu enintään 0,125 px askeleella; korttien reunaväli sama kuin ennen 600 px:stä ja yläpalkki 834 px:stä ylöspäin. Siirtymät Puhelin → Kone ja Tabletti → Puhelin oikealla näytönohjaimella (Intel UHD, näkyvä Chrome näytön ulkopuolella): saarekkeen tila vastaa joka ruudulla hetken leveyttä (poikkeama enintään 0,04 px), kuvasarjoissa ei hyppäystä.
  - **V21:** välilehti esillä: avustajan kierros etenee ja alkaa alusta, asiakkaan viestit järjestyksessä; verkkokaupan kuulokkeet lentävät (4,0 s) ja kauppa jatkaa; konfiguraattorin valinta vaihtaa nimen ja hinnan; vierittäessä pois avustaja pysähtyy ja jatkaa. Jäljitelty taustatila (`document.hidden` + `visibilitychange`) kesken asiakkaan kirjoituksen: `#av-sis` ei muuttunut 30 s aikana; paluun jälkeen kirjoitus jatkui samasta kohdasta, eikä samaa asiakkaan viestiä tullut kahta peräkkäin.
  - **V22:** rakennus väliaikaiseen kansioon meni läpi (143 tiedostoa), etusivun tekstiosio 3 055 merkkiä ja täsmää sivu.html:n tekstiin; rakennettu sivu ja katselukopio latautuvat, 0 virhettä; V21-tarkistus rakennetulla (tiivistetyllä) sivulla antoi samat tulokset.
- **Todentamatta, tehtävä ennen julkaisua:** oikea taustavälilehti oikeassa Chromessa ja puhelimella (avoin kohta 13), oikea puhelin (laitteen vaihto, avoin kohta 8), täysi testaus kolmessa koossa, Safari ja Firefox, intro luonnollisena ajona, jakokuvan esikatselu jakopalveluissa, 11 koon ja tekstien tarkistus.
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (7 kpl: 1, 8, 9, 10, 11, 12 ja uusi 13).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko-5.md` (ei repossa). Katselukopio: `_vertailu/v13/v13-jatko-5/sivu.html`.

## 2.12.2026 klo 11.55 – WT-163: v13 jatko 4, V18–V19 työhaarassa (EI julkaistu)

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-jatko-4.md` (Perämies 2.12., Kapteenin palaute laitteesta klo 11.15 ja prototyypin hyväksyntä klo 11.36). Ei generointeja, 0 krediittiä. Ei julkaisua eikä yhdistyksiä. index.html:ään, tietosuoja.html:ään, jakokuva.jpg:hen ja kuvat/-kansioon ei koskettu.
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `decafa9` V18: Verkkosivut-kortin laite (kulmat, näppäimistö, ruudun leikkaus ja siirtymä); vain `sivu.html` muuttui
  - `b9c169e` V19: avoimet kysymykset (kohta 8)
- `sivu.html` sha256 `40b4ff9804b95b16aca7282b6ddb7793d529c03863012afc4f25151e3fabf18c` = Kapteenin hyväksymä malli `_vertailu/v13/v13-jatko-3/laitteet-v4-malli.html` tavu tavulta.
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu (pikatarkistus kerran, taustaselain ohjelmistopiirrolla, 1280×600@1,5, sivu tiedostosta, 0 konsoli- ja JS-virhettä):**
  - **Kone:** näppäimistötason takareuna = rungon leveys (472,5 px), tason kulmat suorat, etureuna 1 px tason etukulmien yli kummallakin puolella; suurennoksissa alakulmissa ei rakoa. Näppäimistössä 6 riviä, välilyönti (145,6 px, tavallinen näppäin 32,6 px), nuolinäppäimet, kosketuslevy ja kaksi kaiutinritilää. Ei sivuttaisvieritystä.
  - **Puhelin:** ruutu ja upotettu kehys leikataan `clip-path`-säännöllä (ruudun kulma 28,2 px, rungon 35,8 px), upotetussa sivussa 0 elementtiä, joissa `backdrop-filter`. Ruudun yläkulmien kaaren ulkopuolella pikselit ovat mustaa lasia (kirkkain 13,14,15), ei harmaata kulmaa.
  - **Siirtymät** Puhelin → Kone, Kone → Tabletti ja Tabletti → Puhelin (mittaus joka ruudulla ja kuvasarja): sisältö näkyy joka ruudulla ja kehys peittää ruudun. Koneen alaosa alkaa näkyä, kun runko on 98,5 % / 100,7 % lopullisesta koosta; koneesta pois lähdettäessä alaosa on näkymätön ennen kuin runko alkaa muuttua.
  - **V19:** rakennus väliaikaiseen kansioon meni läpi (143 tiedostoa), etusivun tekstiosio 3 055 merkkiä ja täsmää sivu.html:n tekstiin; rakennettu sivu ja katselukopio latautuvat, laitteen kolme kokoa painettu läpi, 0 virhettä.
- **Todentamatta, tehtävä ennen julkaisua:** täysi testaus kolmessa koossa, oikea puhelin (laitteen vaihdon sulavuus, kun sisältö asetellaan uudelleen joka ruudulla), oikea näytönohjain, Safari ja Firefox, intro luonnollisena ajona, jakokuvan esikatselu jakopalveluissa, 11 koon ja tekstien tarkistus.
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (6 kpl, ennallaan; kohtaan 8 lisätty V18:n korjaukset).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko-4.md` (ei repossa). Katselukopio: `_vertailu/v13/v13-jatko-4/sivu.html`.

## 2.12.2026 klo 10.20 – WT-163 ja WT-161: v13 jatko 3, V14–V17 työhaarassa (EI julkaistu)

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13-jatko-3.md` (Perämies 2.12., Kapteenin päätökset 2.12. aamupäivällä). Ei ulkoasumuutoksia, ei generointeja, 0 krediittiä. Ei julkaisua eikä yhdistyksiä.
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `7f44f33` V14: tekstit (pääotsikko ja title "Kotisivut ja tekoälyratkaisut yrityksille", meta description, Palvelut-kuvaus, korttien tunnisteet ja tekstit, lomakkeen vaihtoehdot ja logiikka, alatunniste, laskurin merkintä)
  - `335c381` V15: yhtiötiedot Sinoetic Oy, Y-tunnus 3673486-6 (alatunnisteet, tietosuojaselosteen kohta 1 ja päiväys 2.12.2026, JSON-LD `legalName`)
  - `64bc85e` V16: `jakokuva.jpg` sivusta itse (resepti `tyokalut/jakokuva.css`), Open Graph- ja Twitter-rivit, `theme-color` #FFFFFF
  - `1a67fb1` V17: avoimet kysymykset ja suunnitelma
- index.html: tämän tehtävän aikana muuttuivat vain sallitut `<head>`-rivit (title, meta description, theme-color, 11 uutta og- ja twitter-riviä, JSON-LD), +15 / −4.
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu (pikatarkistus, kukin kerran, taustaselain, sivu tiedostosta, 0 konsoli- ja JS-virhettä):**
  - **V14 (1280×600@1,5 ja 390×844@3):** otsikko koneella 2 riviä ja puhelimella 3 riviä ("Kotisivut ja" / "tekoälyratkaisut" / "yrityksille."), ei katkenneita sanoja, ei ylivuotoa eikä sivuttaisvieritystä. Kortit, lomake, alatunniste ja laskurin merkintä (keittiö ja talli) näyttävät uudet tekstit. Lomakkeen sähköposti: Kotisivut yksin = "Verkkosivudemo – …" ja demopyyntö; Kotisivut + AI-chatbot = demopyyntö "…Olen kiinnostunut myös AI-chatbotista."; pelkkä Konfiguraattori = "Yhteydenottopyyntö – …" ja "Olen kiinnostunut konfiguraattorista…".
  - **V15:** sivu.html:n ja tietosuoja.html:n alatunniste "© 2026 Sinoetic Oy · Y-tunnus 3673486-6", tietosuojaselosteen kohta 1 "Sinoetic Oy (Y-tunnus 3673486-6) / Helsinki" ja yhteystiedot. Haussa ei merkkijonoja `Arvilommi` eikä `3630340` tiedostoissa index.html, sivu.html ja tietosuoja.html.
  - **V16:** `jakokuva.jpg` 1200×630, 91 587 tavua; JPEG:ssä vain JFIF-otsake (ei APP1–APP15-lohkoja eli ei EXIF:iä, XMP:tä eikä C2PA:ta), ei merkkijonoja c2pa, jumb, Claude eikä Anthropic. Rinnakkain mallin kanssa sama asettelu, ja revontulen hehku näkyy oikeassa reunassa (keskimääräinen ero malliin 4,5 / 255).
  - **V17:** rakennus väliaikaiseen kansioon meni läpi (143 tiedostoa, jakokuva mukana), etusivun tekstiosio 3 055 merkkiä ja täsmää sivu.html:n tekstiin; JSON-LD:n legalName näkyy alatunnisteessa; rakennetun index.html:n `<head>`-osassa ei tekoälytyökalujen nimiä.
- **Todentamatta, tehtävä ennen julkaisua:** täysi testaus kolmessa koossa, intro luonnollisena ajona (index.html:ää ei ajettu selaimessa tässä tehtävässä), oikea puhelin (laitteen vaihto, valkoinen selainpalkki), Safari ja Firefox, jakokuvan esikatselu jakopalveluissa (vasta julkaistusta osoitteesta), 11 koon ja tekstien tarkistus.
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (6 kpl: intron sovitus, laite oikealla puhelimella, välilehden kuvake, analytiikka, AI-chatbot kokeiltavaksi, tietosuojaselosteen päiväys julkaisupäivänä).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko-3.md` (ei repossa). Katselukopio: `_vertailu/v13/v13-jatko-3/sivu.html`.

## 1.12.2026 klo 19.57 – WT-163: v13 jatko 2, V11–V13 työhaarassa (EI julkaistu)

- Tehtävänanto: Perämiehen "CODE-TEHTÄVÄ: sinoetic.com v13, jatko 2 (V11–V13)" 1.12. Ei generointeja, 0 krediittiä. Ei julkaisua eikä yhdistyksiä. index.html:ään ei koskettu.
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `6ffa5c2` V11: Näin se etenee = otsikkokortti ja neljä avautuvaa vaihetta (vaihtoehto C); `0dd5575` vaiheiden tunnisteet
  - `375b6c0` V12: Verkkosivut-kortin laitenäkymät (läppäri, tabletti, puhelin), ruudulla sivu itse upotettuna
  - `e126c9b` V13: avoimet kysymykset ja suunnitelma
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu (pikatarkistus, kukin kerran, taustaselain 1280×600@1,5 ja 390×844@3, 0 konsolivirhettä):**
  - **V11:** vaiheet vaihtuvat itsestään (mitatut kestot 8,6–9,3 s, odotetut 8,5–9,2 s) ja painamalla tai Enterillä; siirtymän aikana otsikoiden rivitys ei muutu eikä mikään vuoda; palkki pysähtyy, kun osio ei näy; puhelimella kortin korkeus sama joka vaiheessa (492 px); ilman JavaScriptiä kaikki neljä vaihetta näkyvät; vähennetyllä liikkeellä ei automaattista vaihtoa.
  - **V12:** kaikki kolme laitetta, yksi vaihto kesken siirtymän ja automaattinen vaihto (2,6 / 2,6 / 3,2 s); upotettu sivu täyttää ruudun leveydellä 1440, 834 ja 390 px ilman vuotoa; kehys luodaan vasta kortin lähestyessä; upotetussa sivussa ei ensinäkymää, laskuria, WebGL-taustaa eikä sisäkkäistä laitetta.
  - **V13:** rakennus väliaikaiseen kansioon meni läpi (142 tiedostoa), etusivun tekstiosio 2 951 merkkiä ja täsmää sivu.html:n tekstiin.
- **Todentamatta, tehtävä ennen julkaisua:** täysi testaus kolmessa koossa, intro luonnollisena ajona, oikea puhelin (erityisesti laitteen vaihdon sulavuus), Safari ja Firefox, 11 koon ja tekstien tarkistus.
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (8 kpl).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko-2.md` (ei repossa). Katselukopio: `_vertailu/v13/v13-jatko-2/sivu.html`.

## 1.12.2026 klo 17.38 – WT-163 ja WT-165: v13 jatko V6–V10 työhaarassa (EI julkaistu)

- Tehtävänanto: Perämiehen "CODE-TEHTÄVÄ: sinoetic.com v13, jatko (V6–V10)" 1.12. Ei generointeja, 0 krediittiä. Ei julkaisua.
- `landing-v1`: `9ecec3f` = `merge --no-ff tila-v13` (V6, Kapteenin lupa 1.12. klo 16.20).
- Haara `v13-ulkoasu`, kaikki pushattu, ei squashia, rebasea eikä force pushia:
  - `971878a` V7: laskuri kävijän käyttöön (vihje "Kokeile itse", napit Keittiö / Autotalli, myyjän näkymä, työtason lähikuva; automaattinen esittely poistettu)
  - `794e9da` V8: Kapteenin valitsemat tekstit (index.html:stä vain title)
  - `b63e203` V9: kuvat kansioon `kuvat/` (87 tiedostoa), sivu.html 2 874 550 → 296 797 tavua
  - `81d8d21` V10: etusivun tekstiosio hakuroboteille, JSON-LD ja sitemapin lastmod (index.html: vain sallitut rivit)
  - `d6714d2` docs: avoimet kysymykset ja suunnitelma
- `gh-pages` (`dc54c19`), `sivusto-lahde` (`b1b15a8`) ja sinoetic.com ennallaan.
- **Todennettu (pikatarkistus, kukin kerran, taustaselain 1280×600@1,5 ja 390×844@3):**
  - **V7:** laskuri ei liiku itsestään, vihje näkyy ja häviää, napit vaihtavat keittiön ja tallin (myös näppäimistöllä), lähikuva aukeaa Työtasossa ja kuvat ladataan vasta silloin, myyjän näkymä aukeaa ja sulkeutuu molemmissa (Esc, kohdistus palaa nappiin). 0 virhettä. Kortin ja laskurin mitat tietokoneella ennallaan; puhelimella kortti 58 px korkeampi (napit tekstin alla).
  - **V8:** otsikko ei vuoda eikä sana katkea leveyksillä 320–1920 px (puhelimella kolme riviä). Intro ajettu kerran: valmis 17,8 s, 0 virhettä.
  - **V9:** ensinäkymä, laskurikortti ja Sointi One ennen ja jälkeen 0 eroavaa pikseliä (1280×600@1,5). Tallin 36 yhdistelmää klikattu läpi, 0 virhettä. Hitaalla verkolla vanha kuva pysyy, kunnes uusi on valmis.
  - **V10 (rakennettu versio):** JavaScript päällä tekstiosio ei näy yhdessäkään kuvassa (kone ja puhelinpolku), kuvavertailu edelliseen 0 eroavaa pikseliä. JavaScript pois: tekstisivu näkyy ja vierii. Raaka-HTML:ssä 2 951 merkkiä tekstiä, yksi sisällöllinen h1. Rakennus menee läpi (142 tiedostoa) ja pysähtyy, kun tekstiä muutetaan tahallaan (kolme koetta).
- **Todentamatta, tehtävä ennen julkaisua:** täysi testaus kolmessa koossa, intro luonnollisena ajona V9:n ja V10:n jälkeen, oikea puhelin, Safari ja Firefox, tekstinpoimijat ja robottitunnisteet julkaistusta sivusta, 11 koon ja tekstien tarkistus.
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu` (9 kpl; tärkein: tallin 27 uutta kuvaa samasta sarjasta ja intron sovitus uusiin teksteihin).
- Raportti: `_vertailu/v13/RAPORTTI-v13-jatko.md` (ei repossa).

## 1.12.2026 klo 15.57 – WT-163: v13-ulkoasu työhaarassa (EI julkaistu)

- Tehtävänanto: `_vertailu/v13/CODE-TEHTAVA-v13.md` (SOS WT-163). Ei generointeja, 0 krediittiä. Ei julkaisua eikä mergeä.
- Haara `v13-ulkoasu` (pohjana `sivusto-lahde` `b1b15a8`), kaikki pushattu:
  - `779ed89` V0 suunnitelma
  - `0209c39` V1 ulkoasu
  - `f544b33` V2 projektikortti
  - `d550895` V3 Sointi One
  - `b1b7c3a` V4 hintalaskuri kokeiltavaksi
  - `007c178` V5 suunnitelma ja `docs/avoimet-kysymykset.md`
- sivu.html sha256 `9c91897c5f9ed9b51afafe1b81907658c31c41de1eb206192531777d70d8ba7a`. gh-pages ja sinoetic.com ennallaan (`dc54c19`).
- **Todennettu:**
  - **V1:** laskettu tyyli = prototyyppi `sinoetic-v13b.html` kahdeksassa koossa (1440×790, 1280×600@1,5, 390×844@3, 1920×1080, 834×1112@2, 600×900, 760×900, 1024×768). Ainoat erot ovat prototyypin poistetut `::before`-viivat ja valokeilan alipikseli.
  - **V2:** vaihekestot ±14 ms odotetusta (vaihe 1 +233 ms, josta 220 ms on häivytys), tauko ja jatko samasta kohdasta, klikkaus ja Enter toimivat.
  - **V3:** kierros 29,1 s → 13,2 s, ensimmäinen liike 2,2 s → 1,5 s, pysähdykset 0,59–0,62 s, ei etenemistä 35 %:ssa.
  - **V4:** ensimmäinen klikkaus pysäyttää esittelyn, kuva ja hinta vaihtuvat, hiiri, näppäimistö ja napautus toimivat.
  - Pikatarkistus jokaisen vaiheen jälkeen (1280×600@1,5, taustaselain): 0 konsoli- ja JS-virhettä.
- **Todentamatta, tehtävä ennen julkaisua:**
  - täysi testaus kolmessa koossa V2–V4:n jälkeen
  - intro luonnollisena ajona V2–V4:n jälkeen
  - oikea puhelin (pyyhkäisy laskurin päällä)
  - 11 koon ja tekstien tarkistus
  - siivousskriptin rakennus lopullisesta versiosta
- Avoimet kysymykset: `docs/avoimet-kysymykset.md` haarassa `v13-ulkoasu`.

## 1.12.2026 klo 13.52 – WT-164: julkaistun sivun siivous julkaistu (kommentit ja testityökalut pois)

- Tehtävänanto: `_vertailu/julkaisu/CODE-TEHTAVA-siivous.md` (SOS WT-164). Kapteenin julkaisulupa saatiin 1.12. Ei generointeja, 0 krediittiä.
- **Uusi lähdehaara `sivusto-lahde`** (`b1b15a8`, pohjana gh-pages `e0e2806`):
  - Julkaistun sivuston lähde kommentteineen ja testityökaluineen. Index.html:n, alkusivun ja JS-tiedostojen kommentoitu lähde oli aiemmin vain gh-pagesissa.
  - Samassa haarassa on julkaisun siivousskripti `tyokalut/julkaisu-siivous.mjs` (html-minifier-terser 7.2.0 MIT, terser 5.51.4 BSD-2, `mangle:false`, `compress:false`).
  - Skripti ajetaan ennen jokaista julkaisua tyhjään kansioon. Rakennus toistuu tavu tavulta (`npm ci`).
- Commitit (kaikki pushattu, ei squashia, rebasea eikä force pushia):
  - `adcc29c` (haara `siivous`): siivottu julkaisuversio
  - `dc54c19` (`gh-pages`): `merge --no-ff siivous`, push klo 13.52.04
- **Mitä poistettiin:**
  - 461 HTML-, CSS- ja JS-kommenttia: index.html 363, sivu.html 61, alkunakyma-vanha.html 6, geometria.js 21, purku.js 10.
  - index.html: testipalkki, merkintä, toistohistoria, `?testi`-tila, kaikki localStorage-käyttö ja testiajo (`K3_TESTI`).
  - sivu.html: `?testi`- ja `?lento`-koukut, kaappaustilojen CSS sekä tunnisteet `proto-lisat`, `proto-pe` ja `v17`.
  - Alkusivu: R-näppäin ja `.proto`-tyylit.
  - Julkaisusta 5 testiparametrien tiedostoa: `video-60-29.mp4`, `seuranta-60.json`, `seuranta-60-29.json`, `seuranta-sukellus.json` ja `seuranta-sukellus-23.json`. Tiedostoja on nyt 55 (ennen 60), ja koko 18,34 Mt (ennen 20,39 Mt).
- **Todennettu ennen julkaisua** (siivous vs e0e2806):
  - vertaa9 0 / 0 / 0 (1440x900, 1280x620, 1280x620@1,5), kolme toistoa molemmille versioille.
  - herodpr ennen vs jälkeen: 0 eroavaa pikseliä kaikissa 8 koossa.
  - DOM ja CSS ilman JavaScriptiä: erot vain poistetuissa testi- ja kehitysjäänteissä.
  - Lomake 6/6, tietosuoja 44/44 riviä, koko sivu 11 koossa ilman virheitä, tekstit 48/48.
  - robots.txt, sitemap.xml ja CNAME tavu tavulta ennallaan.
- **Todennettu julkaisun jälkeen:**
  - Rakennus `dc54c19` built, julki klo 13.52.35. Julkaistut 55 tiedostoa vastaavat repoa tavu tavulta, ja poistetut tiedostot vastaavat 404.
  - Lähdekoodi: verkosta haetuissa index.html:ssä, sivu.html:ssä, alkusivussa, tietosuoja.html:ssä, geometria.js:ssä ja purku.js:ssä on 0 HTML-, CSS- ja JS-kommenttia. Sisäisiä merkintöjä, localStoragea ja `?testi`-tilaa ei ole.
  - **Selain (GPU-Chrome):**
    - 1440×900 ja 1280×620: animaatio valmis 17,6–17,7 s, ei testielementtejä.
    - 390×844: sivu suoraan, theme-color ja tumma tausta paikallaan, lomake mailto `_top`.
    - tietosuoja.html: 1440 ja 390 ilman sivuttaisvieritystä. Alatunnisteen linkki avaa sen uuteen välilehteen.
    - Tallennus 0, ulkoiset pyynnöt 0, virheet 0.
- Löydös, ei korjattu: varamoottori (selaimet ilman WebCodecsia) lataa `video-60.mp4`:n (298 kuvaa), mutta ratatiedostossa `seuranta-60-29t.json` on 175 kuvaa. Vika on vanha.
- **Julkaisutapa jatkossa:**
  1. muutos `sivusto-lahde`-haaraan (sivu.html myös `sivu-v16`:een)
  2. `node tyokalut/julkaisu-siivous.mjs .. <tyhjä kansio>`
  3. tulos julkaisuhaaraan `origin/gh-pages`:n päälle
  4. `merge --no-ff` gh-pagesiin
- Raportti: `_vertailu/siivous/RAPORTTI-siivous.md` (ei repossa).

## 26.11.2026 klo 08.46 – sivu.html robots = noindex, indexifembedded, julkaistu

- Tehtävänanto: Perämiehen "sivu.html:n sisältö Googlen indeksoitavaksi kehyksen kautta (yksi rivi)". Ulkoasuun ei koskettu. Ei generointeja, 0 krediittiä.
- Muutos: sivu.html:n `<meta name="robots" content="noindex">` → `<meta name="robots" content="noindex, indexifembedded">`. Tagi `<meta name="googlebot" content="noindex, indexifembedded">` oli sivulla jo v16:sta (24.11.) asti, ja se on ennallaan.
- Lähtö: `origin/sivu-v16` = `fbb7f4a`, `origin/gh-pages` = `4c2d547`.
- Commitit (kaikki pushattu, ei squashia, rebasea eikä force pushia):
  - `7bad801` (haara `indeksointi`): sivu/sivu.html, +1 / −1
  - `d949368` (`sivu-v16`): `merge --no-ff indeksointi`
  - `b04d91f` (haara `julkaisu-indeksointi`, pohjana origin/gh-pages 4c2d547): sivu.html
  - `e0e2806` (`gh-pages`): `merge --no-ff julkaisu-indeksointi`, push klo 08.45.24
- sivu.html sha256 `b1dafb11db9fe969059670decfee9a4928676fd209639b779736cccc838d71ed` (sivu-v16, gh-pages ja https://sinoetic.com/sivu.html).
- Todennettu:
  - `git diff --numstat 4c2d547 origin/gh-pages`: vain sivu.html, +1 / −1.
  - CNAME tallessa (sinoetic.com), index.html ennallaan (sama blob `ea26a75`).
  - Pages-rakennus `e0e2806` built (34 s), julki klo 08.46.03.
  - `curl -s https://sinoetic.com/sivu.html | grep -o '<meta name="robots"[^>]*>'` näyttää uuden rivin.
- Todentamatta: Googlen indeksointi (näkyy vasta, kun Google käy sivulla uudelleen).

## 25.11.2026 klo 19.32 – v17 julkaistu: pienten tekstien fontti, puhelinnäkymä ja puhelimen selainpalkit, PYSÄHDYS

- Tehtävänanto: Perämiehen "v17 – kolme muutosta yhdellä julkaisulla" (Kapteeni hyväksyi 25.11. klo 19.10 ja 19.16). Ei generointeja, 0 krediittiä.
- Lähtö: `origin/sivu-v16` = `fccee78`, `origin/gh-pages` = `bf0e368`.
- Commitit (kaikki pushattu):
  - `57116d0` (haara `v17-puhelin`): sivu/sivu.html, uusi `<style id="v17">` ennen `</head>`-tagia (+30 riviä)
  - `fbb7f4a` (`sivu-v16`): `merge --no-ff v17-puhelin`
  - `efa09ac` (haara `julkaisu-v17`): sivu.html sekä index.html +2 riviä (theme-color #04070A ja tumma tausta puhelinpolulla). Kapteenin lupa lukittuun index.html:ään koski vain näitä kahta riviä.
  - `4c2d547` (`gh-pages`): `merge --no-ff julkaisu-v17`, push klo 19.31.39
- Lukitulla index.html:llä ei ole muuta lähdehaaraa kuin gh-pages.
- sha256: sivu.html `f4edae7f…053e45`, index.html `cf953d48…f94c98` (repo = https://sinoetic.com).
- Todennettu ennen julkaisua (julkaisuhaara vs bf0e368):
  - Diff: vain sivu.html ja index.html.
  - **Ensinäkymä ja yläpalkki:** 0 eroavaa pikseliä kooissa 390×844, 390×844@3, 1280×620 ja 1440×900.
  - **Animaatio:** vertaa9 0 / 0 / 0 (1440x900, 1280x620, 1280x620@1,5) sekä ennen että jälkeen. Alkunäkymän tausta tietokoneella edelleen #F4F5F7.
  - **Tietokone:** tunnisteet ja numerot Schibsted Groteskia, `.s-kicker` ja `.w-kick` Geist Monoa. Muun asettelun suurin muutos 3,4 px, sivun korkeus −1 px.
  - **Puhelin 390×844:** osioiden välit 56 px, hintalaskuri kortin reunasta reunaan, painike 350 px, numerot 40 px, lomake heti johdannon jälkeen, kentät 282 px ja 16 px. Sivun korkeus 7190 → 6932 px (Perämiehen arvio noin 7180 → 6890). index.html: body rgb(4, 7, 10) ja theme-color paikallaan.
  - **Lomake:** mailto ja tel ylimpään ikkunaan, viestipohja ennallaan (6/6). Koko sivu 11 koossa ilman virheitä, tekstit 48/48.
- Todennettu julkaisun jälkeen: `git diff --stat bf0e368 origin/gh-pages` = vain sivu.html ja index.html; CNAME tallessa; rakennus `4c2d547` built (23 s); https://sinoetic.com/sivu.html sisältää `<style id="v17">` ja etusivu theme-color-rivin; julkaistussa sivustossa virhekoodeja ja JS-virheitä 0.
- Raportti ja ennen/jälkeen-kuvat: `_vertailu/v17/` (ei repossa).
- Todentamatta: iPhonen Safarin palkkien väri vaaleassa tilassa ja oikeat puhelimet (Kapteeni testaa).

## 25.11.2026 klo 19.01 – kiireellinen korjaus: sähköposti- ja puhelinlinkit ylimmässä ikkunassa (puhelin), julkaistu

- Tehtävänanto: Perämiehen "lomake ja yhteyslinkit eivät avaa sähköpostia puhelimella" (Kapteeni klo 18.54: "korjattava asap").
- Syy: puhelimella sivu.html on index.html:n kehyksessä (k3-suora), eivätkä puhelinselaimet avaa mailto:/tel:-linkkiä kehyksen sisältä.
- Lähtö: `origin/sivu-v16` = `39b8c07`, `origin/gh-pages` = `e7cd2e2`.
- Commitit (kaikki pushattu):
  - `844a4a1` (haara `puhelin-mailto`): `target="_top"` 2 × tel- ja 2 × mailto-linkkiin sekä lomakkeen `a.target` ja varaviestin `l.target` (6 kohtaa, +4 / −4 riviä)
  - `fccee78` (`sivu-v16`): `merge --no-ff puhelin-mailto`
  - `82ffb9e` (haara `julkaisu-puhelin-mailto`): sivu.html
  - `bf0e368` (`gh-pages`): `merge --no-ff julkaisu-puhelin-mailto`, push klo 19.00.55
- sivu.html sha256 `a7ad4e43486a239aba872b17895e170b784e2b4086c67c6912f8cb4544b4a8d2` (sivu-v16, gh-pages ja https://sinoetic.com/sivu.html).
- Todennettu:
  - `git diff --stat e7cd2e2 origin/gh-pages`: vain sivu.html. CNAME = sinoetic.com tallessa.
  - Rakennus `bf0e368` built (23 s, julki klo 19.01.29).
  - https://sinoetic.com/sivu.html: `target="_top"` 6 kertaa. http vastaa 301 (ohjaus https:ään).
  - **Testi paikallisesti ja julkaistua sinoetic.comia vasten** (390×844 kehys k3-suora ja 1440×900 kehys #ensi):
    - Kaikki 4 kiinteää linkkiä, lomakkeen mailto ja varaviestin linkki ovat `target=_top`.
    - Kohdistuskoe: klikkauksessa mailto vaihdettiin saman alkuperän testiosoitteeseen, ja klikkaus navigoi ylimmän ikkunan, ei kehystä (lomake ja tel-linkki, molemmat koot).
    - Viestipohja ennallaan.
    - Animaatio tietokoneella valmis 17,8 s:ssa, ei JS-virheitä eikä testielementtejä.
    - Julkaistun sivuston omissa pyynnöissä virhekoodeja 0. Olematon /favicon.ico vastasi hetken julkaisun jälkeen 503, sitten 404.
- Todentamatta: oikea puhelin (Kapteeni testaa heti julkaisun jälkeen).

## 25.11.2026 – lomakkeen sähköpostipohja julkaistu sinoetic.comiin, PYSÄHDYS

- Tehtävänanto: Perämiehen "lomakkeen sähköpostipohja uusiksi" (Kapteeni hyväksyi 25.11. klo 18.01). Julkaisun hyväksyntä saatiin vaiheen 1 testin jälkeen. Ei generointeja, 0 krediittiä.
- Lähtö: `origin/sivu-v16` = `395e7da`, `origin/gh-pages` = `7d0ed8e` (GitHubin "Create CNAME", CNAME = sinoetic.com).
- Commitit (kaikki pushattu):
  - `d2aae11` (haara `lomake-viesti`): sivu/sivu.html, vain lomakkeen submit-käsittelijän viestinmuodostus (+12 / −5)
  - `39b8c07` (`sivu-v16`): `merge --no-ff lomake-viesti`
  - `05d1c38` (haara `julkaisu-lomake`, pohjana origin/gh-pages 7d0ed8e): sivu.html = sivu-v16:n sivu/sivu.html
  - `e7cd2e2` (`gh-pages`): `merge --no-ff julkaisu-lomake` (ennen sitä `merge --ff-only origin/gh-pages`)
- sivu.html sha256 `d9c2f776371b1086d5d391c041eb4f465ca60ed5390ec2919f0aa95fbb179a69` (sivu-v16, gh-pages, http ja https sinoetic.comista).
- Todennettu:
  - `git diff --stat 7d0ed8e origin/gh-pages`: vain sivu.html. CNAME on yhä olemassa (sinoetic.com).
  - Pages: rakennus `e7cd2e2` built (25 s), cname sinoetic.com, HTTPS-varmenne approved, https_enforced false.
  - `http://sinoetic.com/sivu.html`: "Ystävällisin terveisin" 1, "Hei Sinoetic" 0.
  - `/`, `/tietosuoja.html`, `/robots.txt` ja `/CNAME` vastaavat 200 sekä http:llä että https:llä.
  - **Lomaketesti** (mailto kaapattu, sähköpostiohjelmaa ei avattu): tapaukset A–D ja lisätapaukset E, F täsmäävät 6/6 sekä paikallisesti että `https://sinoetic.com/sivu.html`:ssä. CRLF-rivinvaihdot ja ääkköset säilyvät, eikä JS-virheitä ole. Konsolissa on vain /favicon.ico 404.
- Paikallinen palvelin (127.0.0.1:8000) sammutettu julkaisun jälkeen.
- Ei DNS:ää, Zoneria eikä Pages-asetuksia.
- Todentamatta: viestin avautuminen oikeissa sähköpostiohjelmissa (Kapteenin oma kokeilu).

## 25.11.2026 – sivusto julkaistu gh-pagesista osoitteeseen youtubeautoai70.github.io/sinoetic-com/ (robots.txt), PYSÄHDYS

- Tehtävänanto: Perämiehen "robots-julkaisu" (25.11.2026). Ei generointeja, 0 krediittiä.
- Lähtö: `origin/gh-pages` = `c99628c` (v16-julkaisuversio, 24.11.). Sen pohja on `d7eada1` (sivusto sellaisenaan, 55 tiedostoa).
- Commitit:
  - `61ac51a` (haara `julkaisu-robots`, pushattu): robots.txt:iin rivi `Disallow: /alkunakyma-vanha.html`
  - `9b4f324` (`gh-pages`, pushattu): `git merge --no-ff julkaisu-robots`
- Todennettu:
  - `git diff c99628c origin/gh-pages`: vain robots.txt, +1 rivi.
  - Ei CNAME-tiedostoa. Pages-asetus: lähde gh-pages /, cname null, https_enforced true.
  - Pages-rakennus `9b4f324`: tila built, kesto 27 s. Push tehtiin klo 17.18.19, ja sivu oli julki klo 17.18.52.
  - Osoitteet vastaavat 200: `/`, `/robots.txt`, `/tietosuoja.html`. Julkaistut 59 tiedostoa vastaavat repoa tavu tavulta (sha256), ja robots.txt verkossa on täsmälleen pyydetty.
  - **Julkaistu sivu GPU-Chromessa:**
    - 1440×900: animaatio menee loppuun (dataset.valmis), testipalkki display:none, 30 pyyntöä, ulkoisia 0, JS-virheitä 0.
    - 390×844: valmis sivu suoraan (4 pyyntöä).
    - tietosuoja.html: 2 pyyntöä.
    - localStorage, sessionStorage ja evästeet: 0 / tyhjät.
- Aiempi julkaisuvaihe (24.11., raportti `_vertailu/v16/RAPORTTI-v16.md`):
  - `sivu-v16` = `395e7da`.
  - Ensimmäinen gh-pages-push otti Pagesin käyttöön automaattisesti. Sivu oli julki noin klo 20.07–20.18, kunnes Kapteeni painoi Unpublish.
- Ei CNAMEa, ei DNS:ää eikä Zoneria. Perämies lisää oman osoitteen Pages-asetuksista, ja GitHub tekee silloin gh-pagesiin oman CNAME-commitin. Aja siksi `git fetch` ennen jokaista myöhempää pushia.
- Todentamatta: Googlen indeksointi, oma verkkotunnus, oikeat puhelimet.

## 22.11.2026 – lopullinen sivu commitoitu ja mitattu akulla, PYSÄHDYS

- Tehtävänanto: `_aineisto/lopullinen-sivu/CODE-VIESTI.md` ("lopullinen sivu repoon ja sujuvuusmittaus"). Ei generointeja, 0 krediittiä (koko työ 108 / 270). Lopullista sivua ei muutettu.
- Commitit:
  - `d1c83f6`: Lopullinen sivu (lukittu 22.11.2026), paketti `_aineisto/lopullinen-sivu/` sellaisenaan
  - `6284ef2`: mittaustyökalut, mittaukset ja raportti `docs/lopullinen-sivu-mittaus.md`
- Todennettu, paketti:
  - `index.html` sha256 `334eaff7…65d9` täsmää, myös commitista luettuna.
  - Uudelleenrakennus on sisällöltään sama. Windowsissa `rakenna.py` kirjoittaa CRLF:t (1 219 riviä), ja LF-kääreellä (`_vertailu/tyokalut/lopullinen-rakenna-lf.py`) tulos on tavu tavulta sama. `_rakennettu/` ei ole repossa.
- Rajaus Kapteenin päätöksellä: vain akku 60 Hz ja 1280×620 @1,5, CPU 1× ja 4×, 5 tilannetta × 3 toistoa. 144 Hz ja muut koot mitataan videon kanssa.
- Todennettu, mittaus (oikea Chrome, puhdas profiili, Intel UHD, kaikki 40 jäljitystä 60,0 Hz):
  - **Ensinäkymä:** CPU 1× -olossa 59,8 kuvaa/s ja 0–1 pudonnutta 10 s:ssa, myös hiiren liikkuessa. CPU 4× -olossa paikallaan 7–16 ja hiiren liikkuessa 21–33 pudonnutta.
  - **Rullavieritys:** CPU 1× -olossa 19–25 nykäystä ja 29–66 pudonnutta noin 9 s:ssa. Syy on näytönohjainprosessin rasterointi ja kuvien purku, kun ensinäkymän alta tulee sisältöä näkyviin. CPU 4× -olossa 31–41 nykäystä (pääsäie, kun ensinäkymä on näkyvissä).
  - **Mitä rakennamme:** CPU 1× -olossa 2–12 nykäystä 10 s:ssa. CPU 4× -olossa 43,2–52,1 kuvaa/s ja 60–103 nykäystä. Syy on `.w-selain`-leveyssiirtymä, joka asettelee koko sivun (1 137 objektia) joka kuvalla.
  - **Lataus:** CPU 1× -olossa FCP 554 ms ja 7–8 nykäystä 3 s:ssa. CPU 4× -olossa 0,47–0,58 s:n jäätyminen ensimmäisen kuvan jälkeen.
  - **Näytönohjaimen aika** (Windowsin laskuri): ensinäkymässä 9,2–9,6 ms kuvaa kohden (55–58 %) ja Mitä rakennamme -osiossa 8,3–8,6 ms.
  - **Muisti, ensinäkymä:** JS-keko 3,3 Mt, sivun prosessi 118 Mt, näytönohjainprosessi 216 Mt, jaettu näytönohjainmuisti 146 Mt.
- Todentamatta: 144 Hz, koot 1280×665 ja 1920×950, korjausehdotusten vaikutus (A/B-mittaus odottaa lupaa).
- Paikallinen palvelin: ajettiin vain mittausajojen ajan (127.0.0.1, satunnainen portti), ja se sulkeutui jokaisen ajon lopussa. Tarkistettu klo 21.40: ei käynnissä, eikä Playwrightin Chromea jäänyt auki.
- Raakajäljitykset (`_vertailu/lopullinen-sivu/_jalki/`, noin 0,8 Gt) ovat koneella mutta eivät repossa.
- Perutun tehtävän B tiedostot (`ensinakyma/`, `_vertailu/ensinakyma/`, `_vertailu/tyokalut/laatikot.cjs`) ovat yhä seuraamattomina paikallaan.

## 22.11.2026 – saumakoe 7 tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "saumakoe 7: jäljellä olevien nykäysten paikannus ja poisto". Ei generointeja, 0 krediittiä (koko työ 108 / 270).
- Commitit:
  - `02153d7`: nykäysten erittely ja syyt, toistohistoria, kevyet hover-tehosteet
  - `4571821`: kevyt hover rajattu palvelukortin varjoon, hover-vertailu, osoittimen reitit, ensimmäiset 144 Hz:n mittaukset
  - `94dc062`: purkajan loppu ilman tyhjennystä, mittaukset 60 ja 144 Hz
  - `ab35ff6`: lopulliset 60 Hz:n mittaukset (kevyt), kehys- ja saumatesti
  - `7071999`: oletukseksi vanhat hover-tehosteet, kevyet vertailunapin taakse
  - `cb3fe09`: 144 Hz:n lopullinen vuorotteleva sarja
  - `a2c55e1`: raportti, 60 Hz:n lopullinen CPU 4× -sarja, lepotilatesti, näkymäkuvat
- Julkaistava kansio: `_vertailu/saumakoe7/julkaisu/` (itsenäinen, noin 6,5 Mt, ei ulkoisia viittauksia). Raportti: `docs/saumakoe7.md`.
- Todennettu (Claude Coden mittaukset oikeassa Chromessa puhtaalla profiililla, kehys 1280×620 @1,5):
  - **Pudonneita kuvia 0** kaikissa 658 mitatussa toistossa.
  - **Lopun katko korjattu:** syy oli laitteistopurkajan uudelleenalustus purkajan tyhjennyksen jälkeen (kuva 289–292). Korjauksen jälkeen 225 toistossa toiston lopussa ei ollut yhtään yli 40 ms:n nykäystä. `?flush=1` toistaa vanhan katkon.
  - **60 Hz (akku), oletusversio:** CPU 1× -olossa 24/25 toistoa ilman nykäyksiä. CPU 4× -olossa nykäyksiä vain liikkuvalla osoittimella (8 kpl, 33–34 ms), ja yhdessä toistossa viidestä varatila puolitti tahdin.
  - **144 Hz (verkkovirta):** jäljelle jääneet nykäykset ovat Chromen kokoajan viiveenpalautusta (27–28 ms, "ei pääsäikeessä"). Sivu ei voi estää niitä. Lopullinen sarja osui tähän tilaan kokonaan.
  - **Hover:** kevyt versio vähensi piirtotyötä (119 ms / 272 ms toistoa kohden), mutta 144 Hz:ssä nykäyksiä tuli enemmän kolmessa sarjassa neljästä. Oletus on siksi vanha, ja kevyt on vertailunapin takana.
  - **Alkusivu ja sauma:** alkusivu ennen leikkausta on pikselilleen sama kuin kokeessa 6. Pysäytyskuvat (51 kuvaa) ovat pikselilleen samat kuin kokeessa 6.
  - **Kehys:** sivu toimii toisen alkuperän iframessa, ja erittely ja historia tallentuvat.
  - **760/761:** leveydellä 760 ei videota, leveydellä 761 video.
  - **Kapteenin oma Chrome, paikallinen osoite** (klo 19.07–19.11, sivun Toistot-historia, `_vertailu/saumakoe7/kuvat/kapteeni-toistot-paikallinen.png`): 13 toistoa, 0 pudonnutta kuvaa, 1 nykäys (kuva 4, 28 ms, osoitin, 144 Hz). Akulla 60 Hz 5 toistoa ja verkkovirralla 144 Hz 5 toistoa vanhalla versiolla sekä 3 toistoa kevyellä. Varatila ei käynnistynyt.
- Päätös: Kapteeni ei nähnyt hover-versioissa eroa, ja vanha hover jää oletukseksi (22.11.2026, suosituksen mukaan).
- Todentamatta: koe 7 artifaktina claude.ai:ssa.
- Paikallinen palvelin (127.0.0.1:5320) sammutettu Kapteenin testin jälkeen klo 19.12.
- Perutun tehtävän B tiedostot (`ensinakyma/`, `_vertailu/ensinakyma/`, `_vertailu/tyokalut/laatikot.cjs`) ovat yhä seuraamattomina paikallaan.

## 22.11.2026 – saumakoe 6 tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "saumakoe 6: toisto 60 kuvaa sekunnissa kaikissa oloissa ja terävä loppu". Ei generointeja, 0 krediittiä (koko työ 108 / 270).
- Commitit:
  - `6af0029`: oma purku, vertailutavat, varatila, terävä loppu, 760 px:n raja, työkalut ja kokeen 5 lähtötasot
  - `549427c`: tahdituksen korjaus ja työkalut
  - `b4b2126`: mittaukset 60 ja 144 Hz, näyttökaappaus, jäljitykset ja purkajan palautus
  - `f0568cf`: raportti
- Julkaistava kansio: `_vertailu/saumakoe6/julkaisu/` (itsenäinen, noin 6,4 Mt). Raportti: `docs/saumakoe6.md`.
- Todennettu:
  - **Syy:** kokeen 5 nykiminen johtui kuvakutsun ajoituskilvasta. Uusi videokuva ehti mediaanina vain 0,68 ms ennen sivun kuvaa.
  - **Näytön taajuus:** Kapteenin näyttö on akulla 60 Hz ja verkkovirralla 144 Hz. Kilpa osuu 60 Hz:iin (koe 5: 44,8 kuvaa/s, 77 pudonnutta).
  - **Koe 6** (oma WebCodecs-purku, sivu ja video samassa kutsussa): 60 toistoa kuudessa olossa molemmissa tiloissa, 0 pudonnutta kuvaa ja 7 nykäystä. Nykäyksiä oli enintään yksi toistoa kohden, ja suurimmat olivat 83–100 ms CPU 4× -olossa 60 Hz:ssä.
  - **Näytöltä mitattuna** (144 Hz) koe 6 näytti kaikki kuvat. Chromen kuvaputki piirsi kaikki 301 kuvaa.
  - **Sauma ennallaan:** sivu on kuvissa 0–294 samassa kohdassa kuin kokeessa 5 (±0,01 px).
  - **Alkusivu** ennen leikkausta on pikselilleen sama kuin `alkunakyma.html` yksinään (oikea Chrome, seitsemän kokoa).
  - **Terävä loppu:** piirtomittakaava 0,372 × 0,370, ei pehmennystä.
  - **760 px:n raja:** leveydellä 760 ei videota, leveydellä 761 video.
- Todentamatta:
  - Kapteenin oma Chrome akulla ja verkkovirralla.
  - Näyttömittaus 60 Hz:ssä.
- Avoin:
  - Katko lopussa CPU 4× -olossa (alkusivun hover-siirtymät).
  - Kokoaja-tapa hylättiin, koska sauma kasvaa.
- Perutun tehtävän B tiedostot (`ensinakyma/`, `_vertailu/ensinakyma/`, `_vertailu/tyokalut/laatikot.cjs`) ovat yhä seuraamattomina paikallaan.

## 21.11.2026 – saumakoe 5 tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "saumakoe 5: kuvasuhde". Ei generointeja, 0 krediittiä (koko työ 108 / 270).
- Commitit: `9339ae6` (koesivu, geometria, työkalut), `0ea2979` (kaappaukset ja peiton laskenta), `a6e46bb` (raportti).
- Julkaistava kansio: `_vertailu/saumakoe5/julkaisu/` (itsenäinen, noin 6,4 Mt). Raportti: `docs/saumakoe5.md`.
- Todennettu:
  - Alkusivu ennen leikkausta on pikselilleen sama kuin `alkunakyma.html` yksinään yhdeksässä videokoossa (0 eroavaa pikseliä).
  - Leikkauksessa ei ole hyppyä: videon ensimmäinen kuva on pikselilleen alkusivu.
  - Lopussa video peittää ikkunan kaikissa koissa 2,4:1:een asti, ja läppäri pohjineen sekä lamppu näkyvät.
  - Peitto laskettuna jokaisella kuvalla: leveissä ikkunoissa kuvissa 13–40 enintään 0,19 % ikkunasta on peittämättä (yläkulmat, tumma). Koossa 1280×960 aukkoja ei ole.
  - Koko kulku toimii kymmenessä testikoossa ilman virheitä. Koossa 390×844 näkyy vain alkusivu ja merkintä.
- Todentamatta: kuvataajuus ja liikkeen tuntuma (Kapteeni katsoo omassa Chromessaan).
- Avoin: 0,5–0,6 s:n pito koossa 1440×900 ja 1280×960; täyte näyttää tyhjältä koossa 2560×1080 ja 3840×1080; yläreuna vai keskitys.
- Perutun tehtävän B tiedostot (`ensinakyma/`, `_vertailu/ensinakyma/`, `_vertailu/tyokalut/laatikot.cjs`) ovat yhä seuraamattomina paikallaan.

## 21.11.2026 – saumakoe 4 tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "saumakoe 4". Ei generointeja, 0 krediittiä (koko työ 108 / 270).
- Commitit: `706b4d5` (tehtävä 1), `8f21da4` (tehtävä 2), `370176f` (tehtävä 3), `b269a10` (tehtävä 4), `7389b79` (tallenteet ja raportti).
- Julkaistava kansio: `_vertailu/saumakoe4/julkaisu/` (itsenäinen, noin 6,5 Mt). Raportti: `docs/saumakoe4.md`.
- Todennettu:
  - Alkusivu näkyy koossa 1:1 kolmessa ikkunakoossa, eikä mikään leikkaudu 16:9:ssä tai sitä korkeammassa ikkunassa.
  - 60 kuvan seuranta: mediaani 0,35 px, suurin 3,26 px (kuvat 48–298).
  - Pysäytyskuvissa sivu pysyy ruudussa molemmissa versioissa (24 ja 60).
- Todentamatta: todellinen kuvataajuus ja liikkeen sulavuus (Kapteeni mittaa omassa Chromessaan); alun 47 kuvan seuranta 60 kuvan videosta.
- Avoin: kuvasuhde leveässä ikkunassa (853×400 rajaa valikon pois).

## 21.11.2026 – koekuvat "sivu esineenä" tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "koekuvat ideasta sivu esineenä".
- `7cd7ed4`: `_vertailu/lasikoe/` (kolme kuvaa, koesivu, kaappaukset 853×400 ja 1440×900), `KUVAT.md`.
- Kolme generointia (A, B, C), ei uusintoja. Yhdessäkään ei ole tekstiä, ja vasen reuna on tumma. Selviä generointivirheitä ei ollut.
- Higgsfield: 6 / 15 tähän viestiin, koko työ 108 / 270, saldo 704.
- Odottaa Kapteenia: onko ideassa ainesta; saumakokeen 3 toiston sujuvuus hänen koneellaan.

## 21.11.2026 – saumakoe 3 tehty

- Tehtävänanto: Perämiehen "saumakoe 3". Ei generointeja, 0 krediittiä.
- `502c0e5`:
  - `_vertailu/saumakoe3/`: koesivu (oikea HTML videon päällä, `seuranta.json`), tallenteet 1280×720 ja 853×400, rinnakkaisvertailu kokeeseen 2.
  - Työkalut `seuraa_ruutu.py`, `ruudun_reunat.py`, `kokoa_seuranta.py`. Raportti `docs/saumakoe3.md`.
- Tulos:
  - Sivun kulmat vs. videon ruudun reunat: mediaani 0,18 px, suurin 3,49 px (kuva 25). Näytöltä mitattuna mediaani 1,54 px, suurin 5,27 px.
  - Tekstit pysyvät oikeina ja terävinä, hiiren valo säilyy.
  - Toiston kuvataajuus oikeassa Chromessa on mittaamatta. Automaattiselaimessa 15,5 kuvaa/s (video 24).
- Krediitit ennallaan: koko työ 102 / 270.

## 21.11.2026 – saumakoe 2 tehty, PYSÄHDYS

- Tehtävänanto: Perämiehen "saumakoe 2". Tehtävän B keskeneräisiä tiedostoja ei commitoitu eikä poistettu.
- `18e1786`:
  - `_aineisto/alkunakyma.html` (Kapteenin hyväksymä alkunäkymä, vain prototyyppinappi poistettu).
  - `_vertailu/saumakoe2/`: koesivu, video (Seedance 2.5, 720p, 5 s), alku- ja loppukuva, tallenteet 853×400.
  - `docs/saumakoe2.md`, `KUVAT.md`.
- Tulos:
  - Leikkaus g3-välähdyksen lopussa (180 ms) ja kompensointi (mittakaava 1,0105 × 0,9944, siirto −17,4 / −4,5 px, kirkkaus 1,077) peittävät hypyn.
  - Pienet tekstit ovat virheellisiä jo videon ensimmäisessä ruudussa; pääotsikko pysyy oikeana.
  - Malli ei lisännyt sisältöä.
- Higgsfield: 35 / 40 tähän viestiin, koko työ 102 / 270, saldo 710.
- Odottaa Kapteenia: jatketaanko videota.

## 20.11.2026 ilta – saumakoe tehty, tehtävä B peruttu, PYSÄHDYS

- Tehtävänanto: Perämiehen "uusi videoidea, osa 1" (20.11.2026). Kapteeni perui tehtävän B (lopullisen ensinäkymän suunnat) kesken. Sen keskeneräistä työtä (`ensinakyma/`, `_vertailu/ensinakyma/`, `_vertailu/tyokalut/laatikot.cjs`) ei commitoitu.
- `4ecb88c`:
  - Saumakoe kansiossa `_vertailu/saumakoe/`: koesivu `index.html`, vertailu `koodi.html`, luonnokset `luonnos-1.mp4` ja `luonnos-2.mp4`, alku- ja loppukuva sekä tallenteet 853×400.
  - Raportti `docs/saumakoe.md`, kirjanpito `KUVAT.md`.
- Tulos:
  - Video ei ala täsmälleen annetusta kuvasta. Ensimmäinen ruutu on noin 1,3 % pienempi ja siirtynyt 2 px, sama molemmissa luonnoksissa.
  - Terävyys on noin 38 % HTML:stä. Pääotsikko pysyy oikeana, mutta pienet tekstit ovat suttua.
  - Viimeistely: 720p = 35, 1080p = 80 (5 s).
- Higgsfield: tähän viestiin 32 / 40 (loppukuva 2 ja kaksi luonnosta 15 + 15). Koko työ 67 / 270, saldo 745. Kapteeni hyväksyi latausehdot itse.
- Odottaa Kapteenia: jatketaanko videota saumakokeen perusteella.

## 17.11.2026 ilta – vaihe 1a (uusi järjestys), PYSÄHDYS 1a

- Tehtävänanto: Perämiehen viesti "ensin ruuduilla näkyvä sisältö" (17.11.2026 illalla). Versioita A ja B, videoita ja näyttämöä ei jatketa. Higgsfieldissä vain tekstipromptit, ei latauksia.
- `df60f7d`:
  - Saarniverstaan sivun kaksi suuntaa: `nakymat/suunta-a.html` "Syy" ja `nakymat/suunta-b.html` "Iltavalo".
  - Bookingin uusi ilme: `nakymat/booking-asiakas.html` ja `nakymat/booking-yrittaja.html`.
  - Kuvat ja fontit (OFL-lisenssit `assets/fonts/`).
  - Kaappaukset ja tallenteet `_vertailu/vaihe1a/`, yleissivu `_vertailu/vaihe1a/index.html`.
  - `docs/booking-uusi-ilme.md`, `KUVAT.md`.
- `c561b74`: suunnan B jalkalappu siirretty, kaappaukset ja tallenteet uusittu.
- Higgsfield: 6 kuvaa (Nano Banana Pro 2K, napin hinta 2), 12 / 40 krediittiä. Saldo 968,75.
  - Saldosta oli vaiheen 3 jälkeen käytetty 91,25 tämän istunnon ulkopuolella.
- Kaappausajoissa ei konsolivirheitä, ulkoisia pyyntöjä eikä vaakavieritystä.
- Paikallinen esikatselu: http://localhost:5310 (python http.server). Kolme välilehteä auki Kapteenin Chromessa.
- Odottaa Kapteenia: sivun suunnan ja Booking-näkymän valinta.

## 17.11.2026 ilta – vaihe 3 ("Yön työt" v3) mallikierros, PYSÄHDYS 3

- Tehtävänanto: Perämiehen "Yön työt" versio 3 (17.11.2026 illalla). Se korvaa vaiheen 2 suuntavalinnan. Vaiheet 5 ja 6 ennallaan.
- `db33dfa`:
  - Saarniverstaan etusivu ja kolme puhelinnäkymää (`nakymat/`).
  - Yhteiset materiaalit (`_video/materiaali/`, 4 PNG).
  - Vertailusivu `_vertailu/vaihe3/index.html`: koodiversio ja versio A, asettelut A ja B, verstaskuvat a, b ja c.
  - Materiaalisivu, työkalut, `KUVAT.md`, `docs/korona-aineisto.md` sekä Geist-fontit (OFL).
- `fd45abe`:
  - 68 kaappausta kolmessa koossa (`_vertailu/vaihe3/kaappaukset/`).
  - Kontrasti AA kaikissa 57 mittauksessa (19 jakson hetkeä × 3 kokoa).
  - Neljä näyttötallennetta koossa 853×400 (`_vertailu/vaihe3/tallenteet/`).
  - Kaappausajoissa ei konsolivirheitä, ulkoisia pyyntöjä eikä vaakavieritystä.
- Higgsfield: koodiversio 7,5 krediittiä, versio A 8 (A1 ×2, A2 ×2). Saldo 1072, käytetty 23 / 270.
- Versio A:n video (A3) on tekemättä. Higgsfield vaatii videopuolen latauksessa "Media upload agreement" -ehtojen hyväksynnän, eikä niitä hyväksytty. Napin hinta: 480p, 8 s = 24. Sivulla on videon tilalla alku- ja loppukuva ristiinhäivytyksellä.
- Versio B: Mousen paketti ei ole tullut.
- Odottaa Kapteenia:
  - version ja asettelun valinta
  - läppärin sivun ja kolmen näkymän hyväksyntä
  - päätös Higgsfieldin latausehdoista (A3)
  - Mousen paketti

## 17.11.2026 – vaihe 2 valmis, PYSÄHDYS 2

- Kapteeni hyväksyi pysähdyksessä 1: katto 270, mallit Nano Banana 2 1k → Nano Banana Pro 2k → Seedance 2.5 (luonnos ensin) ja Kling 3.0 -luonnos rinnalle, jos mahtuu varaukseen. Generointi Higgsfieldin verkkosivulla Chromessa Kapteenin kirjautumisella.
- `8728b80`: vertailusivu `_vertailu/vaihe2/index.html`, fontti `assets/fonts/schibsted-grotesk-variable.woff2` (purettu ilmeen 3 tiedostosta), työkalut `_vertailu/tyokalut/`.
- `6df5990`: viisi luonnoskuvaa (1, 2, 4, 5, 6), 15 kuvakaappausta, `KUVAT.md` ja kontrastitulokset.
  - Nano Banana 2, 1K, 16:9: napin hinta 1,5 krediittiä, sama veloitus saldosta.
  - Kuva 3 (Rakennusvaihe) epäonnistui kahdesti, ja krediitit palautettiin.
  - Kontrasti AA kaikissa 15 kaappauksessa. Ei konsolivirheitä, ei ulkoisia pyyntöjä, ei vaakavieritystä.
- Higgsfield: saldo 1087,5, käytetty 7,5 / 270.
- Fontin OFL-lisenssiteksti lisätään viimeistään vaiheessa 5.
- Odottaa Kapteenia: suunnan valinta ja päätös kuvasta 3.

## 17.11.2026 – vaihe 1 valmis, PYSÄHDYS 1

- Repo `youtubeautoai70/sinoetic-com` luotu julkisena. `gh auth status`: youtubeautoai70.
- `main` (pushattu): `84e963d` CLAUDE.md, `e3dee11` README.
- `landing-v1` (pushattu):
  - `70e697f` `_aineisto/`: CODE-VIESTI.md, ilme3-ensinakyma.html, sulava-vieritys.js. Kopiot tarkistettu tavu tavulta alkuperäisiä vastaan.
  - `cb9ff3c` `docs/vaihe1-kulut.md`: hinnat ja kulusuunnitelma, kattoehdotus 270.
- Higgsfield: saldo 1095 krediittiä (Plus), tässä ajossa käytetty 0.
- Tämän istunnon Higgsfield-yhteys ei generoi eikä näytä hintoja. Hinnat luettu julkiselta hintasivulta.
- Odottaa Kapteenia: krediittikatto, mallit ja generointitapa.
