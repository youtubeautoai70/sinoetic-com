# Avoimet kysymykset – sinoetic.com v13 (SOS WT-163)

Kirjattu 1.12.2026, haara `v13-ulkoasu`. Vastaukset antaa Kapteeni, ellei toisin mainita. Code ei ole arvannut näitä: kohdissa, joissa työ piti tehdä, on käytetty alla kerrottua oletusta.

## V5 – tallilaskuri välilehdeksi

1. **Tallilaskurin pohja ja tunnistettavuus.** Sivulla on jo tallilaskuri:
   - `LkTalli`, "Talliyritys", `demo.sinoetic.com/tallilaskuri`
   - katto × verhous × sävy, 9 × 6,5 m, pohjahinta 14 900 €
   - se vuorottelee keittiölaskurin kanssa

   Kysymykset:
   - Onko tämä "Näppärän tallidemo", jota tehtävä tarkoittaa, vai tuleeko uusi pohja? Jos uusi, mistä?
   - Kuka tarkistaa, ettei yritys ole tunnistettavissa (nimi, mallit, hinnat ja mitat, kuvien ympäristö, kuvien metatiedot)?

   Kuva: `_vertailu/v13/kuvat/v5-tallidemo-nykyinen-1280x600at1.5.png`.
2. **Välilehtien paikka.** Vaihtoehdot ovat suunnitelmassa (`docs/suunnitelma-v13.md`, V5):
   - (a) kortin tekstin alla, jolloin kortti kasvaa noin 40 px
   - (b) selainkehyksen osoiterivin kohdalla
   - (c) demosivun ylävalikon paikalla

   Ehdotus: b, koska kortin koko säilyy.

## V3 – Sointi One

3. **Mitä "alkuosa" tarkoittaa?** Toteutuksessa ensimmäinen liike (kuulokkeiden lento) alkaa 1,5 s siitä, kun puhelin tulee näkyviin (ennen 2,2 s). Ensimmäinen napautus tulee lennon jälkeen, 6,9 s kohdalla (ennen 7,5 s), koska lento kestää noin 4 s, eikä lentoa muutettu. Jos alkuosalla tarkoitetaan aikaa ensimmäiseen napautukseen, lentoa pitää lyhentää tai siirtää. Kumpi tulkinta on oikea?

## V4 – hintalaskuri

4. **Mitä "Pyydä tarjous tästä keittiöstä/tallista" tekee kävijälle?** Esittelyssä nappi näyttää "Tarjouspyyntö lähetetty", mikä olisi kävijälle harhaanjohtava. Nyt nappi ei ole kävijälle painettava. Vaihtoehdot:
   - pysyy ennallaan
   - vie Yhteys-osioon
   - näyttää tekstin, että kyseessä on esimerkki (teksti Jerryltä)

## V1 – ulkoasu ja intro

5. **Intro-animaation vaikutus** (index.html on lukittu, eikä sitä muutettu). Sukelluksen aikana:
   - kannettavan ruudulla näkyy uusi v13-sivu valkoisella reunuksella (ensinäkymä on kortti reunavälin kanssa)
   - kohtauksen oma tähtipöly näkyy ja häviää lopussa, koska sivulla ei enää ole tähtiä
   - kohtauksen otsikko on pienempi (seuraa sivua)

   Pienin ehdotettu muutos: hyväksytään sellaisenaan, tai index.html:n TILA-tyyliin yksi sääntö, joka tekee ensinäkymästä kohtauksen ajaksi täysleveän (esim. `html.k3 .s-hero{margin:0;border-radius:0;height:100svh}`). Silloin lopussa voi näkyä nykäys korttimuotoon. Lisäksi voidaan piilottaa kohtauksen tähtipöly ja kuvata k3-palat uudelleen. Mikä valitaan?
6. **Puhelimen selainpalkin väri.** `theme-color` on #04070A (tumma), mutta sivu on nyt valkoinen ja ensinäkymä tumma kortti. Pidetäänkö tumma palkki, vai vaihdetaanko valkoiseksi?

## V2 – projektikortti

7. **60 %:n ehto pysäyttää myös.** Kortti etenee vain, kun siitä näkyy vähintään 60 % (tai 60 % näkymän korkeudesta), ja pysähtyy alle sen. Onko pysähtyminen jo alle 60 %:ssa toivottu, vai pitäisikö pysähtyä vasta, kun kortti on kokonaan poissa näkyvistä?
8. **Jerry tarkistaa projektikortin tekstit:**
   - "Projekti"
   - "Yrityksesi uudet verkkosivut"
   - "Vaihe x / 4"
   - vaihepainikkeiden aria-nimet "Vaihe n: …" (n = vaiheen numero, perässä vaiheen otsikko)

   Ne on otettu prototyypistä, eikä niitä ole tehtävänannossa.
9. **Jos JavaScript ei toimi,** Näin se etenee -listaa ei näy, koska prototyypin tyyli piilottaa listan ja kortti rakennetaan skriptillä. Hyväksytäänkö, vai näytetäänkö lista ilman skriptiä?
