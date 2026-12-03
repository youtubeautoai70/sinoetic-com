/* Sinoetic: etusivun elävät esimerkit (konfiguraattori, verkkokauppa, AI-chatbot, laite), lomake, ensinäkymän tausta, sulava vieritys
   ja Näin se etenee -vaiheet. Etusivun kaksi skriptiä sellaisinaan; lisätty vain tarkistukset, joilla kukin osa käynnistyy vain,
   jos sen HTML on sivulla. Ks. _yoajo/runko/OHJE.md. */
window.__teeLk=function(setTimeout,clearTimeout){
/* Kuvat ovat erillisiä tiedostoja. LkValmiit odottaa, että kuvat on ladattu ja purettu, ja kutsuu sitten f:ää (valmiille kuville heti):
   näin vanha kuva pysyy näkyvissä, kunnes uusi on valmis. LkEsilataa hakee kuvat välimuistiin etukäteen. */
function LkValmiit(kuvat,f){var n=kuvat.length;if(!n){f();return;}
  kuvat.forEach(function(i){function ok(){if(--n==0)f();}if(i.decode)i.decode().then(ok,ok);else{i.addEventListener("load",ok,{once:true});i.addEventListener("error",ok,{once:true});}});}
function LkEsilataa(o){for(var x in o){var i=new Image();i.decoding="async";i.src=o[x];}}
function LkKohtaus(el,C){
  var $=function(s){return el.querySelector(s)};
  el.innerHTML='<div class="lk-sel"><i></i><i></i><i></i><span><svg viewBox="0 0 10 10"><path d="M3 4.500V3a2 2 0 014 0v1.500M2.200 4.500h5.600v4H2.200z" fill="none" stroke="currentColor" stroke-width="1"/></svg>'+C.osoite+'</span><em></em></div>'+
   '<div class="lk-nav"><b><i></i>'+C.yritys+'</b>'+C.valikko.map(function(v,i){return "<span"+(i==2?' class="on"':"")+">"+v+"</span>"}).join("")+"<u>"+C.ylanappi+"</u></div>"+
   '<div class="lk-runko"><div class="lk-vasen"><div class="lk-kuva"><div class="lk-merkki"></div><div class="lk-havainne">Havainnekuva · päivittyy valintojen mukaan</div></div>'+
   '<div class="lk-vaiheet" style="grid-template-columns:repeat('+C.VA.length+',1fr)"></div><div class="lk-kysymys"><div><b class="lk-q"></b><small class="lk-q2"></small></div><span class="lk-edell" role="button" tabindex="0">‹ Edellinen</span><span class="lk-seur" role="button" tabindex="0">Seuraava ›</span></div><div class="lk-kortit"></div></div>'+
   '<aside class="lk-oikea"><small class="lk-ots">'+C.omasi+'</small><div class="lk-nimi"></div><div class="lk-hintaots"><small>Hinta-arvio</small><i>Esimerkkihinta</i></div>'+
   '<div class="lk-hinta"><span>noin</span> <b class="lk-hintaluku"></b> <span>€</span></div><div class="lk-kk">tai alkaen <b class="lk-kkluku"></b> €/kk · 60 kk</div><dl class="lk-erittely"></dl>'+
   '<p class="lk-huom">'+C.huom+'</p><div class="lk-cta" role="button" tabindex="0">'+C.cta+'</div><div class="lk-linkit"><span>Kopioi linkki</span><span>Tallenna PDF</span></div><div class="lk-sino">Konfiguraattori · <b>Sinoetic</b></div></aside></div>';
  var kuva=$(".lk-kuva"),merkki=$(".lk-merkki"),runko=$(".lk-runko"),cta=$(".lk-cta"),VA=C.VA,T={},nyt=0,hinta=0,anim=null,myyja=null,lahi=null;
  C.kuvat(kuva,merkki);
  function kopio(o){var r={};for(var k in o)r[k]=o[k];return r;}
  function opt(v,id){for(var i=0;i<VA.length;i++)if(VA[i].id==v)for(var j=0;j<VA[i].o.length;j++)if(VA[i].o[j][0]==id)return VA[i].o[j];}
  function eur(x){return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g," ");}
  function summa(){return C.pohja+VA.reduce(function(s,v){return s+(v.o.length?opt(v.id,T[v.id])[2]:0)},0);}
  function lyhyt(v){var o=opt(v,T[v]);return o[4]||o[1];}                                        /* valinnan lyhyt nimi, sama kuin vaiherivillä */
  function hintateksti(x){return typeof x=="number"?(x?eur(x)+" €":"sisältyy"):x;}
  function vaiheet(){$(".lk-vaiheet").innerHTML=VA.map(function(v,i){var a=v.o.length?lyhyt(v.id):(nyt==VA.length-1?"Valmis":"–");
    return '<div class="'+(i==nyt?"on":"")+(i<nyt?" tehty":"")+'" role="button" tabindex="0" data-vi="'+i+'"'+(i==nyt?' aria-current="step"':'')+'><small>'+v.n+"</small><b>"+a+"</b></div>";}).join("");lahikuva();}
  function kortit(){var v=VA[nyt];$(".lk-q").textContent=v.q;$(".lk-q2").textContent=v.q2;$(".lk-kortit").classList.toggle("n4",v.o.length>=4);
    $(".lk-kortit").innerHTML=v.o.map(function(o,i){return '<div class="lk-kortti'+(T[v.id]==o[0]?" on":"")+'" role="button" tabindex="0" aria-pressed="'+(T[v.id]==o[0])+'" data-id="'+o[0]+'" style="animation-delay:'+(i*60)+'ms"><img src="'+C.THU[o[3]]+'" alt="" width="96" height="74" loading="lazy" decoding="async"><div><b>'+o[1]+"</b><em"+(o[2]?"":' class="sis"')+">"+(o[2]?"+ "+eur(o[2])+" €":"Sisältyy")+"</em></div></div>";}).join("")||
     '<div class="lk-kortti lk-valmis"><div><b>Valintasi on tallessa</b><em>Myyjä näkee saman kuvan ja erittelyn kuin sinä.</em></div></div><div class="lk-kortti lk-valmis"><div><b>Vastaus yhden arkipäivän kuluessa</b><em>Saat tarjouksen sähköpostiisi.</em></div></div>';}
  function erittely(vilkku){$(".lk-erittely").innerHTML=C.rivit(T,opt).map(function(r){return '<div class="'+(r[2]&&r[2]==vilkku?"vilkku":"")+'"><dt>'+r[0]+"</dt><dd>"+hintateksti(r[1])+"</dd></div>";}).join("");
    if(vilkku)setTimeout(function(){var e=el.querySelector(".vilkku");if(e)e.classList.remove("vilkku");},60);}
  function hintaan(uusi,heti){var a=hinta,t0=performance.now();hinta=uusi;cancelAnimationFrame(anim);
    function f(t){var k=heti?1:Math.min(1,(t-t0)/650);k=1-Math.pow(1-k,3);var x=a+(uusi-a)*k;$(".lk-hintaluku").textContent=eur(Math.round(x/10)*10);$(".lk-kkluku").textContent=eur(x/60);if(k<1)anim=requestAnimationFrame(f);}f(t0);}
  function aseta(vi,id,heti){nyt=vi;var v=VA[vi];if(id)T[v.id]=id;vaiheet();kortit();C.piirra(T,heti);var n=C.nimi(T,opt);merkki.textContent=n[0];$(".lk-nimi").textContent=n[1];erittely(heti?null:v.id);hintaan(summa(),heti);}
  function nollaa(){suljeMyyja(true);T=kopio(C.alku);aseta(0,null,true);}
  function lataa(kaikki){C.lataa(T,kaikki);}                                                      /* kuvat: nykyinen tila, kaikki=true myös muut vaihtoehdot */

  /* Lähikuva (C.lahi, keittiön työtaso): näkyy kuvan oikeassa yläkulmassa, kun sen vaihe on auki, ja vaihtuu valinnan mukaan.
     Kuvat ladataan vasta, kun vaihe avataan ensimmäisen kerran. */
  function lahikuva(){
    var L=C.lahi;if(!L)return;
    var auki=VA[nyt].id==L.vaihe;
    if(!lahi){if(!auki)return;
      lahi=document.createElement("figure");lahi.className="lk-lahi";
      lahi.innerHTML='<img alt="" src="'+L.pohja+'">'+Object.keys(L.kalvot).map(function(k){return '<img alt="" class="pois" data-k="'+k+'" src="'+L.kalvot[k]+'">';}).join("")+"<figcaption>"+L.teksti+"</figcaption>";
      kuva.appendChild(lahi);void lahi.offsetWidth;}
    [].forEach.call(lahi.querySelectorAll("img[data-k]"),function(i){i.classList.toggle("pois",i.getAttribute("data-k")!=T[L.vaihe]);});
    lahi.classList.toggle("auki",auki);
  }

  /* Myyjän näkymä: tarjousnappi näyttää, millaisena tarjouspyyntö tulisi myyjälle. Valinnat, hinnat ja kuva tulevat laskurin tilasta,
     asiakkaan tiedot ovat esimerkkitietoja. Mitään ei lähetetä, eivätkä näkymän napit tee mitään. Esc tai Takaisin sulkee. */
  function avaaMyyja(){
    if(myyja)return;
    var m=document.createElement("div");m.className="lk-myyja";m.tabIndex=-1;m.setAttribute("role","region");m.setAttribute("aria-label","Myyjän näkymä");
    m.innerHTML='<div class="lk-m-yla"><button type="button" class="lk-m-takaisin">‹ Takaisin laskuriin</button><span class="lk-m-merkki">Myyjän näkymä</span></div>'+
      '<div class="lk-m-kortti"><div class="lk-m-vasen"><div class="lk-m-ots"><i></i><b>Uusi tarjouspyyntö</b><span>juuri nyt</span></div><div class="lk-m-kuva"></div>'+
      '<p class="lk-m-h">Asiakas</p><dl class="lk-m-as"><dt>Nimi</dt><dd>Matti Meikäläinen</dd><dt>Puhelin</dt><dd>040 123 4567</dd><dt>Sähköposti</dt><dd>matti.meikalainen@esimerkki.fi</dd><dt>Paikkakunta</dt><dd>Tampere</dd></dl></div>'+
      '<div class="lk-m-oikea"><p class="lk-m-h">'+C.tuote+' · valinnat ja hinnat</p><p class="lk-m-nimi">'+C.nimi(T,opt)[1]+'</p><table class="lk-m-taulu"><tbody>'+
      C.rivit(T,opt).map(function(r){return "<tr><td>"+r[0]+"</td><td>"+(r[2]?lyhyt(r[2]):"")+"</td><td>"+hintateksti(r[1])+"</td></tr>";}).join("")+'</tbody></table>'+
      '<div class="lk-m-summa"><span>Hinta-arvio yhteensä</span><b>noin '+eur(Math.round(summa()/10)*10)+' €</b></div><p class="lk-m-kk">tai alkaen '+eur(summa()/60)+' €/kk · 60 kk</p><p class="lk-m-huom">'+C.huom+'</p>'+
      '<div class="lk-m-napit"><span>Soita asiakkaalle</span><span>Lähetä tarjous</span></div><p class="lk-m-esim">Esimerkkitiedot</p></div></div>';
    var kl=kuva.cloneNode(true);[].forEach.call(kl.querySelectorAll(".lk-merkki,.lk-havainne,.lk-lahi"),function(e){e.remove();});
    m.querySelector(".lk-m-kuva").appendChild(kl);
    runko.appendChild(m);$(".lk-vasen").inert=true;$(".lk-oikea").inert=true;myyja=m;
    void m.offsetWidth;m.classList.add("on");m.querySelector(".lk-m-takaisin").focus({preventScroll:true});
  }
  function suljeMyyja(heti){
    if(!myyja)return;var m=myyja;myyja=null;$(".lk-vasen").inert=false;$(".lk-oikea").inert=false;
    if(heti){m.remove();return;}
    m.classList.remove("on");window.setTimeout(function(){m.remove();},300);
  }
  function takaisin(){suljeMyyja();cta.focus({preventScroll:true});}

  nollaa();
  /* Kävijä käyttää laskuria itse: vaiheet, vaihtoehdot, Edellinen/Seuraava ja tarjousnappi ovat painikkeita (hiiri, kosketus, Enter ja välilyönti).
     Vain click ja keydown: kosketus ei estä sivun vieritystä. Laskuri ei liiku itsestään. */
  function kohdista(sel){var e=el.querySelector(sel);if(e&&e.focus)e.focus({preventScroll:true});}
  function toiminto(e){
    var t=e.target.closest&&e.target.closest("[data-vi],[data-id],.lk-edell,.lk-seur,.lk-cta,.lk-m-takaisin");if(!t||!el.contains(t))return;
    if(t.classList.contains("lk-cta")){avaaMyyja();return;}
    if(t.classList.contains("lk-m-takaisin")){takaisin();return;}
    var fokus=t===document.activeElement;
    if(t.hasAttribute("data-vi")){nyt=+t.getAttribute("data-vi");vaiheet();kortit();if(fokus)kohdista('[data-vi="'+nyt+'"]');}
    else if(t.hasAttribute("data-id")){var id=t.getAttribute("data-id");aseta(nyt,id);if(fokus)kohdista('.lk-kortti[data-id="'+id+'"]');}
    else{var u=nyt+(t.classList.contains("lk-seur")?1:-1);if(u>=0&&u<VA.length){nyt=u;vaiheet();kortit();}}
  }
  el.addEventListener("click",toiminto);
  el.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&myyja){takaisin();return;}
    if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute&&e.target.getAttribute("role")==="button"){e.preventDefault();toiminto(e);}});
  return {nollaa:nollaa,suljeMyyja:suljeMyyja,lataa:lataa};
}
function LkKeittio(KUV,THU){
  var LY=["valitila","ovet-savi","ovet-sininen","ovet-pahkina","taso-kompakti","taso-kivi","taso-keraaminen","koneet-parempi","koneet-paras","saareke","saareke-ovet-savi","saareke-ovet-sininen","saareke-ovet-pahkina","saareke-taso-kompakti","saareke-taso-kivi","saareke-taso-keraaminen","led-2"],KAIKKI=["pohja"].concat(LY),IM={},ladataan=false,kerta=0;
  function hae(n){var i=IM[n];if(!i.getAttribute("src"))i.src=KUV[n];return i;}
  var OV={valkoinen:"Valkoinen",savi:"Savenharmaa",sininen:"Yönsininen",pahkina:"Pähkinäviilu"},TA={laminaatti:"laminaattitaso",kompakti:"kompaktitaso",kivi:"kivitaso",keraaminen:"keraaminen taso"};
  return {osoite:"demo.sinoetic.com/keittiolaskuri",yritys:"Keittiöyritys",valikko:["Mallisto","Referenssit","Hinta-arvio","Yhteys"],ylanappi:"Varaa suunnitteluaika",omasi:"Keittiösi",tuote:"Keittiö",
   huom:"Sisältää kalusteet, asennuksen ja toimituksen. Hinta tarkentuu mittauksessa.",cta:"Pyydä tarjous tästä keittiöstä",pohja:7900,THU:THU,
   alku:{ovet:"valkoinen",taso:"laminaatti",saareke:"ei",valo:"ei",koneet:"perus"},
   VA:[{id:"ovet",n:"Ovet",q:"Millaiset ovet?",q2:"Ovi määrää keittiön ilmeen.",o:[["valkoinen","Valkoinen kalustelevy",0,"o-valkoinen","Valkoinen"],["savi","Maalattu, savenharmaa",700,"o-savi","Savenharmaa"],["sininen","Maalattu, yönsininen",700,"o-sininen","Yönsininen"],["pahkina","Pähkinäviilu",1900,"o-pahkina"]]},
    {id:"taso",n:"Työtaso",q:"Mikä työtaso?",q2:"Taso näkyy kuvassa ja hinnassa heti.",o:[["laminaatti","Laminaatti",0,"t-laminaatti"],["kompakti","Kompaktilaminaatti",900,"t-kompakti"],["kivi","Kvartsikivi",2400,"t-kivi"],["keraaminen","Keraaminen",3100,"t-keraaminen"]]},
    {id:"saareke",n:"Saareke",q:"Lisätäänkö saareke?",q2:"Saareke tuo laskutilaa ja säilytystä.",o:[["ei","Ei saareketta",0,"s-ei"],["kylla","Saareke, 3 kaappia",3800,"s-kylla"]]},
    {id:"valo",n:"Valaistus",q:"Valaistus",q2:"Työvalo yläkaappien alle.",o:[["ei","Ei lisävalaistusta",0,"v-ei"],["led","LED-työvalot",650,"v-led"]]},
    {id:"koneet",n:"Kodinkoneet",q:"Kodinkoneet",q2:"Koneet vaihtuvat kuvassa paketin mukaan.",o:[["perus","Peruspaketti",0,"k-perus"],["parempi","Parempi paketti",1400,"k-parempi"],["paras","Paras paketti",3200,"k-paras"]]},
    {id:"yht",n:"Yhteenveto",q:"Valmis lähetettäväksi",q2:"Myyjä saa valintasi ja kuvan keittiöstäsi.",o:[]}],
   lahi:{vaihe:"taso",teksti:"Lähikuva ylhäältä",pohja:"../kuvat/keittio-lahi-pohja.webp",kalvot:{kompakti:"../kuvat/keittio-lahi-kompakti.webp",kivi:"../kuvat/keittio-lahi-kivi.webp",keraaminen:"../kuvat/keittio-lahi-keraaminen.webp"}},
   kuvat:function(kuva,merkki){KAIKKI.forEach(function(n){var i=document.createElement("img");i.alt="";i.decoding="async";i.className=(n=="pohja"||n=="valitila"?"":"pois")+(n=="led-2"?" lisa":"");kuva.insertBefore(i,merkki);IM[n]=i;});},
   /* Kuvia ei ladata ennen kuin laskuri pyytää (lataa): ensin nykyisen tilan kerrokset, kaikki=true hakee loputkin kerrokset ja pikkukuvat valmiiksi. */
   lataa:function(T,kaikki){ladataan=true;this.piirra(T);if(kaikki){KAIKKI.forEach(hae);LkEsilataa(THU);}},
   piirra:function(T){var on={pohja:1,valitila:1};if(T.ovet!="valkoinen")on["ovet-"+T.ovet]=1;if(T.taso!="laminaatti")on["taso-"+T.taso]=1;if(T.koneet!="perus")on["koneet-"+T.koneet]=1;
     if(T.saareke=="kylla"){on.saareke=1;if(T.ovet!="valkoinen")on["saareke-ovet-"+T.ovet]=1;if(T.taso!="laminaatti")on["saareke-taso-"+T.taso]=1;}if(T.valo=="led")on["led-2"]=1;
     var v=++kerta,kesken=ladataan?Object.keys(on).map(hae).filter(function(i){return !(i.complete&&i.naturalWidth);}):[];
     LkValmiit(kesken,function(){if(v==kerta)LY.forEach(function(n){IM[n].classList.toggle("pois",!on[n]);});});},
   nimi:function(T){var s=T.saareke=="kylla";return [OV[T.ovet]+" · "+TA[T.taso].replace(" taso","").replace("taso","")+(s?" · saareke":""),OV[T.ovet]+", "+TA[T.taso]+(s?" ja saareke":"")];},
   rivit:function(T,opt){var s=opt("saareke",T.saareke)[2],v=opt("valo",T.valo)[2];return [["Kalusteet ja ovet",7900+opt("ovet",T.ovet)[2],"ovet"],["Työtaso",opt("taso",T.taso)[2],"taso"],["Saareke",s||"–","saareke"],["Valaistus",v||"–","valo"],["Kodinkoneet",opt("koneet",T.koneet)[2],"koneet"]];}};
}
function LkTalli(KUV,THU){
  var KA={harja:"Harjakatto",lape:"Pulpettikatto",epasym:"Epäsymmetrinen katto"},VE={pysty:"pystypaneeli",vaaka:"vaakapaneeli",hirsi:"hirsipaneeli"},SA={musta:"musta",valkoinen:"valkoinen",ruskea:"ruskea",tummanharmaa:"tummanharmaa"},A,B,nakyy=null,vuoro=0,kerta=0,ladataan=false,naapuritkin=false;
  function avain(T){return T.katto+"-"+T.verhous+"-"+T.savy;}
  /* yhden valinnan päässä olevat yhdistelmät valmiiksi, ettei vaihto jää odottamaan latausta */
  function naapurit(T){var o={};[["katto",KA],["verhous",VE],["savy",SA]].forEach(function(r){for(var x in r[1])if(x!=T[r[0]]){var U={katto:T.katto,verhous:T.verhous,savy:T.savy};U[r[0]]=x;o[avain(U)]=KUV[avain(U)];}});LkEsilataa(o);}
  return {osoite:"demo.sinoetic.com/tallilaskuri",yritys:"Talliyritys",valikko:["Tallimallit","Toimitus","Hinta-arvio","Yhteys"],ylanappi:"Pyydä tarjous",omasi:"Autotallisi",tuote:"Autotalli",
   huom:"Kahden auton talli 9 × 6,5 m. Sisältää tallipaketin ja nosto-ovet, ei perustusta.",cta:"Pyydä tarjous tästä tallista",pohja:14900,THU:THU,
   alku:{katto:"harja",verhous:"pysty",savy:"musta"},
   VA:[{id:"katto",n:"Katto",q:"Minkä muotoinen katto?",q2:"Katon muoto vaihtuu kuvassa heti.",o:[["harja","Harjakatto",0,"k-harja"],["lape","Pulpettikatto",400,"k-lape"],["epasym","Epä\u00adsymmetrinen katto",900,"k-epasym","Epäsymmetrinen"]]},
    {id:"verhous",n:"Verhous",q:"Millainen verhous?",q2:"Paneelin suunta ja profiili näkyvät seinässä.",o:[["pysty","Pystypaneeli",0,"v-pysty"],["vaaka","Vaakapaneeli",300,"v-vaaka"],["hirsi","Hirsipaneeli",1800,"v-hirsi"]]},
    {id:"savy",n:"Sävy",q:"Minkä värinen talli?",q2:"Sävy maalataan tehtaalla valmiiksi.",o:[["musta","Musta",0,"s-musta"],["valkoinen","Valkoinen",0,"s-valkoinen"],["ruskea","Ruskea, kuultava",250,"s-ruskea","Ruskea"],["tummanharmaa","Tumman\u00adharmaa",0,"s-tummanharmaa","Tummanharmaa"]]},
    {id:"yht",n:"Yhteenveto",q:"Valmis lähetettäväksi",q2:"Myyjä saa valintasi ja kuvan tallistasi.",o:[]}],
   kuvat:function(kuva,merkki){A=document.createElement("img");B=document.createElement("img");A.alt=B.alt="";A.decoding=B.decoding="async";A.className=B.className="kokok";B.classList.add("pois");kuva.insertBefore(A,merkki);kuva.insertBefore(B,merkki);},
   /* Kuvia ei ladata ennen kuin laskuri pyytää (lataa): ensin nykyinen yhdistelmä, kaikki=true hakee myös naapuriyhdistelmät ja pikkukuvat. */
   lataa:function(T,kaikki){ladataan=true;this.piirra(T,nakyy===null);if(kaikki&&!naapuritkin){naapuritkin=true;naapurit(T);LkEsilataa(THU);}},
   piirra:function(T,heti){var k=avain(T);if(!ladataan||k==nakyy)return;
     var v=++kerta,uusi=heti?A:(vuoro?A:B),vanha=uusi==A?B:A;
     uusi.src=KUV[k];
     LkValmiit([uusi],function(){if(v!=kerta)return;nakyy=k;                                       /* vanha kuva pysyy, kunnes uusi on valmis */
       if(heti){A.classList.remove("pois");B.classList.add("pois");vuoro=0;}
       else{vuoro=1-vuoro;uusi.style.zIndex=1;vanha.style.zIndex=0;uusi.classList.remove("pois");setTimeout(function(){if(v==kerta)vanha.classList.add("pois");},620);}
       if(naapuritkin)naapurit(T);});},
   nimi:function(T){return [KA[T.katto]+" · "+VE[T.verhous]+" · "+SA[T.savy],KA[T.katto]+", "+VE[T.verhous]+", "+SA[T.savy]];},
   rivit:function(T,opt){return [["Tallipaketti 9 × 6,5 m",12500+opt("katto",T.katto)[2],"katto"],["Verhous",opt("verhous",T.verhous)[2],"verhous"],["Pintakäsittely",opt("savy",T.savy)[2],"savy"],["Nosto-ovet, 2 kpl",2400,null],["Perustus","ei sisälly",null]];}};
}
function LkOhjaus(root,KK,KT,TK,TT){
  var KOH={keittio:root.querySelector(".lk-kohtaus.keittio"),talli:root.querySelector(".lk-kohtaus.talli")},nyt="keittio";
  var LK={keittio:LkKohtaus(KOH.keittio,LkKeittio(KK,KT)),talli:LkKohtaus(KOH.talli,LkTalli(TK,TT))};
  KOH.talli.classList.add("piilo");
  /* Napit Keittiö / Autotalli ovat laskurin ulkopuolella kortin otsikkorivillä (.b-valinta). Kummankin laskurin valinnat säilyvät vaihdossa.
     Autotalli-napin huomiopiste (.uusi) häviää, kun jompaakumpaa nappia painetaan ensimmäisen kerran. */
  var valinta=root.closest(".b-ruutu").querySelector(".b-valinta");
  function nayta(k){
    if(k==nyt||!KOH[k])return;
    LK[nyt].suljeMyyja(true);KOH[nyt].classList.add("piilo");KOH[k].classList.remove("piilo");nyt=k;
    if(k=="talli")lataa(3);
    [].forEach.call(valinta.querySelectorAll("button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lk")==k);});
  }
  valinta.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;valinta.classList.remove("uusi");nayta(b.getAttribute("data-lk"));});
  /* Vihje "Kokeile itse" laskurin kuvan keskellä: häviää ensimmäisestä painalluksesta laskurin sisällä (click, ei pointerdown, jotta
     vieritys sormella laskurin päältä ei poista sitä). Jos kävijä painaa itse vihjettä, vaihtoehtokortit välähtävät kerran. */
  var vihje=root.querySelector(".lk-vihje");
  function vihjePois(e){
    if(!vihje||(e.type=="keydown"&&e.key!=="Enter"&&e.key!==" "))return;
    var osui=e.target.closest&&e.target.closest(".lk-vihje");
    vihje.remove();vihje=null;root.removeEventListener("click",vihjePois,true);root.removeEventListener("keydown",vihjePois,true);
    if(osui){var k=KOH[nyt].querySelector(".lk-kortit");k.classList.add("valahdys");window.setTimeout(function(){k.classList.remove("valahdys");},1000);}
  }
  root.addEventListener("click",vihjePois,true);root.addEventListener("keydown",vihjePois,true);
  /* Kuvien lataus vaiheittain: 1 = keittiön perustila (kortti lähestyy näkyvää aluetta), 2 = keittiön muut kerrokset ja tallin perustila
     (tyhjäkäynnillä tai ensimmäisestä kosketuksesta), 3 = tallin naapuriyhdistelmät (Autotalli-nappi). */
  var vaihe=0;
  function lataa(n){
    if(n>=1&&vaihe<1)LK.keittio.lataa(false);
    if(n>=2&&vaihe<2){LK.keittio.lataa(true);LK.talli.lataa(false);}
    if(n>=3&&vaihe<3)LK.talli.lataa(true);
    vaihe=Math.max(vaihe,n);
  }
  var tn=valinta.querySelector('[data-lk="talli"]');tn.addEventListener("pointerenter",function(){lataa(3);});tn.addEventListener("focus",function(){lataa(3);});
  return {nayta:nayta,lataa:lataa};
}

return LkOhjaus;};
window.__teeAv=function(setTimeout,clearTimeout){
function Avustaja(root,KUVA){
  var $=function(s){return root.querySelector(s)};
  var sis=$("#av-sis"),ehd=$("#av-ehd"),kentta=$("#av-kentta"),kirj=$("#av-kirj"),lah=$("#av-laheta");
  var T=[],kello=[13,56];
  function myoh(f,ms){T.push(setTimeout(f,ms));}
  function aika(){kello[1]++;if(kello[1]>59){kello[1]=0;kello[0]++;}return kello[0]+"."+(kello[1]<10?"0":"")+kello[1];}
  function lisaa(html,cls){var d=document.createElement("div");d.className=cls;d.innerHTML=html;sis.appendChild(d);return d;}
  var TAHTI='<svg class="av-tahti" viewBox="0 0 16 16"><path d="M8 .8C8.700 5 11 7.300 15.200 8 11 8.700 8.700 11 8 15.200 7.300 11 5 8.700 .8 8 5 7.300 7.300 5 8 .8Z"/></svg>';
  function nimi(){lisaa(TAHTI+"Tekoäly","av-nimi");}
  function botti(t){return lisaa(t+"<time>"+aika()+"</time>","av-v b");}
  var tilaEl=null;function tila(t){if(tilaEl){tilaEl.remove();tilaEl=null;}if(t)tilaEl=lisaa("<i></i>"+t,"av-tila");}
  function asiakas(t){return lisaa(t+"<time>"+aika()+" · luettu</time>","av-v a");}
  function ehdotukset(a){ehd.innerHTML=a.map(function(x,i){return '<span style="animation-delay:'+(i*70)+'ms">'+x+"</span>";}).join("");}
  var kirjEl=null;
  function kirjoittaa(on){if(on&&!kirjEl){kirjEl=lisaa("<i></i><i></i><i></i>","av-v b av-kirj");}else if(!on&&kirjEl){kirjEl.remove();kirjEl=null;}}
  function virta(el,teksti,ms,jalkeen){var osa=teksti.split(" "),i=0,ai=el.querySelector("time"),s=document.createElement("span");el.insertBefore(s,ai);
    (function f(){i++;s.textContent=osa.slice(0,i).join(" ");if(i<osa.length)T.push(setTimeout(f,ms));else if(jalkeen)jalkeen();})();}
  function nappaile(teksti,jalkeen){kentta.classList.add("akt");var i=0;(function f(){i++;kirj.textContent=teksti.slice(0,i);lah.classList.toggle("valmis",i>2);if(i<teksti.length)T.push(setTimeout(f,38+Math.random()*40));else T.push(setTimeout(jalkeen,420));})();}
  function laheta(jalkeen){lah.classList.add("paino");T.push(setTimeout(function(){lah.classList.remove("paino","valmis");kirj.textContent="";kentta.classList.remove("akt");T.push(setTimeout(jalkeen,140));},150));}
  var LAHDE='<svg viewBox="0 0 12 12"><path d="M3 1.500h4l2 2v7H3z M7 1.500v2h2" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  function kierros(){
    T.forEach(clearTimeout);T=[];   /* edellisen kierroksen kesken jääneet ketjut (kirjoitus, tekstin virta) eivät saa jatkua uuteen kierrokseen */
    sis.innerHTML="";kello=[13,56];kirjEl=null;tilaEl=null;ehd.innerHTML="";
    lisaa("<i>"+TAHTI+"</i><b>Hei, olen tekoälyavustaja.</b><p>Tunnen Keittiöyrityksen hinnaston, malliston ja kalenterin. Kysy mitä vain.</p><ul><li><b>Hinnat</b>arvio heti</li><li><b>Ajanvaraus</b>suoraan kalenteriin</li><li><b>24/7</b>myös iltaisin</li></ul>","av-tervetulo");
    ehdotukset(["Paljonko keittiö maksaa?","Varaa suunnitteluaika","Toimitusajat","Takuu"]);
    var t=2300;
    myoh(function(){var s=ehd.children[0];if(s)s.classList.add("v");},t); t+=380;
    myoh(function(){ehd.innerHTML="";asiakas("Paljonko keittiö maksaa?");},t); t+=800;
    myoh(function(){nimi();tila("Etsii hinnastosta…");},t); t+=1300;
    myoh(function(){tila(null);var b=botti("");virta(b,"Useimmat keittiömme maksavat asennettuna 8 000–20 000 €. Hintaan vaikuttavat eniten ovet, työtaso ja kodinkoneet. Tarkan arvion saat laskurilla parissa minuutissa.",55);},t); t+=2300;
    myoh(function(){lisaa('<img src="'+KUVA+'" alt=""><div><b>Keittiön hinta-arvio</b><small>6 valintaa · noin 2 minuuttia · ei sitoumusta</small><u>Avaa hintalaskuri →</u></div>',"av-kortti");lisaa(LAHDE+"Vastattu 2 sekunnissa · lähde: <b>hinnasto 11/2026</b>","av-lahde");},t); t+=900;
    myoh(function(){ehdotukset(["Mitä hintaan sisältyy?","Rahoitus","Toimitusajat"]);},t); t+=1900;
    myoh(function(){nappaile("Voinko varata ajan suunnittelijalle?",function(){laheta(function(){ehd.innerHTML="";asiakas("Voinko varata ajan suunnittelijalle?");});});},t); t+=3600;
    myoh(function(){nimi();tila("Tarkistaa suunnittelijoiden kalenterin…");},t); t+=1300;
    myoh(function(){tila(null);var b=botti("");virta(b,"Mielellään. Tapaaminen kestää noin 45 minuuttia. Sopiiko jokin näistä?",60);},t); t+=1100;
    myoh(function(){lisaa('<span>ti 24.11. klo 15.00<small>myymälä</small></span><span id="av-valinta">ke 25.11. klo 10.30<small>etäyhteys</small></span><span>to 26.11. klo 17.00<small>myymälä</small></span>',"av-ajat");},t); t+=2300;
    myoh(function(){var v=$("#av-valinta");v.classList.add("v");[].forEach.call(v.parentNode.children,function(c){if(c!==v)c.classList.add("him");});},t); t+=500;
    myoh(function(){asiakas("ke 25.11. klo 10.30");},t); t+=600;
    myoh(function(){nimi();tila("Varaa ajan ja lähettää vahvistuksen…");},t); t+=1300;
    myoh(function(){tila(null);lisaa('<i></i><div><b>Suunnitteluaika varattu</b><small>ke 25.11. klo 10.30 · etäyhteys · 45 min</small><small>Vahvistus ja linkki lähtivät sähköpostiisi.</small><em>Lisää kalenteriin</em></div>',"av-vahv");},t); t+=900;
    myoh(function(){botti("Haluatko, että lähetän suunnittelijalle etukäteen hinta-arviosi?");ehdotukset(["Kyllä, lähetä","Ei kiitos","Muuta aikaa"]);},t); t+=5200;
    myoh(kierros,t);
  }
  return {kaynnista:kierros,pysayta:function(){T.forEach(clearTimeout);T=[];},loppuun:function(){ /* pysäytyskuvaa varten */ }};
}

return Avustaja;};
window.__teePh=function(setTimeout,clearTimeout){
function Sointi(root){
  var $=function(s){return root.querySelector(s)};
  var tilap=$("#ph-tila"),sivu=$("#ph-sivu"),sormi=$("#ph-sormi"),top=$("#a-top"),hero=$("#a-hero"),arkki=$("#a-arkki"),osta=$("#a-osta"),kori=$("#a-kori"),
      kytkin=$("#a-kytkin"),db=$("#a-db"),palkki=$("#a-palkki"),tunnit=$("#a-h"),cv=$("#a-aallot"),cx=cv.getContext("2d"),
      T=[],Y=0,RUUTU=844,YLA=104,anc=0,ancT=0,kaynnissa=true;
  function myoh(f,ms){T.push(setTimeout(f,ms));}
  for(var i=0;i<16;i++)palkki.appendChild(document.createElement("i"));
  (function(){var s=$("#a-syvyys"),P=[[38,60,5,2.5,.45,11],[352,96,8,4,.3,14],[70,250,3,1,.55,9],[330,300,4,1.5,.5,12],[24,380,9,5,.22,16],[366,420,6,3,.35,13],[110,20,4,2,.4,10],[290,10,3,1,.5,15],[200,-6,6,3.5,.25,12],[14,170,3,.8,.6,8],[376,210,5,2.5,.35,17]];
    P.forEach(function(p,i){var b=document.createElement("b");b.style.cssText="left:"+p[0]+"px;top:"+p[1]+"px;width:"+p[2]+"px;height:"+p[2]+"px;filter:blur("+p[3]+"px);--o:"+p[4]+";animation-duration:"+p[5]+"s;animation-delay:-"+(i*1.7)+"s";s.appendChild(b);});})();

  /* ääniaallot */
  function piirra(t){
    anc+=(ancT-anc)*.045;
    var w=cv.width,h=cv.height,m=h/2;cx.clearRect(0,0,w,h);
    var melu=(1-anc)*46+3,k;
    cx.lineWidth=1.6;cx.lineCap="round";
    for(k=0;k<3;k++){
      cx.beginPath();
      for(var x=0;x<=w;x+=4){
        var u=x/w,vaimennus=Math.sin(Math.PI*u);
        var yy=m+vaimennus*melu*(Math.sin(u*31+t*.0031*(k+1)+k*2)*.5+Math.sin(u*67-t*.0052+k)*.3+Math.sin(u*113+t*.0077*(k+1))*.2);
        if(x===0)cx.moveTo(x,yy);else cx.lineTo(x,yy);
      }
      cx.strokeStyle="rgba(255,255,255,"+(.16+.14*(1-anc)-k*.03)+")";cx.stroke();
    }
    var amp=14+anc*26;
    cx.beginPath();
    for(var x2=0;x2<=w;x2+=3){
      var u2=x2/w,v2=Math.sin(Math.PI*u2);
      var y2=m+v2*amp*(Math.sin(u2*9-t*.0026)*.7+Math.sin(u2*17+t*.0018)*.3);
      if(x2===0)cx.moveTo(x2,y2);else cx.lineTo(x2,y2);
    }
    cx.lineWidth=2.2+anc*1.6;cx.shadowColor="rgba(46,107,255,"+(.25+anc*.75)+")";cx.shadowBlur=6+anc*22;
    cx.strokeStyle="rgba(108,151,255,"+(.38+anc*.62)+")";cx.stroke();cx.shadowBlur=0;
    db.textContent=Math.round(72-anc*48);
    if(kaynnissa)requestAnimationFrame(piirra);
  }
  requestAnimationFrame(piirra);

  function vastamelu(on,heti){ancT=on?1:0;if(heti)anc=ancT;kytkin.classList.toggle("on",on);}
  function akku(on,heti){var s=palkki.children;for(var i=0;i<s.length;i++){(function(i){var f=function(){s[i].className=on?(i<4?"n":"k"):"";};if(heti||!on)f();else setTimeout(f,i*35);})(i);}
    if(on&&!heti)luku(tunnit,0,32,600);else tunnit.textContent=32;}
  function luku(el,a,b,ms){var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/ms);k=1-Math.pow(1-k,3);el.textContent=Math.round(a+(b-a)*k);if(k<1)requestAnimationFrame(f);})(t0);}
  function ostettu(on,lento){osta.classList.toggle("ok",on);osta.querySelector("em").textContent=on?"Lisätty":"Lisää ostoskoriin";
    if(on&&lento){var a=paikka(osta),b=paikka(kori),d=$("#a-lento");d.style.transition="none";d.style.opacity=1;d.style.transform="translate("+a[0]+"px,"+a[1]+"px) scale(1)";void d.offsetWidth;
      d.style.transition="transform .62s cubic-bezier(.5,0,.3,1),opacity .2s .5s";d.style.transform="translate("+b[0]+"px,"+b[1]+"px) scale(.4)";d.style.opacity=0;setTimeout(function(){kori.classList.add("on");},560);}
    else kori.classList.toggle("on",on);}
  function y(px,ms){Y=px;ms=ms||1500;sivu.style.transitionDuration=ms+"ms";sivu.style.transform="translateY("+(-px)+"px)";clearTimeout(y.t);y.t=setTimeout(function(){top.classList.toggle("kiinni",px>40);tilap.classList.toggle("kiinni",px>40);},ms*(px>40?.3:.94));}
  function s(x,yy,nakyy,ms){sormi.style.transitionDuration=(ms||1000)+"ms, 250ms";sormi.style.transform="translate("+x+"px,"+yy+"px) scale("+(nakyy?1:.8)+")";sormi.classList.toggle("nakyy",!!nakyy);}
  function veto(x1,y1,x2,y2,ms,f){s(x1,y1,false,10);myoh(function(){s(x1,y1,true,10);},60);myoh(function(){s(x2,y2,true,ms);if(f)f();},260);myoh(function(){s(x2,y2,false,10);},260+ms);}
  function paikka(el){var x=el.offsetWidth/2,yy=el.offsetHeight/2,e=el,sis=false;while(e&&!(e.classList&&e.classList.contains("ph-ruutu"))){x+=e.offsetLeft;yy+=e.offsetTop;if(e===sivu)sis=true;e=e.offsetParent;}return [x,yy-(sis?Y:0)];}
  function ylos(el){var x=0,e=el;while(e&&e!==sivu){x+=e.offsetTop;e=e.offsetParent;}return x;}
  function napautus(el,f){var p=paikka(el);s(p[0],p[1],false,10);myoh(function(){s(p[0],p[1],true,10);el.classList.add("paino");},80);myoh(function(){s(p[0],p[1],false,10);el.classList.remove("paino");if(f)f();},430);}
  function sisaan(){hero.classList.remove("sis");void hero.offsetWidth;hero.classList.add("sis");}
  function nollaa(){y(0,10);ostettu(false);arkki.classList.remove("auki");vastamelu(false,true);akku(false,true);top.classList.remove("kiinni");tilap.classList.remove("kiinni");}
  function kohta(sel,v){return Math.max(0,ylos($(sel))-YLA+(v||0));}
  /* v13 (WT-163 V3): nopea kierros, 13,23 s. Kuulokkeiden lento kierroksen kohdassa 3,3 s (1,5 s siitä, kun puhelin tulee näkyviin, ks. alla),
     ensimmäinen napautus 1,2 s lennon jälkeen. Vieritykset 0,7 s, paluu ylös 0,9 s ja pysähdys kussakin näkymässä enintään noin 0,6 s toiminnon jälkeen.
     Kierroksen pituus on sama kuin lennon jakso (phLentoAja: 13230). */
  function kierros(){
    nollaa();sisaan();
    var t=4500,ya=kohta("#a-anc",26),yb=kohta("#a-akku",26),yl=sivu.offsetHeight-RUUTU;
    myoh(function(){napautus(osta,function(){ostettu(true,true);myoh(function(){arkki.classList.add("auki");},700);});},t); t+=2200;
    myoh(function(){arkki.classList.remove("auki");},t); t+=400;
    myoh(function(){veto(210,640,200,250,600,function(){y(ya,700);});},t); t+=1000;
    myoh(function(){napautus($("#a-kytkin u"),function(){vastamelu(true);});},t); t+=770;
    myoh(function(){veto(210,640,200,290,600,function(){y(yb,700);myoh(function(){akku(true);},700);});},t); t+=1300;
    myoh(function(){veto(210,640,200,300,600,function(){y(yl,700);});},t); t+=1560;
    myoh(function(){y(0,900);},t); t+=1500;
    myoh(kierros,t);
  }
  return {kaynnista:kierros,pysayta:function(){T.forEach(clearTimeout);T=[];kaynnissa=false;},
    nayta:function(q){nollaa();hero.classList.add("sis");var m={anc:kohta("#a-anc",26),akku:kohta("#a-akku",26),loppu:sivu.offsetHeight-RUUTU};
      var k=q.get("y"),px=(k in m)?m[k]:+k;y(px,10);
      if(q.has("ostettu"))ostettu(true);if(q.has("arkki")){ostettu(true);arkki.classList.add("auki");}
      if(q.has("anc"))vastamelu(true,true);if(q.has("akku"))akku(true,true);}};
}

return Sointi;};
/* kuvat ovat erillisinä tiedostoina kansiossa kuvat/: KK keittiön kerrokset, KT keittiön pikkukuvat, TK tallin yhdistelmät, TT tallin pikkukuvat, AV tekoälymyyjän kortti */
window.__DATA={KK:{"saareke-taso-kivi":"../kuvat/keittio-saareke-taso-kivi.webp","saareke-ovet-pahkina":"../kuvat/keittio-saareke-ovet-pahkina.webp","taso-kompakti":"../kuvat/keittio-taso-kompakti.webp","saareke-taso-kompakti":"../kuvat/keittio-saareke-taso-kompakti.webp","koneet-parempi":"../kuvat/keittio-koneet-parempi.webp","ovet-savi":"../kuvat/keittio-ovet-savi.webp","pohja":"../kuvat/keittio-pohja.webp","taso-keraaminen":"../kuvat/keittio-taso-keraaminen.webp","saareke-ovet-savi":"../kuvat/keittio-saareke-ovet-savi.webp","ovet-pahkina":"../kuvat/keittio-ovet-pahkina.webp","saareke":"../kuvat/keittio-saareke.webp","saareke-taso-keraaminen":"../kuvat/keittio-saareke-taso-keraaminen.webp","saareke-ovet-sininen":"../kuvat/keittio-saareke-ovet-sininen.webp","taso-kivi":"../kuvat/keittio-taso-kivi.webp","ovet-sininen":"../kuvat/keittio-ovet-sininen.webp","koneet-paras":"../kuvat/keittio-koneet-paras.webp","led-2":"../kuvat/keittio-led-2.webp","valitila":"../kuvat/keittio-valitila.webp"},
 KT:{"t-laminaatti":"../kuvat/keittio-pikku-t-laminaatti.jpg","k-paras":"../kuvat/keittio-pikku-k-paras.jpg","s-ei":"../kuvat/keittio-pikku-s-ei.jpg","t-kivi":"../kuvat/keittio-pikku-t-kivi.jpg","v-led":"../kuvat/keittio-pikku-v-led.jpg","k-perus":"../kuvat/keittio-pikku-k-perus.jpg","o-pahkina":"../kuvat/keittio-pikku-o-pahkina.jpg","t-kompakti":"../kuvat/keittio-pikku-t-kompakti.jpg","k-parempi":"../kuvat/keittio-pikku-k-parempi.jpg","o-valkoinen":"../kuvat/keittio-pikku-o-valkoinen.jpg","o-sininen":"../kuvat/keittio-pikku-o-sininen.jpg","s-kylla":"../kuvat/keittio-pikku-s-kylla.jpg","t-keraaminen":"../kuvat/keittio-pikku-t-keraaminen.jpg","v-ei":"../kuvat/keittio-pikku-v-ei.jpg","o-savi":"../kuvat/keittio-pikku-o-savi.jpg"},
 TK:{"epasym-hirsi-musta":"../kuvat/talli-epasym-hirsi-musta.webp","epasym-hirsi-ruskea":"../kuvat/talli-epasym-hirsi-ruskea.webp","epasym-hirsi-tummanharmaa":"../kuvat/talli-epasym-hirsi-tummanharmaa.webp","epasym-hirsi-valkoinen":"../kuvat/talli-epasym-hirsi-valkoinen.webp","epasym-pysty-musta":"../kuvat/talli-epasym-pysty-musta.webp","epasym-pysty-ruskea":"../kuvat/talli-epasym-pysty-ruskea.webp","epasym-pysty-tummanharmaa":"../kuvat/talli-epasym-pysty-tummanharmaa.webp","epasym-pysty-valkoinen":"../kuvat/talli-epasym-pysty-valkoinen.webp","epasym-vaaka-musta":"../kuvat/talli-epasym-vaaka-musta.webp","epasym-vaaka-ruskea":"../kuvat/talli-epasym-vaaka-ruskea.webp","epasym-vaaka-tummanharmaa":"../kuvat/talli-epasym-vaaka-tummanharmaa.webp","epasym-vaaka-valkoinen":"../kuvat/talli-epasym-vaaka-valkoinen.webp","harja-hirsi-musta":"../kuvat/talli-harja-hirsi-musta.webp","harja-hirsi-ruskea":"../kuvat/talli-harja-hirsi-ruskea.webp","harja-hirsi-tummanharmaa":"../kuvat/talli-harja-hirsi-tummanharmaa.webp","harja-hirsi-valkoinen":"../kuvat/talli-harja-hirsi-valkoinen.webp","harja-pysty-musta":"../kuvat/talli-harja-pysty-musta.webp","harja-pysty-ruskea":"../kuvat/talli-harja-pysty-ruskea.webp","harja-pysty-tummanharmaa":"../kuvat/talli-harja-pysty-tummanharmaa.webp","harja-pysty-valkoinen":"../kuvat/talli-harja-pysty-valkoinen.webp","harja-vaaka-musta":"../kuvat/talli-harja-vaaka-musta.webp","harja-vaaka-ruskea":"../kuvat/talli-harja-vaaka-ruskea.webp","harja-vaaka-tummanharmaa":"../kuvat/talli-harja-vaaka-tummanharmaa.webp","harja-vaaka-valkoinen":"../kuvat/talli-harja-vaaka-valkoinen.webp","lape-hirsi-musta":"../kuvat/talli-lape-hirsi-musta.webp","lape-hirsi-ruskea":"../kuvat/talli-lape-hirsi-ruskea.webp","lape-hirsi-tummanharmaa":"../kuvat/talli-lape-hirsi-tummanharmaa.webp","lape-hirsi-valkoinen":"../kuvat/talli-lape-hirsi-valkoinen.webp","lape-pysty-musta":"../kuvat/talli-lape-pysty-musta.webp","lape-pysty-ruskea":"../kuvat/talli-lape-pysty-ruskea.webp","lape-pysty-tummanharmaa":"../kuvat/talli-lape-pysty-tummanharmaa.webp","lape-pysty-valkoinen":"../kuvat/talli-lape-pysty-valkoinen.webp","lape-vaaka-musta":"../kuvat/talli-lape-vaaka-musta.webp","lape-vaaka-ruskea":"../kuvat/talli-lape-vaaka-ruskea.webp","lape-vaaka-tummanharmaa":"../kuvat/talli-lape-vaaka-tummanharmaa.webp","lape-vaaka-valkoinen":"../kuvat/talli-lape-vaaka-valkoinen.webp"},
 TT:{"v-pysty":"../kuvat/talli-pikku-v-pysty.jpg","v-vaaka":"../kuvat/talli-pikku-v-vaaka.jpg","s-musta":"../kuvat/talli-pikku-s-musta.jpg","s-tummanharmaa":"../kuvat/talli-pikku-s-tummanharmaa.jpg","k-epasym":"../kuvat/talli-pikku-k-epasym.jpg","k-lape":"../kuvat/talli-pikku-k-lape.jpg","s-ruskea":"../kuvat/talli-pikku-s-ruskea.jpg","s-valkoinen":"../kuvat/talli-pikku-s-valkoinen.jpg","v-hirsi":"../kuvat/talli-pikku-v-hirsi.jpg","k-harja":"../kuvat/talli-pikku-k-harja.jpg"},
 AV:"../kuvat/avustaja-keittio.jpg"};
(function(){
  var $=function(i){return document.getElementById(i)};
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* RUUTU = tämä sivu on Verkkosivut-kortin laitteen ruudulla oleva kopio (?ruutu=eteneminen, ks. html.ruutu): korttien demot, ensinäkymän tausta
     ja laite eivät käynnisty, ja yläpalkki on kiinteässä asussaan. */
  var RUUTU=document.documentElement.classList.contains("ruutu");
  var kos=matchMedia("(pointer:coarse)").matches;

  /* ---------- pysäytettävä kello jokaiselle näytölle ---------- */
  function Kello(){var id=1,L={},seis=true;
    function viri(k){var o=L[k];o.t0=performance.now();o.h=window.setTimeout(function(){delete L[k];o.f();},o.left);}
    return {set:function(f,ms){var k=id++;L[k]={f:f,left:Math.max(0,ms||0)};if(!seis)viri(k);return k;},
      clear:function(k){var o=L[k];if(o){window.clearTimeout(o.h);delete L[k];}},
      seis:function(){if(seis)return;seis=true;var t=performance.now();for(var k in L){var o=L[k];window.clearTimeout(o.h);o.left=Math.max(0,o.left-(t-o.t0));}},
      jatka:function(){if(!seis)return;seis=false;for(var k in L)viri(k);},
      kelaa:function(ms){var g=0,k;while(g++<40000){var mk=null;for(k in L){if(mk===null||L[k].left<L[mk].left)mk=k;}
        if(mk===null||L[mk].left>ms){for(k in L)L[k].left-=ms;return;}
        var d=L[mk].left;ms-=d;for(k in L)L[k].left-=d;var o=L[mk];delete L[mk];o.f();}}};}
  var KL={lk:Kello(),av:Kello(),ph:Kello()},D=window.__DATA;
  var Lk,Av,Ph;
  if(!RUUTU){
  if($("lk"))Lk=window.__teeLk(KL.lk.set,KL.lk.clear)($("lk"),D.KK,D.KT,D.TK,D.TT);   /* laskuri alkaa keittiöstä perustilassa eikä liiku itsestään */
  if($("av"))Av=window.__teeAv(KL.av.set,KL.av.clear)($("av"),D.AV);
  if($("ph")){Ph=window.__teePh(KL.ph.set,KL.ph.clear)($("ph"));
  Ph.kaynnista();KL.ph.kelaa(1800);KL.ph.set(phLentoAja,1500);}   /* v13: lento 1,5 s siitä, kun puhelin tulee näkyviin */
  if(Av){Av.kaynnista();KL.av.kelaa(2500);}
  }

  /* ---------- kuvat ladataan vasta tarvittaessa ----------
     Laskuri: perustilan kuvat, kun kortti on noin 600 px:n päässä näkyvästä alueesta; muut vaihtoehdot tyhjäkäynnillä tai ensimmäisestä
     kosketuksesta, ennen kuin kävijä ehtii valita. Tekoälymyyjän kortin kuva haetaan valmiiksi samalla tavalla. */
  function lahella(el,f){
    if(!("IntersectionObserver" in window)){f();return;}
    var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){o.disconnect();f();}},{rootMargin:"600px 0px"});o.observe(el);
  }
  var tyhjana=window.requestIdleCallback||function(f){return setTimeout(f,1200);},lkR=$("hintalaskuri");
  if(lkR&&Lk){lahella(lkR,function(){Lk.lataa(1);tyhjana(function(){Lk.lataa(2);},{timeout:3000});});
  ["pointerenter","touchstart","focusin"].forEach(function(t){lkR.addEventListener(t,function(){Lk.lataa(2);},{passive:true});});}
  if($("av"))lahella($("av"),function(){var i=new Image();i.decoding="async";i.src=D.AV;});

  /* ---------- näytöt: leveyden mukaan tai sovitettuna alueeseen; käynnissä vain näkyvissä ---------- */
  var NAY=[].slice.call(document.querySelectorAll(".s-naytto")).map(function(el){var n=el.getAttribute("data-nat").split(",").map(Number);return {el:el,m:el.querySelector(".s-m"),w:n[0],h:n[1],r:n[2],sov:el.hasAttribute("data-sovita")};});
  var KK={"s-mlk":KL.lk,"s-mph":KL.ph,"s-mav":KL.av};
  function koko(){NAY.forEach(function(o){var k,n=o.el.getAttribute("data-nat").split(",").map(Number);o.w=n[0];o.h=n[1];o.r=n[2];   /* luetaan joka kerta: sivu voi vaihtaa näytön mittasuhteen (konfiguraattorit-a, puhelimen pystyasettelu) */
      if(o.sov){var p=o.el.parentNode;k=Math.min(p.clientWidth/o.w,p.clientHeight/o.h);o.el.style.width=(o.w*k).toFixed(1)+"px";}
      else k=o.el.clientWidth/o.w;
      o.el.style.height=(o.h*k).toFixed(1)+"px";o.m.style.transform="scale("+k.toFixed(5)+")";o.m.style.setProperty("--k",k.toFixed(4));o.el.style.setProperty("--r",(o.r*k).toFixed(1)+"px");});}
  /* Demot käyvät vain, kun näyttö on näkyvissä JA välilehti on esillä. Taustalla selain harventaa ajastimia (jopa kerran minuutissa),
     jolloin ketjutetut ajastimet jäävät jälkeen muusta: tekoälyavustajaan kertyi palatessa kymmeniä samoja viestejä (Kapteeni 2.12.2026). */
  var NAK={};
  function tahti(id){if(id==="s-mph"&&phLento)return;if(NAK[id]&&!document.hidden)KK[id].jatka();else KK[id].seis();}
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var id=e.target.querySelector(".s-m").id,v=e.isIntersecting&&(id==="s-mph"?e.intersectionRatio>=.5:e.intersectionRatio>.2);   /* v13: puhelin vasta 50 %:sta */
      NAK[id]=v;if(id==="s-mph")phNak=v;tahti(id);});},{threshold:[0,.2,.5]});
    NAY.forEach(function(o){io.observe(o.el);});
  }else{for(var kid in KK){NAK[kid]=true;tahti(kid);}}
  document.addEventListener("visibilitychange",function(){for(var id in KK)tahti(id);});

  /* ---------- yläpalkki ---------- */
  /* siirretty tiedostoon yhteinen.js (sama koodi kaikilla sivuilla) */

  /* ---------- sulava vieritys (hiiren rulla), näppäimet ja vierityspalkki toimivat normaalisti ---------- */
  if(!rm&&!kos){
    var kohde=scrollY,nyt=scrollY,liike=false;
    function maxY(){return document.documentElement.scrollHeight-innerHeight;}
    addEventListener("wheel",function(e){if(e.ctrlKey||e.defaultPrevented)return;var el=e.target;
      while(el&&el!==document.body){if(el.scrollHeight>el.clientHeight+2&&/(auto|scroll)/.test(getComputedStyle(el).overflowY))return;el=el.parentNode;}
      e.preventDefault();var d=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
      if(!liike){kohde=nyt=scrollY;}kohde=Math.max(0,Math.min(maxY(),kohde+d));if(!liike){liike=true;requestAnimationFrame(askel);}},{passive:false});
    function askel(){nyt+=(kohde-nyt)*.085;if(Math.abs(kohde-nyt)<.5){nyt=kohde;liike=false;}window.scrollTo(0,nyt);if(liike)requestAnimationFrame(askel);}
    document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var t=document.querySelector(a.getAttribute("href"));if(!t)return;
      e.preventDefault();kohde=Math.max(0,Math.min(maxY(),t.getBoundingClientRect().top+scrollY-(t.id==="alku"?0:(parseFloat(getComputedStyle(t).scrollMarginTop)||20))));if(!liike){nyt=scrollY;liike=true;requestAnimationFrame(askel);}});
    addEventListener("keydown",function(){liike=false;});
  }

  /* ---------- ruutujen reunavalo seuraa hiirtä ---------- */
  [].forEach.call(document.querySelectorAll(".b-ruutu,.y-kortti"),function(r){r.addEventListener("pointermove",function(e){var b=r.getBoundingClientRect();r.style.setProperty("--x",(e.clientX-b.left)+"px");r.style.setProperty("--y",(e.clientY-b.top)+"px");});});

  /* ---------- verkkosivut-ruutu: yksi laite, joka muuttuu läppäristä tabletiksi ja puhelimeksi ----------
     Kone = läppäri, Tabletti = tabletti, Puhelin = puhelin. Laitteen mitat lasketaan lavan koosta.
     Vaihdossa runko muuttaa kokoa ja kulmia, ja upotettu sivu näkyy koko ajan: sen leveys seuraa ruudun leveyttä (1440, 834 tai 390 px).
     Läppärin alaosa lähtee ensin, kun läppäristä siirrytään pois, ja tulee viimeisenä, kun läppäriin palataan. */
  (function(){
    if(RUUTU||!$("w-lava"))return;
    var lava=$("w-lava"),d=$("w-laite"),koot=[].slice.call(document.querySelectorAll("#w-koot span")),px=$("w-px");
    var q=function(s){return d.querySelector(s);},keho=q(".w-keho"),lasi=q(".w-lasi"),ruutu=q(".w-ruutu"),ala=q(".w-ala"),kansi=q(".w-kansi"),huuli=q(".w-huuli"),
        sarana=q(".w-sarana"),kam=q(".w-kam"),saari=q(".w-saari"),varjo=q(".w-varjo"),fr=null;
    var VW=[1440,834,390],tila=-1,vw=VW[0],mista=null,raf=0,loppu=0,kello=null,nak=false;
    /* näppäimistö (koriste): toimintorivi, neljä kirjainriviä ja alarivi, jossa välilyönti ja nuolinäppäimet */
    function rivi(l,loppuosa){return '<div style="grid-template-columns:'+l.map(function(x){return x+"fr";}).join(" ")+(loppuosa?" 1fr 1fr 1fr":"")+'">'+l.map(function(){return "<i></i>";}).join("")+(loppuosa||"")+"</div>";}
    function monta(n,a,b){var l=[];if(a)l.push(a);for(var i=0;i<n;i++)l.push(1);if(b)l.push(b);return l;}
    q(".w-napp").innerHTML=rivi(monta(13,1.5))+rivi(monta(13,0,1.5))+rivi(monta(13,1.5))+rivi(monta(11,1.75,1.75))+rivi(monta(10,2.25,2.25))
      +rivi([1,1,1,1.25,5,1.25,1],'<i class="pu"></i><s><u></u><u></u></s><i class="pu"></i>');
    /* läppärin näppäimistötaso 78 asteen kulmassa perspektiivissä; ALAK = sen näkyvä korkeus ja ALAL = etureunan leveys suhteessa ruudun leveyteen.
       Tason takareuna on täsmälleen ruudun levyinen (KLEV 1), jotta kulmiin ei jää rakoa. */
    var ASTE=78,KUL=ASTE*Math.PI/180,SYV=.62,PERSP=2.9,KLEV=1,SK=PERSP/(PERSP-SYV*Math.sin(KUL)),ALAK=SYV*Math.cos(KUL)*SK,ALAL=KLEV*SK,HUULI=.015;
    function mitat(i){
      var W=lava.clientWidth,H=lava.clientHeight-10;
      if(i===0){var w=Math.min(H/(1/1.56+ALAK+HUULI),W/ALAL*.985),k=(w*.026).toFixed(1)+"px";return {w:w,h:w/1.56,r:Math.max(5,w*.014),ry:Math.max(6,w*.018),kul:k+" "+k+" 1px 1px",rk:3};}
      var s=i===1?.715:.487,h=H,w2=h*s;if(w2>W){w2=W;h=w2/s;}
      /* ruudun kulma = rungon kulma - reunus, jotta musta reunus on kulmissakin tasapaksu */
      return i===1?{w:w2,h:h,r:Math.max(6,w2*.04),kul:(w2*.085).toFixed(1)+"px",rk:Math.max(3,w2*.085-2-Math.max(6,w2*.04))}
                  :{w:w2,h:h,r:Math.max(3.5,w2*.03),kul:(w2*.19).toFixed(1)+"px",rk:Math.max(3,w2*.19-2-Math.max(3.5,w2*.03))};
    }
    function sovita(){
      var sw=ruutu.clientWidth,sh=ruutu.clientHeight;if(!sw||!sh||!fr)return;
      var v=vw;
      if(mista){var kohde=mitat(tila).w-4-2*mitat(tila).r;if(Math.abs(kohde-mista[0])>1){var t=Math.max(0,Math.min(1,(sw-mista[0])/(kohde-mista[0])));v=mista[1]+(VW[tila]-mista[1])*t;}}
      var k=sw/v;fr.style.width=v.toFixed(1)+"px";fr.style.height=(sh/k).toFixed(1)+"px";fr.style.transform="scale("+k.toFixed(5)+")";
      /* myös kehys itse leikataan ruudun kulmien mukaan (kulma kehyksen omissa mitoissa) */
      fr.style.clipPath="inset(0 round "+((parseFloat(getComputedStyle(ruutu).borderTopLeftRadius)||0)/k).toFixed(1)+"px)";
    }
    function kierros(){sovita();if(performance.now()<loppu)raf=requestAnimationFrame(kierros);else{mista=null;vw=VW[tila];sovita();}}
    function sivunappi(n,l,t,w,h){var e=q('.w-sivunappi[data-n="'+n+'"]');e.style.left=l;e.style.top=t;e.style.width=w;e.style.height=h;}
    function siirtyma(el,omin,kesto,viive){el.style.transition=omin.map(function(o){return o+" "+kesto+"s var(--e) "+viive+"s";}).join(",");}
    function aseta(i,heti){
      var ed=tila,m=mitat(i),kul=m.kul.split(" ")[0],kv=.14,kd=.85;
      cancelAnimationFrame(raf);
      if(heti)d.classList.add("heti");
      else{
        /* ajoitus: läppäristä pois = alaosa ensin (0,32 s), sitten runko; läppäriin = runko ensin, alaosa lopuksi */
        if(ed===0){kv=.26;ala.style.transition="height .34s var(--e),opacity .2s ease,transform .34s var(--e)";}
        else if(i===0){ala.style.transition="height .44s var(--e) .7s,opacity .26s ease .8s,transform .44s var(--e) .7s";}
        siirtyma(keho,["width","height","border-radius"],kd,kv);siirtyma(lasi,["padding","border-radius"],kd,kv);
        siirtyma(ruutu,["border-radius","clip-path"],kd,kv);siirtyma(varjo,["width"],kd,kv);kam.style.transition="top "+kd+"s var(--e) "+kv+"s,opacity .4s";
        mista=[ruutu.clientWidth,vw];
      }
      tila=i;d.setAttribute("data-t",i);
      keho.style.width=m.w.toFixed(1)+"px";keho.style.height=m.h.toFixed(1)+"px";keho.style.borderRadius=m.kul;
      lasi.style.padding=i===0?m.ry.toFixed(1)+"px "+m.r.toFixed(1)+"px "+(m.ry*1.15).toFixed(1)+"px":m.r.toFixed(1)+"px";
      lasi.style.borderRadius="calc("+kul+" - 2px)"+(i===0?" calc("+kul+" - 2px) 0px 0px":"");
      ruutu.style.borderRadius=m.rk.toFixed(1)+"px";ruutu.style.clipPath="inset(0 round "+m.rk.toFixed(1)+"px)";
      kam.style.top=(i===0?m.ry*.5-2:m.r*.5-2).toFixed(1)+"px";
      /* saarekkeen mitat vain puhelimelle, jotta se ei veny muihin laitteisiin siirryttäessä ennen kuin on häipynyt */
      if(i===2){var sw=m.w-4-2*m.r;saari.style.width=(sw*.3).toFixed(1)+"px";saari.style.height=(sw*.088).toFixed(1)+"px";saari.style.top=(sw*.03).toFixed(1)+"px";}
      if(i===0){var w=m.w;ala.style.height=(w*(ALAK+HUULI)).toFixed(1)+"px";
        kansi.style.width=(w*KLEV).toFixed(1)+"px";kansi.style.marginLeft=(-w*KLEV/2).toFixed(1)+"px";kansi.style.height=(w*SYV).toFixed(1)+"px";kansi.style.transform="perspective("+(w*PERSP).toFixed(0)+"px) rotateX("+ASTE+"deg)";
        /* etureuna peittää tason etukulmat (1 px päällekkäin), jotta kulmiin ei jää rakoa */
        huuli.style.width=(w*ALAL+2).toFixed(1)+"px";huuli.style.height=(w*HUULI+2).toFixed(1)+"px";sarana.style.width=(w*.82).toFixed(1)+"px";sarana.style.height=Math.max(2.5,w*.008).toFixed(1)+"px";
        varjo.style.width=(w*ALAL*1.04).toFixed(1)+"px";
      }else{ala.style.height="0px";varjo.style.width=(m.w*1.05).toFixed(1)+"px";}
      if(i===1){sivunappi("t1","78%","-2px","9%","2px");sivunappi("t2","100%","9%","2px","6%");sivunappi("t3","100%","16.5%","2px","6%");}
      if(i===2){sivunappi("p1","-2px","17%","2px","4.5%");sivunappi("p2","-2px","25%","2px","8%");sivunappi("p3","-2px","35%","2px","8%");sivunappi("p4","100%","27%","2px","12%");}
      koot.forEach(function(s,n){s.classList.toggle("on",n===i);});px.textContent=VW[i]+" px";
      if(heti||rm){mista=null;vw=VW[i];void keho.offsetWidth;sovita();d.classList.remove("heti");return;}
      /* sivun leveyttä seurataan joka ruudulla siirtymän loppuun asti (läppäriin palatessa alaosa tulee vielä rungon jälkeen) */
      loppu=performance.now()+(kv+kd)*1000+(i===0?410:210);raf=requestAnimationFrame(kierros);
    }
    function seur(){aseta((tila+1)%3);kello=setTimeout(seur,tila===0?3600:3000);}
    /* data-pysy lavalla (Kotisivut-alasivu): kun kävijä valitsee laitteen itse, automaattikierto loppuu ja laite pysyy valinnassa.
       Ilman attribuuttia (etusivu) kierto jatkuu 4,4 s:n kuluttua kuten ennenkin. */
    var pysy=lava.hasAttribute("data-pysy"),valittu=false;
    koot.forEach(function(s,n){s.style.cursor="pointer";s.addEventListener("click",function(){clearTimeout(kello);if(n!==tila)aseta(n);if(pysy)valittu=true;else if(nak)kello=setTimeout(seur,4400);});});
    aseta(0,true);
    if("ResizeObserver" in window){new ResizeObserver(function(){aseta(tila,true);}).observe(lava);new ResizeObserver(sovita).observe(ruutu);}
    else addEventListener("resize",function(){aseta(tila,true);});
    if("IntersectionObserver" in window&&!rm)new IntersectionObserver(function(es){nak=es[0].isIntersecting;clearTimeout(kello);if(nak&&!valittu)kello=setTimeout(seur,2000);}).observe(lava);
    lahella(lava,function(){
      fr=document.createElement("iframe");fr.tabIndex=-1;fr.title="";fr.setAttribute("scrolling","no");fr.setAttribute("inert","");
      fr.src=lava.getAttribute("data-ruutu")||((location.pathname.split("/").pop()||"index.html")+"?ruutu=eteneminen");
      ruutu.insertBefore(fr,ruutu.firstChild);sovita();
    });
  })();

  /* ---------- verkkokauppa: nappikuulokkeet nousevat puhelimen ruudulta ja leijuvat hetken ilmassa (v13, Kapteeni 24.11.) ----------
     Kaupan omalla kellolla: ensimmäisen kerran 2,2 s sen jälkeen, kun puhelin tulee näkyviin, ja sen jälkeen joka kierroksella samassa kohdassa.
     Kaupan kello pysähtyy leijunnan ajaksi (noin 4 s), ja kuulokkeet palaavat koteloon ennen kuin kauppa jatkaa. */
  var phN=document.querySelector(".s-naytto-ph"),phT=phN&&phN.closest(".b-ruutu"),phLento=false,phNak=false;
  function phLentoAja(){
    KL.ph.set(phLentoAja,13230);   /* v13: sama jakso kuin puhelimen kierros */
    var tu=$("ph")&&$("ph").querySelector(".a-tuote");if(rm||!tu||!phT||document.hidden||!phNak)return;
    var R=phT.getBoundingClientRect(),T=tu.getBoundingClientRect(),P=phN.getBoundingClientRect();if(T.width<20)return;
    KL.ph.seis();phLento=true;
    var tila=Math.min(P.left-R.left,R.right-P.right),bw=T.width,osat=[];
    [].slice.call(tu.querySelectorAll(".a-nappi")).forEach(function(nap,i){
      var cs=getComputedStyle(nap),el=document.createElement("div");el.className="a-irti";
      el.style.cssText="left:"+(T.left-R.left).toFixed(1)+"px;top:"+(T.top-R.top).toFixed(1)+"px;width:"+bw.toFixed(1)+"px;height:"+T.height.toFixed(1)+"px;transform-origin:"+(i?75:25)+"% 20%";
      var lii=document.createElement("div");lii.className="a-irti-leiju";
      var sade=document.createElement("i");sade.className="a-irti-sade";sade.style.left=(i?46:-4)+"%";
      var sisa=document.createElement("div");sisa.className="a-irti-sisa";sisa.style.clipPath=cs.clipPath;sisa.style.webkitClipPath=cs.clipPath;if(cs.transform&&cs.transform!=="none")sisa.style.transform=cs.transform;
      [].forEach.call(nap.querySelectorAll("img"),function(im){var c=document.createElement("img");c.src=im.getAttribute("src");c.alt="";if(im.classList.contains("a-hehku"))c.className="a-hehku";sisa.appendChild(c);});
      lii.appendChild(sade);lii.appendChild(sisa);el.appendChild(lii);phT.appendChild(el);
      nap.style.animationPlayState="paused";nap.style.visibility="hidden";
      var ox=T.left+bw*(i?.75:.25),oy=T.top+T.height*.2,d=Math.max(-P.width*.06,Math.min(tila*.5,P.width*.34)),
          X=Math.max(R.left+bw*.38,Math.min(R.right-bw*.38,i?P.right+d:P.left-d)),Y=Math.max(R.top+bw*.3,T.top+T.height*(i?-.06:.14)),
          to="translate("+(X-ox).toFixed(1)+"px,"+(Y-oy).toFixed(1)+"px) rotate("+(i?13:-16)+"deg) scale("+(i?1.22:1.36)+")",a=(bw*.03).toFixed(1);
      el.animate([{transform:"none"},{transform:to}],{duration:1350,delay:i?110:0,easing:"cubic-bezier(.16,1,.3,1)",fill:"forwards"});
      sade.animate([{opacity:0},{opacity:1}],{duration:700,delay:250+i*100,fill:"forwards"});
      var bob=lii.animate([{transform:"none"},{transform:"translateY(-"+a+"px) rotate("+(i?2:-2)+"deg)"},{transform:"translateY("+a+"px) rotate("+(i?-2:2)+"deg)"},{transform:"none"}],
        {duration:2600+i*350,delay:950,iterations:Infinity,easing:"ease-in-out"});
      osat.push({el:el,lii:lii,sade:sade,nap:nap,to:to,bob:bob});
    });
    setTimeout(function(){osat.forEach(function(o){
      var m=getComputedStyle(o.lii).transform;o.bob.cancel();if(m&&m!=="none")o.lii.animate([{transform:m},{transform:"none"}],{duration:500,easing:"ease-out",fill:"forwards"});
      o.el.animate([{transform:o.to},{transform:"none"}],{duration:950,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"});
      o.sade.animate([{opacity:1},{opacity:0}],{duration:850,fill:"forwards"});});},3050);
    setTimeout(function(){
      osat.forEach(function(o){o.el.remove();o.nap.style.visibility="";o.nap.style.animationPlayState="";});
      var v=document.createElement("i");v.className="a-irti-valo";
      v.style.cssText="left:"+(T.left-R.left+bw*.28).toFixed(1)+"px;top:"+(T.top-R.top+T.height*.62).toFixed(1)+"px;width:"+(bw*.44).toFixed(1)+"px;height:"+(T.height*.26).toFixed(1)+"px";
      phT.appendChild(v);v.animate([{opacity:0},{opacity:1,offset:.25},{opacity:0}],{duration:900,easing:"ease-out"}).onfinish=function(){v.remove();};
      phLento=false;tahti("s-mph");
    },4030);
  }
  if(/[?&]lento\b/.test(location.search))window.__lento=phLentoAja;   /* testaukseen */

  /* ---------- lomake: avaa kävijän sähköpostin valmiilla viestillä Sinoeticin info-osoitteeseen (Kapteenin päätös 24.11.2026, vaihe A) ----------
     Osoite kootaan vasta selaimessa, jotta osoitteita keräävät botit eivät löydä sitä sivun lähdekoodista. */
  /* v15 (Jerryn tekstit 24.11.): palveluvalinta vaihtaa painikkeen ja sen alatekstin. Kotisivut valittuna = demopyyntö, muuten (myös ilman
     valintaa) yhteydenottopyyntö. Nimi on pakollinen (required, selaimen oma ilmoitus); yritys, sähköposti ja viesti ovat vapaaehtoisia, ja
     sähköpostin muoto tarkistetaan vain, jos kenttä on täytetty. */
  (function(){if(!$("y-lomake"))return;
  var yLomake=$("y-lomake"),yTeksti=yLomake.querySelector(".y-teksti"),yPieni=$("y-pieni"),yValinnat=[].slice.call(yLomake.querySelectorAll(".y-valinnat button")),
      Y_TEKSTI={demo:["Pyydä ilmainen demo","Demo on ilmainen eikä sido tilaamaan. Otamme sinuun yhteyttä ja käymme toiveesi läpi."],
                muu:["Pyydä yhteydenotto","Käydään tarpeesi läpi ja katsotaan sopiva ratkaisu. Yhteydenotto ei sido tilaamaan."]};
  function yVerkkosivut(){return yValinnat.filter(function(b){return b.textContent==="Kotisivut";})[0];}
  function yDemo(){var v=yVerkkosivut();return !!v&&v.classList.contains("on");}
  function yPaivita(){var t=Y_TEKSTI[yDemo()?"demo":"muu"];yTeksti.textContent=t[0];yPieni.textContent=t[1];yPieni.style.color="";}
  yValinnat.forEach(function(b){b.addEventListener("click",function(){b.classList.toggle("on");yPaivita();});});
  /* Kaikki "Pyydä ilmainen demo" -painikkeet ja -linkit (myös yläpalkin "Pyydä demo") valitsevat palveluksi Kotisivut ja vievät lomakkeelle.
     Vain kuuntelija: ensinäkymän ja yläpalkin HTML:ään ei kosketa. Sivu voi vaihtaa valittavan palvelun lomakkeen data-demo-attribuutilla
     (konfiguraattorit-a: data-demo="Konfiguraattori"); ilman attribuuttia valinta on Kotisivut kuten ennen. */
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href="#yhteys"]');if(!a||!/demo/i.test(a.textContent))return;
    var oma=yLomake.getAttribute("data-demo"),v=oma?yValinnat.filter(function(b){return b.textContent===oma;})[0]:yVerkkosivut();if(v&&!v.classList.contains("on")){v.classList.add("on");yPaivita();}},true);
  yLomake.addEventListener("submit",function(e){e.preventDefault();
    var f=e.currentTarget,p=yPieni,osoite=["info","sinoetic.com"].join("@"),
        arvo=function(sel){var el=f.querySelector(sel);return el?el.value.trim():"";},
        nimi=arvo('input[autocomplete="name"]'),yritys=arvo('input[autocomplete="organization"]'),sposti=arvo('input[type="email"]'),viesti=arvo("textarea"),
        kiinn=[].map.call(f.querySelectorAll(".y-valinnat button.on"),function(b){return b.textContent;});
    if(!nimi){var nk=f.querySelector('input[autocomplete="name"]');nk.value="";if(nk.reportValidity)nk.reportValidity();nk.focus();return;}   // pelkät välilyönnit
    var ELAT={"Kotisivut":"kotisivuista","AI-chatbot":"AI-chatbotista","Konfiguraattori":"konfiguraattorista","Verkkokauppa":"verkkokaupasta","Muu ratkaisu":"muista ratkaisuistanne"},
        luettelo=function(t){t=t.map(function(x){return ELAT[x]||x.toLowerCase();});return t.length>1?t.slice(0,-1).join(", ")+" ja "+t[t.length-1]:t[0];},
        demo=yDemo(),muut=kiinn.filter(function(x){return x!=="Kotisivut";}),
        otsikko=(demo?"Verkkosivudemo":"Yhteydenottopyyntö")+" – "+(yritys||nimi),
        avaus;
    if(demo){avaus="Haluaisin ilmaisen verkkosivudemon yritykselleni"+(yritys?" "+yritys:"")+".";if(muut.length)avaus+=" Olen kiinnostunut myös "+luettelo(muut)+".";}
    else avaus=(kiinn.length?"Olen kiinnostunut "+luettelo(kiinn)+(yritys?" yritykselleni "+yritys:"")+".":"Haluaisin kuulla lisää ratkaisuistanne.")+" Voisitteko olla minuun yhteydessä?";
    var rivit=["Hei,","",avaus,""];
    if(viesti)rivit.push(viesti.replace(/\r?\n/g,"\r\n"),"");
    rivit.push("Ystävällisin terveisin",nimi);
    if(yritys)rivit.push(yritys);
    if(sposti)rivit.push(sposti);
    var runko=rivit.join("\r\n"),
        a=document.createElement("a");
    a.href="mailto:"+osoite+"?subject="+encodeURIComponent(otsikko)+"&body="+encodeURIComponent(runko);a.target="_top";
    document.body.appendChild(a);a.click();a.remove();
    p.textContent="";p.style.color="rgb(125,240,196)";
    p.appendChild(document.createTextNode("Sähköpostisi avautui valmiilla viestillä – paina siellä Lähetä. Jos mitään ei auennut, kirjoita osoitteeseen "));
    var l=document.createElement("a");l.href="mailto:"+osoite;l.target="_top";l.textContent=osoite;p.appendChild(l);p.appendChild(document.createTextNode("."));
  });
  yPaivita();
  })();

  /* ---------- ensinäkymän tausta: virtaavat silkkivyöt (WebGL) ja leijuva pöly, jossa toisen värin tähtiä (A liila, B sininen, C samppanja) ---------- */
  (function(){if(!document.querySelector(".s-hero")||!$("s-piirros"))return;
  var hero=document.querySelector(".s-hero"),cv=$("s-piirros"),c=cv.getContext("2d"),valo=$("s-valo"),gcv=$("s-gl");
  var W=0,H=0,dpr=1,mx=-1,my=-1,smx=0,smy=0,rx=.5,ry=.4,aktiivi=true,PT=[],TV="a",edel=0;
  /* värit: [vaalea, keski, tumma] tähdille ja himmeä sävy vöiden varjoihin */
  /* värit: [ydin, hehku] kirkkaille tähdille (vahvat, kylläiset sävyt) ja himmeä sävy vöiden varjoihin */
  var VARI={a:{n:"Liila",k:[[[215,170,255],[165,90,255]],[[195,140,255],[140,70,255]],[[230,190,255],[185,110,255]]],s:[.055,.02,.095]},
            b:{n:"Sininen",k:[[[150,205,255],[40,130,255]],[[120,180,255],[30,100,255]],[[175,225,255],[70,165,255]]],s:[.012,.04,.11]},
            c:{n:"Samppanja",k:[[[255,225,160],[255,175,60]],[[255,205,130],[255,150,40]],[[255,238,190],[255,195,90]]],s:[.05,.032,.014]}};
  function mitat(){dpr=Math.min(1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    if(gcv){gcv.width=Math.max(2,Math.round(W*.5));gcv.height=Math.max(2,Math.round(H*.5));}
    PT=[];var n=Math.round(Math.min(260,W*H/5200));for(var i=0;i<n;i++){var r=Math.random();PT.push({x:Math.random()*W,y:Math.random()*H,z:Math.random(),ox:0,oy:0,s:Math.random()*6.283,v:.4+Math.random()*.9,k:r<.03?1:r<.06?2:r<.09?3:0});}}

  var gl=null,gu={};
  function alustaGL(){if(!gcv)return;try{gl=gcv.getContext("webgl",{antialias:false,alpha:false,premultipliedAlpha:false,preserveDrawingBuffer:false});}catch(e){gl=null;}if(!gl)return;
    var vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var fs="precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float mv;uniform vec3 sv;"+
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}"+
      "float fb(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=R*p*2.03;a*=.5;}return v;}"+
      "void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 mm=(m-.5)*vec2(r.x/r.y,1.);float md=mv*exp(-dot(p-mm,p-mm)*3.);"+
      "float b=fb(p*.62+vec2(t*.05,-t*.032)+md*.05);float b2=fb(p*1.1-vec2(t*.028,t*.045)+b);"+
      "float an=.6+.14*sin(t*.07);vec2 dr=vec2(cos(an),-sin(an));"+
      "float ph=dot(p,dr)*5.14+b*7.5+b2*1.8+t*.34+.35*sin(t*.23)+md*.18;"+
      "float s1=.5+.5*sin(ph),s2=.5+.5*sin(ph+.42);float hl=pow(s1,5.),sp=pow(s2,26.);"+
      "float msk=smoothstep(.0,.9,b2)*.6+.4;float txt=1.-.55*exp(-pow((p.y-.03)/.3,2.))*smoothstep(1.,.15,abs(p.x));"+
      "vec3 c=vec3(.013,.022,.03);c+=sv*(1.-hl)*smoothstep(.25,.85,b2)*(.6+.4*sin(t*.11+p.x*1.3));"+
      "c+=vec3(.025,.10,.11)*hl*msk*txt;c+=vec3(.10,.42,.36)*pow(hl,3.)*msk*txt*.7;c+=vec3(.55,1.,.82)*sp*msk*txt*.22;"+
      "float vg=smoothstep(1.4,.15,length(p*vec2(.72,1.)));c*=.55+.45*vg;gl_FragColor=vec4(c,1.);}";
    function sh(tp,src){var o=gl.createShader(tp);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null;}return o;}
    var v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f){gl=null;return;}var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return;}
    gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
    gu.r=gl.getUniformLocation(pr,"r");gu.t=gl.getUniformLocation(pr,"t");gu.m=gl.getUniformLocation(pr,"m");gu.mv=gl.getUniformLocation(pr,"mv");gu.sv=gl.getUniformLocation(pr,"sv");}
  var gmv=0;
  function silkki(t){if(!gl)return;var sv=VARI[TV].s;gmv+=((mx<0?0:1)-gmv)*.02;gl.viewport(0,0,gcv.width,gcv.height);gl.uniform2f(gu.r,gcv.width,gcv.height);gl.uniform1f(gu.t,t+40);gl.uniform2f(gu.m,rx,1-ry);gl.uniform1f(gu.mv,gmv);gl.uniform3f(gu.sv,sv[0],sv[1],sv[2]);gl.drawArrays(gl.TRIANGLES,0,3);}

  /* pöly ja tähdet: pöly pieninä pisteinä ilman reunarengasta; värilliset tähdet harvassa, pieniä ja erittäin kirkkaita */
  var TK={};
  function hehku(col){var k=col.join(",");if(TK[k])return TK[k];var n=48,s=document.createElement("canvas");s.width=s.height=n;var x=s.getContext("2d"),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
    g.addColorStop(0,"rgba("+k+",1)");g.addColorStop(.2,"rgba("+k+",.75)");g.addColorStop(.45,"rgba("+k+",.26)");g.addColorStop(.75,"rgba("+k+",.06)");g.addColorStop(1,"rgba("+k+",0)");x.fillStyle=g;x.fillRect(0,0,n,n);TK[k]=s;return s;}
  function poly(t,dt){var mxp=mx<0?-1e4:mx*W,myp=my<0?-1e4:my*H,R=W<760?80:120,dk=Math.pow(.94,dt*60),K=VARI[TV].k,KT=[];
    for(var i=0;i<PT.length;i++){var p=PT[i],z=p.z;
      p.y-=(3+12*z)*p.v*dt;p.x+=Math.sin(t*.3*p.v+p.s)*(5+12*z)*dt;
      if(p.y<-30){p.y=H+30;p.x=Math.random()*W;}if(p.x<-30)p.x=W+30;else if(p.x>W+30)p.x=-30;
      var sx=p.x+p.ox-smx*z*z*28,sy=p.y+p.oy-smy*z*z*16,dx=sx-mxp,dy=sy-myp,d2=dx*dx+dy*dy;
      if(d2<R*R&&d2>.5){var d=Math.sqrt(d2),f=1-d/R;f=f*f*(.45+1.2*z)*dt*60;p.ox+=dx/d*f;p.oy+=dy/d*f;}
      p.ox*=dk;p.oy*=dk;
      if(p.k){KT.push([sx,sy,p]);continue;}
      var a=(.1+.72*z)*.55*(.62+.38*Math.sin(t*(.9+p.v)+p.s));if(a<.012)continue;
      c.fillStyle="rgba(220,255,242,"+Math.min(1,a).toFixed(3)+")";c.beginPath();c.arc(sx,sy,.45+1.5*z*z,0,6.283);c.fill();}
    c.globalCompositeOperation="lighter";
    for(var j=0;j<KT.length;j++){var q=KT[j],pp=q[2],tw=.8+.2*Math.sin(t*(1.2+pp.v)+pp.s),vk=K[pp.k-1],gz=13+8*pp.z;
      c.globalAlpha=tw;c.drawImage(hehku(vk[1]),q[0]-gz/2,q[1]-gz/2,gz,gz);c.drawImage(hehku(vk[1]),q[0]-gz*.3,q[1]-gz*.3,gz*.6,gz*.6);
      c.globalAlpha=1;c.fillStyle="rgb("+vk[0].join(",")+")";c.beginPath();c.arc(q[0],q[1],1+.6*pp.z,0,6.283);c.fill();}
    c.globalAlpha=1;c.globalCompositeOperation="source-over";}

  function piirra(t,dt){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.globalAlpha=1;c.clearRect(0,0,cv.width,cv.height);c.setTransform(dpr,0,0,dpr,0,0);silkki(t);poly(t,dt);}
  function kuva(now){
    if(aktiivi){var t=now/1000,dt=Math.min(.05,edel?t-edel:.016);edel=t;
      smx+=((mx<0?0:mx*2-1)-smx)*.03;smy+=((my<0?0:my*2-1)-smy)*.03;
      var tx=mx<0?.5+.28*Math.sin(t*.13):mx,ty=my<0?.38+.12*Math.sin(t*.21):my;rx+=(tx-rx)*.05;ry+=(ty-ry)*.05;
      piirra(t,dt);
      valo.style.background="radial-gradient(560px circle at "+(rx*100).toFixed(2)+"% "+(ry*100).toFixed(2)+"%,rgba(125,240,196,.06),transparent 65%)";}
    else edel=0;
    if(!rm)requestAnimationFrame(kuva);
  }
  TV="c";hero.setAttribute("data-vari","c");
  if(!RUUTU){
  alustaGL();if(gcv)gcv.style.display=gl?"block":"none";mitat();addEventListener("resize",mitat);
  if(rm){kuva(8000);}else requestAnimationFrame(kuva);
  }
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){aktiivi=es[0].isIntersecting;}).observe(hero);
  hero.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var b=hero.getBoundingClientRect();mx=(e.clientX-b.left)/b.width;my=(e.clientY-b.top)/b.height;});
  hero.addEventListener("pointerleave",function(){mx=-1;my=-1;});
  })();

  if(!kos)[].forEach.call(document.querySelectorAll(".s-hero .s-nappi"),function(b){
    b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.1).toFixed(1)+"px,"+((e.clientY-r.top-r.height/2)*.2).toFixed(1)+"px)";});
    b.addEventListener("pointerleave",function(){b.style.transform="";});});
  koko();addEventListener("resize",koko);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(koko);
})();


/* ===== Näin se etenee ===== */
/* ===== Näin se etenee: avautuvat vaiheet (WT-163 V11). Vaiheet ovat sivun HTML:ssä (#eteneminen .p-lista); ilman JavaScriptiä kaikki näkyvät auki.
   - Yksi vaihe on auki kerrallaan, ja se vaihtuu itsestään lukuajan mukaan: 1,5 s + sanamäärä / 3 s (otsikko ja kuvaus), vähintään 5 s ja enintään 12 s.
     Avoimen vaiheen alareunan palkki täyttyy saman ajan. Neljännen vaiheen jälkeen kaikki ovat hetken kiinni (2,6 s), ja kierros alkaa alusta.
   - Yksi animaatio per vaihe hoitaa sekä palkin että ajastuksen: se pysähtyy, kun osio ei ole näkyvissä tai välilehti on piilossa, ja jatkuu samasta kohdasta.
   - Minkä tahansa vaiheen voi avata painamalla (koko paneeli) tai näppäimistöllä (otsikon painike, aria-expanded). Eteneminen jatkuu siitä.
   - Liikettä vähentävällä asetuksella vaihe ei vaihdu itsestään: ensimmäinen on auki, ja kävijä avaa muut itse. ===== */
(function(){
  var ol=document.querySelector("#eteneminen .p-lista");if(!ol||!ol.animate)return;
  var LI=[].slice.call(ol.children),N=LI.length;if(!N)return;
  var napit=LI.map(function(li){return li.querySelector("button");}),palkit=LI.map(function(li){return li.querySelector(".p-palkki i");});
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,nyt=-1,kulku=null,nakyy=false,leveys=0;
  function kesto(i){var n=(LI[i].querySelector("h3").textContent+" "+LI[i].querySelector("p").textContent).trim().split(/\s+/).length;return Math.min(12000,Math.max(5000,1500+n/3*1000));}
  /* i = auki oleva vaihe; i = N: kaikki käyty ja kiinni (tauko ennen uutta kierrosta) */
  function piirra(i){nyt=i;LI.forEach(function(li,n){li.classList.toggle("nyt",n===i);li.classList.toggle("tehty",n<i);napit[n].setAttribute("aria-expanded",n===i);});}
  function aloita(i){
    if(kulku){kulku.onfinish=null;kulku.cancel();kulku=null;}
    piirra(i);if(rm)return;
    kulku=i<N?palkit[i].animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:kesto(i),easing:"linear",fill:"forwards"})
             :ol.animate([{opacity:1},{opacity:1}],{duration:2600});
    kulku.onfinish=function(){aloita(i<N?i+1:0);};
    if(!nakyy||document.hidden)kulku.pause();
  }
  function paivita(){if(!kulku)return;if(nakyy&&!document.hidden){if(kulku.playState!=="running")kulku.play();}else if(kulku.playState==="running")kulku.pause();}
  /* Mitat tyyleille: rivissä suljetun ja avoimen paneelin sisäleveys (--p-kapea, --p-levea), allekkain korkeimman avoimen paneelin korkeus (--p-auki). */
  function mitat(){
    if(ol.clientWidth===leveys)return;leveys=ol.clientWidth;
    var cs=getComputedStyle(ol),ls=getComputedStyle(LI[0]);
    if(cs.flexDirection==="column"){
      ol.style.removeProperty("--p-kapea");ol.style.removeProperty("--p-levea");ol.style.setProperty("--p-auki","0px");
      var h=0;LI.forEach(function(li,n){li.classList.add("nyt");h=Math.max(h,li.offsetHeight);li.classList.toggle("nyt",n===nyt);});
      ol.style.setProperty("--p-auki",h+"px");
    }else{
      ol.style.removeProperty("--p-auki");
      var sis=ol.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-(N-1)*parseFloat(cs.columnGap)-N*(parseFloat(ls.paddingLeft)+parseFloat(ls.paddingRight));
      ol.style.setProperty("--p-kapea",Math.max(40,sis/(N-1+3.6)).toFixed(1)+"px");   /* vapaa tila jaetaan suhteessa 1 : 3,6, paneelien reunukset eivät jousta */
      ol.style.setProperty("--p-levea",Math.max(40,sis*3.6/(N-1+3.6)).toFixed(1)+"px");
    }
  }
  ol.addEventListener("click",function(e){var li=e.target.closest("li");if(!li||li.parentNode!==ol)return;var n=LI.indexOf(li);if(n!==nyt)aloita(n);});
  ol.classList.add("elava");aloita(0);mitat();
  if("ResizeObserver" in window)new ResizeObserver(mitat).observe(ol);else addEventListener("resize",mitat);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){leveys=0;mitat();});
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){var e=es[es.length-1];
    nakyy=e.isIntersecting&&(e.intersectionRatio>=.35||e.intersectionRect.height>=.5*innerHeight);paivita();},{threshold:[0,.1,.2,.35,.5,.75,1]}).observe(ol);
  else{nakyy=true;paivita();}
  document.addEventListener("visibilitychange",paivita);
})();
