/* Sinoetic: yhteinen runko kaikille uusi/-kansion sivuille (3.12.2026).
   - Yläpalkki muuttuu kiinteäksi mustaksi kortiksi, kun sivua on vieritetty (sama kuin etusivulla ennenkin).
   - Palvelut-alavalikko: painallus avaa ja sulkee (kosketus ja näppäimistö), Esc ja painallus muualle sulkevat. Hiiri avaa CSS:llä.
   - Puhelimen valikko: yläpalkin valikkonappi avaa alhaalta nousevan paneelin. Paneeli kootaan yläpalkin linkeistä, joten linkit
     muutetaan vain yläpalkin HTML:ään. Ilman JavaScriptiä valikkonappi vie alatunnisteen linkkeihin.
   Sivun HTML:n pitää sisältää yläpalkki (header#s-yla) ja alatunnisteen linkit (nav#alavalikko). Ks. _yoajo/runko/OHJE.md. */
(function(){
  var d=document,juuri=d.documentElement,yla=d.getElementById("s-yla");if(!yla)return;
  var RUUTU=juuri.classList.contains("ruutu"),rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  yla.classList.add("s-js");

  /* ---------- yläpalkki ---------- */
  function vier(){yla.classList.toggle("kiinni",RUUTU||scrollY>30);}
  addEventListener("scroll",vier,{passive:true});vier();

  /* ---------- Palvelut-alavalikko ---------- */
  var alas=yla.querySelector(".s-alas"),nappi=alas&&alas.querySelector(".s-alas-nappi");
  function alasAuki(auki){alas.classList.toggle("auki",auki);nappi.setAttribute("aria-expanded",auki?"true":"false");}
  if(alas&&nappi){
    var lista=alas.querySelector(".s-alas-lista");if(lista){lista.id=lista.id||"s-alas-lista";nappi.setAttribute("aria-controls",lista.id);}
    nappi.setAttribute("aria-expanded","false");
    /* stopPropagation: etusivun sulavan vierityksen kuuntelija ei saa viedä Palvelut-osioon, kun lista avataan */
    nappi.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();alasAuki(!alas.classList.contains("auki"));});
    alas.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")alasAuki(false);});
    alas.addEventListener("focusout",function(e){if(!alas.contains(e.relatedTarget))alasAuki(false);});
    alas.addEventListener("keydown",function(e){if(e.key==="Escape"&&alas.classList.contains("auki")){alasAuki(false);nappi.focus();}});
    d.addEventListener("click",function(e){if(!alas.contains(e.target))alasAuki(false);});
  }

  /* ---------- puhelimen valikko ---------- */
  var avaaja=yla.querySelector(".s-valikko");if(!avaaja||RUUTU)return;
  var nav=yla.querySelector(".s-nav"),demo=yla.querySelector(":scope > .s-nappi");
  var arkki=d.createElement("div");arkki.className="s-arkki";arkki.hidden=true;arkki.id="s-arkki";
  var tausta=d.createElement("div");tausta.className="s-arkki-tausta";
  var pan=d.createElement("div");pan.className="s-arkki-paneeli";pan.setAttribute("role","dialog");pan.setAttribute("aria-modal","true");pan.setAttribute("aria-label","Valikko");
  function kopio(a,luokka){var b=d.createElement("a");b.href=a.getAttribute("href");b.textContent=a.textContent;if(luokka)b.className=luokka;
    if(a.hasAttribute("aria-current"))b.setAttribute("aria-current",a.getAttribute("aria-current"));return b;}
  if(alas&&nappi){
    var ots=d.createElement("p");ots.className="s-arkki-ots";ots.textContent=nappi.textContent;pan.appendChild(ots);
    var palv=d.createElement("div");palv.className="s-arkki-palv";
    [].forEach.call(alas.querySelectorAll(".s-alas-lista a"),function(a){palv.appendChild(kopio(a));});pan.appendChild(palv);
  }
  var muut=d.createElement("div");muut.className="s-arkki-muut";
  [].forEach.call(nav?nav.children:[],function(a){if(a.tagName==="A")muut.appendChild(kopio(a));});pan.appendChild(muut);
  var ala=d.createElement("div");ala.className="s-arkki-ala";
  if(demo)ala.appendChild(kopio(demo,"s-nappi s-nappi-p"));
  var sulje=d.createElement("button");sulje.type="button";sulje.className="s-arkki-sulje";sulje.textContent="Sulje";ala.appendChild(sulje);pan.appendChild(ala);
  arkki.appendChild(tausta);arkki.appendChild(pan);d.body.appendChild(arkki);
  avaaja.setAttribute("role","button");avaaja.setAttribute("aria-expanded","false");avaaja.setAttribute("aria-controls","s-arkki");

  var ajastin=0;
  function avaa(){clearTimeout(ajastin);arkki.hidden=false;void arkki.offsetHeight;arkki.classList.add("auki");juuri.classList.add("s-lukittu");
    avaaja.setAttribute("aria-expanded","true");var eka=pan.querySelector("a");if(eka)eka.focus({preventScroll:true});}
  function sulje_(palauta){if(arkki.hidden)return;arkki.classList.remove("auki");juuri.classList.remove("s-lukittu");avaaja.setAttribute("aria-expanded","false");
    ajastin=setTimeout(function(){arkki.hidden=true;},rm?0:340);if(palauta)avaaja.focus({preventScroll:true});}
  avaaja.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();avaa();});
  tausta.addEventListener("click",function(){sulje_(true);});
  sulje.addEventListener("click",function(){sulje_(true);});
  /* linkki sulkee valikon ja jatkaa normaalisti (ankkuri tai toinen sivu) */
  pan.addEventListener("click",function(e){if(e.target.closest("a"))sulje_(false);});
  arkki.addEventListener("keydown",function(e){
    if(e.key==="Escape"){sulje_(true);return;}
    if(e.key!=="Tab")return;
    var f=[].slice.call(pan.querySelectorAll("a,button"));if(!f.length)return;
    var i=f.indexOf(d.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}
  });
  /* leveään näkymään siirryttäessä (esim. tabletin kääntö) paneeli suljetaan */
  matchMedia("(min-width:981px)").addEventListener("change",function(m){if(m.matches)sulje_(false);});
})();
