# Avoimet kysymykset – sinoetic.com v13 (SOS WT-163 ja WT-165)

Päivitetty 1.12.2026 välitavoitteiden V6–V10 jälkeen, haara `v13-ulkoasu`. Vastaukset antaa Kapteeni, ellei toisin mainita. Code ei ole arvannut näitä: kohdissa, joissa työ piti tehdä, on käytetty alla kerrottua oletusta, ja se on helppo perua.

## Avoimet

1. **Tallin kuvat: 27 uutta samasta kuvasarjasta (tehty oletuksella, vahvista).**
   - Sivulla oli kuva vain 9 talliyhdistelmälle 36:sta (katto × verhous × sävy), koska vanha automaattinen esittely kävi läpi vain ne. Kun kävijä valitsee itse, 27 yhdistelmää olisi näyttänyt rikkinäisen kuvan.
   - V9 lisäsi puuttuvat 27 kuvaa samasta sarjasta, josta nykyiset 9 on tehty (`sinoetic-demotehdas`, haara `nappara-valitsin-kuvat`, `valitsin/dist/kuvat/esimerkki/kokonaiset/<yhdistelmä>-1600.webp`, pienennetty kokoon 1440 × 804 kuten nykyiset).
   - Vahvistettava: saako sarjan loput kuvat olla sinoetic.comissa (tunnistettavuus, Jerryn repo)? Jos ei, vaihtoehto on rajata tallin valinnat tai tehdä uudet kuvat.
   - Peruminen: poista tiedostot `kuvat/talli-*.webp`, joita ei ollut commitissa `794e9da`, ja niiden rivit `window.__DATA.TK`:sta.
2. **Intro uusilla teksteillä ja v13-ulkoasulla (vain selvitys tehty, index.html:n animaatioon ei koskettu).**
   - Intro näyttää yhä lauseen "Jos sen voi kuvitella, sen voi rakentaa." läppärin yllä, ja lause siirtyy sukelluksessa sivun otsikon paikalle. Sukelluksen lopussa se vaihtuu sivun uuteen otsikkoon "Kotisivut ja konfiguraattorit yrityksille." (vaihto näkyy noin 4,7–4,9 s kohdalla).
   - Lisäksi ennallaan: valkoinen reunus ja tähtipöly sukelluksessa (v13-ulkoasu).
   - Päätettävä: mihin intro sovitetaan. Vaihtoehdot ja työmääräarvio ovat raportissa `_vertailu/v13/RAPORTTI-v13-jatko.md`.
3. **Pääotsikko puhelimella kolmella rivillä.** Tietokoneella ja tabletilla rivit ovat "Kotisivut ja konfiguraattorit" / "yrityksille.". Alle noin 430 px:n leveydellä ensimmäinen rivi ei mahdu (fontti 28–30 px), joten rivit ovat "Kotisivut ja" / "konfiguraattorit" / "yrityksille.". Sana ei katkea eikä mikään vuoda yli. Hyväksytäänkö, vai pienennetäänkö puhelimen otsikkoa?
4. **Vihje "Kokeile itse" pienessä laskurissa (oletus).** Puhelimella laskuri skaalataan kokonaisena noin kolmasosaan, jolloin 34 px:n piste olisi 11 px ja teksti 6 px. Vihje suurenee siksi pienessä laskurissa niin, että piste on ruudulla noin 21 px ja teksti noin 10 px. Tietokoneella koko on prototyypin mukainen. Lisäksi vihje häviää painalluksesta (click) eikä kosketuksen alusta, jotta sivun vieritys sormella laskurin päältä ei poista sitä. Peruminen: yksi CSS-arvo (`.lk-vihje`, `scale(...)`).
5. **Tekstit, joita ei tässä muutettu (käydään läpi myöhemmin).** Vanhaa sanastoa on yhä: kuvausteksti (meta description), Palvelut-osion kuvausteksti, korttien tunnisteet ja tekstit, lomakkeen vaihtoehdot, alatunnisteen rivi "Verkkosivut ja tekoälyratkaisut yrityksille." ja alatunnisteen linkit sekä laskurin sisäinen merkintä "Hintalaskuri · Sinoetic". Etusivun tekstiosio (V10) generoidaan sivusta, joten se päivittyy itsestään, kun tekstit vaihdetaan.
6. **Puhelimen selainpalkin väri.** `theme-color` on #04070A (tumma), mutta sivu on valkoinen ja ensinäkymä tumma kortti. Pidetäänkö tumma palkki, vai vaihdetaanko valkoiseksi?
7. **Projektikortti pysähtyy alle 60 %:ssa.** Näin se etenee -kortti etenee vain, kun siitä näkyy vähintään 60 %. Onko pysähtyminen jo alle 60 %:ssa toivottu?
8. **Ilman JavaScriptiä sivu.html:n Näin se etenee -lista on piilossa.** Etusivulla tämä ei enää haittaa, koska kävijä ilman JavaScriptiä näkee tekstisivun (V10). Jos sivu.html avataan suoraan ilman JavaScriptiä, listaa ei näy. Hyväksytäänkö?
9. **Yhtiötiedot (WT-161).** JSON-LD:ssä ei ole `legalName`-, `vatID`-, `address`- eikä `logo`-kenttää. Etusivun tekstiosiossa näkyy alatunnisteen rivi sellaisenaan ("© 2026 Sinoetic · Arvilommi Group, Y-tunnus 3630340-9"), koska osio generoidaan sivusta. Se vaihtuu, kun alatunniste vaihdetaan.

## Ratkaistut (Kapteeni 1.12.2026)

- Tallilaskurin pohja: sivulla jo oleva Talliyritys-laskuri, luvut 9 × 6,5 m ja 14 900 € jäävät.
- Napit Keittiö / Autotalli: laskurin ulkopuolelle kortin otsikkoriville (prototyyppi v3), ei osoiteriville.
- Tarjousnappi: avaa myyjän näkymän (prototyyppi v3), ei yhteydenottolomaketta.
- Kuvake: iso piste kuvan keskellä ja teksti "Kokeile itse" (prototyyppi v3).
- Työtason lähikuva: K1-prototyypin mukaan, kuvat erillisinä tiedostoina. Kapteeni katsoo valmiista haarasta.
- Puhelin: laskuri skaalataan kokonaisena kuten ennen.
- Sointi One: automaattinen esittely jäi V3:n ajoituksiin (ensimmäinen liike 1,5 s), ei uutta päätöstä.
- Tekstit: Kapteenin valitsemat viisi kohtaa (V8). Erillistä Jerryn kierrosta ei tarvita tässä tehtävässä.
- `tila-v13` yhdistetty haaraan `landing-v1` (`9ecec3f`).
- WT-165: tekstiosio etusivulle, kävijä ilman JavaScriptiä saa nähdä tekstisivun, lukittua index.html:ää sai muuttaa nimetyillä riveillä.
