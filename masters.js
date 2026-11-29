/* Enquesta dels màsters · CN Navàs. Sense compte; les respostes només les llegeix el Jaime. */
(function () {
  "use strict";
  var API = "https://script.google.com/macros/s/AKfycbx3JnxOjB4wb-N9VKIznsVGRFttcha17HE4NzJBsaHIofNJT-EXS8-plOUnqHVkFkIQ/exec";
  var arrel = document.getElementById("e");
  var Q = [], r = {}, pas = -1, enviant = false, parany = "";

  function el(tag, props, fills) {
    var n = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === undefined || v === null || v === false) return;
      if (k === "text") n.textContent = v;
      else if (k === "class") n.className = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (fills || []).forEach(function (f) { if (f) n.appendChild(typeof f === "string" ? document.createTextNode(f) : f); });
    return n;
  }
  function pinta(fills) { arrel.textContent = ""; fills.forEach(function (f) { if (f) arrel.appendChild(f); }); window.scrollTo(0, 0); }
  function crida(cos) {
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cos), redirect: "follow", credentials: "omit", cache: "no-store" })
      .then(function (x) { return x.json(); }).catch(function () { return { ok: false, error: "xarxa" }; });
  }
  // Guardar el que porta fet per si tanca la pàgina sense voler (només en aquest mòbil)
  function desa() { try { localStorage.setItem("cnn_enq_masters", JSON.stringify({ r: r, pas: pas })); } catch (x) {} }
  function recupera() { try { var d = JSON.parse(localStorage.getItem("cnn_enq_masters") || "null"); if (d && d.r) { r = d.r; return d.pas; } } catch (x) {} return -1; }
  function oblida() { try { localStorage.removeItem("cnn_enq_masters"); } catch (x) {} }

  function valid(q) {
    var v = r[q.id];
    if (q.tipus === "text") return !q.obligat || String(v || "").trim().length >= 3;
    if (q.tipus === "un") return !!v;
    return Array.isArray(v) && v.length > 0;
  }

  function inici() {
    var rec = recupera();
    pinta([
      el("img", { class: "escut", src: "escut-192.png", alt: "" }),
      el("h1", { text: "Enquesta dels màsters" }),
      el("p", { text: "Volem que els entrenos s'adaptin a tu: als teus objectius, al teu nivell i a com arribes després de tot el dia." }),
      el("p", { text: "Són " + Q.length + " preguntes curtes, uns 3 minuts. Toca la resposta i passa a la següent." }),
      el("div", { class: "priv", text: "🔒 Les respostes només les llegeix el Jaime. No et preguntem res de salut: si hi ha alguna cosa, en parlem en persona." }),
      el("div", { class: "peu" }, [el("button", { class: "btn si", type: "button", text: rec > 0 ? "Continuar on ho havia deixat" : "Començar", onclick: function () { mostra(rec > 0 ? rec : 0); } })])
    ]);
  }

  function mostra(i) {
    pas = i; desa();
    var q = Q[i];
    var seg = el("button", { class: "btn si", type: "button", text: i === Q.length - 1 ? "Enviar ✓" : "Següent →", onclick: function () {
      if (!valid(q)) return;
      if (i === Q.length - 1) envia(); else mostra(i + 1);
    } });
    if (!valid(q)) seg.disabled = true;
    var actualitza = function () { seg.disabled = !valid(q); desa(); };
    var cos = [];
    if (q.tipus === "text") {
      var camp = el(q.llarg ? "textarea" : "input", { maxlength: String(q.max || 100), placeholder: q.ajuda || "", autocomplete: q.id === "nom" ? "name" : "off" });
      camp.value = r[q.id] || "";
      camp.addEventListener("input", function () { r[q.id] = camp.value; actualitza(); });
      cos.push(camp);
      if (q.id === "nom") {   // camp parany per a robots (les persones no el veuen)
        var pa = el("input", { class: "parany", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" });
        pa.addEventListener("input", function () { parany = pa.value; });
        cos.push(pa);
      }
      setTimeout(function () { try { camp.focus(); } catch (x) {} }, 50);
    } else {
      q.op.forEach(function (o) {
        var tri = q.tipus === "un" ? r[q.id] === o : (r[q.id] || []).indexOf(o) >= 0;
        var b = el("button", { class: "op" + (tri ? " on" : ""), type: "button", text: o });
        b.addEventListener("click", function () {
          if (q.tipus === "un") {
            r[q.id] = o; actualitza();
            setTimeout(function () { if (i === Q.length - 1) mostra(i); else mostra(i + 1); }, 180);   // passa sol a la següent
            return;
          }
          var l = (r[q.id] || []).slice(), k = l.indexOf(o), ex = q.excl || [];
          if (k >= 0) l.splice(k, 1);
          else if (ex.indexOf(o) >= 0) l = [o];   // «Res…» / «Prefereixo només entrenar» va sola
          else {
            l = l.filter(function (x) { return ex.indexOf(x) < 0; });
            if (q.maxTria && l.length >= q.maxTria) l.shift();
            l.push(o);
          }
          r[q.id] = l; actualitza();
          Array.prototype.forEach.call(arrel.querySelectorAll(".op"), function (x) { x.classList.toggle("on", l.indexOf(x.textContent) >= 0); });
        });
        cos.push(b);
      });
    }
    pinta([
      el("div", { class: "num", text: "Pregunta " + (i + 1) + " de " + Q.length }),
      el("div", { class: "barra" }, [el("div", { style: "width:" + Math.round((i + 1) / Q.length * 100) + "%" })]),
      el("h2", { text: q.titol }),
      q.ajuda && q.tipus !== "text" ? el("p", { class: "gris", text: q.ajuda }) : null,
      q.tipus === "text" && q.ajuda && !q.obligat ? null : null
    ].concat(cos).concat([
      el("div", { class: "err", id: "err" }),
      el("div", { class: "peu" }, [i > 0 ? el("button", { class: "btn no", type: "button", text: "← Enrere", onclick: function () { mostra(i - 1); } }) : null, seg])
    ]));
  }

  function envia() {
    if (enviant) return;
    enviant = true;
    var err = document.getElementById("err");
    if (err) err.textContent = "Enviant…";
    crida({ accio: "enquestaMasters", r: r, web: parany }).then(function (x) {
      enviant = false;
      if (x && x.ok) { oblida(); gracies(); return; }
      var msg = { tancada: "L'enquesta ja està tancada. Gràcies igualment!", massa: "Ara hi ha massa enviaments. Torna-ho a provar d'aquí a uns minuts.",
                  xarxa: "No hi ha connexió. Comprova-la i torna a tocar «Enviar»." }[x && x.error] || "No s'ha pogut enviar. Torna-ho a provar.";
      if (x && x.error === "falta" && x.q) { var k = Q.map(function (q) { return q.id; }).indexOf(x.q); if (k >= 0) { mostra(k); msg = "Falta respondre aquesta pregunta."; } }
      var e2 = document.getElementById("err"); if (e2) e2.textContent = msg;
    });
  }

  function gracies() {
    var nom = String(r.nom || "").trim().split(" ")[0];
    pinta([
      el("div", { class: "gran", text: "💛" }),
      el("h1", { text: "Moltes gràcies" + (nom ? ", " + nom : "") + "!" }),
      el("p", { text: "Ja tenim les teves respostes. Les farem servir perquè els entrenos i la futura app dels màsters s'adaptin a tu." }),
      el("p", { class: "gris", text: "Si et vols canviar alguna resposta, torna a omplir l'enquesta amb el mateix nom i es guardarà la nova." }),
      el("img", { class: "escut", src: "escut-192.png", alt: "" })
    ]);
  }

  crida({ accio: "enquestaMastersDef" }).then(function (x) {
    if (!x || !x.ok) { pinta([el("img", { class: "escut", src: "escut-192.png", alt: "" }), el("p", { style: "text-align:center", text: "No s'ha pogut carregar l'enquesta. Comprova la connexió i torna a obrir l'enllaç." })]); return; }
    if (!x.oberta) { pinta([el("img", { class: "escut", src: "escut-192.png", alt: "" }), el("h1", { text: "L'enquesta està tancada" }), el("p", { style: "text-align:center", text: "Gràcies pel teu interès! 💛" })]); return; }
    Q = x.preguntes || [];
    inici();
  });
})();
