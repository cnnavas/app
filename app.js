/* CNN App · client (pas 2.3)
 * Cap dada privada es desa al mòbil: només el testimoni de sessió i l'última pantalla d'inici.
 * Tot el text es pinta amb textContent (mai innerHTML) per evitar injeccions. */
var VERSIO_APP = "132";
(function () {
  "use strict";

  var API = "https://script.google.com/macros/s/AKfycbx3JnxOjB4wb-N9VKIznsVGRFttcha17HE4NzJBsaHIofNJT-EXS8-plOUnqHVkFkIQ/exec";
  var FORM_WELLNESS = "https://forms.gle/ukDWqjv5iPdptk1K7";

  // ---------- Textos ----------
  var T = {
    ca: {
      trT0: "👋 Benvingut/da a l'App del CN Navàs! En 30 segons t'ensenyem on és cada cosa.", trFi: "Ja està! 🎉 Pots tornar a veure aquest tutorial a ☰ › Com funciona l'app.",
      tr_avui: "🏠 Avui: el més important del dia (avisos, convocatòries, aniversaris…).", tr_setmana: "📅 Setmana: la planificació i la sessió del dia.", tr_calendari: "🗓️ Calendari: les competicions de la temporada i els festius.",
      tr_temps: "⏱️ Temps: millors marques, historial i els millors temps del club.", tr_equipN: "👥 Equip: reptes, xat del grup, el joc i els companys.", tr_equipP: "👥 Equip: el joc de preguntes, també per a les famílies.", tr_equipM: "👥 Equip: reptes, xat dels màsters i el joc.",
      tr_menu: "☰ Menú: assistència, botiga, quotes, reunions, avisos al mòbil, idioma… i aquest tutorial.", tr_mode: "🏊 Aquí canvies entre el teu perfil de màster i el de família.", tr_mon: "🧑‍🏫 Accés directe a l'App Monitors, sense PIN.",
      trSalta: "Saltar", trSeg: "Següent", trFet: "Fet!", trMenu: "Com funciona l'app", tr_equipMon: "👥 Equip: el joc de preguntes, a l'equip dels monitors.", tr_monGran: "🧑‍🏫 L'App Monitors: passar llista, hores, informes… sense PIN.", monGran: "Obrir l'App Monitors", monGranTxt: "Passar llista, hores, informes i despeses", rcVeure: "🏅 Veure els millors temps del club",
      asTit: "🎂 Aniversaris d'avui", asProp: "Propers dies:", asNomes: "Només ho veu l'equip tècnic i els monitors.",
      mcTit: "🏆 Millors marques", mcTotal: "Aquesta temporada ({t}) l'equip porta {n} millors marques! 🚀", mcUlt: "Últims dies:",
      rcBt: "🏅 Millors temps del club", rcTit: "Millors temps del club", rcTxt: "El millor temps del club a cada prova, per categoria (les d'ara, segons l'edat que tenia quan va nedar), sexe i piscina, amb les inicials de qui el té. Des del {d}. «M» vol dir crono manual.", rcNois: "Nois", rcNoies: "Noies", rcBuit: "Encara no hi ha temps per a aquesta selecció.", rcAny: "any",
      vpNou: "🚀 NOVETAT AL CLUB", vpTit: "Competicions en directe", vpTxt: "Horaris, sèries i carrers, resultats al moment, medalles, millors marques, puntuació del club i rànquings d'accés. Tota la temporada en una app!", vpObrir: "Obrir les competicions", vpInst: "També la pots instal·lar com a app a part: obre-la i, al menú del navegador, toca «Afegir a la pantalla d'inici».", vpVist: "Ja ho he vist", vpTanca: "Tancar", xxTit: "Les nostres xarxes", xxTotes: "Veure-les totes ›", xxTxt: "Segueix el club i no et perdis res: resultats, fotos, novetats i la botiga.", xxIg: "Fotos, vídeos i el resum de cada competició", xxFb: "Novetats i àlbums de fotos", xxTg: "Canal de Telegram: resultats en directe, medalles i millors marques", xxWa: "Escriu-nos pel WhatsApp del club", xxBot: "Roba i material del club", xxRes: "Horaris i resultats en directe", tgNou: "📣 NOU", tgTit: "El club ja té canal de Telegram!", tgTxt: "Avisos de cada competició, resultats en directe, medalles i millors marques del club. Uneix-t'hi i no et perdis res!", tgBt: "Unir-me al canal", tgTotes: "Veure totes les xarxes", tgAmaga: "Entesos", jdTit: "Navàs Swim Pro · el joc de natació del club", jdNou: "🚀 Novetat!", jdTxt: "Mode història: entrena cada setmana, competeix a la lliga i puja de Prebenjamí a Sènior. Prova la demo!", jdBt: "Jugar a la demo", jdBt2: "Jugar", jdBrac: "💧 +5 braçades en entrar (1 cop al dia)", jdTxt2: "Mode online: competeix amb els companys del club i puja al rànquing. Mode història: ja el pots provar, però encara l'estem acabant. Els relleus arribaran aviat!", jdTrailer: "Veure el tràiler", jdVideo: "Mira el vídeo de presentació:", jdAmaga: "Ja ho he vist", 
      benvinguda: "Benvingut/da a l'app del Club Natació Navàs",
      oficial: "App oficial del Club Natació Navàs",
      ocultModul: "👁️ Només ho veus tu: aquest apartat encara està tancat per als nedadors (MÒDULS).",
      setmanaVinent: "Setmana vinent", aiguaK: "Aigua", secK: "Sec", kmK: "Km", mati: "Matí", tarda: "Tarda", sec: "Sec",
      descans: "Descans", festiu: "Festiu", avuiTag: "AVUI", setTancada: "La setmana encara no està publicada. El Jaime l'obrirà aviat.", fisTit: "Físic", fisAvui: "💪 Físic d'avui", fisVeure: "Veure exercicis", fisAmagar: "Amagar exercicis", fisSenseEx: "Els exercicis encara no estan escrits.", fisSuau: "intensitat suau", fisMitja: "intensitat mitjana", fisAlta: "intensitat alta", fisSer: "sèr.", fisFase: "Fase", fisSetm: "💪 Físic de la setmana",
      noObertaAdmin: "No publicada (només la veus tu)",
      avisarTit: "Avisar", faltesTit: "📋 Avisos de falta", avisarTxt: "Si un dia no pots venir, arribaràs tard o marxaràs abans, avisa aquí.", avisarBtn: "Avisar que no vinc / arribaré tard",
      perPares: "avisat pels pares", anullar: "Anul·lar", anullarSeg: "Vols anul·lar aquest avís?", quiFalta: "Qui?", quinDia: "Quin dia?", queFas: "Què passa?",
      tNoVinc: "No vinc", tTard: "Arribaré tard", tAbans: "Marxaré abans", motiu: "Motiu", motiuPh: "Ex.: tinc un examen, metge, viatge…",
      motiuAjuda: "No cal que hi posis detalls de salut. Ho veuran el Jaime i la teva família.", enviarAvis: "Enviar l'avís", avisFalta: "Tria el dia, què passa i escriu el motiu.",
      avisEnviat: "Fet ✅ Avís enviat. El Jaime i la teva família ja ho poden veure.", avisProva: "Mode prova (admin): no s'ha desat res.",
      privTit: "Privacitat", privLlegir: "Llegir la informació completa", privAmagar: "Amagar la informació",
      privAccepto: "He llegit la informació de privacitat i accepto les normes del club",
      privWellness: "Autoritzo que l'equip tècnic tracti el meu wellness (inclou dades de salut) només per al seguiment esportiu. Puc retirar-ho quan vulgui. (opcional)",
      privFamilia: "He llegit la informació de privacitat. Entenc que veuré la informació esportiva dels meus fills, però no el seu wellness",
      privMenorAvis: "👨‍👩‍👧 Aquest compte és d'un nedador o nedadora menor de 14 anys. L'ha d'activar el pare, mare o tutor.",
      tutorNom: "Nom i cognoms del pare, mare o tutor",
      tutorAccepto: "Soc el pare, mare o tutor legal. He llegit la informació de privacitat i autoritzo que el meu fill o filla tingui un compte a l'app del club",
      tutorWellness: "Autoritzo que l'equip tècnic tracti el wellness del meu fill o filla (inclou dades de salut) només per al seguiment esportiu. Entenc que és privat del nedador i de l'equip tècnic. (opcional)",
      privActualitzat: "Hem actualitzat la informació de privacitat de l'app. Llegeix-la i accepta-la per continuar.",
      cwTit: "Permís per al wellness", cwDonat: "✅ Has donat el permís per al wellness.", cwNoDonat: "No has donat el permís per al wellness.",
      cwTxt: "El wellness inclou dades de salut. Només el veus tu i l'equip tècnic, mai la teva família.", cwDonar: "Donar el permís", cwRetirar: "Retirar el permís",
      cwRetirarSeg: "Si retires el permís, no podràs fer el wellness a l'app. Continuar?", cwCal: "Per fer el wellness a l'app, primer cal el teu permís.",
      calTemp: "Temporada", calMes: "Mes", calDia: "Dia", calVeureLlista: "Veure en llista", calVeureGraella: "Veure el calendari de la temporada", calProxima: "Propera competició", calLlegComp: "competició", calLlegFest: "festiu", calMesBuit: "Aquest mes no hi ha competicions.", calDiaBuit: "Aquest dia no hi ha res apuntat.",
      calPassades: "Veure competicions passades", calProperes: "← Tornar a les properes", calBuit: "No hi ha res al calendari.", calAra: "Ara!", calDema: "Demà", calFalten: "Falten {n} dies", senseCategoria: "El teu perfil encara no té categoria. Parla amb el Jaime.",
      convTit: "Convocatòria", convVeure: "Veure la convocatòria", convFalta: "⚠️ Falta respondre", convRespost: "✅ Respost",
      convHores: "Horaris", convHConv: "Convocatòria", convHEscalf: "Escalfament", convHInici: "Inici de la competició",
      convAvisos: "Avisos", convMaps: "📍 Com arribar", visorNed: "📊 On i quan nedo (en directe)", directe: "EN DIRECTE", directeTxt: "Mira quan neden els del club i els resultats al moment ›", visorMenu: "Competicions en directe", visorTit: "🏊 Competicions", visorObrir: "Obrir a part ↗", admTit: "Per aprovar", admRes: "No hi ha res pendent ✅", admConvs: "📣 Convocatòries sense publicar", admVisor: "🔄 Canvis del visor (convocatòries ja publicades)", admPublicar: "✅ Publicar", admSegur: "Segur? Toca un altre cop per publicar-la", admAplicar: "🔄 Aplicar els canvis", admSegurAp: "Segur? Toca un altre cop per aplicar-los", admDescartar: "Descartar", admFalta: "⚠️ Falta: ", admProves: "{p} proves · {n} nedadors", admPublicada: "Publicada ✅ Les famílies rebran l'avís en pocs minuts.", admAplicat: "Fet ✅ {n} actualitzada.", admVeure: "Veure la convocatòria", admTxt: "Revisa-ho abans: en publicar, les famílies reben l'avís.", admSede: "sede", admHora: "hora de convocatòria", convLlistat: "📄 Llistat de sortides", convResultats: "🏁 Resultats",
      convProves: "Proves", convProva: "Prova", convHora: "Hora", convNum: "Nº", convSerie: "Sèrie", convCarrer: "Carrer",
      convPreAvis: "És una preconvocatòria: les hores, sèries i carrers encara poden canviar.",
      convLlista: "Llista de convocats", convLlistaTxt: "Del més petit al més gran. Toca un nom per veure què neda i quan.",
      convVas: "Hi anirà?", convSi: "✅ Sí, hi va", convNo: "❌ No pot venir", convAnada: "Anada", convTornada: "Tornada",
      trPorto: "L'hi portem nosaltres", trLloc: "Ens veiem al lloc", trNecessita: "Necessita que algú el porti", trSol: "Hi va pel seu compte", trPortoN: "M'hi porten els meus pares", trNecessitaN: "Necessito que algú em porti", trSolN: "Hi vaig pel meu compte", convSiN: "✅ Sí, hi vaig", convNoN: "❌ No puc venir", convVasN: "Hi aniràs?", convDinarN: "Et quedes a dinar?",
      convPlaces: "Places lliures al cotxe per a altres nedadors", convDinar: "Es queda a dinar?", dSi: "Sí", dNo: "No",
      convNota: "Nota per al Jaime (opcional)", convDesar: "Enviar la resposta", convCanviar: "Canviar la resposta", convDesat: "Fet ✅ Resposta enviada. Només la veu l'equip tècnic.",
      convFaltaResp: "Contesta si hi va, l'anada i la tornada.", convFaltaDinar: "Contesta si es queda a dinar.", convProvaAdmin: "Mode prova (admin): no s'ha desat res.",
      convPares: "Ho confirmaran els teus pares des del seu compte.", convPerNed: "📣 {n} ha respost: {r}. Si no hi esteu d'acord, podeu canviar-ho aquí.", convPerPare: "Els teus pares han canviat la resposta.", convAvisPares: "Els teus pares veuran la teva resposta.", convNedResp: "📣 {n} ha respost", convPrivat: "Les respostes només les veu l'equip tècnic.",
      convResum: "Respostes (només equip tècnic)", convVan: "Hi van", convNoVan: "No poden", convSense: "Sense resposta", convNecessiten: "Necessiten transport", convPlacesOf: "Places ofertes", convDinen: "Dinen",
      convFaltenR: "Falten per respondre", convTransport: "Transport", convAnadaTornada: "Anada i tornada", convNecCotxe: "Necessiten que els portin",
      convPortenCotxe: "Porten cotxe (+ places lliures)", convPelCompte: "Hi van pel seu compte", convFalten: "Falten {n} places: cal buscar cotxe",
      convSobren: "Tothom té lloc: sobren {n} places", convPlacesLl: "Ningú necessita cotxe ({n} places lliures)", convNingu: "Ningú necessita cotxe",
      convDinarTit: "Dinar", convFaltaDinarN: "Falta dir quantes persones us quedareu a dinar (per reservar el restaurant). Tria el número i desa.",
      convFaltaQuants: "Falta saber quants seran", convFaltaQuantsTxt: "Pots enviar-los un avís: a la hoja «CNN App · dades», menú ⚙️ App CNN › 🍽️ Demanar quants dinen.", convPersones: "persones en total", convNedadorsD: "nedadors", convNoDinen: "No dinen", convDetall: "Detall per nedador",
      convDinarN: "Quantes persones dinareu en total (comptant el nedador)?", convDinarNTxt: "Compta el nedador i els familiars que es quedin a dinar.",
      convLlic: "Llicència", convVCForm: "👁️ Aquí la família veu el formulari per respondre (hi va, anada, tornada, places al cotxe). En «Veure com…» no es pot respondre: és només per mirar.",
      convNoPub: "👁️ No publicada: només la veus tu. Marca «Publicar a l'app» a la hoja.", convCap: "Ara mateix no hi ha cap convocatòria.",
      assistencia: "Assistència", asTecnic: "Per veure l'assistència d'un nedador, fes servir ☰ › Veure com… i tria el seu compte o el dels pares.",
      asBuit: "Encara no hi ha cap entreno marcat aquesta temporada.", asMajors: "A partir dels 18 anys, l'assistència només la veu el mateix nedador.",
      asMes: "Aquest mes", asTemp: "Temporada", asDe: "de", asTard: "Arribades tard", asAbans: "Marxes abans", asVeure: "📊 Veure l'assistència",
      asPresent: "✅ Present", asFalta: "❌ No hi era", asFaltaAv: "📩 No hi era (avisat)", asMesBtn: "Veure mesos anteriors", asLlista: "Llista", asTardC: "Tard / abans", asToca: "Toca un dia per veure'n el detall.",
      asTxt: "Ho marquen els monitors a cada entreno. Si veus algun error, parla amb el Jaime.",
      pTard: "⏰ Arriba tard", pAbans: "↩️ Marxa abans", pTardAbans: "⏰ Tard i marxa abans",
      tmFitxa: "Llicència", tmCat: "Categoria", tmAny: "Any", tmMillors: "Millors marques", tmToca: "Toca una prova per veure com ha anat evolucionant.",
      tmUltimes: "Últimes competicions", tmTests: "Els meus tests", tmTestsTxt: "Només els veus tu.",
      tsToca: "Toca un test per veure on has millorat i on pots millorar.",
      tsNouMillor: "🏅 Nova millor marca de test! Has baixat {d} s la teva millor ({t}, {f}).",
      tsPrimer: "🏅 És el teu primer test d'aquesta prova.",
      tsVsMillor: "A {d} s de la teva millor marca de test ({t}, {f}).",
      tsVsAnt: "Respecte al test anterior: {d}.",
      tsParc: "Parcials de 50 m", tsMeitats: "2a meitat − 1a meitat: {d}",
      tsFort100: "⚠️ Has començat massa fort: el 2n 50 és un {p} % més lent que el 1r. Surt amb una mica més de control i guarda forces per al final.",
      tsFortLl: "⚠️ Has començat massa fort: l'últim 50 és un {p} % més lent que el 2n. Reparteix millor l'esforç per poder mantenir el ritme fins al final.",
      tsTecnica: "Com has nedat", tsInici: "Inici", tsFinal: "Final", tsCanvi: "Canvi",
      tsCicles: "Cicles / 25", tsFreq: "Freqüència (cicles/min)", tsAmp: "Amplitud (m/cicle)",
      tsD_mante: "✅ Has mantingut el ritme de principi a final.",
      tsD_perdAmp: "Al final vas més lent perquè perds amplitud: fas més cicles per 25 i cada braçada t'avança menys.",
      tsD_baixaFreq: "Al final vas més lent perquè baixa la freqüència: mous els braços més a poc a poc.",
      tsD_revisar: "Al final vas més lent, però la freqüència i l'amplitud gairebé no canvien.",
      tsD_pujaFreq: "✅ Acabes més ràpid perquè puges la freqüència. Bon final!",
      tsD_guanyaAmp: "✅ Acabes més ràpid guanyant amplitud: cada braçada t'avança més. Molt bé!",
      tsC_mante: "Ara el repte és mantenir aquest control a un ritme una mica més alt.",
      tsC_perdAmp: "Quan arribi el cansament, pensa a allargar i acabar bé cada braçada en lloc de bracejar més.",
      tsC_baixaFreq: "Els últims metres, pensa a mantenir el ritme de braços encara que costi; el batement t'ajudarà.",
      tsC_revisar: "Revisa amb el teu entrenador els viratges, les respiracions i el batement de la part final.",
      tsC_pujaFreq: "Vigila que, en pujar la freqüència, la braçada no es faci massa curta.",
      tsC_guanyaAmp: "Si comences amb aquesta mateixa amplitud, el test sortirà encara millor.",
      tsSwolf: "SWOLF = segons + braçades en un 25: com més baix, més eficient. Amplitud = metres que avances amb cada cicle.",
      tsCor: "Cor i esforç", tsFcPic: "FC pic", tsFc1: "FC 1'", tsRpe: "Esforç (RPE)", tsDeMax: "de la teva màxima",
      tsBaixa: "💓 El cor ha baixat {b} pulsacions en 1 minut (de {p} a {u}).", tsRecMes: "Són {n} més que la teva mitjana 👍", tsRecMenys: "Són {n} menys que la teva mitjana.",
      tsRecupTxt: "Com més pulsacions baixi el cor en 1 minut, més ràpid recuperes. No té res a veure amb tenir les pulsacions altes.",
      tsPolDia: "Polar de la sessió «{s}»: FC màx {m}",
      tsPolTot: "Aquell dia vas arribar a la zona màxima 🔥",
      tsPolAprop: "Aquell dia vas estar a prop del teu màxim.",
      tsPolMes: "Aquell dia el cor no va arribar a la zona alta: hi havia marge per donar més.",
      tsFcManual: "✋ Pulsacions preses a mà (10 s): són orientatives i no es fan servir per a l'anàlisi.",
      tsFcDubte: "❓ Aquesta FC pic sembla un error del pulsòmetre: no es fa servir per a l'anàlisi.",
      tsTab: "Tests", tsBuit: "Encara no tens cap test.", tsIntro: "Aquí veus com has nedat cada test i què pots millorar al pròxim.",
      tsVs: "El teu últim test contra el teu millor test", tsUltim: "Últim", tsMillor: "Millor", tsAnterior: "Millor anterior", tsDif: "Diferència",
      tsUltimMillor: "🏅 El teu últim test és el millor que has fet mai en aquesta prova!",
      tsR_r1Millor: "La 1a meitat l'has feta {v} s més ràpida que al teu millor test.",
      tsR_r2Millor: "La 2a meitat l'has feta {v} s més ràpida que al teu millor test.",
      tsR_r1Pitjor: "On més temps perds és a la 1a meitat: +{v} s respecte al teu millor test.",
      tsR_r2Pitjor: "On més temps perds és a la 2a meitat: +{v} s respecte al teu millor test.",
      tsR_focVsMillor: "Has sortit més ràpid que al teu millor test, però a la 2a meitat hi perds {v} s: la sortida t'ha costat cara.",
      tsR_ampMillor: "Al final avances més a cada cicle (més amplitud) que al teu millor test.",
      tsR_ampPitjor: "Al final perds més amplitud que al teu millor test.",
      tsR_swMillor: "Al final ets més eficient (SWOLF més baix) que al teu millor test.",
      tsR_final: "Has acabat bé: el final no s'ha enfonsat.",
      tsR_recMillor: "El cor s'ha recuperat {v} pulsacions més que la teva mitjana.",
      tsR_recPitjor: "El cor s'ha recuperat {v} pulsacions menys que la teva mitjana: potser arribaves amb cansament.",
      tsObj: "Pròxim test: surt el 1r 50 en {p} i passa els {m} m en {t}, com al teu millor test.",
      tsObj100: "Pròxim test: surt el 1r 50 en {p}, com al teu millor test, i aguanta el ritme al 2n 50.",
      tsObjMillor: "Pròxim test: repeteix aquesta sortida ({p}) i intenta apretar una mica més la 2a meitat.",
      tsObjCic: "Al final, intenta no passar de {c} cicles per 25.",
      tsClausTit: "Claus per al pròxim test",
      tsRepartits: "Els parcials d'aquest test són de 100 m repartits en dos: no s'analitzen.",
      tsK_sortidaRapida: "👏 Bona feina: has passat el 1r 50 {v} s més ràpid que al teu millor test. Ara el repte és fer-ho de manera més eficient, per tenir forces per als parcials següents.",
      tsK_sortidaBona: "👏 Has sortit {v} s més ràpid que al teu millor test i ho has sabut aguantar.",
      tsK_control: "🎛️ Més control: entre el teu 50 més ràpid i el més lent (sense comptar el primer, que porta la sortida) hi ha {v} s. Busca que tots els parcials s'assemblin.",
      tsK_mantenir: "🏃 Mantenir la velocitat: del 2n al penúltim 50 vas perdent temps de mica en mica (+{v} s). Treballa aguantar el ritme quan arriba el cansament.",
      tsK_mantenir100: "🏃 Mantenir la velocitat: el 2n 50 t'ha caigut {v} s més del que és normal en tu.",
      tsK_final: "🔋 L'últim 50 ({u}) és {v} s més ràpid que la mitjana dels anteriors: t'has guardat massa. La prova és la suma de tots els parcials i un bon final no recupera el que has perdut abans.",
      tsK_bracades: "🐬 Reduir braçades: a l'inici fas {ini} cicles per 25 i al final {fi}. Allarga el lliscament (amplitud de braçada) i aprofita el subaquàtic (UW), el més ràpid de tots, a cada viratge.",
      tsK_velocitat: "🚀 Generar velocitat: al final mantens els cicles però vas més lent, és a dir, bracejes més a poc a poc. Treballa mantenir el ritme de braços els últims metres.",
      tsK_eficiencia: "⚡ Eficiència: has començat amb {c} cicles per 25 (al teu millor test, {cb}). Busca la velocitat amb més lliscament, no només bracejant més.",
      tsP_complet: "💪 Test complet: has donat el que tenies i el temps ho demostra.",
      tsP_foc: "🔥 Has sortit a foc: has començat més ràpid que mai, però el ritme no s'ha pogut aguantar. Mira les claus per al pròxim test.",
      tsP_conservar: "🐢 Has sortit a conservar: el cor i les sensacions diuen que podies donar més. Al pròxim, atreveix-te!",
      tsP_noDia: "🌧️ Avui no era el teu dia: hi has posat l'esforç però el temps no ha sortit. Passa a tothom, el pròxim anirà millor!",
      tsA_rpeFc: "🔎 Tècnics: RPE alt però FC baixa per a aquest nedador. Possible fatiga acumulada o error del pulsòmetre.",
      tsA_noDia2: "🔎 Tècnics: dos tests seguits sense rendir amb esforç alt. Revisar càrrega i wellness.",
      tsA_fcDubte: "🔎 Tècnics: FC pic de més de 210, revisar el pulsòmetre.",
      tsComp: "Test i competició", tsTots: "Tots els tests", tsToca2: "toca'n un per veure'l",
      tsC2_compMillor: "Competeixes millor que entrenes 💪 A {c} ({f}) vas fer {s}, un {pc} % més ràpid que al {t}.",
      tsC2_testMillor: "Al {t} vas més ràpid que a {c} ({f}, {s}): un {pc} % més lent en competició.",
      tsC2_iguals: "Al {t} i a {c} ({f}, {s}) vas fer pràcticament el mateix: entrenes com competeixes 👍",
      tsCompUn: "Els nervis de competició també compten: el físic hi és!",
      tsCompNervis: "Ja t'ha passat {n} vegades: potser els nervis de la competició et frenen. Parla'n amb el Jaime.",
      tsCompTxt: "Es compara amb la competició més propera (±2 mesos) de la mateixa prova i piscina, corregint el crono manual.",
      tsSenseDades: "D'aquest test només hi ha el temps final.", tmBuit: "Encara no hi ha cap marca oficial.",
      tmTecnic: "Per veure els temps d'un nedador, fes servir ☰ › Veure com…", tmMajors: "A partir dels 18 anys, els temps només els veu el mateix nedador.",
      tmManual: "M = cronometratge manual", tecCerca: "Cerca un nedador…", wmeu: "El meu wellness", wmTit: "El meu wellness", wmPriv: "🔒 Només ho veus tu i l'equip tècnic. Les respostes no es poden canviar.", wmBuit: "Encara no hi ha respostes de les últimes setmanes.", wmSense: "El teu perfil encara no està connectat al wellness. Parla amb el Jaime.", wmMissatge: "💬 Missatge del Jaime", wm4: "Últimes 4 setmanes", wmFets: "Wellness fets", wmSon: "Son (mitjana)", wmDesc: "Descans", wmTrobes: "Com et trobes", wmAigua: "Duresa aigua", wmSec: "Duresa sec", wmDolor: "Dies amb dolor", wmOn: "On t'ha fet mal", wmDies: "dies", wmToca: "Toca un dia per veure què vas respondre.", wmLlegB: "Bé", wmLlegR: "Regular", wmLlegM: "Fluix", wmLlegD: "Dolor", wmGraf: "Dia a dia", wmTecnic: "Per veure el wellness d'un nedador, tria'l a dalt.", botigaTit: "La botiga del club", botigaTxt: "Roba i material del Club Natació Navàs: fotos, descripció i talles. Aviat també hi podràs fer comandes.", botigaObrir: "Obrir la botiga", botigaSense: "Aviat hi trobaràs l'enllaç a la botiga.", tecMeu: "el teu fill/a", tmMarques: "Marques", tmMinimes: "Mínimes", tmMinProx: "Pròximament · Consulta-ho amb l'entrenador.", tmMinCap: "Ara mateix no hi ha cap competició amb mínimes per a tu.", tmAssol: "mínimes aconseguides", tmDe: "de", tmMinA: "Mín. 50 m", tmMinB: "Mín. 25 m", tmTeva: "Tu:", tmOk: "✅ Mínima!", tmFalten: "Falten {s} s", tmSense: "Sense marca", tmSup: "Competició de categoria superior: es compara amb l'any {a} de la taula.", tmMarquesDes: "Marques vàlides del {d} al {f}.", tmMinTxt: "Cada marca es compara amb la taula de la seva piscina. El manual suma 0,29 s (50 m) o 0,19 s (100 m o més).", tmP: "Piscina", tmTxt: "Marques oficials de competició. Si en falta alguna, parla amb el Jaime.",
      entrenoTit: "Entreno", sessioCanviada: "Aquesta sessió s'ha actualitzat. Torna-la a tocar.", avuiMin: "Avui", sessioN: "Sessió", sessioPdf: "Sessió en PDF",
      veureCom: "Veure com…", veientCom: "Veient com", sortirVC: "Sortir", triaPerfil: "Tria un perfil per veure l'app com la veu aquella persona. Només per mirar: no es pot canviar res.",
      canviObligat: "Tria una contrasenya nova per continuar. A «Contrasenya actual» escriu la que t'han donat (la provisional). Mínim 8 caràcters (12 si ets administrador).",
      lema: "La teva setmana, els teus temps i el teu equip, al mòbil.",
      tincCodi: "Tinc un codi d'invitació", jaTinc: "Ja tinc compte · Entrar",
      codiTit: "El teu codi d'invitació", codiTxt: "Te l'ha enviat el club per privat. Només serveix una vegada.",
      codi: "Codi", continuar: "Continuar", enrere: "← Enrere",
      creaTit: "Crea el teu accés", creaTxt: "Tria un nom d'usuari i una contrasenya. No la comparteixis amb ningú.",
      usuari: "Nom d'usuari", usuariAjuda: "De 3 a 20 lletres minúscules o números (sense espais ni accents). Ex.: carla.r",
      contrasenya: "Contrasenya", repeteix: "Repeteix-la", prouLlarga: "✓ Mínim 8 caràcters", coincideixen: "✓ Coincideixen",
      normesTit: "Normes", normesTxt: "Les normes de funcionament del club també s'apliquen a l'app.",
      wellPrivat: "El teu wellness és privat: només el veus tu i l'equip tècnic.",
      noDadesPrivades: "L'app mai mostra comptes bancaris, telèfons ni documents privats. Per a això, parla amb el club en persona.",
      accepto: "He llegit i accepto les normes", acceptar: "Acceptar i crear el compte",
      instTit: "Posa l'app a la pantalla d'inici", iphone: "iPhone (Safari)", iphoneTxt: "Botó Compartir → «Afegir a la pantalla d'inici».",
      android: "Android (Chrome)", androidTxt: "Menú ⋮ → «Instal·lar l'aplicació» o «Afegir a la pantalla d'inici».",
      instPeu: "Així tindràs la icona del club com qualsevol altra app.", entrarApp: "Entrar a l'app",
      entrarTit: "Entrar", entrar: "Entrar", oblidat: "Si has oblidat la contrasenya, demana al club que et desbloquegi o et faci un codi nou.",
      monApp: "App Monitors", bxProvaTit: "Mode prova", bxProvaTxt: "Això és el que veuria la família. No s'ha enviat res i no queda cap baixa registrada.",
      hola: "Hola", avui: "Avui", setmana: "Setmana", calendari: "Calendari", temps: "Temps", equip: "Equip",
      noAvisos: "Cap avís nou. Bon entrenament! 💪", avToca: "Toca per llegir-lo", avEntesos: "Entesos (amagar)", avTornar: "Tornar a mostrar", avLlegits: "Avisos llegits ({n})",
      wellTit: "Wellness", wellTxt: "Aviat el podràs omplir aquí mateix. De moment, fes servir el formulari de sempre.",
      wellBtn: "Obrir el formulari", wellFer: "Fer el wellness", wellProva: "Provar el wellness (no s'envia)", wellSessio: "Sessió de",
      wellFet: "Fet ✅ Gràcies!", wellForm: "o fes servir el formulari", wellSensePerfil: "El teu perfil encara no està connectat al wellness. De moment, fes servir el formulari.",
      aviat: "Pròximament", aviatTxt: "Aquest apartat encara no està obert. L'activarem ben aviat.", aviatEt: "aviat",
      tornar: "Tornar a Avui",
      menu: "Menú", botiga: "Botiga", reunio: "Demanar reunió", quotes: "Quotes", eix: "Eix (bàscula)", documents: "Documents",
      perfil: "Canviar contrasenya", idioma: "Idioma · Castellano", ajuda: "Ajuda", sortir: "Sortir", sortirTot: "Sortir de tots els dispositius",
      tancar: "Tancar",
comEtDiemEq: "És el nom que veuran els teus companys a l'apartat Equip (màx. 25 lletres).", calTots: "Tots", eixInfo: "L'accés amb l'app del mòbil de l'Eix és gratis. Si prefereixes targeta, costa {p} € (es paga al club).", eixTec: "Les sol·licituds de targeta es gestionen a la pestanya EIX_TARGETES (i el registre, a EIX).", eixCap: "No hi ha cap nedador vinculat que entreni a l'Eix.", eixRegOk: "Registre de l'Eix fet aquesta temporada", eixRegNo: "Falta el registre de l'Eix d'aquesta temporada", eixAcces: "Accés", eixMobil: "amb l'app del mòbil (gratis)", eixTarg: "targeta", eixEnCurs: "Sol·licitud de targeta en curs. El club t'avisarà quan estigui a punt.", eixPares: "La targeta la demanen els pares des del seu compte.", eixDemana: "Demanar targeta ({p} €)", eixPerduda: "He perdut la targeta: en vull una altra ({p} €)", eixSegur: "Confirmar: demanar targeta ({p} €)", eixPagament: "El pagament de la targeta es fa al club (mai per l'app). Quan estigui a punt, rebràs un avís.",eixPendTit: "Registre d'accés a l'Eix", eixPendNed: "Per entrar a les instal·lacions de l'Eix has d'omplir el seu registre (un cop per temporada). Quan l'hagis enviat, toca «Ja està fet».", eixPendPare: "Per entrar a les instal·lacions de l'Eix, {n} ha de tenir fet el registre (un cop per temporada). Quan l'hàgiu enviat, toqueu «Ja està fet».", eixObrir: "Obrir el formulari de l'Eix", eixFet: "Ja està fet", eixFetDe: "Ja està fet ({n})", pfAniv: "🎂 Vull que l'equip sàpiga el meu aniversari", pfAnivNed: "Només el dia i el mes (mai l'any). El dia del teu aniversari l'equip rebrà un avís per felicitar-te.", pfAnivTec: "Només el dia i el mes. Escriu només els números (p. ex. 0809): la barra es posa sola.", pfAnivData: "El teu aniversari (dd/mm)", anivPropers: "Pròxims aniversaris", anivAvuiCurt: "avui!", anivFalten: "d'aquí a {n} dies", dema: "demà", anivAvuiTit: "Avui és un dia especial!", anivAvuiTxt: "Avui és l'aniversari de {n}. Per molts anys! 🎉", anivFelicita: "Felicita'l al xat", eixTit: "Accés a l'Eix (registre)", polar: "El meu Polar", plTit: "El meu Polar", plPriv: "🔒 Només ho veus tu i l'equip tècnic. Toca una sessió per obrir el resum (pulsacions, zones i gràfica).", plBuit: "Encara no hi ha cap resum del Polar. Arribarà després de les sessions amb pulsòmetre.", plSessio: "Resum del Polar", plPendents: "Hi ha {n} resums sense nedador assignat. Revisa la pestanya POLAR_NOMS.", cancel: "Cancel·lar", eqReptes: "Reptes", eqForca: "Força", fcIntro: "Rànquings dels tests de força que fa l'Eudald. Mai surten els kg ni el pes de ningú: només la ràtio i la millora.", fcRel: "Força relativa", fcMil: "Millora", fcGrup: "Grup", fcMeus: "Els meus", fcRelTxt: "Últim test de la temporada: kg aixecats ÷ pes corporal.", fcRelTxt2: "Millor marca de l'últim test de la temporada.", fcMilTxt: "Últim test comparat amb l'anterior. Cadascú contra si mateix!", fcGrupTxt: "Mitjana del grup a cada mes de tests.", fcMeusTxt: "🔒 Només ho veus tu (i l'equip tècnic).", fcBuit: "Encara no hi ha tests de força aquesta temporada.", fcSense: "Encara no hi ha dades.", fcSenseMeus: "Encara no tens tests d'aquest exercici.", fcMilNo: "Calen dos tests del mateix exercici per veure la millora.", eqJoc: "Joc", mmTit: "Millors marques personals", mmTxt: "Temporada {t} (des de l'{d}) · {n} millors marques de l'equip fins ara. Cada vegada que algú en fa una, el club ho anuncia al Xat!", mmBuit: "Encara no n'hi ha cap aquesta temporada. Qui serà el primer? 🚀", mmUlt: "Les últimes:", bxTec: "Les sol·licituds de baixa es revisen a CNN Inscripcions › 🏠 Inici (o a la fulla «Baixes»).", bxPendTit: "{n} ha demanat la baixa", bxPendTxt: "Baixa {t} demanada el {d} (seria efectiva el {e}). No compta fins que l'acceptis. Si tens dubtes, parla-ho amb el club abans.", bxAcceptar: "Acceptar la baixa", bxNoAcceptar: "No l'accepto (continua al club)", bxSegurAcc: "Segur? Toca un altre cop per acceptar-la", bxSegurNo: "Segur? Toca un altre cop: no hi haurà baixa", bxEstTxt: "Baixa {t} demanada el {d}", bxEfectiva: "efectiva el", bxEstEspera: "⏳ En espera que el pare/mare l'accepti.", bxEstRebuda: "📝 Rebuda: el club la revisarà.", bxEstConf: "✅ Confirmada pel club.", bxDubtes: "Per a qualsevol dubte: 722 41 17 23 · cnatacio_navas@hotmail.com", bxMenor: "Com que ets menor, la baixa quedarà en espera fins que el teu pare, mare o tutor/a l'accepti des del seu compte.", bxQui: "De qui és la baixa?", bxTipus: "Tipus de baixa", bxTemporal: "Temporal", bxDefinitiva: "Definitiva", bxTemporalTxt: "Amb idea de tornar. Per al club és igual (deixa de venir i de pagar), però es guarda el compte, l'historial, els punts (congelats) i la prioritat d'horari per tornar. Com a màxim fins al 31 d'agost; després passa a definitiva.", bxDefinitivaTxt: "Deixa el club. Es perden els punts i, per tornar, caldrà una inscripció nova.", bxPerdTit: "Què suposa la baixa:", bxPerd1: "Es perd la plaça al grup actual i la prioritat per triar horaris.", bxPerd2: "A l'app: s'acaben l'Equip (xat, reptes, joc), els punts, els temps i les convocatòries.", bxPerd3: "Si a la família no queda cap altre nedador/a, a l'app només es podrà veure l'assistència, els festius i tornar-se a inscriure.", bxCond: "Si la demanes avui, serà efectiva el {e} (l'última quota, la de {m}). Fins aquell dia pot continuar venint. Si pagàveu trimestral o anual, el club us dirà la liquidació. Mai es paga res per l'app.", bxMotiu: "Motiu (opcional, ens ajuda a millorar)", bxMotiuTxt: "Si vols, explica-ho", bxNoWhats: "NO vull continuar al grup de WhatsApp del club", bxNoInfo: "NO vull rebre cap informació del club (cursets, estiu…)", bxAccepto: "He llegit què suposa la baixa i les condicions", bxContinuar: "Continuar", bxFaltaTipus: "Tria si és temporal o definitiva.", bxFaltaAcc: "Cal marcar que has llegit què suposa la baixa.", bxSegurTit: "Segur que vols demanar la baixa?", bxResum: "Baixa {t} de {n}. Efectiva el {e} (última quota: {m}).", bxResumTemp: "Es guardarà el compte, l'historial, els punts i la prioritat d'horari fins al 31 d'agost.", bxResumDef: "Es perden els punts i la plaça. Per tornar, caldrà una inscripció nova.", bxSi: "Sí, demanar la baixa", bxTornar: "No, tornar enrere", bxEnviant: "Enviant…", bxFetTit: "Sol·licitud enviada", bxFetTxt: "La baixa de {n} serà efectiva el {e} (última quota: {m}). Rebreu un correu de confirmació.", bxFetEspera: "Sol·licitud enviada. Queda en espera fins que el teu pare, mare o tutor/a l'accepti des del seu compte (li ha arribat un avís).", bxAvuiTit: "Sol·licitud de baixa per revisar", bxAvuiTxt: "Un dels teus fills ha demanat la baixa des de l'app. No compta fins que l'acceptis.", bxAvuiBt: "Veure la sol·licitud", eqSala: "Sala", eqSalaG: "Grans", eqSalaM: "Màsters", jcEqMas: "Màsters", baixa: "Sol·licitar la baixa", pfMaster: "Surts a Equip amb els altres màsters (i l'equip tècnic). Veuran el nom que triïs i les respostes per conèixer-nos.", mmToca: "Toca un nom per veure quines marques ha millorat (inici de temporada → ara).", mmVeg: "{n} millores", mmVeg1: "1 millora", rpVotDe: "Vot de", rpHist: "Els teus vots dia a dia:", rpHAvui: "avui", rpHPend: "pendent", rpHNo: "no vas votar", rpHNota: "Només es pot votar el dia d'avui: els dies que no votes ja no es recuperen.", cdMati: "Matí · eliminatòries", cdTarda: "Tarda · finals (només si es classifica)", cdFinal: "Final", actualitzar: "Actualitzar l'app", actualitzant: "Actualitzant l'app…", rxTria: "Reacciona", rxAfegir: "Afegir una reacció", jcHonest: "🤞 Respon sense mirar Google ni preguntar a ningú: és un joc, i si tothom ho encerta no té gràcia!", jcFamTxt: "🎯 El joc de l'equip, també per a les famílies! Una pregunta cada dia de natació i esports aquàtics. Juga quan vulguis: tothom al mateix rànquing.", jcNomesNed: "Avui la pregunta és només per als nedadors. Torna demà! 😉", jcEqTit: "Mitjana de punts per jugador:", jcEqNed: "Nedadors", jcEqFam: "Famílies", jcEqTec: "Entrenadors", jcTit: "🎯 Pregunta del dia", jcBuit: "Avui no hi ha pregunta. Torna demà! 😉", jcRegles: "Encert: 10 punts · Respondre: 2 punts · A les de número, com més a prop, més punts. Una resposta per pregunta.", jcConfirma: "Toca un altre cop per confirmar", jcNum: "Escriu un número", jcRespondre: "Respondre", jcMeva: "La teva resposta:", jcOk: "✅ Correcte!", jcKo: "❌ No… era:", jcProp: "Molt a prop! Era:", jcProp2: "A prop! Era:", jcPend: "⏳ La resposta correcta la sabrem més tard.", jcEncerts: "{p} % ho ha encertat", jcRespostes: "{n} respostes", jcAhir: "Pregunta d'ahir", jcRank: "🏆 Rànquing", jcSetm: "Setmana", jcTemp: "Temporada", jcSenseRank: "Encara no hi ha punts. Sigues el primer! 🥇", jcPunts: "punts", jcPos: "Ets el/la {p}è/a amb {n} punts", eqXat: "Xat", eqGent: "Equip", rpBuit: "Encara no hi ha cap repte. Proposa'n un! 😉", rpObert: "Obert fins", rpTancat: "Tancat", rpTria: "Vot d'avui (1 vot al dia fins que es tanqui):", rpConfirma: "Toca un altre cop per confirmar el vot d'avui.", rpAvui: "Avui has votat:", rpDema: "Demà pots tornar a votar!", rpMeus: "Vots que has fet en aquest repte", rpPesTec: "(els vots de l'equip tècnic valen la meitat)", rpCanvia: "Ja has votat. Pots canviar el vot fins que es tanqui.", rpVotat: "Vot desat ✅", rpVots: "Vots", rpSenseVots: "Ningú no ha votat.", rpNomesTec: "👀 Resultats en directe: només els veu l'equip tècnic.", rpRegles: "Els reptes són per riure i fer equip, mai per fer mal. Tot queda registrat i els entrenadors ho revisen.", rpProposa: "Proposa un repte", rpPropTxt: "El Jaime el revisarà abans de publicar-lo.", rpPregunta: "La pregunta", rpExemple: "Qui ha estat el/la més fort/a aquesta setmana?", rpQui: "Es vota entre…", rpCompanys: "Companys", rpEntrenadors: "Entrenadors", rpOpcions: "Opcions", rpOps: "Opcions (separades amb ;)", rpOpsEx: "Pizza; Hamburguesa; Sushi", rpEnviar: "Enviar la proposta", rpEnviat: "Enviada ✅ El Jaime la revisarà.", rpPublicat: "Publicat ✅", xatAvis: "Xat del grup. Tot el que s'hi escriu queda registrat i ho poden veure els entrenadors. Respecte sempre: si algú et fa sentir malament, toca ⚠️ o parla amb un entrenador.", xatEscriu: "Escriu un missatge…", xatEnviar: "Enviar", xatBuit: "Encara no hi ha missatges. Saluda! 👋", xatAvisar: "Avisar d'aquest missatge", xatAvisarQ: "Vols avisar els entrenadors d'aquest missatge?", xatSegur: "Avisar? ⚠️", xatAmagar: "Amagar el missatge", xatMostrar: "Tornar a mostrar", xatAmagat: "amagat", pushTit: "Avisos al mòbil", pushQuins: "Què vols que t'avisi?", pushQuinsTxt: "Toca per activar 🔔 o silenciar 🔕 cada tipus d'avís.", pushDesat: "Desat ✅", pushTxt: "Activa'ls i rebràs un avís quan hi hagi una convocatòria nova, el recordatori del wellness o un avís del club.", pushIOS: "A l'iPhone, els avisos només funcionen si l'app està a la pantalla d'inici: toca Compartir ⬆️ › «Afegir a la pantalla d'inici» i obre l'app des d'aquella icona.", pushActivar: "Activar els avisos", pushAraNo: "Ara no", pushNoPerm: "No has donat permís. Si canvies d'opinió, torna-ho a provar des de ☰ › Avisos al mòbil.", pushErr: "No s'han pogut activar. Torna-ho a provar d'aquí a una estona.", pushActiu: "✅ Els avisos estan activats en aquest mòbil.", pushBloq: "Has bloquejat els avisos d'aquesta app. Per activar-los, ves a la configuració del navegador o del mòbil › Notificacions › CN Navàs.", pushNoSup: "Aquest navegador no permet avisos. Prova-ho amb Chrome (Android) o amb l'app afegida a la pantalla d'inici (iPhone).", pushProvar: "Enviar-me un avís de prova", pushProvat: "Fet ✅ T'hauria d'arribar en uns segons.", pushDesactivar: "Desactivar els avisos en aquest mòbil", pushQue: "Els avisos només diuen que hi ha alguna cosa nova (mai dades privades). Si comparteixes el mòbil, en sortir de l'app es desactiven.", pfStaff: "Tu també surts a Equip, a l'apartat de l'equip tècnic. Els nedadors veuran el teu nom i les respostes per conèixer-nos.", eqStaff: "Equip tècnic", pfProva: "👁️ Mode prova: així ho veu un nedador. No es desa res.", pfConeixerTxt: "Una pregunta per casella. Respon les que vulguis.", pfIntro: "Totes les preguntes són opcionals: respon només el que vulguis. Ho pots canviar sempre que vulguis.", pfSecJo: "📏 Sobre tu", pfSecAigua: "🏊 A l'aigua", pfSecTu: "🎯 Com ets i què esperes", pfSecConeixer: "😄 Per conèixer-nos", pfNomesTec: "🔒 Només ho veu l'equip tècnic", pfEquipVeu: "👥 Ho veuran els teus companys a Equip", pfTriaVaries: "Pots triar-ne més d'un.", pfDesar: "Desar el perfil", pfDesat: "Fet ✅ Perfil desat.", pf_alcada: "Alçada (cm)", pf_pes: "Pes (kg)", pf_estilFav: "Estil preferit", pf_prova: "Prova preferida", pf_estilPitjor: "L'estil que menys t'agrada", pf_treball: "El treball que més t'agrada", pf_paraules: "Com et definiries en 3 paraules?", pf_objEsport: "Què esperes del final de temporada a la piscina?", pf_objFora: "I fora de la natació, què t'agradaria aconseguir aquest any?", pf_riure: "Què és el que més et fa riure o gaudir de la natació?", pf_llibre: "Llibre preferit", pf_peli: "Pel·lícula o sèrie preferida", pf_canco: "Cançó o grup preferit", pf_color: "Color preferit", pf_numero: "Número preferit", pf_menjar: "Menjar preferit", pf_superpoder: "Si tinguessis un superpoder, quin seria?", eqTxt: "L'equip! Toca un company o companya per conèixer-lo una mica més.", eqTxtTec: "Nedadors amb compte a l'app. Tu veus també la part privada del perfil.", eqBuit: "Encara no hi ha ningú.", eqTu: "tu", eqSense: "Encara no ha omplert el perfil.", eqRes: "No ha respost les preguntes per conèixer-nos.", eqAct: "Actualitzat:", eq_riure: "Li fa riure", eq_llibre: "Llibre", eq_peli: "Peli o sèrie", eq_canco: "Música", eq_color: "Color", eq_numero: "Número", eq_menjar: "Menjar", eq_superpoder: "Superpoder",
            elMeuPerfil: "El meu perfil", qTit: "💶 Quotes", qAvis: "Informació orientativa i només informativa, sense cap validesa de rebut. Per la app no es fa cap gestió ni es demanen dades de pagament. Si alguna cosa no és com esperes, parla amb el club en persona o truca al {tel}.", qMenor: "Les quotes les poden consultar els teus pares o tutors.", qSense: "Encara no hi ha dades de quotes per a aquesta persona. Si creus que és un error, parla amb el club.", qSenseDades: "Aviat podràs consultar aquí les quotes.", qModalitat: "Modalitat", qForma: "Forma de pagament", qMitja: "Mitjà", qInclou: "Inclou", qDesc: "Descompte", qRebut: "Import de cada rebut", qPropera: "Propera quota (aprox.)", qPagada: "Temporada pagada", qAlDia: "Al dia: no consta cap import pendent", qPendent: "Consta un import pendent de {x}", qExtres: "(dels quals, {x} d'extres: botiga, sortides…)", qIntensiu: "Intensiu d'estiu (juliol) inclòs sense cost addicional", qBaixa: "Baixa des del {d}", qMapa: "Mapa de la temporada", qLlegenda: "✓ pagat · ✗ vençut sense pagar · ⏳ en remesa · ↩ retornat · · per venir · – no es cobra · B baixa", qMovs: "Últims moviments", qCap: "Cap moviment", qPagat: "pagat", qCarrec: "càrrec", qPart: "Classes particulars · aquest mes", qPartTxt: "{s} sessions · {h} h · aprox. {e} (segons la llista de la monitora; l'import el confirma el club a final de mes)", qActual: "Dades actualitzades el {d}", qTria: "Persona", qBot: "🛍️ Compres a la botiga", qBotCap: "Cap compra registrada", qBotPagat: "pagat", qBotPend: "pendent", qBotComp: "compra compartida", pushAdmin: "Com a administrador/a veus tots els avisos de l'app. Els que tenen 👁️ no et poden arribar a tu (són per a altres perfils): només els veus per saber què reben els altres.", pushNoTeu: "no et pot arribar", conTit: "🟢 Ara a l'app", conNingu: "🟢 Ara no hi ha ningú més a l'app.", conMes: "i {n} més", conAmagat: "Tu no surts com a connectat/da (ho pots canviar a ☰ › El meu perfil).", conOpcio: "🟢 Que l'equip vegi quan sóc a l'app", conOpcioTxt: "Mentre tens l'app oberta, a Equip surts a la llista «Ara a l'app» (amb uns minuts de retard). Si ho desactives, no hi surts.", comEtDiem: "Com vols que et diguem?", comEtDiemAj: "Pots posar el teu nom, un mot o com t'agradi (màx. 25 lletres). Només canvia com et saluda l'app.", nomDesat: "Fet ✅ A partir d'ara et direm així.", desarNom: "Desar el nom", canviContra: "Canviar contrasenya",
      antiga: "Contrasenya actual", nova: "Contrasenya nova", desar: "Desar", desat: "Fet ✅ Contrasenya canviada.",
      ajudaTxt: "Dubtes amb l'app? Parla amb el Jaime a la piscina. Mai enviïs la teva contrasenya a ningú, ni tan sols al club.",
      sortirSeg: "Segur que vols tancar la sessió a tots els dispositius?",
      sense: "Sense connexió · dades de l'última vegada",
      carregant: "Carregant…",
      wellness: "Wellness", sessio: "Sessió", avisar: "Avisar", minimes: "Mínimes", convocatories: "Convocatòries", reunions: "Reunions",
      errors: {
        baixa_ja: "Ja hi ha una sol·licitud de baixa per a aquest nedador/a aquesta temporada.", baixa_canviada: "Aquesta sol·licitud ja s'ha resolt.", sense_baixes: "Ara no es pot demanar la baixa des de l'app. Truca al club.",
        codi: "Aquest codi no existeix. Revisa'l lletra a lletra.", codi_usat: "Aquest codi ja s'ha fet servir. Demana'n un de nou al club.",
        codi_caducat: "Aquest codi ha caducat. Demana'n un de nou al club.", usuari_existeix: "Aquest nom d'usuari ja existeix. Tria'n un altre.",
        usuari_format: "Nom d'usuari no vàlid: 3 a 20 minúscules o números, sense espais.", contrasenya_curta: "La contrasenya ha de tenir com a mínim 8 caràcters.",
        credencials: "Usuari o contrasenya incorrectes.", bloquejat: "Massa intents. Espera 15 minuts o demana al club que et desbloquegi.",
        inactiu: "Aquest compte no està actiu. Parla amb el club.", espera: "Massa intents seguits. Espera un minut.",
        sessio: "La sessió ha caducat. Torna a entrar.", xarxa: "No hi ha connexió. Torna-ho a provar.", altre: "Alguna cosa ha fallat. Torna-ho a provar.",
        noCoincideixen: "Les contrasenyes no coincideixen.", contrasenya_admin: "La contrasenya d'administrador ha de tenir com a mínim 12 caràcters.", permis: "No tens permís per fer això.", sense_entreno: "Aquest apartat no està actiu per a tu.", tutor: "Escriu el nom complet del pare, mare o tutor i marca l'autorització.", privacitat: "Cal acceptar la informació de privacitat.", sense_consentiment: "Per fer el wellness a l'app, primer cal el teu permís (menú ☰ › Privacitat).", sense_perfil: "El teu perfil encara no està connectat al wellness. Parla amb el Jaime.", ja_fet: "Ja has fet el wellness d'aquesta sessió. Gràcies!", dades: "Falta alguna resposta. Revisa-ho.", nom_llarg: "Massa llarg: màxim 25 lletres.", ja_votat: "Avui ja has votat. Torna demà!", targeta_en_curs: "Ja hi ha una sol·licitud de targeta en curs.", tancat: "Aquest repte ja està tancat.", massa_propostes: "Ja tens 3 propostes pendents. Espera que el Jaime les revisi.", massa_llarg: "Massa llarg (màxim 300 caràcters).", massa_rapid: "Espera uns segons abans d'enviar un altre missatge.", joc_ja: "Ja has respost la pregunta d'avui. Torna demà!", joc_canviat: "La pregunta ha canviat. Torna a obrir el joc.", joc_numero: "Escriu només un número."
      }
    },
    es: {
      trT0: "👋 ¡Bienvenido/a a la App del CN Navàs! En 30 segundos te enseñamos dónde está cada cosa.", trFi: "¡Listo! 🎉 Puedes volver a ver este tutorial en ☰ › Cómo funciona la app.",
      tr_avui: "🏠 Hoy: lo más importante del día (avisos, convocatorias, cumpleaños…).", tr_setmana: "📅 Semana: la planificación y la sesión del día.", tr_calendari: "🗓️ Calendario: las competiciones de la temporada y los festivos.",
      tr_temps: "⏱️ Tiempos: mejores marcas, historial y los mejores tiempos del club.", tr_equipN: "👥 Equipo: retos, chat del grupo, el juego y los compañeros.", tr_equipP: "👥 Equipo: el juego de preguntas, también para las familias.", tr_equipM: "👥 Equipo: retos, chat de los másters y el juego.",
      tr_menu: "☰ Menú: asistencia, tienda, cuotas, reuniones, avisos en el móvil, idioma… y este tutorial.", tr_mode: "🏊 Aquí cambias entre tu perfil de máster y el de familia.", tr_mon: "🧑‍🏫 Acceso directo a la App Monitors, sin PIN.",
      trSalta: "Saltar", trSeg: "Siguiente", trFet: "¡Hecho!", trMenu: "Cómo funciona la app", tr_equipMon: "👥 Equipo: el juego de preguntas, en el equipo de los monitores.", tr_monGran: "🧑‍🏫 La App Monitors: pasar lista, horas, informes… sin PIN.", monGran: "Abrir la App Monitors", monGranTxt: "Pasar lista, horas, informes y gastos", rcVeure: "🏅 Ver los mejores tiempos del club",
      asTit: "🎂 Cumpleaños de hoy", asProp: "Próximos días:", asNomes: "Solo lo ve el equipo técnico y los monitores.",
      mcTit: "🏆 Mejores marcas", mcTotal: "¡Esta temporada ({t}) el equipo lleva {n} mejores marcas! 🚀", mcUlt: "Últimos días:",
      rcBt: "🏅 Mejores tiempos del club", rcTit: "Mejores tiempos del club", rcTxt: "El mejor tiempo del club en cada prueba, por categoría (las de ahora, según la edad que tenía cuando nadó), sexo y piscina, con las iniciales de quien lo tiene. Desde el {d}. «M» significa crono manual.", rcNois: "Chicos", rcNoies: "Chicas", rcBuit: "Todavía no hay tiempos para esta selección.", rcAny: "año",
      vpNou: "🚀 NOVEDAD EN EL CLUB", vpTit: "Competiciones en directo", vpTxt: "Horarios, series y calles, resultados al momento, medallas, mejores marcas, puntuación del club y rankings de acceso. ¡Toda la temporada en una app!", vpObrir: "Abrir las competiciones", vpInst: "También la puedes instalar como app aparte: ábrela y, en el menú del navegador, toca «Añadir a la pantalla de inicio».", vpVist: "Ya lo he visto", vpTanca: "Cerrar", xxTit: "Nuestras redes", xxTotes: "Verlas todas ›", xxTxt: "Sigue al club y no te pierdas nada: resultados, fotos, novedades y la tienda.", xxIg: "Fotos, vídeos y el resumen de cada competición", xxFb: "Novedades y álbumes de fotos", xxTg: "Canal de Telegram: resultados en directo, medallas y mejores marcas", xxWa: "Escríbenos por el WhatsApp del club", xxBot: "Ropa y material del club", xxRes: "Horarios y resultados en directo", tgNou: "📣 NUEVO", tgTit: "¡El club ya tiene canal de Telegram!", tgTxt: "Avisos de cada competición, resultados en directo, medallas y mejores marcas del club. ¡Únete y no te pierdas nada!", tgBt: "Unirme al canal", tgTotes: "Ver todas las redes", tgAmaga: "Entendido", jdTit: "Navàs Swim Pro · el juego de natación del club", jdNou: "🚀 ¡Novedad!", jdTxt: "Modo historia: entrena cada semana, compite en la liga y sube de Prebenjamín a Sénior. ¡Prueba la demo!", jdBt: "Jugar a la demo", jdBt2: "Jugar", jdBrac: "💧 +5 braçades al entrar (1 vez al día)", jdTxt2: "Modo online: compite con los compañeros del club y sube en el ranking. Modo historia: ya lo puedes probar, pero aún lo estamos terminando. ¡Los relevos llegarán pronto!", jdTrailer: "Ver el tráiler", jdVideo: "Mira el vídeo de presentación:", jdAmaga: "Ya lo he visto", 
      benvinguda: "Bienvenido/a a la app del Club Natació Navàs",
      oficial: "App oficial del Club Natació Navàs",
      ocultModul: "👁️ Solo lo ves tú: este apartado todavía está cerrado para los nadadores (MÒDULS).",
      setmanaVinent: "Semana que viene", aiguaK: "Agua", secK: "Seco", kmK: "Km", mati: "Mañana", tarda: "Tarde", sec: "Seco",
      descans: "Descanso", festiu: "Festivo", avuiTag: "HOY", setTancada: "La semana todavía no está publicada. Jaime la abrirá pronto.", fisTit: "Físico", fisAvui: "💪 Físico de hoy", fisVeure: "Ver ejercicios", fisAmagar: "Ocultar ejercicios", fisSenseEx: "Los ejercicios todavía no están escritos.", fisSuau: "intensidad suave", fisMitja: "intensidad media", fisAlta: "intensidad alta", fisSer: "series", fisFase: "Fase", fisSetm: "💪 Físico de la semana",
      noObertaAdmin: "No publicada (solo la ves tú)",
      avisarTit: "Avisar", faltesTit: "📋 Avisos de falta", avisarTxt: "Si un día no puedes venir, llegarás tarde o te irás antes, avisa aquí.", avisarBtn: "Avisar que no voy / llegaré tarde",
      perPares: "avisado por los padres", anullar: "Anular", anullarSeg: "¿Quieres anular este aviso?", quiFalta: "¿Quién?", quinDia: "¿Qué día?", queFas: "¿Qué pasa?",
      tNoVinc: "No voy", tTard: "Llegaré tarde", tAbans: "Me iré antes", motiu: "Motivo", motiuPh: "Ej.: tengo un examen, médico, viaje…",
      motiuAjuda: "No hace falta poner detalles de salud. Lo verán Jaime y tu familia.", enviarAvis: "Enviar el aviso", avisFalta: "Elige el día, qué pasa y escribe el motivo.",
      avisEnviat: "Hecho ✅ Aviso enviado. Jaime y tu familia ya lo pueden ver.", avisProva: "Modo prueba (admin): no se ha guardado nada.",
      privTit: "Privacidad", privLlegir: "Leer la información completa", privAmagar: "Ocultar la información",
      privAccepto: "He leído la información de privacidad y acepto las normas del club",
      privWellness: "Autorizo que el equipo técnico trate mi wellness (incluye datos de salud) solo para el seguimiento deportivo. Puedo retirarlo cuando quiera. (opcional)",
      privFamilia: "He leído la información de privacidad. Entiendo que veré la información deportiva de mis hijos, pero no su wellness",
      privMenorAvis: "👨‍👩‍👧 Esta cuenta es de un nadador o nadadora menor de 14 años. La tiene que activar el padre, madre o tutor.",
      tutorNom: "Nombre y apellidos del padre, madre o tutor",
      tutorAccepto: "Soy el padre, madre o tutor legal. He leído la información de privacidad y autorizo que mi hijo o hija tenga una cuenta en la app del club",
      tutorWellness: "Autorizo que el equipo técnico trate el wellness de mi hijo o hija (incluye datos de salud) solo para el seguimiento deportivo. Entiendo que es privado del nadador y del equipo técnico. (opcional)",
      privActualitzat: "Hemos actualizado la información de privacidad de la app. Léela y acéptala para continuar.",
      cwTit: "Permiso para el wellness", cwDonat: "✅ Has dado el permiso para el wellness.", cwNoDonat: "No has dado el permiso para el wellness.",
      cwTxt: "El wellness incluye datos de salud. Solo lo ves tú y el equipo técnico, nunca tu familia.", cwDonar: "Dar el permiso", cwRetirar: "Retirar el permiso",
      cwRetirarSeg: "Si retiras el permiso, no podrás hacer el wellness en la app. ¿Continuar?", cwCal: "Para hacer el wellness en la app, primero hace falta tu permiso.",
      calTemp: "Temporada", calMes: "Mes", calDia: "Día", calVeureLlista: "Ver en lista", calVeureGraella: "Ver el calendario de la temporada", calProxima: "Próxima competición", calLlegComp: "competición", calLlegFest: "festivo", calMesBuit: "Este mes no hay competiciones.", calDiaBuit: "Este día no hay nada apuntado.",
      calPassades: "Ver competiciones pasadas", calProperes: "← Volver a las próximas", calBuit: "No hay nada en el calendario.", calAra: "¡Ahora!", calDema: "Mañana", calFalten: "Faltan {n} días", senseCategoria: "Tu perfil todavía no tiene categoría. Habla con Jaime.",
      convTit: "Convocatoria", convVeure: "Ver la convocatoria", convFalta: "⚠️ Falta responder", convRespost: "✅ Respondido",
      convHores: "Horarios", convHConv: "Convocatoria", convHEscalf: "Calentamiento", convHInici: "Inicio de la competición",
      convAvisos: "Avisos", convMaps: "📍 Cómo llegar", visorNed: "📊 Dónde y cuándo nado (en directo)", directe: "EN DIRECTO", directeTxt: "Mira cuándo nadan los del club y los resultados al momento ›", visorMenu: "Competiciones en directo", visorTit: "🏊 Competiciones", visorObrir: "Abrir aparte ↗", admTit: "Para aprobar", admRes: "No hay nada pendiente ✅", admConvs: "📣 Convocatorias sin publicar", admVisor: "🔄 Cambios del visor (convocatorias ya publicadas)", admPublicar: "✅ Publicar", admSegur: "¿Seguro? Toca otra vez para publicarla", admAplicar: "🔄 Aplicar los cambios", admSegurAp: "¿Seguro? Toca otra vez para aplicarlos", admDescartar: "Descartar", admFalta: "⚠️ Falta: ", admProves: "{p} pruebas · {n} nadadores", admPublicada: "Publicada ✅ Las familias recibirán el aviso en pocos minutos.", admAplicat: "Hecho ✅ {n} actualizada.", admVeure: "Ver la convocatoria", admTxt: "Revísalo antes: al publicar, las familias reciben el aviso.", admSede: "sede", admHora: "hora de convocatoria", convLlistat: "📄 Listado de salidas", convResultats: "🏁 Resultados",
      convProves: "Pruebas", convProva: "Prueba", convHora: "Hora", convNum: "Nº", convSerie: "Serie", convCarrer: "Calle",
      convPreAvis: "Es una preconvocatoria: las horas, series y calles todavía pueden cambiar.",
      convLlista: "Lista de convocados", convLlistaTxt: "Del más pequeño al más mayor. Toca un nombre para ver qué nada y cuándo.",
      convVas: "¿Irá?", convSi: "✅ Sí, va", convNo: "❌ No puede ir", convAnada: "Ida", convTornada: "Vuelta",
      trPorto: "Lo llevamos nosotros", trLloc: "Nos vemos allí", trNecessita: "Necesita que alguien lo lleve", trSol: "Va por su cuenta", trPortoN: "Me llevan mis padres", trNecessitaN: "Necesito que alguien me lleve", trSolN: "Voy por mi cuenta", convSiN: "✅ Sí, voy", convNoN: "❌ No puedo ir", convVasN: "¿Irás?", convDinarN: "¿Te quedas a comer?",
      convPlaces: "Plazas libres en el coche para otros nadadores", convDinar: "¿Se queda a comer?", dSi: "Sí", dNo: "No",
      convNota: "Nota para Jaime (opcional)", convDesar: "Enviar la respuesta", convCanviar: "Cambiar la respuesta", convDesat: "Hecho ✅ Respuesta enviada. Solo la ve el equipo técnico.",
      convFaltaResp: "Contesta si va, la ida y la vuelta.", convFaltaDinar: "Contesta si se queda a comer.", convProvaAdmin: "Modo prueba (admin): no se ha guardado nada.",
      convPares: "Lo confirmarán tus padres desde su cuenta.", convPerNed: "📣 {n} ha respondido: {r}. Si no estáis de acuerdo, podéis cambiarlo aquí.", convPerPare: "Tus padres han cambiado la respuesta.", convAvisPares: "Tus padres verán tu respuesta.", convNedResp: "📣 {n} ha respondido", convPrivat: "Las respuestas solo las ve el equipo técnico.",
      convResum: "Respuestas (solo equipo técnico)", convVan: "Van", convNoVan: "No pueden", convSense: "Sin respuesta", convNecessiten: "Necesitan transporte", convPlacesOf: "Plazas ofrecidas", convDinen: "Comen",
      convLlic: "Licencia", convVCForm: "👁️ Aquí la familia ve el formulario para responder (va, ida, vuelta, plazas en el coche). En «Ver como…» no se puede responder: es solo para mirar.",
      convNoPub: "👁️ No publicada: solo la ves tú. Marca «Publicar a l'app» en la hoja.", convCap: "Ahora mismo no hay ninguna convocatoria.",
      assistencia: "Asistencia", asTecnic: "Para ver la asistencia de un nadador, usa ☰ › Ver como… y elige su cuenta o la de los padres.",
      asBuit: "Todavía no hay ningún entreno marcado esta temporada.", asMajors: "A partir de los 18 años, la asistencia solo la ve el propio nadador.",
      asMes: "Este mes", asTemp: "Temporada", asDe: "de", asTard: "Llegadas tarde", asAbans: "Salidas antes", asVeure: "📊 Ver la asistencia",
      asPresent: "✅ Presente", asFalta: "❌ No estaba", asFaltaAv: "📩 No estaba (avisado)", asMesBtn: "Ver meses anteriores", asLlista: "Lista", asTardC: "Tarde / antes", asToca: "Toca un día para ver el detalle.",
      asTxt: "Lo marcan los monitores en cada entreno. Si ves algún error, habla con Jaime.",
      pTard: "⏰ Llega tarde", pAbans: "↩️ Se va antes", pTardAbans: "⏰ Tarde y se va antes",
      tmFitxa: "Licencia", tmCat: "Categoría", tmAny: "Año", tmMillors: "Mejores marcas", tmToca: "Toca una prueba para ver cómo ha ido evolucionando.",
      tmUltimes: "Últimas competiciones", tmTests: "Mis tests", tmTestsTxt: "Solo los ves tú.", tmBuit: "Todavía no hay ninguna marca oficial.",
      tmTecnic: "Para ver los tiempos de un nadador, usa ☰ › Ver como…", tmMajors: "A partir de los 18 años, los tiempos solo los ve el propio nadador.",
      tmManual: "M = cronometraje manual", tecCerca: "Busca un nadador…", wmeu: "Mi wellness", wmTit: "Mi wellness", wmPriv: "🔒 Solo lo ves tú y el equipo técnico. Las respuestas no se pueden cambiar.", wmBuit: "Todavía no hay respuestas de las últimas semanas.", wmSense: "Tu perfil todavía no está conectado al wellness. Habla con Jaime.", wmMissatge: "💬 Mensaje de Jaime", wm4: "Últimas 4 semanas", wmFets: "Wellness hechos", wmSon: "Sueño (media)", wmDesc: "Descanso", wmTrobes: "Cómo te encuentras", wmAigua: "Dureza agua", wmSec: "Dureza seco", wmDolor: "Días con dolor", wmOn: "Dónde te ha dolido", wmDies: "días", wmToca: "Toca un día para ver qué respondiste.", wmLlegB: "Bien", wmLlegR: "Regular", wmLlegM: "Flojo", wmLlegD: "Dolor", wmGraf: "Día a día", wmTecnic: "Para ver el wellness de un nadador, elígelo arriba.", botigaTit: "La tienda del club", botigaTxt: "Ropa y material del Club Natació Navàs: fotos, descripción y tallas. Pronto también podrás hacer pedidos.", botigaObrir: "Abrir la tienda", botigaSense: "Pronto encontrarás aquí el enlace a la tienda.", tecMeu: "tu hijo/a", tmMarques: "Marcas", tmMinimes: "Mínimas", tmMinProx: "Próximamente · Consúltalo con el entrenador.", tmMinCap: "Ahora mismo no hay ninguna competición con mínimas para ti.", tmAssol: "mínimas conseguidas", tmDe: "de", tmMinA: "Mín. 50 m", tmMinB: "Mín. 25 m", tmTeva: "Tú:", tmOk: "✅ ¡Mínima!", tmFalten: "Faltan {s} s", tmSense: "Sin marca", tmSup: "Competición de categoría superior: se compara con el año {a} de la tabla.", tmMarquesDes: "Marcas válidas del {d} al {f}.", tmMinTxt: "Cada marca se compara con la tabla de su piscina. El manual suma 0,29 s (50 m) o 0,19 s (100 m o más).", tmP: "Piscina", tmTxt: "Marcas oficiales de competición. Si falta alguna, habla con Jaime.",
      entrenoTit: "Entreno", sessioCanviada: "Esta sesión se ha actualizado. Vuelve a tocarla.", avuiMin: "Hoy", sessioN: "Sesión", sessioPdf: "Sesión en PDF",
      veureCom: "Ver como…", veientCom: "Viendo como", sortirVC: "Salir", triaPerfil: "Elige un perfil para ver la app como la ve esa persona. Solo para mirar: no se puede cambiar nada.",
      canviObligat: "Elige una contraseña nueva para continuar. En «Contraseña actual» escribe la que te han dado (la provisional). Mínimo 8 caracteres (12 si eres administrador).",
      lema: "Tu semana, tus tiempos y tu equipo, en el móvil.",
      tincCodi: "Tengo un código de invitación", jaTinc: "Ya tengo cuenta · Entrar",
      codiTit: "Tu código de invitación", codiTxt: "Te lo ha enviado el club por privado. Solo sirve una vez.",
      codi: "Código", continuar: "Continuar", enrere: "← Atrás",
      creaTit: "Crea tu acceso", creaTxt: "Elige un nombre de usuario y una contraseña. No la compartas con nadie.",
      usuari: "Nombre de usuario", usuariAjuda: "De 3 a 20 letras minúsculas o números (sin espacios ni acentos). Ej.: carla.r",
      contrasenya: "Contraseña", repeteix: "Repítela", prouLlarga: "✓ Mínimo 8 caracteres", coincideixen: "✓ Coinciden",
      normesTit: "Normas", normesTxt: "Las normas de funcionamiento del club también se aplican a la app.",
      wellPrivat: "Tu wellness es privado: solo lo ves tú y el equipo técnico.",
      noDadesPrivades: "La app nunca muestra cuentas bancarias, teléfonos ni documentos privados. Para eso, habla con el club en persona.",
      accepto: "He leído y acepto las normas", acceptar: "Aceptar y crear la cuenta",
      instTit: "Pon la app en la pantalla de inicio", iphone: "iPhone (Safari)", iphoneTxt: "Botón Compartir → «Añadir a pantalla de inicio».",
      android: "Android (Chrome)", androidTxt: "Menú ⋮ → «Instalar aplicación» o «Añadir a pantalla de inicio».",
      instPeu: "Así tendrás el icono del club como cualquier otra app.", entrarApp: "Entrar en la app",
      entrarTit: "Entrar", entrar: "Entrar", oblidat: "Si has olvidado la contraseña, pide al club que te desbloquee o te haga un código nuevo.",
      monApp: "App Monitores", bxProvaTit: "Modo prueba", bxProvaTxt: "Esto es lo que vería la familia. No se ha enviado nada y no queda ninguna baja registrada.",
      hola: "Hola", avui: "Hoy", setmana: "Semana", calendari: "Calendario", temps: "Tiempos", equip: "Equipo",
      noAvisos: "Ningún aviso nuevo. ¡Buen entreno! 💪", avToca: "Toca para leerlo", avEntesos: "Entendido (ocultar)", avTornar: "Volver a mostrar", avLlegits: "Avisos leídos ({n})",
      wellTit: "Wellness", wellTxt: "Pronto lo podrás rellenar aquí mismo. De momento, usa el formulario de siempre.",
      wellBtn: "Abrir el formulario", wellFer: "Hacer el wellness", wellProva: "Probar el wellness (no se envía)", wellSessio: "Sesión de",
      wellFet: "Hecho ✅ ¡Gracias!", wellForm: "o usa el formulario", wellSensePerfil: "Tu perfil todavía no está conectado al wellness. De momento, usa el formulario.",
      aviat: "Próximamente", aviatTxt: "Este apartado todavía no está abierto. Lo activaremos muy pronto.", aviatEt: "pronto",
      tornar: "Volver a Hoy",
      menu: "Menú", botiga: "Tienda", reunio: "Pedir reunión", quotes: "Cuotas", eix: "Eix (báscula)", documents: "Documentos",
      perfil: "Cambiar contraseña", idioma: "Idioma · Català", ajuda: "Ayuda", sortir: "Salir", sortirTot: "Salir de todos los dispositivos",
      tancar: "Cerrar",
comEtDiemEq: "Es el nombre que verán tus compañeros en el apartado Equipo (máx. 25 letras).", calTots: "Todos", eixInfo: "El acceso con la app del móvil del Eix es gratis. Si prefieres tarjeta, cuesta {p} € (se paga al club).", eixTec: "Las solicitudes de tarjeta se gestionan en la pestaña EIX_TARGETES (y el registro, en EIX).", eixCap: "No hay ningún nadador vinculado que entrene en el Eix.", eixRegOk: "Registro del Eix hecho esta temporada", eixRegNo: "Falta el registro del Eix de esta temporada", eixAcces: "Acceso", eixMobil: "con la app del móvil (gratis)", eixTarg: "tarjeta", eixEnCurs: "Solicitud de tarjeta en curso. El club te avisará cuando esté lista.", eixPares: "La tarjeta la piden los padres desde su cuenta.", eixDemana: "Pedir tarjeta ({p} €)", eixPerduda: "He perdido la tarjeta: quiero otra ({p} €)", eixSegur: "Confirmar: pedir tarjeta ({p} €)", eixPagament: "El pago de la tarjeta se hace en el club (nunca por la app). Cuando esté lista, recibirás un aviso.",eixPendTit: "Registro de acceso al Eix", eixPendNed: "Para entrar en las instalaciones del Eix tienes que rellenar su registro (una vez por temporada). Cuando lo hayas enviado, toca «Ya está hecho».", eixPendPare: "Para entrar en las instalaciones del Eix, {n} tiene que tener hecho el registro (una vez por temporada). Cuando lo hayáis enviado, tocad «Ya está hecho».", eixObrir: "Abrir el formulario del Eix", eixFet: "Ya está hecho", eixFetDe: "Ya está hecho ({n})", pfAniv: "🎂 Quiero que el equipo sepa mi cumpleaños", pfAnivNed: "Solo el día y el mes (nunca el año). El día de tu cumpleaños el equipo recibirá un aviso para felicitarte.", pfAnivTec: "Solo el día y el mes. Escribe solo los números (p. ej. 0809): la barra se pone sola.", pfAnivData: "Tu cumpleaños (dd/mm)", anivPropers: "Próximos cumpleaños", anivAvuiCurt: "¡hoy!", anivFalten: "dentro de {n} días", dema: "mañana", anivAvuiTit: "¡Hoy es un día especial!", anivAvuiTxt: "Hoy es el cumpleaños de {n}. ¡Felicidades! 🎉", anivFelicita: "Felicítalo en el chat", eixTit: "Acceso al Eix (registro)", polar: "Mi Polar", plTit: "Mi Polar", plPriv: "🔒 Solo lo ves tú y el equipo técnico. Toca una sesión para abrir el resumen (pulsaciones, zonas y gráfica).", plBuit: "Todavía no hay ningún resumen del Polar. Llegará después de las sesiones con pulsómetro.", plSessio: "Resumen del Polar", plPendents: "Hay {n} resúmenes sin nadador asignado. Revisa la pestaña POLAR_NOMS.", cancel: "Cancelar", eqReptes: "Retos", eqForca: "Fuerza", fcIntro: "Rankings de los tests de fuerza que hace Eudald. Nunca salen los kg ni el peso de nadie: solo la ratio y la mejora.", fcRel: "Fuerza relativa", fcMil: "Mejora", fcGrup: "Grupo", fcMeus: "Los míos", fcRelTxt: "Último test de la temporada: kg levantados ÷ peso corporal.", fcRelTxt2: "Mejor marca del último test de la temporada.", fcMilTxt: "Último test comparado con el anterior. ¡Cada uno contra sí mismo!", fcGrupTxt: "Media del grupo en cada mes de tests.", fcMeusTxt: "🔒 Solo lo ves tú (y el equipo técnico).", fcBuit: "Todavía no hay tests de fuerza esta temporada.", fcSense: "Todavía no hay datos.", fcSenseMeus: "Todavía no tienes tests de este ejercicio.", fcMilNo: "Hacen falta dos tests del mismo ejercicio para ver la mejora.", eqJoc: "Juego", mmTit: "Mejores marcas personales", mmTxt: "Temporada {t} (desde el {d}) · {n} mejores marcas del equipo hasta ahora. ¡Cada vez que alguien hace una, el club lo anuncia en el Chat!", mmBuit: "Todavía no hay ninguna esta temporada. ¿Quién será el primero? 🚀", mmUlt: "Las últimas:", bxTec: "Las solicitudes de baja se revisan en CNN Inscripcions › 🏠 Inici (o en la hoja «Baixes»).", bxPendTit: "{n} ha pedido la baja", bxPendTxt: "Baja {t} pedida el {d} (sería efectiva el {e}). No cuenta hasta que la aceptes. Si tienes dudas, háblalo antes con el club.", bxAcceptar: "Aceptar la baja", bxNoAcceptar: "No la acepto (sigue en el club)", bxSegurAcc: "¿Seguro? Toca otra vez para aceptarla", bxSegurNo: "¿Seguro? Toca otra vez: no habrá baja", bxEstTxt: "Baja {t} pedida el {d}", bxEfectiva: "efectiva el", bxEstEspera: "⏳ Esperando que el padre/madre la acepte.", bxEstRebuda: "📝 Recibida: el club la revisará.", bxEstConf: "✅ Confirmada por el club.", bxDubtes: "Para cualquier duda: 722 41 17 23 · cnatacio_navas@hotmail.com", bxMenor: "Como eres menor, la baja quedará en espera hasta que tu padre, madre o tutor/a la acepte desde su cuenta.", bxQui: "¿De quién es la baja?", bxTipus: "Tipo de baja", bxTemporal: "Temporal", bxDefinitiva: "Definitiva", bxTemporalTxt: "Con idea de volver. Para el club es igual (deja de venir y de pagar), pero se guarda la cuenta, el historial, los puntos (congelados) y la prioridad de horario para volver. Como máximo hasta el 31 de agosto; después pasa a definitiva.", bxDefinitivaTxt: "Deja el club. Se pierden los puntos y, para volver, hará falta una inscripción nueva.", bxPerdTit: "Qué supone la baja:", bxPerd1: "Se pierde la plaza en el grupo actual y la prioridad para elegir horarios.", bxPerd2: "En la app: se acaban el Equipo (chat, retos, juego), los puntos, los tiempos y las convocatorias.", bxPerd3: "Si en la familia no queda ningún otro nadador/a, en la app solo se podrá ver la asistencia, los festivos y volver a inscribirse.", bxCond: "Si la pides hoy, será efectiva el {e} (la última cuota, la de {m}). Hasta ese día puede seguir viniendo. Si pagabais trimestral o anual, el club os dirá la liquidación. Nunca se paga nada por la app.", bxMotiu: "Motivo (opcional, nos ayuda a mejorar)", bxMotiuTxt: "Si quieres, explícalo", bxNoWhats: "NO quiero seguir en el grupo de WhatsApp del club", bxNoInfo: "NO quiero recibir información del club (cursillos, verano…)", bxAccepto: "He leído qué supone la baja y las condiciones", bxContinuar: "Continuar", bxFaltaTipus: "Elige si es temporal o definitiva.", bxFaltaAcc: "Hay que marcar que has leído qué supone la baja.", bxSegurTit: "¿Seguro que quieres pedir la baja?", bxResum: "Baja {t} de {n}. Efectiva el {e} (última cuota: {m}).", bxResumTemp: "Se guardará la cuenta, el historial, los puntos y la prioridad de horario hasta el 31 de agosto.", bxResumDef: "Se pierden los puntos y la plaza. Para volver, hará falta una inscripción nueva.", bxSi: "Sí, pedir la baja", bxTornar: "No, volver atrás", bxEnviant: "Enviando…", bxFetTit: "Solicitud enviada", bxFetTxt: "La baja de {n} será efectiva el {e} (última cuota: {m}). Recibiréis un correo de confirmación.", bxFetEspera: "Solicitud enviada. Queda en espera hasta que tu padre, madre o tutor/a la acepte desde su cuenta (le ha llegado un aviso).", bxAvuiTit: "Solicitud de baja para revisar", bxAvuiTxt: "Uno de tus hijos ha pedido la baja desde la app. No cuenta hasta que la aceptes.", bxAvuiBt: "Ver la solicitud", eqSala: "Sala", eqSalaG: "Grandes", eqSalaM: "Másters", jcEqMas: "Másters", baixa: "Solicitar la baja", pfMaster: "Sales en Equipo con los demás másters (y el equipo técnico). Verán el nombre que elijas y las respuestas para conocernos.", mmToca: "Toca un nombre para ver qué marcas ha mejorado (inicio de temporada → ahora).", mmVeg: "{n} mejoras", mmVeg1: "1 mejora", rpVotDe: "Voto del", rpHist: "Tus votos día a día:", rpHAvui: "hoy", rpHPend: "pendiente", rpHNo: "no votaste", rpHNota: "Solo se puede votar el día de hoy: los días que no votas ya no se recuperan.", cdMati: "Mañana · eliminatorias", cdTarda: "Tarde · finales (solo si se clasifica)", cdFinal: "Final", actualitzar: "Actualizar la app", actualitzant: "Actualizando la app…", rxTria: "Reacciona", rxAfegir: "Añadir una reacción", jcHonest: "🤞 Responde sin mirar Google ni preguntar a nadie: es un juego, ¡y si todo el mundo acierta no tiene gracia!", jcFamTxt: "🎯 ¡El juego del equipo, también para las familias! Una pregunta cada día de natación y deportes acuáticos. Juega cuando quieras: todos en el mismo ranking.", jcNomesNed: "Hoy la pregunta es solo para los nadadores. ¡Vuelve mañana! 😉", jcEqTit: "Media de puntos por jugador:", jcEqNed: "Nadadores", jcEqFam: "Familias", jcEqTec: "Entrenadores", jcTit: "🎯 Pregunta del día", jcBuit: "Hoy no hay pregunta. ¡Vuelve mañana! 😉", jcRegles: "Acierto: 10 puntos · Responder: 2 puntos · En las de número, cuanto más cerca, más puntos. Una respuesta por pregunta.", jcConfirma: "Toca otra vez para confirmar", jcNum: "Escribe un número", jcRespondre: "Responder", jcMeva: "Tu respuesta:", jcOk: "✅ ¡Correcto!", jcKo: "❌ No… era:", jcProp: "¡Muy cerca! Era:", jcProp2: "¡Cerca! Era:", jcPend: "⏳ La respuesta correcta la sabremos más tarde.", jcEncerts: "El {p} % lo ha acertado", jcRespostes: "{n} respuestas", jcAhir: "Pregunta de ayer", jcRank: "🏆 Ranking", jcSetm: "Semana", jcTemp: "Temporada", jcSenseRank: "Todavía no hay puntos. ¡Sé el primero! 🥇", jcPunts: "puntos", jcPos: "Eres el/la {p}.º/ª con {n} puntos", eqXat: "Chat", eqGent: "Equipo", rpBuit: "Todavía no hay ningún reto. ¡Propón uno! 😉", rpObert: "Abierto hasta", rpTancat: "Cerrado", rpTria: "Voto de hoy (1 voto al día hasta que se cierre):", rpConfirma: "Toca otra vez para confirmar el voto de hoy.", rpAvui: "Hoy has votado:", rpDema: "¡Mañana puedes volver a votar!", rpMeus: "Votos que has hecho en este reto", rpPesTec: "(los votos del equipo técnico valen la mitad)", rpCanvia: "Ya has votado. Puedes cambiar el voto hasta que se cierre.", rpVotat: "Voto guardado ✅", rpVots: "Votos", rpSenseVots: "Nadie ha votado.", rpNomesTec: "👀 Resultados en directo: solo los ve el equipo técnico.", rpRegles: "Los retos son para reír y hacer equipo, nunca para hacer daño. Todo queda registrado y los entrenadores lo revisan.", rpProposa: "Propón un reto", rpPropTxt: "Jaime lo revisará antes de publicarlo.", rpPregunta: "La pregunta", rpExemple: "¿Quién ha estado más fuerte esta semana?", rpQui: "Se vota entre…", rpCompanys: "Compañeros", rpEntrenadors: "Entrenadores", rpOpcions: "Opciones", rpOps: "Opciones (separadas con ;)", rpOpsEx: "Pizza; Hamburguesa; Sushi", rpEnviar: "Enviar la propuesta", rpEnviat: "Enviada ✅ Jaime la revisará.", rpPublicat: "Publicado ✅", xatAvis: "Chat del grupo. Todo lo que se escribe queda registrado y lo pueden ver los entrenadores. Respeto siempre: si alguien te hace sentir mal, toca ⚠️ o habla con un entrenador.", xatEscriu: "Escribe un mensaje…", xatEnviar: "Enviar", xatBuit: "Todavía no hay mensajes. ¡Saluda! 👋", xatAvisar: "Avisar de este mensaje", xatAvisarQ: "¿Quieres avisar a los entrenadores de este mensaje?", xatSegur: "¿Avisar? ⚠️", xatAmagar: "Ocultar el mensaje", xatMostrar: "Volver a mostrar", xatAmagat: "oculto", pushTit: "Avisos en el móvil", pushQuins: "¿De qué quieres que te avise?", pushQuinsTxt: "Toca para activar 🔔 o silenciar 🔕 cada tipo de aviso.", pushDesat: "Guardado ✅", pushTxt: "Actívalos y recibirás un aviso cuando haya una convocatoria nueva, el recordatorio del wellness o un aviso del club.", pushIOS: "En el iPhone, los avisos solo funcionan si la app está en la pantalla de inicio: toca Compartir ⬆️ › «Añadir a la pantalla de inicio» y abre la app desde ese icono.", pushActivar: "Activar los avisos", pushAraNo: "Ahora no", pushNoPerm: "No has dado permiso. Si cambias de opinión, vuelve a probarlo desde ☰ › Avisos en el móvil.", pushErr: "No se han podido activar. Vuelve a probarlo dentro de un rato.", pushActiu: "✅ Los avisos están activados en este móvil.", pushBloq: "Has bloqueado los avisos de esta app. Para activarlos, ve a la configuración del navegador o del móvil › Notificaciones › CN Navàs.", pushNoSup: "Este navegador no permite avisos. Pruébalo con Chrome (Android) o con la app añadida a la pantalla de inicio (iPhone).", pushProvar: "Enviarme un aviso de prueba", pushProvat: "Hecho ✅ Te debería llegar en unos segundos.", pushDesactivar: "Desactivar los avisos en este móvil", pushQue: "Los avisos solo dicen que hay algo nuevo (nunca datos privados). Si compartes el móvil, al salir de la app se desactivan.", pfStaff: "Tú también sales en Equipo, en el apartado del equipo técnico. Los nadadores verán tu nombre y las respuestas para conocernos.", eqStaff: "Equipo técnico", pfProva: "👁️ Modo prueba: así lo ve un nadador. No se guarda nada.", pfConeixerTxt: "Una pregunta por casilla. Responde las que quieras.", pfIntro: "Todas las preguntas son opcionales: responde solo lo que quieras. Puedes cambiarlo siempre que quieras.", pfSecJo: "📏 Sobre ti", pfSecAigua: "🏊 En el agua", pfSecTu: "🎯 Cómo eres y qué esperas", pfSecConeixer: "😄 Para conocernos", pfNomesTec: "🔒 Solo lo ve el equipo técnico", pfEquipVeu: "👥 Lo verán tus compañeros en Equipo", pfTriaVaries: "Puedes elegir más de uno.", pfDesar: "Guardar el perfil", pfDesat: "Hecho ✅ Perfil guardado.", pf_alcada: "Estatura (cm)", pf_pes: "Peso (kg)", pf_estilFav: "Estilo preferido", pf_prova: "Prueba preferida", pf_estilPitjor: "El estilo que menos te gusta", pf_treball: "El trabajo que más te gusta", pf_paraules: "¿Cómo te definirías en 3 palabras?", pf_objEsport: "¿Qué esperas del final de temporada en la piscina?", pf_objFora: "Y fuera de la natación, ¿qué te gustaría conseguir este año?", pf_riure: "¿Qué es lo que más te hace reír o disfrutar de la natación?", pf_llibre: "Libro preferido", pf_peli: "Película o serie preferida", pf_canco: "Canción o grupo preferido", pf_color: "Color preferido", pf_numero: "Número preferido", pf_menjar: "Comida preferida", pf_superpoder: "Si tuvieras un superpoder, ¿cuál sería?", eqTxt: "¡El equipo! Toca un compañero o compañera para conocerle un poco más.", eqTxtTec: "Nadadores con cuenta en la app. Tú ves también la parte privada del perfil.", eqBuit: "Todavía no hay nadie.", eqTu: "tú", eqSense: "Todavía no ha rellenado el perfil.", eqRes: "No ha respondido las preguntas para conocernos.", eqAct: "Actualizado:", eq_riure: "Le hace reír", eq_llibre: "Libro", eq_peli: "Peli o serie", eq_canco: "Música", eq_color: "Color", eq_numero: "Número", eq_menjar: "Comida", eq_superpoder: "Superpoder",
            elMeuPerfil: "Mi perfil", qTit: "💶 Cuotas", qAvis: "Información orientativa y solo informativa, sin ninguna validez de recibo. Por la app no se hace ninguna gestión ni se piden datos de pago. Si algo no es como esperas, habla con el club en persona o llama al {tel}.", qMenor: "Las cuotas las pueden consultar tus padres o tutores.", qSense: "Todavía no hay datos de cuotas de esta persona. Si crees que es un error, habla con el club.", qSenseDades: "Pronto podrás consultar aquí las cuotas.", qModalitat: "Modalidad", qForma: "Forma de pago", qMitja: "Medio", qInclou: "Incluye", qDesc: "Descuento", qRebut: "Importe de cada recibo", qPropera: "Próxima cuota (aprox.)", qPagada: "Temporada pagada", qAlDia: "Al día: no consta ningún importe pendiente", qPendent: "Consta un importe pendiente de {x}", qExtres: "(de los cuales, {x} de extras: tienda, salidas…)", qIntensiu: "Intensivo de verano (julio) incluido sin coste adicional", qBaixa: "Baja desde el {d}", qMapa: "Mapa de la temporada", qLlegenda: "✓ pagado · ✗ vencido sin pagar · ⏳ en remesa · ↩ devuelto · · por venir · – no se cobra · B baja", qMovs: "Últimos movimientos", qCap: "Ningún movimiento", qPagat: "pagado", qCarrec: "cargo", qPart: "Clases particulares · este mes", qPartTxt: "{s} sesiones · {h} h · aprox. {e} (según la lista de la monitora; el importe lo confirma el club a final de mes)", qActual: "Datos actualizados el {d}", qTria: "Persona", qBot: "🛍️ Compras en la tienda", qBotCap: "Ninguna compra registrada", qBotPagat: "pagado", qBotPend: "pendiente", qBotComp: "compra compartida", pushAdmin: "Como administrador/a ves todos los avisos de la app. Los que tienen 👁️ no te pueden llegar a ti (son para otros perfiles): solo los ves para saber qué reciben los demás.", pushNoTeu: "no te puede llegar", conTit: "🟢 Ahora en la app", conNingu: "🟢 Ahora no hay nadie más en la app.", conMes: "y {n} más", conAmagat: "Tú no sales como conectado/a (lo puedes cambiar en ☰ › Mi perfil).", conOpcio: "🟢 Que el equipo vea cuándo estoy en la app", conOpcioTxt: "Mientras tienes la app abierta, en Equipo sales en la lista «Ahora en la app» (con unos minutos de retraso). Si lo desactivas, no sales.", comEtDiem: "¿Cómo quieres que te llamemos?", comEtDiemAj: "Puedes poner tu nombre, un mote o lo que te guste (máx. 25 letras). Solo cambia cómo te saluda la app.", nomDesat: "Hecho ✅ A partir de ahora te llamaremos así.", desarNom: "Guardar el nombre", canviContra: "Cambiar contraseña",
      antiga: "Contraseña actual", nova: "Contraseña nueva", desar: "Guardar", desat: "Hecho ✅ Contraseña cambiada.",
      ajudaTxt: "¿Dudas con la app? Habla con Jaime en la piscina. Nunca envíes tu contraseña a nadie, ni siquiera al club.",
      sortirSeg: "¿Seguro que quieres cerrar la sesión en todos los dispositivos?",
      sense: "Sin conexión · datos de la última vez",
      carregant: "Cargando…",
      wellness: "Wellness", sessio: "Sesión", avisar: "Avisar", minimes: "Mínimas", convocatories: "Convocatorias", reunions: "Reuniones",
      errors: {
        baixa_ja: "Ya hay una solicitud de baja para este nadador/a esta temporada.", baixa_canviada: "Esta solicitud ya se ha resuelto.", sense_baixes: "Ahora no se puede pedir la baja desde la app. Llama al club.",
        codi: "Este código no existe. Revísalo letra a letra.", codi_usat: "Este código ya se ha usado. Pide uno nuevo al club.",
        codi_caducat: "Este código ha caducado. Pide uno nuevo al club.", usuari_existeix: "Este nombre de usuario ya existe. Elige otro.",
        usuari_format: "Nombre de usuario no válido: 3 a 20 minúsculas o números, sin espacios.", contrasenya_curta: "La contraseña debe tener como mínimo 8 caracteres.",
        credencials: "Usuario o contraseña incorrectos.", bloquejat: "Demasiados intentos. Espera 15 minutos o pide al club que te desbloquee.",
        inactiu: "Esta cuenta no está activa. Habla con el club.", espera: "Demasiados intentos seguidos. Espera un minuto.",
        sessio: "La sesión ha caducado. Vuelve a entrar.", xarxa: "No hay conexión. Vuelve a intentarlo.", altre: "Algo ha fallado. Vuelve a intentarlo.",
        noCoincideixen: "Las contraseñas no coinciden.", contrasenya_admin: "La contraseña de administrador debe tener como mínimo 12 caracteres.", permis: "No tienes permiso para hacer esto.", sense_entreno: "Este apartado no está activo para ti.", tutor: "Escribe el nombre completo del padre, madre o tutor y marca la autorización.", privacitat: "Hay que aceptar la información de privacidad.", sense_consentiment: "Para hacer el wellness en la app, primero hace falta tu permiso (menú ☰ › Privacidad).", sense_perfil: "Tu perfil todavía no está conectado al wellness. Habla con Jaime.", ja_fet: "Ya has hecho el wellness de esta sesión. ¡Gracias!", dades: "Falta alguna respuesta. Revísalo.", nom_llarg: "Demasiado largo: máximo 25 letras.", ja_votat: "Hoy ya has votado. ¡Vuelve mañana!", targeta_en_curs: "Ya hay una solicitud de tarjeta en curso.", tancat: "Este reto ya está cerrado.", massa_propostes: "Ya tienes 3 propuestas pendientes. Espera a que Jaime las revise.", massa_llarg: "Demasiado largo (máximo 300 caracteres).", massa_rapid: "Espera unos segundos antes de enviar otro mensaje.", joc_ja: "Ya has respondido la pregunta de hoy. ¡Vuelve mañana!", joc_canviat: "La pregunta ha cambiado. Vuelve a abrir el juego.", joc_numero: "Escribe solo un número."
      }
    }
  };

  // ---------- Petit magatzem (amb try/catch: alguns mòbils el bloquegen) ----------
  function llegeix(k) { try { return localStorage.getItem("cnn_" + k); } catch (e) { return null; } }
  function escriu(k, v) { try { if (v === null) localStorage.removeItem("cnn_" + k); else localStorage.setItem("cnn_" + k, v); } catch (e) {} }

  var estat = {
    modeMaster: (function () { try { return localStorage.getItem("cnnMode") === "M"; } catch (e) { return false; } })(),
    idioma: llegeix("idioma") || ((navigator.language || "ca").slice(0, 2) === "es" ? "es" : "ca"),
    token: llegeix("token"),
    inici: null,
    pestanya: (function () { try { var q = new URLSearchParams(location.search).get("p"); return ["avui", "setmana", "calendari", "temps", "equip", "wmeu", "assistencia", "botiga", "polar", "fotos"].indexOf(q) >= 0 ? q : "avui"; } catch (e) { return "avui"; } })(),
    offline: false,
    veureCom: null
  };
  try { estat.inici = JSON.parse(llegeix("inici") || "null"); } catch (e) { estat.inici = null; }

  // v83 · textos de Reunions
  Object.assign(T.ca, { reEPend: "Pendent", reEProp: "Proposta", reECanvi: "Altre dia", reEConf: "Confirmada", reEFeta: "Feta", reECanc: "Cancel·lada",
    reProva: "Mode prova: no s'ha enviat ni desat res.", reAmb: "amb", reDemanada: "demanada el", reDemanadaEl: "Demanada el",
    rePendTxt: "L'equip tècnic ho ha rebut i et proposarà dia i hora aviat.", reCanviTxt: "Has demanat un altre dia. L'equip tècnic et proposarà una altra data.",
    reConfirmo: "Confirmo", reAltreDia: "Demanar un altre dia", reAltreDiaQ: "Quan et va millor? (opcional, ex.: dimarts a la tarda)", reCancel: "Cancel·lar la reunió", reCancelSeg: "Segur que vols cancel·lar aquesta reunió?",
    reNova: "Demanar una reunió", reIntro: "Explica el tema i quan et va bé. L'equip tècnic et proposarà dia, hora i lloc, i el podràs confirmar aquí.",
    reJaOberta: "Ja tens una sol·licitud oberta. Quan s'hagi fet o cancel·lat, en podràs demanar una altra.", rePer: "Per a", reTema: "Tema", reTria: "Tria un tema…",
    reNota: "Nota breu (opcional)", reNotaPh: "En una o dues frases, què vols comentar?", reNoDades: "No escriguis dades de salut, de pagaments ni personals: això, millor en persona.",
    reDisp: "Disponibilitat", reFormat: "Com", reDies: "Quins dies et van bé", reDe: "Des de", reFins: "Fins a", rePref: "Amb qui t'agradaria fer-la (opcional)", rePrefC: "Preferència", rePrefTxt: "Si no en marques cap, l'atendrà qui pugui abans.", reFaltaFranja: "Revisa les franges: a cada dia, l'hora d'inici ha de ser abans de la final.", reFrTxt: "Marca els dies i posa la franja horària de cada dia (pot ser diferent).", reCalNom: "Reunió a les {h}", reCalCat: "Reunió", reGarantia: "Sempre segons la disponibilitat de l'equip tècnic. Intentarem trobar com més aviat millor una hora que vagi bé a tothom, però no ho podem garantir sempre.", reEnviar: "Enviar la sol·licitud", reFaltaTema: "Tria un tema.", reFaltaDisp: "Marca almenys un dia.",
    reEnviada: "Fet ✅ L'equip tècnic ho ha rebut. Rebràs un avís quan et proposin dia i hora.", reQui: "Ho demana", reData: "Dia", reHora: "Hora", reLloc: "Lloc", reAten: "L'atén",
    reProposar: "Proposar dia i hora", reFaltaData: "Posa el dia i l'hora.", reCanviarData: "Canviar dia o hora", reFeta: "Marcar com a feta",
    reGPend: "Per respondre", reGProp: "Proposades (esperant la família)", reGConf: "Confirmades", reCap: "Cap", reHist: "Fetes i cancel·lades (últims 30 dies)" });
  Object.assign(T.es, { reEPend: "Pendiente", reEProp: "Propuesta", reECanvi: "Otro día", reEConf: "Confirmada", reEFeta: "Hecha", reECanc: "Cancelada",
    reProva: "Modo prueba: no se ha enviado ni guardado nada.", reAmb: "con", reDemanada: "pedida el", reDemanadaEl: "Pedida el",
    rePendTxt: "El equipo técnico lo ha recibido y te propondrá día y hora pronto.", reCanviTxt: "Has pedido otro día. El equipo técnico te propondrá otra fecha.",
    reConfirmo: "Confirmo", reAltreDia: "Pedir otro día", reAltreDiaQ: "¿Cuándo te va mejor? (opcional, ej.: martes por la tarde)", reCancel: "Cancelar la reunión", reCancelSeg: "¿Seguro que quieres cancelar esta reunión?",
    reNova: "Pedir una reunión", reIntro: "Explica el tema y cuándo te va bien. El equipo técnico te propondrá día, hora y lugar, y podrás confirmarlo aquí.",
    reJaOberta: "Ya tienes una solicitud abierta. Cuando se haya hecho o cancelado, podrás pedir otra.", rePer: "Para", reTema: "Tema", reTria: "Elige un tema…",
    reNota: "Nota breve (opcional)", reNotaPh: "En una o dos frases, ¿qué quieres comentar?", reNoDades: "No escribas datos de salud, de pagos ni personales: eso, mejor en persona.",
    reDisp: "Disponibilidad", reFormat: "Cómo", reDies: "Qué días te van bien", reDe: "Desde", reFins: "Hasta", rePref: "Con quién te gustaría hacerla (opcional)", rePrefC: "Preferencia", rePrefTxt: "Si no marcas ninguno, te atenderá quien pueda antes.", reFaltaFranja: "Revisa la franja horaria: la hora de inicio debe ser antes de la final.", reFrTxt: "Marca los días y pon la franja horaria de cada día (puede ser distinta).", reCalNom: "Reunión a las {h}", reCalCat: "Reunión", reGarantia: "Siempre según la disponibilidad del equipo técnico. Intentaremos encontrar lo antes posible una hora que vaya bien a todos, pero no lo podemos garantizar siempre.", reEnviar: "Enviar la solicitud", reFaltaTema: "Elige un tema.", reFaltaDisp: "Marca al menos un día.",
    reEnviada: "Hecho ✅ El equipo técnico lo ha recibido. Recibirás un aviso cuando te propongan día y hora.", reQui: "Lo pide", reData: "Día", reHora: "Hora", reLloc: "Lugar", reAten: "Lo atiende",
    reProposar: "Proponer día y hora", reFaltaData: "Pon el día y la hora.", reCanviarData: "Cambiar día u hora", reFeta: "Marcar como hecha",
    reGPend: "Por responder", reGProp: "Propuestas (esperando a la familia)", reGConf: "Confirmadas", reCap: "Ninguna", reHist: "Hechas y canceladas (últimos 30 días)" });
  T.ca.errors.reunioOberta = "Ja hi ha una sol·licitud de reunió oberta per a aquesta persona.";
  T.es.errors.reunioOberta = "Ya hay una solicitud de reunión abierta para esta persona.";
  T.ca.convFinal = "Final a les {h} (si es classifica)"; T.es.convFinal = "Final a las {h} (si se clasifica)";
  T.ca.convLlegenda = "S = sèrie · C = carrer · # = nº de prova · LL lliure · ESQ esquena · BRA braça · PAP papallona · EST estils · R relleu";
  T.es.convLlegenda = "S = serie · C = calle · # = nº de prueba · LL libre · ESQ espalda · BRA braza · PAP mariposa · EST estilos · R relevo";
  Object.assign(T.ca, { quedades: "Quedades", qdProxima: "Pròxima quedada", qdTens: "Has respost: {r}", qdNoResp: "Encara no has respost.", qdVeure: "Veure-la", qdApunta: "Apunta't",
    qdIntro: "Sopars, sortides i altres plans del grup. Apunta't i digues si portes acompanyants.", qdBuit: "Ara mateix no hi ha cap quedada. Aviat n'hi haurà! 😉",
    qdOberta: "Oberta", qdTancada: "Tancada", qdHiVan: "Hi van (amb acompanyants)", qdPotser: "Potser", qdNoPuc: "No puc", qdHiVaig: "M'hi apunto", qdTu: "I tu?",
    qdAcomp: "Acompanyants", qdNova: "Nova quedada", qdEditar: "Editar", qdTitol: "Títol", qdTitPh: "Sopar de Nadal", qdLlocPh: "Restaurant…", qdDesc: "Descripció", qdDescPh: "Què farem, què cal portar…",
    qdPer: "Per a", qdPagament: "Si hi ha cap cost, es paga en persona o al lloc: mai per l'app.", qdDesar: "Desar els canvis", qdCrear: "Crear i avisar el grup", qdFalta: "Posa el títol i el dia.",
    qdTancar: "Tancar les inscripcions", qdObrir: "Tornar a obrir", qdCancel: "Cancel·lar la quedada", qdCancelSeg: "Segur? S'avisarà els apuntats." });
  // v117 · assistència: aigua / físic i canvis de l'admin
  Object.assign(T.ca, { asAigua: "💧 Aigua", asFisic: "🏋️ Físic", asCanvia: "Canviar (admin):", asDesat: "Desat ✅",
    asOp_present: "✅ Present", asOp_tard: "⏰ Tard", asOp_abans: "↩️ Abans", asOp_tardabans: "⏰↩️ Tard i abans", asOp_avisat: "📩 No (avisat)", asOp_falta: "❌ No" });
  Object.assign(T.es, { asAigua: "💧 Agua", asFisic: "🏋️ Físico", asCanvia: "Cambiar (admin):", asDesat: "Guardado ✅",
    asOp_present: "✅ Presente", asOp_tard: "⏰ Tarde", asOp_abans: "↩️ Antes", asOp_tardabans: "⏰↩️ Tarde y antes", asOp_avisat: "📩 No (avisado)", asOp_falta: "❌ No" });
  Object.assign(T.ca, { asComp: "Competició" }); Object.assign(T.es, { asComp: "Competición" });   // v122
  Object.assign(T.ca, { quinaSes: "A quina sessió?", sesTot: "Tot el dia", sesAigua: "💧 Només aigua", sesFisic: "🏋️ Només físic", sesNomesA: "només aigua", sesNomesF: "només físic" });
  Object.assign(T.es, { quinaSes: "¿A qué sesión?", sesTot: "Todo el día", sesAigua: "💧 Solo agua", sesFisic: "🏋️ Solo físico", sesNomesA: "solo agua", sesNomesF: "solo físico" });
  Object.assign(T.ca, { wellMostra: "Mostrar el wellness de prova a Avui", wellAmaga: "Amagar el wellness de prova d'Avui" });
  Object.assign(T.es, { wellMostra: "Mostrar el wellness de prueba en Hoy", wellAmaga: "Ocultar el wellness de prueba de Hoy" });
  Object.assign(T.ca.errors, { no_trobat: "No he trobat aquesta sessió a la llista d'assistència." });
  Object.assign(T.es.errors, { no_trobat: "No he encontrado esta sesión en la lista de asistencia." });
  Object.assign(T.es, { quedades: "Quedadas", qdProxima: "Próxima quedada", qdTens: "Has respondido: {r}", qdNoResp: "Aún no has respondido.", qdVeure: "Verla", qdApunta: "Apúntate",
    qdIntro: "Cenas, salidas y otros planes del grupo. Apúntate y di si traes acompañantes.", qdBuit: "Ahora mismo no hay ninguna quedada. ¡Pronto habrá! 😉",
    qdOberta: "Abierta", qdTancada: "Cerrada", qdHiVan: "Van (con acompañantes)", qdPotser: "Quizás", qdNoPuc: "No puedo", qdHiVaig: "Me apunto", qdTu: "¿Y tú?",
    qdAcomp: "Acompañantes", qdNova: "Nueva quedada", qdEditar: "Editar", qdTitol: "Título", qdTitPh: "Cena de Navidad", qdLlocPh: "Restaurante…", qdDesc: "Descripción", qdDescPh: "Qué haremos, qué hay que traer…",
    qdPer: "Para", qdPagament: "Si hay algún coste, se paga en persona o en el lugar: nunca por la app.", qdDesar: "Guardar los cambios", qdCrear: "Crear y avisar al grupo", qdFalta: "Pon el título y el día.",
    qdTancar: "Cerrar las inscripciones", qdObrir: "Volver a abrir", qdCancel: "Cancelar la quedada", qdCancelSeg: "¿Seguro? Se avisará a los apuntados." });
  T.ca.errors.tancada = "Les inscripcions d'aquesta quedada estan tancades."; T.es.errors.tancada = "Las inscripciones de esta quedada están cerradas.";
  Object.assign(T.ca, { mcQ: "Avui ens veiem?", mcBTot: "Físic i aigua", mcBAigua: "Només aigua", mcBFisic: "Només físic", mcBNo: "Avui no puc",
    mcTot: "✅ Avui ens veiem al físic (19:30) i a l'aigua (20:30)!", mcAigua: "✅ Avui ens veiem a l'aigua (20:30)!", mcFisic: "✅ Avui ens veiem al físic (19:30)!", mcNo: "🙅 Avui no vens. Fins la propera!",
    mcCanviar: "Canviar la resposta", mcTecTit: "Assistència confirmada avui", mcTFisic: "💪 Físic", mcTAigua: "🏊 Aigua", mcTNo: "🙅 No vénen", mcNoDia: "Avui no és dia d'entreno de màsters." });
  Object.assign(T.es, { mcQ: "¿Hoy nos vemos?", mcBTot: "Físico y agua", mcBAigua: "Solo agua", mcBFisic: "Solo físico", mcBNo: "Hoy no puedo",
    mcTot: "✅ ¡Hoy nos vemos en el físico (19:30) y en el agua (20:30)!", mcAigua: "✅ ¡Hoy nos vemos en el agua (20:30)!", mcFisic: "✅ ¡Hoy nos vemos en el físico (19:30)!", mcNo: "🙅 Hoy no vienes. ¡Hasta la próxima!",
    mcCanviar: "Cambiar la respuesta", mcTecTit: "Asistencia confirmada hoy", mcTFisic: "💪 Físico", mcTAigua: "🏊 Agua", mcTNo: "🙅 No vienen", mcNoDia: "Hoy no es día de entreno de másters." });
  Object.assign(T.ca, { modeMaster: "Passar al meu perfil de màster", modePare: "Tornar al perfil de pare/mare", modeEt: "Màster", modeBtMas: "Màster", modeBtFam: "Família" });
  Object.assign(T.es, { modeMaster: "Pasar a mi perfil de máster", modePare: "Volver al perfil de padre/madre", modeEt: "Máster", modeBtMas: "Máster", modeBtFam: "Familia" });
  Object.assign(T.ca, { cmTit: "Comptes en aquest mòbil", cmCanvia: "Canviar a {n}", cmAfegir: "Afegir un altre compte", cmTornar: "Tornar al compte de {n}" });
  Object.assign(T.es, { cmTit: "Cuentas en este móvil", cmCanvia: "Cambiar a {n}", cmAfegir: "Añadir otra cuenta", cmTornar: "Volver a la cuenta de {n}" });
  // v87 · textos Màsters
  Object.assign(T.ca, { wmaster: "Wellness màster", mwAvuiTit: "L'entreno d'avui", mwSenseSes: "Avui encara no hi ha el resum de l'entreno.", mwFet: "Wellness de {d} fet. Gràcies!",
    mwBtn: "Com ha anat l'entreno? (30 s)", mwVeureResum: "Com vaig", mwTit: "Com ha anat l'entreno?", mwIntro: "30 segons. Ens ajuda a fer-te els entrenos a mida. Només ho veu l'equip tècnic.",
    mwQuin: "Quin entreno?", mwAvui: "El d'avui", mwAhir: "El d'ahir", mwQ1: "Com has arribat a l'entreno?", mwQ2: "I com en surts?", mwQ3: "Nivell d'estrès del dia",
    mwQ3b: "1 = molt estressat/da · 5 = tranquil/la", mwQ3a: "1 · Poc estrès", mwQ3z: "5 · Molt estrès", mwRMillor: "Surts millor del que entres", mwRatxa: "{n} setmanes seguides venint", mwDeDia: "Entreno de {d}", mwFita: "Fita aconseguida: {n} setmanes!", mwPropera: "Et falten {x} setmanes per a la fita de {n}.", mwAquesta: "Aquesta setmana encara hi ets a temps 😉", mwRatxa0: "Cada setmana que vens suma. Comença una ratxa quan vulguis!", mwMillorR: "La teva millor ratxa: {n} setmanes", mwRatxaNota: "La ratxa és per setmanes: un dia que no puguis o no et vingui de gust no la trenca.", mwUltims: "Últims entrenos", mwLlegenda: "Com arribes → com surts · número = estrès (1 poc · 5 molt)", mwQ8b: "Com és la molèstia?", mwQ4: "Com has dormit aquesta nit?", mwQ5: "L'entreno t'ha semblat…", mwQ6: "La propera vegada t'agradaria… (opcional)",
    mwQ7: "Com t'has sentit a l'aigua? (opcional)", mwQ8: "Alguna molèstia? (opcional)", mwQ9: "Vols dir-nos alguna cosa? (opcional)", mwQ9ph: "El millor de l'entreno, o alguna cosa per a l'entrenador",
    mwCons: "Accepto que el club desi aquestes respostes (inclouen dades de salut) només per adaptar els entrenos. Les veu només l'equip tècnic i puc demanar que s'esborrin quan vulgui.",
    mwEnviar: "Enviar", mwFalta: "Respon les 5 primeres preguntes.", mwFaltaCons: "Per desar-ho cal que acceptis el consentiment.", mwGracies: "Gràcies! 💛",
    mwRefer: "Tornar-lo a omplir", mwResumTit: "Com vaig (últims 60 dies)", mwResumBuit: "Encara no hi ha respostes.", mwResumMillor: "Has sortit millor del que has entrat el {p} % dels dies",
    mwRArribo: "Arribes esgotat/da", mwRSon: "Dorms bé", mwRCap: "Estrès mitjà", mwRN: "Entrenos amb wellness", mwCapC: "estrès",
    mwTecTit: "Wellness dels màsters (per sessió)", mwResp: "respostes", mwTArriben: "Arriben esgotats", mwTMillor: "Surten millor", mwTPitjor: "Surten més cansats",
    mwTDur: "L'entreno els ha semblat massa dur", mwTSuau: "L'entreno els ha semblat massa suau", mwTInt: "Volen més intensitat", mwTMet: "Volen més metres", mwTTec: "Volen més tècnica",
    mwTInseg: "Amb por o insegurs a l'aigua", mwPersones: "Veure les respostes" });
  Object.assign(T.es, { wmaster: "Wellness máster", mwAvuiTit: "El entreno de hoy", mwSenseSes: "Hoy aún no está el resumen del entreno.", mwFet: "Wellness de {d} hecho. ¡Gracias!",
    mwBtn: "¿Cómo ha ido el entreno? (30 s)", mwVeureResum: "Cómo voy", mwTit: "¿Cómo ha ido el entreno?", mwIntro: "30 segundos. Nos ayuda a hacerte los entrenos a medida. Solo lo ve el equipo técnico.",
    mwQuin: "¿Qué entreno?", mwAvui: "El de hoy", mwAhir: "El de ayer", mwQ1: "¿Cómo has llegado al entreno?", mwQ2: "¿Y cómo sales?", mwQ3: "Nivel de estrés del día",
    mwQ3b: "1 = muy estresado/a · 5 = tranquilo/a", mwQ3a: "1 · Poco estrés", mwQ3z: "5 · Mucho estrés", mwRMillor: "Sales mejor de lo que entras", mwRatxa: "{n} semanas seguidas viniendo", mwDeDia: "Entreno del {d}", mwFita: "¡Hito conseguido: {n} semanas!", mwPropera: "Te faltan {x} semanas para el hito de {n}.", mwAquesta: "Esta semana aún estás a tiempo 😉", mwRatxa0: "Cada semana que vienes suma. ¡Empieza una racha cuando quieras!", mwMillorR: "Tu mejor racha: {n} semanas", mwRatxaNota: "La racha es por semanas: un día que no puedas o no te apetezca no la rompe.", mwUltims: "Últimos entrenos", mwLlegenda: "Cómo llegas → cómo sales · número = estrés (1 poco · 5 mucho)", mwQ8b: "¿Cómo es la molestia?", mwQ4: "¿Cómo has dormido esta noche?", mwQ5: "El entreno te ha parecido…", mwQ6: "La próxima vez te gustaría… (opcional)",
    mwQ7: "¿Cómo te has sentido en el agua? (opcional)", mwQ8: "¿Alguna molestia? (opcional)", mwQ9: "¿Quieres decirnos algo? (opcional)", mwQ9ph: "Lo mejor del entreno, o algo para el entrenador",
    mwCons: "Acepto que el club guarde estas respuestas (incluyen datos de salud) solo para adaptar los entrenos. Solo las ve el equipo técnico y puedo pedir que se borren cuando quiera.",
    mwEnviar: "Enviar", mwFalta: "Responde las 5 primeras preguntas.", mwFaltaCons: "Para guardarlo tienes que aceptar el consentimiento.", mwGracies: "¡Gracias! 💛",
    mwRefer: "Volver a rellenarlo", mwResumTit: "Cómo voy (últimos 60 días)", mwResumBuit: "Aún no hay respuestas.", mwResumMillor: "Has salido mejor de lo que has entrado el {p} % de los días",
    mwRArribo: "Llegas agotado/a", mwRSon: "Duermes bien", mwRCap: "Estrés medio", mwRN: "Entrenos con wellness", mwCapC: "estrés",
    mwTecTit: "Wellness de los másters (por sesión)", mwResp: "respuestas", mwTArriben: "Llegan agotados", mwTMillor: "Salen mejor", mwTPitjor: "Salen más cansados",
    mwTDur: "El entreno les ha parecido demasiado duro", mwTSuau: "El entreno les ha parecido demasiado suave", mwTInt: "Quieren más intensidad", mwTMet: "Quieren más metros", mwTTec: "Quieren más técnica",
    mwTInseg: "Con miedo o inseguros en el agua", mwPersones: "Ver las respuestas" });
  T.ca.errors.consentiment = "Cal acceptar el consentiment per desar el wellness."; T.es.errors.consentiment = "Hay que aceptar el consentimiento para guardar el wellness.";
  function t(k) { return T[estat.idioma][k] || T.ca[k] || k; }
  function terr(k) { return T[estat.idioma].errors[k] || T[estat.idioma].errors.altre; }

  // ---------- Crear elements sense innerHTML ----------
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
  function pinta(node) { var a = document.getElementById("app"); a.textContent = ""; a.appendChild(node); window.scrollTo(0, 0); }

  // ---------- Servidor ----------
  var SENSE_MODE = { sortir: 1, entrar: 1, activar: 1, canviarContrasenya: 1, pushGuardar: 1, pushTreure: 1, acceptarPrivacitat: 1, consentimentWellness: 1 };
  // v112 · MEMÒRIA RÀPIDA A LA TORRE: les lectures van a la torre del club (molt més ràpida);
  // les escriptures continuen anant directament a Apps Script. Si la torre no respon, tot va a Apps Script com abans.
  var TORRE = "https://torre-cnn.tailadfdc2.ts.net";
  var LECTURA = { inici: 1, setmana: 1, calendari: 1, convocatories: 1, assistencia: 1, temps: 1, wellnessMeu: 1, wellnessInici: 1,
    equip: 1, equipReptes: 1, millors: 1, recordsClub: 1, joc: 1, polar: 1, perfil: 1, quotes: 1, reunions: 1, quedades: 1,
    fotos: 1, eix: 1, masterAvui: 1, masterResum: 1, perfils: 1, pushPrefs: 1, forca: 1 };
  var NO_INVALIDA = { bracades: 1, vista: 1, connectatPing: 1, connectats: 1, xat: 1, mirarCodi: 1, fotoVeure: 1, sessioPdf: 1, polarPdf: 1, fotosPendents: 1 };
  var torreOk = null, torreProva = null;
  function provaTorre() {
    if (torreOk !== null) return Promise.resolve(torreOk);
    if (torreProva) return torreProva;
    var ctl = ("AbortController" in window) ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 1500);
    torreProva = fetch(TORRE + "/salut", { cache: "no-store", credentials: "omit", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(tm); torreOk = r.ok; return torreOk; })
      .catch(function () { clearTimeout(tm); return torreKo(); })
      .then(function (x) { torreProva = null; return x; });
    return torreProva;
  }
  function torreKo() { torreOk = false; setTimeout(function () { torreOk = null; }, 60000); return false; }
  function postJson(url, cos) {
    return fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cos), redirect: "follow", credentials: "omit", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); });
  }
  function cridaApps(cos) { return postJson(API, cos).catch(function () { return { ok: false, error: "xarxa" }; }); }
  function crida(accio, dades) {
    var cos = Object.assign({ accio: accio }, dades || {});
    if (estat.modeMaster && estat.token && cos.token === estat.token && !SENSE_MODE[accio]) cos.token = estat.token + "|M";   // v92 · perfil extra màster
    if (!LECTURA[accio]) {
      // Escriptura: directament a Apps Script (com sempre). Després, la torre oblida el que tenia d'aquest usuari.
      return cridaApps(cos).then(function (r) {
        if (!cos.token || NO_INVALIDA[accio] || !torreOk) return r;
        return postJson(TORRE + "/api", { accio: "_invalida", token: cos.token, de: accio }).catch(function () {}).then(function () { return r; });   // v122: la torre només renova el que canvia aquesta acció
      });
    }
    return provaTorre().then(function (ok) {
      if (!ok) return cridaApps(cos);
      return postJson(TORRE + "/api", cos).catch(function () { torreKo(); return cridaApps(cos); });
    });
  }

  // v121 · OBRIR AL MOMENT: el mòbil recorda l'última resposta d'algunes pantalles (Setmana, Calendari, Temps, Assistència)
  // i l'ensenya a l'instant; quan arriba la nova (torre o Apps Script), la torna a pintar si ha canviat.
  // Res de wellness, convocatòries, quotes ni xat. Es guarda per compte i s'esborra en sortir. Com a molt 7 dies.
  var RAPID_DIES = 7;
  function hashCurt(t) { var h = 5381; t = String(t || ""); for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function clauRapida(accio, dades) {
    var c = Object.assign({ accio: accio }, dades || {}); delete c.token;
    return "cnnR_" + hashCurt(String(estat.token) + (estat.modeMaster ? "|M" : "")) + "_" + hashCurt(JSON.stringify(c));
  }
  function llegeixRapida(k) {
    try { var x = JSON.parse(localStorage.getItem(k) || "null"); return x && x.r && Date.now() - x.t < RAPID_DIES * 864e5 ? x.r : null; } catch (e) { return null; }
  }
  function desaRapida(k, r) {
    try { var txt = JSON.stringify({ t: Date.now(), r: r }); if (txt.length < 400000) localStorage.setItem(k, txt); }
    catch (e) { netejaRapida(); }
  }
  function netejaRapida() {
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("cnnR_") === 0) localStorage.removeItem(k); }); } catch (e) {}
  }
  // cb(r) es pot cridar dues vegades: primer amb la còpia del mòbil i després amb la nova (només si ha canviat)
  function cridaRapida(accio, dades, cb) {
    if (dades && dades.veureCom) { crida(accio, dades).then(cb); return; }   // «Veure com…»: sense còpia
    var k = clauRapida(accio, dades), vell = llegeixRapida(k);
    if (vell) Promise.resolve().then(function () { cb(vell); });   // quan la pantalla ja és a lloc
    crida(accio, dades).then(function (r) {
      if (r && r.ok) {
        if (vell && JSON.stringify(vell) === JSON.stringify(r)) return;
        desaRapida(k, r); cb(r); return;
      }
      if (r && r.error === "sessio") netejaRapida();
      if (vell && r && r.error === "xarxa") return;        // sense connexió: es queda la còpia
      cb(r);
    });
  }

  // ---------- Primer accés (activar) ----------
  var alta = { pas: 1, codi: "", usuari: "", pw1: "", pw2: "", accepta: false };

  function punts(n) {
    var c = el("div", { class: "punts", "aria-label": n + "/5" });
    for (var i = 1; i <= 5; i++) c.appendChild(el("span", { class: i <= n ? "on" : "" }));
    return c;
  }

  function pantallaAlta() {
    var p = alta.pas, mig = el("div", { class: "mig" }), botons = el("div", { class: "botons" });
    var err = el("div", { class: "err", role: "alert" });

    if (p === 1) {
      mig.appendChild(el("img", { class: "logo", src: "icon-192.png", alt: "Club Natació Navàs" }));
      mig.appendChild(el("div", { class: "oficial", text: t("oficial") }));
      mig.appendChild(el("h1", { class: "gran", text: t("benvinguda") }));
      mig.appendChild(el("p", { text: t("lema") }));
      mig.appendChild(el("div", { class: "dos", role: "group", "aria-label": "Idioma" }, [
        el("button", { type: "button", class: "btn3" + (estat.idioma === "ca" ? " on" : ""), text: "Català", onclick: function () { canviaIdioma("ca"); } }),
        el("button", { type: "button", class: "btn3" + (estat.idioma === "es" ? " on" : ""), text: "Castellano", onclick: function () { canviaIdioma("es"); } })
      ]));
      botons.appendChild(el("button", { type: "button", class: "btn", text: t("tincCodi"), onclick: function () { alta.pas = 2; pantallaAlta(); } }));
      if (comptes().length) botons.appendChild(el("button", { type: "button", class: "btn3", text: "↩ " + t("cmTornar").replace("{n}", comptes()[0].nom), onclick: function () { canviaCompte(comptes()[0]); } }));
      botons.appendChild(el("button", { type: "button", class: "btn2", text: t("jaTinc"), onclick: pantallaEntrar }));
    }

    if (p === 2) {
      var inC = el("input", { id: "codi", type: "text", class: "codi", value: alta.codi, autocomplete: "off", autocapitalize: "characters", spellcheck: "false", maxlength: "14", placeholder: "XXXX-XXXX-XX" });
      mig.appendChild(el("h1", { text: t("codiTit") }));
      mig.appendChild(el("p", { text: t("codiTxt") }));
      mig.appendChild(el("label", { for: "codi", text: t("codi") }));
      mig.appendChild(inC);
      mig.appendChild(err);
      botons.appendChild(el("button", { type: "button", class: "btn", text: t("continuar"), onclick: function () {
        alta.codi = inC.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (alta.codi.length !== 10) { err.textContent = terr("codi"); return; }
        err.textContent = t("carregant");
        crida("mirarCodi", { codi: alta.codi }).then(function (r) {
          if (!r.ok) { err.textContent = terr(r.error); return; }
          alta.menor = !!r.menor; alta.rol = r.rol;
          alta.pas = 3; pantallaAlta();
        });
      } }));
    }

    if (p === 3) {
      var inU = el("input", { id: "usu", type: "text", value: alta.usuari, autocomplete: "username", autocapitalize: "none", spellcheck: "false", maxlength: "20" });
      var in1 = el("input", { id: "pw1", type: "password", value: alta.pw1, autocomplete: "new-password", maxlength: "100" });
      var in2 = el("input", { id: "pw2", type: "password", value: alta.pw2, autocomplete: "new-password", maxlength: "100" });
      var ok = el("div", { class: "ok" });
      function revisa() {
        var s = [];
        if (in1.value.length >= 8) s.push(t("prouLlarga"));
        if (in1.value && in1.value === in2.value) s.push(t("coincideixen"));
        ok.textContent = s.join(" · ");
      }
      in1.addEventListener("input", revisa); in2.addEventListener("input", revisa);
      mig.appendChild(el("h1", { text: t("creaTit") }));
      mig.appendChild(el("p", { text: t("creaTxt") }));
      mig.appendChild(el("label", { for: "usu", text: t("usuari") }));
      mig.appendChild(inU);
      mig.appendChild(el("div", { class: "gris", text: t("usuariAjuda") }));
      mig.appendChild(el("label", { for: "pw1", text: t("contrasenya") }));
      mig.appendChild(in1);
      mig.appendChild(el("label", { for: "pw2", text: t("repeteix") }));
      mig.appendChild(in2);
      mig.appendChild(ok);
      mig.appendChild(err);
      botons.appendChild(el("button", { type: "button", class: "btn", text: t("continuar"), onclick: function () {
        alta.usuari = inU.value.trim().toLowerCase(); alta.pw1 = in1.value; alta.pw2 = in2.value;
        if (!/^[a-z0-9._-]{3,20}$/.test(alta.usuari)) { err.textContent = terr("usuari_format"); return; }
        if (alta.pw1.length < 8) { err.textContent = terr("contrasenya_curta"); return; }
        if (alta.pw1 !== alta.pw2) { err.textContent = terr("noCoincideixen"); return; }
        alta.pas = 4; pantallaAlta();
      } }));
      revisa();
    }

    if (p === 4) {
      var bt = el("button", { type: "button", class: "btn", text: t("acceptar"), disabled: true });
      var chk = el("input", { type: "checkbox", id: "acc" });
      var chkW = el("input", { type: "checkbox", id: "accw" });
      var inT = el("input", { type: "text", id: "tutor", maxlength: "80", autocomplete: "name" });
      function revisa() { bt.disabled = !(chk.checked && (!alta.menor || inT.value.trim().length >= 5)); }
      chk.addEventListener("change", revisa); inT.addEventListener("input", revisa);
      mig.appendChild(el("h1", { text: t("privTit") }));
      if (alta.menor) mig.appendChild(el("div", { class: "caixa avis-menor", text: t("privMenorAvis") }));
      mig.appendChild(caixaPrivacitat());
      if (alta.menor) {
        mig.appendChild(el("label", { for: "tutor", text: t("tutorNom") }));
        mig.appendChild(inT);
        mig.appendChild(el("label", { class: "check", for: "acc" }, [chk, t("tutorAccepto")]));
        mig.appendChild(el("label", { class: "check", for: "accw" }, [chkW, t("tutorWellness")]));
      } else {
        mig.appendChild(el("label", { class: "check", for: "acc" }, [chk, alta.rol === "PARE" ? t("privFamilia") : t("privAccepto")]));
        if (alta.rol === "NEDADOR") mig.appendChild(el("label", { class: "check", for: "accw" }, [chkW, t("privWellness")]));
      }
      mig.appendChild(err);
      bt.addEventListener("click", function () {
        bt.disabled = true; bt.textContent = t("carregant");
        crida("activar", { codi: alta.codi, usuari: alta.usuari, contrasenya: alta.pw1, privacitat: chk.checked === true,
          wellness: chkW.checked === true, tutorNom: alta.menor ? inT.value.trim() : "", tutorAccepta: alta.menor ? chk.checked === true : false }).then(function (r) {
          if (r.ok && r.token) {
            desaToken(r.token);
            alta.pw1 = alta.pw2 = "";
            alta.pas = 5; pantallaAlta();
          } else {
            err.textContent = terr(r.error);
            bt.disabled = false; bt.textContent = t("acceptar");
            if (r.error === "usuari_existeix" || r.error === "usuari_format") { alta.pas = 3; setTimeout(pantallaAlta, 1800); }
            if (r.error === "codi" || r.error === "codi_usat" || r.error === "codi_caducat") { alta.pas = 2; setTimeout(pantallaAlta, 1800); }
          }
        });
      });
      botons.appendChild(bt);
    }

    if (p === 5) {
      mig.appendChild(el("h1", { text: t("instTit") }));
      mig.appendChild(el("div", { class: "caixa" }, [
        el("strong", { class: "groc", text: t("iphone") }), el("span", { text: t("iphoneTxt") }),
        el("strong", { class: "groc", text: t("android") }), el("span", { text: t("androidTxt") })
      ]));
      mig.appendChild(el("p", { text: t("instPeu") }));
      botons.appendChild(el("button", { type: "button", class: "btn", text: t("entrarApp"), onclick: function () { alta = { pas: 1 }; carregaInici(); } }));
    }

    if (p > 1 && p < 5) botons.appendChild(el("button", { type: "button", class: "btn2", text: t("enrere"), onclick: function () { alta.pas = p - 1; pantallaAlta(); } }));
    pinta(el("div", { class: "pant" }, [punts(p), mig, botons]));
    var primer = document.querySelector(".mig input");
    if (primer && primer.type !== "checkbox") primer.focus();
  }

  // ---------- Entrar ----------
  function pantallaEntrar() {
    var inU = el("input", { id: "usu", type: "text", autocomplete: "username", autocapitalize: "none", spellcheck: "false", maxlength: "20" });
    var inP = el("input", { id: "pw", type: "password", autocomplete: "current-password", maxlength: "100" });
    var err = el("div", { class: "err", role: "alert" });
    var bt = el("button", { type: "submit", class: "btn", text: t("entrar") });
    var form = el("form", { class: "pant", novalidate: true }, [
      el("div", { class: "mig" }, [
        el("img", { class: "logo", src: "icon-192.png", alt: "Club Natació Navàs" }), el("div", { class: "oficial", text: t("oficial") }),
        el("h1", { text: t("entrarTit") }),
        el("label", { for: "usu", text: t("usuari") }), inU,
        el("label", { for: "pw", text: t("contrasenya") }), inP,
        err,
        el("p", { class: "gris", text: t("oblidat") })
      ]),
      el("div", { class: "botons" }, [
        bt,
        el("button", { type: "button", class: "btn2", text: t("tincCodi"), onclick: function () { alta = { pas: 2, codi: "" }; pantallaAlta(); } })
      ])
    ]);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      bt.disabled = true; bt.textContent = t("carregant"); err.textContent = "";
      crida("entrar", { usuari: inU.value.trim().toLowerCase(), contrasenya: inP.value }).then(function (r) {
        if (r.ok && r.token) { desaToken(r.token); inP.value = ""; if (r.canviObligat) pantallaContrasenya(true); else carregaInici(); }
        else { err.textContent = terr(r.error); bt.disabled = false; bt.textContent = t("entrar"); }
      });
    });
    if (comptes().length) form.appendChild(el("button", { type: "button", class: "btn3", text: "↩ " + t("cmTornar").replace("{n}", comptes()[0].nom), onclick: function () { canviaCompte(comptes()[0]); } }));
    pinta(form);
    inU.focus();
  }

  function desaToken(tk) { estat.token = tk; escriu("token", tk); }
  function oblida() { estat.token = null; estat.inici = null; escriu("token", null); escriu("inici", null); netejaRapida(); }
  // v100 · Diversos comptes al mateix mòbil (p. ex. la mare i la filla que encara no té mòbil). Canvi sense contrasenya.
  function comptes() { try { return JSON.parse(llegeix("comptes") || "[]").filter(function (x) { return x && x.tk; }); } catch (e) { return []; } }
  function desaComptes(l) { escriu("comptes", JSON.stringify(l.slice(0, 5))); }
  function apuntaCompte(r) {
    if (!estat.token) return;
    var l = comptes().filter(function (x) { return x.tk !== estat.token; });
    l.unshift({ tk: estat.token, nom: r.alies || String(r.nom || "").split(" ")[0], rol: r.rol || "" });
    desaComptes(l);
  }
  function altresComptes() { return comptes().filter(function (x) { return x.tk !== estat.token; }); }
  function canviaCompte(c) {
    desaToken(c.tk);
    Object.keys(estat).forEach(function (k) { if (/^cache/.test(k)) estat[k] = null; });
    estat.inici = null; estat.pestanya = "avui"; estat.modeMaster = false;
    try { localStorage.removeItem("cnnMode"); } catch (e) {}
    escriu("inici", null); escriu("pushData", null);   // perquè aquest compte també quedi registrat per rebre avisos en aquest mòbil
    carregaInici();
  }
  function afegirCompte() {
    estat.token = null; estat.inici = null; escriu("token", null); escriu("inici", null);
    alta = { pas: 1 }; pantallaAlta();
  }

  // ---------- Avisos llegits (es recorden en aquest mòbil) ----------
  function clauAvis(a) { var h = 0, x = (a.data || "") + "|" + (a.titol || "") + "|" + (a.text || ""); for (var i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return String(h); }
  function avisosLlegits() { try { var v = JSON.parse(llegeix("llegits") || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function marcaLlegit(k, si) {
    if (estat.veureCom) return;   // «Veure com» no desa res
    var l = avisosLlegits().filter(function (x) { return x !== k; });
    if (si) l.push(k);
    escriu("llegits", JSON.stringify(l.slice(-200)));
  }
  // ---------- 💪 Físic ----------
  function liniaExercici(e) {
    var det = [];
    if (e.s && (e.r || e.t)) det.push(e.s + " × " + (e.r || e.t)); else if (e.s) det.push(e.s + " " + t("fisSer")); else if (e.r || e.t) det.push(e.r || e.t);
    if (e.r && e.t && /[^0-9.,\s]/.test(e.t)) det.push(e.t);   // el temps només si porta unitat (30", 2')
    if (e.rm && e.rm !== "-") {
      var n = parseFloat(String(e.rm).replace(",", "."));
      if (!isNaN(n)) { if (n <= 1.5) n = n * 100; det.push((n >= 80 ? t("fisAlta") : n >= 60 ? t("fisMitja") : t("fisSuau")) + " (" + Math.round(n) + "% RM)"); }
    }
    return el("li", { class: "fis-ex" }, [el("strong", { text: e.n }), det.length ? el("span", { class: "gris", text: " · " + det.join(" · ") }) : null]);
  }
  function blocFisic(fs, ambDia) {
    var obert = false;
    var det = el("div", { class: "fis-det" });
    var titol = (ambDia ? nomDia(fs.data) + " " + fs.data.slice(8, 10) + "/" + fs.data.slice(5, 7) + " · " : "") + (fs.tipus || t("fisTit")) + (fs.durada ? " · " + fs.durada + " min" : "");
    var b = el("button", { type: "button", class: "btn3 fis-btn", "aria-expanded": "false" }, [
      el("span", { "aria-hidden": "true", text: "💪 " }), el("span", { text: titol }), el("span", { class: "av-fl", "aria-hidden": "true", text: "▾" })]);
    b.addEventListener("click", function () {
      obert = !obert; b.setAttribute("aria-expanded", obert ? "true" : "false"); b.classList.toggle("obert", obert);
      det.textContent = "";
      if (!obert) return;
      if (fs.guia) det.appendChild(el("div", { class: "gris fis-guia", text: fs.guia }));
      if (!fs.ex || !fs.ex.length) { det.appendChild(el("div", { class: "gris", text: t("fisSenseEx") })); return; }
      det.appendChild(el("ul", { class: "fis-llista" }, fs.ex.map(liniaExercici)));
    });
    return el("div", { class: "fis" }, [b, det]);
  }
  function fisicDe(r, data) {
    var out = [];
    ((r && r.setmanes) || []).forEach(function (s) { ((s.fisic && s.fisic.sessions) || []).forEach(function (fs) { if (fs.data === data) out.push(fs); }); });
    return out;
  }
  function targetaFisicAvui() {
    var caixa = el("div", {});
    var avui = new Date(); var ka = avui.getFullYear() + "-" + ("0" + (avui.getMonth() + 1)).slice(-2) + "-" + ("0" + avui.getDate()).slice(-2);
    function pinta(r) {
      caixa.textContent = "";
      var ss = fisicDe(r, ka);
      if (!ss.length) return;
      caixa.appendChild(el("div", { class: "caixa" }, [el("h2", { text: t("fisAvui") })].concat(ss.map(function (fs) { return blocFisic(fs, false); }))));
    }
    if (estat.cacheSetmana) pinta(estat.cacheSetmana);
    else if (estatModul("setmana") !== "no") crida("setmana", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }).then(function (r) { if (r.ok) { estat.cacheSetmana = r; if (caixa.isConnected) pinta(r); } });
    return caixa;
  }

  function vistaAvisos(d) {
    var caixa = el("div", { class: "avisos" });
    var llegits = estat.veureCom ? [] : avisosLlegits();
    var nous = [], vells = [];
    (d.avisos || []).forEach(function (a) { (llegits.indexOf(clauAvis(a)) >= 0 ? vells : nous).push(a); });
    function targeta(a, llegit) {
      var obert = false;
      var cos2 = el("div", { class: "av-cos" });
      var c = el("div", { class: "caixa avis av" + (llegit ? " llegit" : ""), role: "button", tabindex: "0", "aria-expanded": "false" }, [
        el("div", { class: "av-cap" }, [
          el("div", {}, [a.data ? el("div", { class: "data", text: a.data }) : null, el("div", { class: "tit", text: a.titol })]),
          el("span", { class: "av-fl", "aria-hidden": "true", text: "▾" })]),
        cos2]);
      function obre() {
        obert = !obert; c.setAttribute("aria-expanded", obert ? "true" : "false"); c.classList.toggle("obert", obert);
        cos2.textContent = "";
        if (!obert) return;
        if (a.text) cos2.appendChild(el("div", { class: "txt", text: a.text }));
        cos2.appendChild(el("button", { type: "button", class: "btn3", text: llegit ? "↩️ " + t("avTornar") : "✓ " + t("avEntesos"), onclick: function (ev) {
          ev.stopPropagation(); marcaLlegit(clauAvis(a), !llegit); pinta(); } }));
      }
      c.addEventListener("click", obre);
      c.addEventListener("keydown", function (ev) { if (ev.target === c && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); obre(); } });
      if (!llegit) c.appendChild(el("div", { class: "av-toca gris", text: t("avToca") }));
      return c;
    }
    var veureVells = false;
    function pinta() {
      llegits = estat.veureCom ? [] : avisosLlegits();
      nous = []; vells = [];
      (d.avisos || []).forEach(function (a) { (llegits.indexOf(clauAvis(a)) >= 0 ? vells : nous).push(a); });
      caixa.textContent = "";
      if (!nous.length) caixa.appendChild(el("div", { class: "caixa gris", text: t("noAvisos") }));
      nous.forEach(function (a) { caixa.appendChild(targeta(a, false)); });
      if (vells.length) {
        caixa.appendChild(el("button", { type: "button", class: "btn3 av-vells", text: (veureVells ? "▴ " : "📂 ") + t("avLlegits").replace("{n}", vells.length),
          onclick: function () { veureVells = !veureVells; pinta(); } }));
        if (veureVells) vells.forEach(function (a) { caixa.appendChild(targeta(a, true)); });
      }
    }
    pinta();
    return caixa;
  }

  // ---------- Inici ----------
  function guardaInici(r) {
    estat.inici = { nom: r.nom, alies: r.alies || "", rol: r.rol, moduls: r.moduls || {}, avisos: r.avisos || [], wellness: r.wellness || null, sessions: r.sessions || [], faltes: r.faltes || [], fills: r.fills || [], privacitat: r.privacitat || null, botigaUrl: r.botigaUrl || "", eixUrl: r.eixUrl || "", pushActiu: !!r.pushActiu, anivAvui: r.anivAvui || [], eixPend: r.eixPend || [], baixesPend: r.baixesPend || 0, baixaUrl: r.baixaUrl || "", jocUrl: r.jocUrl || "", monitorApp: !!r.monitorApp, perfilExtra: r.perfilExtra || "", modeExtra: !!r.modeExtra, anivStaff: r.anivStaff || null, mmClub: r.mmClub || null };
    escriu("inici", JSON.stringify(estat.inici));
    estat.iniciA = Date.now();
    estat.inici.convs = r.convs || [];   // les convocatòries no es desen al mòbil
  }

  function carregaInici() {
    if (!estat.token) { pantallaAlta(); return; }
    if (estat.veureCom) {
      pinta(el("div", { class: "carrega", text: t("carregant") }));
      crida("inici", { token: estat.token, veureCom: estat.veureCom.id }).then(function (r) {
        if (r.ok) { estat.dadesVC = { nom: r.nom, alies: r.alies || "", rol: r.rol, moduls: r.moduls || {}, avisos: r.avisos || [], convs: r.convs || [], botigaUrl: r.botigaUrl || "", eixUrl: r.eixUrl || "", anivAvui: r.anivAvui || [], mmClub: r.mmClub || null, monitorApp: !!r.monitorApp, anivStaff: r.anivStaff || null }; pantallaApp(); }
        else { estat.veureCom = null; estat.dadesVC = null; carregaInici(); }
      });
      return;
    }
    if (estat.inici) pantallaApp(); else pinta(el("div", { class: "carrega", text: t("carregant") }));
    crida("inici", { token: estat.token }).then(function (r) {
      if (r.ok) {
        estat.offline = false;
        if (estat.modeMaster && !r.modeExtra) { estat.modeMaster = false; try { localStorage.removeItem("cnnMode"); } catch (e) {} }
        guardaInici(r);
        apuntaCompte(r);
        if (r.privacitat && r.privacitat.obligatoria && !r.privacitat.acceptada) { pantallaPrivacitat(true); return; }
        pantallaApp();
        refrescaPush();
        iniciaPing();
      } else if (r.error === "xarxa" && estat.inici) {
        estat.offline = true; pantallaApp();
      } else if (r.error === "xarxa") {
        pinta(el("div", { class: "pant" }, [el("div", { class: "mig" }, [
          el("p", { text: terr("xarxa") }),
          el("button", { type: "button", class: "btn", text: t("continuar"), onclick: carregaInici })
        ])]));
      } else {
        oblida(); pantallaEntrar();
      }
    });
  }

  function dades() { return estat.veureCom ? estat.dadesVC : estat.inici; }

  // v71 · 🟢 Connectats: avís lleuger al servidor mentre l'app és oberta i visible (cada 2,5 min)
  var CON_ROLS = ["NEDADOR", "MASTER", "TECNIC", "ADMIN"];
  function potPing() { var d = estat.inici; return !!(estat.token && d && !estat.veureCom && CON_ROLS.indexOf(d.rol) >= 0); }
  function ping() {
    if (!potPing() || document.visibilityState !== "visible") return;
    estat.ultPing = Date.now();
    crida("connectatPing", { token: estat.token });
  }
  function iniciaPing() {
    if (estat.pingTimer) { if (Date.now() - (estat.ultPing || 0) > 60000) ping(); return; }
    ping();
    estat.pingTimer = setInterval(ping, 150000);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && Date.now() - (estat.ultPing || 0) > 60000) ping(); });
  }
  function liniaConnectats() {
    var caixa = el("div", { class: "con" });
    if (estat.veureCom) return caixa;
    function carrega() {
      crida("connectats", { token: estat.token, sala: salaEq() }).then(function (r) {
        if (!r || !r.ok) return;
        caixa.textContent = "";
        var noms = (r.llista || []).map(function (x) { return x.nom; });
        if (!noms.length) caixa.appendChild(el("div", { class: "gris", text: t("conNingu") }));
        else {
          var vis = noms.slice(0, 15).join(", ") + (noms.length > 15 ? " " + t("conMes").replace("{n}", noms.length - 15) : "");
          caixa.appendChild(el("div", {}, [el("b", { text: t("conTit") + ": " }), el("span", { text: vis })]));
        }
        if (r.visible === false) caixa.appendChild(el("div", { class: "gris", text: t("conAmagat") }));
      });
    }
    carrega();
    if (estat.conTimer) clearInterval(estat.conTimer);
    estat.conTimer = setInterval(function () {
      if (!document.body.contains(caixa)) { clearInterval(estat.conTimer); estat.conTimer = null; return; }
      if (document.visibilityState === "visible") carrega();
    }, 90000);
    return caixa;
  }
  function blocConnectat() {
    var d = estat.inici || {};
    if (estat.veureCom || CON_ROLS.indexOf(d.rol) < 0) return null;
    var chk = el("input", { type: "checkbox", id: "conv", disabled: true });
    var msg = el("div", { class: "gris" });
    crida("connectatVisible", { token: estat.token }).then(function (r) { if (r && r.ok) { chk.checked = !!r.visible; chk.disabled = false; } });
    chk.addEventListener("change", function () {
      var vol = chk.checked; chk.disabled = true; msg.textContent = "";
      crida("connectatVisible", { token: estat.token, visible: vol ? "si" : "no" }).then(function (r) {
        chk.disabled = false;
        if (r && r.ok) { chk.checked = !!r.visible; msg.textContent = t("desat"); if (r.visible) ping(); }
        else { chk.checked = !vol; msg.textContent = terr((r && r.error) || "xarxa"); }
      });
    });
    return el("div", { class: "caixa con-op" }, [el("label", { class: "check", for: "conv" }, [chk, t("conOpcio")]), el("div", { class: "gris", text: t("conOpcioTxt") }), msg]);
  }
  function estatModul(clau) { var m = (dades() && dades().moduls) || {}; return m[clau] || "aviat"; }
  // Equip: els pares només hi entren pel Joc (MÒDULS › joc)
  // Sala d'Equip (v59): G = nedadors grans · M = màsters. L'equip tècnic tria; els altres, la seva.
  function salaEq() { var d = dades() || {}; if (d.rol === "MASTER") return "M"; if (d.rol === "ADMIN" || d.rol === "TECNIC") return estat.sala === "M" ? "M" : "G"; return "G"; }
  function modEquip() { var d = dades(); return d && (d.rol === "PARE" || d.rol === "MONITOR") ? estatModul("joc") : estatModul("equip"); }
  function estatBarra(clau) { return clau === "equip" ? modEquip() : estatModul(clau); }

  var BARRA = [
    { clau: "avui", ic: "🏠" }, { clau: "setmana", ic: "📅" }, { clau: "calendari", ic: "🗓️" },
    { clau: "temps", ic: "⏱️" }, { clau: "equip", ic: "👥" }
  ];

  function pantallaApp() {
    if (estat.pestanya === "fotos") { estat.pestanya = "equip"; estat.eqTab = "fotos"; }   // v108: les fotos són dins d'Equip
    var d = dades() || { nom: "", moduls: {}, avisos: [] };
    var pes = estat.pestanya;
    var cap = el("div", { class: "cap" }, [
      el("div", {}, [
        el("div", { class: "nom", text: t("hola") + ", " + (d.alies || String(d.nom || "").split(" ")[0]) + (estat.modeMaster ? " · 🏊 " + t("modeEt") : "") }),
        el("h1", { text: t(pes) })
      ]),
      el("div", { class: "cap-bt" }, [
        altresComptes().length && !estat.veureCom ? el("button", { type: "button", class: "mode-pill", "aria-label": t("cmCanvia").replace("{n}", altresComptes()[0].nom), text: "⇄ " + altresComptes()[0].nom, onclick: function () { canviaCompte(altresComptes()[0]); } }) : null,
        (d.perfilExtra === "MASTER" || estat.modeMaster) && !estat.veureCom ? el("button", { type: "button", class: "mode-pill" + (estat.modeMaster ? " on" : ""), "aria-label": estat.modeMaster ? t("modePare") : t("modeMaster"), title: estat.modeMaster ? t("modePare") : t("modeMaster"), text: estat.modeMaster ? "↩ " + t("modeBtFam") : "🏊 " + t("modeBtMas"), onclick: canviaMode }) : null,
        d.monitorApp && !estat.veureCom ? el("button", { type: "button", class: "ham mon", "aria-label": t("monApp"), title: t("monApp"), onclick: obreMonitors },
          [el("img", { src: "monitors-ico.png", alt: "" })]) : null,
        !estat.veureCom ? el("button", { type: "button", class: "ham mon", id: "bt-visor", "aria-label": t("visorMenu"), title: t("visorMenu"), onclick: function () { obreDirecte(); } },
          [el("img", { src: "comp-ico.png", alt: "" })]) : null,   // v115: logo de l'app de resultats
        bracPill(),   // v129 · saldo de braçades
        el("button", { type: "button", class: "ham", "aria-label": t("menu"), text: "☰", onclick: obreMenu })])
    ]);
    var cos = el("div", { class: "cos" });

    if (pes === "avui") {
      if (!estat.veureCom) cos.appendChild(el("div", { id: "directe" }));   // v114: «EN DIRECTE» quan hi ha competició
      if (d.rol === "MONITOR" && d.monitorApp) cos.appendChild(el("button", { type: "button", class: "mon-gran", onclick: estat.veureCom ? function () {} : obreMonitors },
        [el("img", { src: "monitors-ico.png", alt: "" }), el("span", {}, [el("b", { text: t("monGran") }), el("small", { text: t("monGranTxt") })])]));
      var tp = targetaPush(); if (tp) cos.appendChild(tp);
      if (!estat.veureCom && estat.inici && (estat.inici.eixPend || []).length && d.eixUrl) {
        var ep = estat.inici.eixPend;
        var esPare = d.rol === "PARE";
        var cxE = el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "🏊 " + t("eixPendTit") }),
          el("div", { text: esPare ? t("eixPendPare").replace("{n}", ep.map(function (x) { return x.nom; }).join(", ")) : t("eixPendNed") }),
          el("a", { href: d.eixUrl, target: "_blank", rel: "noopener noreferrer", class: "btn", text: t("eixObrir") })]);
        ep.forEach(function (x) {
          cxE.appendChild(el("button", { type: "button", class: "btn2", text: "✅ " + (esPare && ep.length > 1 ? t("eixFetDe").replace("{n}", x.nom) : t("eixFet")), onclick: function (ev) {
            var b = ev.currentTarget; b.disabled = true;
            crida("eixFet", { token: estat.token, id: x.id }).then(function (r) {
              if (r.ok) { estat.inici.eixPend = estat.inici.eixPend.filter(function (y) { return y.id !== x.id; }); pantallaApp(); } else { b.disabled = false; }
            });
          } }));
        });
        cos.appendChild(cxE);
      }
      if (!estat.veureCom && estat.inici && estat.inici.baixesPend > 0) cos.appendChild(el("div", { class: "caixa avis" }, [
        el("div", { class: "tit", text: "⏳ " + t("bxAvuiTit") }), el("div", { text: t("bxAvuiTxt") }),
        el("button", { type: "button", class: "btn", text: t("bxAvuiBt"), onclick: pantallaBaixa })]));
      if (d.anivAvui && d.anivAvui.length) cos.appendChild(el("div", { class: "caixa avis aniv" }, [
        el("div", { class: "tit", text: "🎂 " + t("anivAvuiTit") }),
        el("div", { text: t("anivAvuiTxt").replace("{n}", d.anivAvui.join(", ")) }),
        estatModul("equip") === "no" ? null : el("button", { type: "button", class: "btn2", text: "💬 " + t("anivFelicita"), onclick: function () { estat.pestanya = "equip"; estat.eqTab = "xat"; pantallaApp(); } })]));
      if (veuLlancJoc()) cos.appendChild(targetaJocDemo(true));
      llancVisor();
      if (veuAvisTelegram()) cos.appendChild(targetaTelegram());                                       // v122
      var tas = targetaAnivStaff(); if (tas) cos.appendChild(tas);
      var tmc = targetaMillorsClub(); if (tmc) cos.appendChild(tmc);
      if (estatModul("wellness") === "on" && d.rol !== "PARE" && !(d.wellness && d.wellness.no) && !avuiNet()) {
        var w = d.wellness || { prova: true };
        var enllac = el("a", { href: FORM_WELLNESS, target: "_blank", rel: "noopener noreferrer", class: "wform", text: t("wellForm") });
        var fills = [el("h2", { text: t("wellTit") + (w.diaTxt ? " · " + t("wellSessio") + " " + w.diaTxt : "") })];
        if (w.fet) fills.push(el("div", { class: "ok gran", text: t("wellFet") }));
        else if (w.sensePerfil) fills.push(el("span", { class: "gris", text: t("wellSensePerfil") }),
          el("a", { href: FORM_WELLNESS, target: "_blank", rel: "noopener noreferrer", class: "btn", text: t("wellBtn") }));
        else if (!w.prova && d.privacitat && d.privacitat.obligatoria && d.rol === "NEDADOR" && !d.privacitat.wellness)
          fills.push(el("span", { class: "gris", text: t("cwCal") }), el("button", { type: "button", class: "btn", text: t("cwDonar"), onclick: function () { pantallaPrivacitat(false); } }));
        else fills.push(el("button", { type: "button", class: "btn", text: w.prova ? t("wellProva") : t("wellFer"), onclick: obreWellness }), w.prova ? null : enllac);
        if (veuWmeu(d)) fills.push(el("button", { type: "button", class: "btn3", text: "📈 " + t("wmTit"), onclick: function () { estat.pestanya = "wmeu"; apunta("wmeu"); pantallaApp(); } }));
        cos.appendChild(el("div", { class: "caixa" }, fills));
      }
      if (d.rol === "MASTER" && estatModul("wmaster") === "on") cos.appendChild(targetaMasterAvui());
      if (d.rol === "MASTER" && estatModul("quedades") === "on") cos.appendChild(targetaQuedadaAvui());
      if (d.sessions && d.sessions.length) {
        cos.appendChild(el("div", { class: "caixa" }, [el("h2", { text: t("entrenoTit") })].concat(d.sessions.map(function (s) { return botoSessio(s, false); }))));
      }
      if (estatModul("setmana") !== "no" && (estatModul("fisic") === "on" || d.rol === "ADMIN" || d.rol === "TECNIC")) cos.appendChild(targetaFisicAvui());
      (d.convs || []).forEach(function (c) { cos.appendChild(targetaConv(c)); });
      var potAvisar = potAvisarD(d);
      if (potAvisar || (d.faltes && d.faltes.length)) {
        var tecnic = d.rol === "ADMIN" || d.rol === "TECNIC";
        var fl = [el("h2", { text: tecnic ? t("faltesTit") : t("avisarTit") })];
        (d.faltes || []).forEach(function (f) {
          fl.push(el("div", { class: "falta" }, [
            el("div", {}, [el("strong", { text: (tecnic || (d.fills || []).length > 1 ? f.nom + " · " : "") + f.tipus + (f.sessio ? " (" + t(f.sessio === "fisic" ? "sesNomesF" : "sesNomesA") + ")" : "") + " · " + dCurt(f.data) }),
              el("div", { class: "gris", text: f.motiu + (f.perPares ? " (" + t("perPares") + ")" : "") })]),
            tecnic ? null : el("button", { type: "button", class: "btn2 falta-x", text: t("anullar"), onclick: function () {
              if (!window.confirm(t("anullarSeg"))) return;
              crida("anullarFalta", { token: estat.token, k: f.k }).then(function (r) { if (r.ok) carregaInici(); else window.alert(terr(r.error)); });
            } })
          ]));
        });
        if (!tecnic && !(d.faltes || []).length) fl.push(el("span", { class: "gris", text: t("avisarTxt") }));
        if (potAvisar) fl.push(el("button", { type: "button", class: "btn3", text: "📢 " + t("avisarBtn"), onclick: pantallaAvisar }));
        if (!tecnic && estatModul("assistencia") === "on") fl.push(el("button", { type: "button", class: "btn3", text: t("asVeure"), onclick: function () { estat.pestanya = "assistencia"; apunta("assistencia"); pantallaApp(); } }));
        cos.appendChild(el("div", { class: "caixa" }, fl));
      }
      var tFotos = targetaFotosNoves(d); if (tFotos) cos.appendChild(tFotos);   // v108
      cos.appendChild(vistaAvisos(d));
      cos.appendChild(barraXarxes());                                                                    // v122b
    } else if (pes === "setmana" && (estatModul("setmana") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("setmana") !== "no"))) {
      if (estatModul("setmana") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaSetmana());
    } else if (pes === "calendari" && (estatModul("calendari") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("calendari") !== "no"))) {
      if (estatModul("calendari") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaCalendari());
    } else if (pes === "polar" && veuPolar(d)) {
      if (estatModul("polar") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaPolar());
    } else if (pes === "wmeu" && veuWmeu(d)) {
      if (estatModul("wmeu") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaWellnessMeu());
    } else if (pes === "botiga" && (estatModul("botiga") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("botiga") !== "no"))) {
      if (estatModul("botiga") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(el("div", { class: "caixa botiga" }, [
        el("div", { class: "botiga-ic", "aria-hidden": "true", text: "🛍️" }),
        el("h2", { text: t("botigaTit") }),
        el("p", { class: "gris", text: t("botigaTxt") }),
        d.botigaUrl ? el("a", { href: d.botigaUrl, target: "_blank", rel: "noopener noreferrer", class: "btn", text: t("botigaObrir") })
          : el("div", { class: "gris", text: t("botigaSense") })
      ]));
    } else if (pes === "temps" && (estatModul("temps") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("temps") !== "no"))) {
      if (estatModul("temps") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(el("button", { type: "button", class: "btn rc-bt", text: t("rcBt"), onclick: pantallaRecords }));
      cos.appendChild(vistaTemps());
    } else if (pes === "equip" && (modEquip() === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && modEquip() !== "no"))) {
      if (modEquip() !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaEquipTot());
    } else if (pes === "quotes" && (estatModul("quotes") === "on" || (d.rol === "ADMIN" && estatModul("quotes") !== "no"))) {
      if (estatModul("quotes") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaQuotes());
    } else if (pes === "quedades" && (estatModul("quedades") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("quedades") !== "no"))) {
      if (estatModul("quedades") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaQuedades());
    } else if (pes === "wmaster" && (estatModul("wmaster") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("wmaster") !== "no"))) {
      if (estatModul("wmaster") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaWMaster());
    } else if (pes === "reunions" && (estatModul("reunions") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("reunions") !== "no"))) {
      if (estatModul("reunions") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaReunions());
    } else if (pes === "assistencia" && (estatModul("assistencia") === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && estatModul("assistencia") !== "no"))) {
      if (estatModul("assistencia") !== "on") cos.appendChild(el("div", { class: "caixa gris", text: t("ocultModul") }));
      cos.appendChild(vistaAssistencia());
    } else {
      cos.appendChild(proximament());
    }

    var barra = el("nav", { class: "barra", "aria-label": "Navegació" }, [el("div", { class: "in" },
      BARRA.filter(function (b) { return b.clau === "avui" || estatBarra(b.clau) !== "no"; }).map(function (b) {
        var e = b.clau === "avui" ? "on" : estatBarra(b.clau);
        return el("button", { type: "button", "data-k": b.clau, class: (pes === b.clau ? "on" : "") + (e === "aviat" ? " aviat" : ""), "aria-current": pes === b.clau ? "page" : null,
          onclick: function () { estat.pestanya = b.clau; apunta(b.clau); pantallaApp(); } },
          [el("span", { class: "ic", "aria-hidden": "true", text: b.ic }), el("span", { text: t(b.clau) })]);
      }))]);

    var banda = estat.veureCom ? el("div", { class: "vc" }, [
      el("span", { text: "👁️ " + t("veientCom") + ": " + estat.veureCom.nom }),
      el("button", { type: "button", text: t("sortirVC"), onclick: surtVeureCom })
    ]) : null;
    var cont = el("div", { class: "envolt" + (estat.veureCom ? " ambvc" : "") }, [banda, estat.offline ? el("div", { class: "offline", text: t("sense") }) : null, cap, cos, barra]);
    pinta(cont);
    pintaDirecte(); carregaDirecte();   // v114
    bracCarrega();   // v129
    if (pes === "avui" && !estat.veureCom) setTimeout(function () { tour(false); }, 400);   // v103: tutorial la primera vegada
  }

  function textSobre(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length !== 6) return "#111";
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#111" : "#fff";
  }

  function vistaSetmana() {
    var cont = el("div", { class: "setm" });
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (!r.setmanes.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("setTancada") })); return; }
      r.setmanes.forEach(function (s, idx) {
        if (idx > 0) cont.appendChild(el("h2", { class: "setm-sub", text: t("setmanaVinent") }));
        cont.appendChild(el("div", { class: "setm-cap" }, [
          el("div", { class: "setm-tit", text: s.titol }),
          s.oberta === false ? el("div", { class: "wprova", text: t("noObertaAdmin") }) : null,
          s.obs ? el("div", { class: "setm-obs", text: s.obs }) : null,
          s.fisic && s.fisic.fase ? el("div", { class: "setm-obs fis-fase", text: "💪 " + t("fisFase") + ": " + s.fisic.fase }) : null,
          el("div", { class: "setm-xifres" }, [
            el("div", {}, [el("strong", { text: s.aigua || "–" }), el("span", { text: t("aiguaK") })]),
            el("div", {}, [el("strong", { text: s.sec || "–" }), el("span", { text: t("secK") })]),
            el("div", {}, [el("strong", { text: s.km || "–" }), el("span", { text: t("kmK") })])
          ])
        ]));
        s.dies.forEach(function (dd) {
          var esAvui = dd.data === r.avui;
          var linies = [];
          function franja(nom, f) {
            if (!f) return;
            var xip = el("span", { class: "setm-xip", text: f.t });
            if (f.c) { xip.style.background = f.c; xip.style.color = textSobre(f.c); }
            linies.push(el("div", { class: "setm-lin" }, [el("span", { class: "setm-fr", text: nom }), xip]));
          }
          franja(t("mati"), dd.am); franja(t("tarda"), dd.pm);
          if (dd.sec) linies.push(el("div", { class: "setm-lin" }, [el("span", { class: "setm-fr", text: t("sec") }), el("span", { class: "setm-xip sec", text: dd.sec.t })]));
          ((s.fisic && s.fisic.sessions) || []).filter(function (fs) { return fs.data === dd.data; }).forEach(function (fs) { linies.push(blocFisic(fs, false)); });
          if (!linies.length) linies.push(el("div", { class: "gris", text: dd.festiu ? t("festiu") : t("descans") }));
          (r.sessions || []).filter(function (x) { return x.data === dd.data; }).forEach(function (x) { linies.push(botoSessio(x, true)); });
          var dm = dd.data ? dd.data.slice(8, 10) + "/" + dd.data.slice(5, 7) : "";
          cont.appendChild(el("div", { class: "setm-dia" + (esAvui ? " avui" : "") + (dd.festiu ? " festiu" : "") }, [
            el("div", { class: "setm-dcap" }, [el("strong", { text: (dd.data ? nomDia(dd.data) : dd.d) + " " + dm }), esAvui ? el("span", { class: "setm-tag", text: t("avuiTag") }) : null]),
            el("div", { class: "setm-lins" }, linies)
          ]));
        });
      });
    }
    if (estat.cacheSetmana) dibuixa(estat.cacheSetmana); else cont.appendChild(el("div", { class: "carrega", text: t("carregant") }));
    cridaRapida("setmana", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }, function (r) {
      if (r.ok) estat.cacheSetmana = r;
      if (estat.pestanya === "setmana" && cont.isConnected) dibuixa(r.ok || !estat.cacheSetmana ? r : estat.cacheSetmana);
    });
    return cont;
  }

  function botoSessio(s, curt) {
    var avui = new Date(); var ka = avui.getFullYear() + "-" + ("0" + (avui.getMonth() + 1)).slice(-2) + "-" + ("0" + avui.getDate()).slice(-2);
    var quan = s.data === ka ? t("avuiMin") : nomDia(s.data) + " " + s.data.slice(8, 10) + "/" + s.data.slice(5, 7);
    var b = el("button", { type: "button", class: curt ? "btn3 sbtn curt" : "btn3 sbtn" }, [
      el("span", { class: "sbtn-ic", "aria-hidden": "true", text: "📄" }),
      el("span", { class: "sbtn-t" }, [el("strong", { text: curt ? t("sessioPdf") : quan + (s.hora ? " · " + s.hora : "") }),
        el("span", { class: "gris", text: curt ? (s.hora || "") : t("sessioN") + " " + s.num + (s.titol ? " · " + s.titol : "") })])
    ]);
    b.addEventListener("click", function () { descarregaSessio(s, b); });
    return b;
  }

  function descarregaSessio(s, b) {
    b.disabled = true;
    var orig = b.firstChild.textContent; b.firstChild.textContent = "⏳";
    crida("sessioPdf", { token: estat.token, k: s.k }).then(function (r) {
      b.disabled = false; b.firstChild.textContent = orig;
      if (!r.ok) { window.alert(r.error === "permis" ? t("sessioCanviada") : terr(r.error)); if (r.error === "permis") carregaInici(); return; }
      var bin = atob(r.b64), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([arr], { type: "application/pdf" }));
      var a = el("a", { href: url, download: r.nom || "sessio.pdf" });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    });
  }

  var MESOS = { ca: ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"],
                es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"] };
  var DSEM = { ca: ["dg", "dl", "dt", "dc", "dj", "dv", "ds"], es: ["do", "lu", "ma", "mi", "ju", "vi", "sá"] };
  function dObj(k) { return new Date(k + "T12:00:00"); }
  var DSEM_LL = { ca: ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"], es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] };
  function datesConv(c) { return c.fi && c.fi !== c.data ? dataLlarga(c.data) + " – " + dataLlarga(c.fi) : dataLlarga(c.data); }
  function nomDia(k) { var n = DSEM_LL[estat.idioma][dObj(k).getDay()]; return n.charAt(0).toUpperCase() + n.slice(1); }
  function dCurt(k) { return nomDia(k) + " " + dObj(k).getDate(); }
  function diesFins(k, avui) { return Math.round((dObj(k) - dObj(avui)) / 864e5); }

  function vistaCalendari() {
    var cont = el("div", { class: "cal" });
    var zoom = estat.calZoom || "mes", veurePassades = false;
    var avuiK = (function () { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); })();
    var mesVist = estat.calMes || avuiK.slice(0, 7), diaVist = estat.calDia || avuiK;
    function k(y, m, d) { return y + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2); }
    function delDia(r, dk) {
      return { comps: r.evs.filter(function (e) { return e.inici <= dk && e.fi >= dk; }), fest: r.festius.filter(function (f) { return f.data === dk; }) };
    }
    function xipCat(e) {
      var xip = el("span", { class: "cal-cat", text: e.cat || "" });
      if (e.color && e.color !== "#ffffff") { xip.style.background = e.color; xip.style.color = textSobre(e.color); }
      return xip;
    }
    function selector(r) {
      var b = el("div", { class: "cal-zoom", role: "tablist" });
      [["temp", t("calTemp")], ["mes", t("calMes")], ["dia", t("calDia")]].forEach(function (z) {
        b.appendChild(el("button", { type: "button", class: zoom === z[0] ? "on" : "", role: "tab", "aria-selected": zoom === z[0] ? "true" : "false", text: z[1],
          onclick: function () { zoom = estat.calZoom = z[0]; dibuixa(r); } }));
      });
      return b;
    }
    function targeta(e, r, ambFalten) {
      var falten = diesFins(e.inici, r.avui);
      var quan = dCurt(e.inici) + (e.fi !== e.inici ? " – " + dCurt(e.fi) : "");
      var cv = convDe(e);
      return el("div", { class: "cal-ev" + (e.inici <= r.avui && e.fi >= r.avui ? " ara" : "") + (e.fi < r.avui ? " passada" : "") + (cv ? " amb-conv" : ""),
        onclick: cv ? function () { pantallaConv(cv.k); } : null }, [
        el("div", { class: "cal-ev-cap" }, [el("strong", { text: quan }), e.cat ? xipCat(e) : null]),
        el("div", { class: "cal-nom", text: e.nom }),
        ambFalten && e.fi >= r.avui ? el("div", { class: "gris cal-falten", text: falten <= 0 ? t("calAra") : (falten === 1 ? t("calDema") : t("calFalten").replace("{n}", falten)) }) : null,
        cv ? el("div", { class: "conv-enll", text: "📣 " + t("convVeure") + " ›" }) : null
      ]);
    }

    function vistaTemp(r) {
      if (!estat.calLlista) return vistaAny(r);
      cont.appendChild(el("button", { type: "button", class: "btn2 cal-tog", text: "🗓️ " + t("calVeureGraella"), onclick: function () { estat.calLlista = false; dibuixa(r); } }));
      var items = r.evs.map(function (e) { return { tipus: "c", inici: e.inici, fi: e.fi, e: e }; })
        .concat(r.festius.map(function (f) { return { tipus: "f", inici: f.data, fi: f.data, e: f }; }))
        .filter(function (x) { return veurePassades ? x.fi < r.avui : x.fi >= r.avui; })
        .sort(function (a, b) { return veurePassades ? b.inici.localeCompare(a.inici) : a.inici.localeCompare(b.inici); });
      cont.appendChild(el("button", { type: "button", class: "btn2 cal-tog", text: veurePassades ? t("calProperes") : t("calPassades"),
        onclick: function () { veurePassades = !veurePassades; dibuixa(r); } }));
      if (!items.length) cont.appendChild(el("div", { class: "caixa gris", text: t("calBuit") }));
      var mesAnt = "";
      items.forEach(function (x) {
        var mes = x.inici.slice(0, 7);
        if (mes !== mesAnt) { mesAnt = mes; cont.appendChild(el("h2", { class: "cal-mes", text: MESOS[estat.idioma][Number(mes.slice(5, 7)) - 1] + " " + mes.slice(0, 4) })); }
        if (x.tipus === "f") {
          cont.appendChild(el("div", { class: "cal-f" }, [el("span", { class: "cal-d", text: dCurt(x.inici) }), el("span", { text: "🔴 " + x.e.nom })]));
          return;
        }
        cont.appendChild(targeta(x.e, r, !veurePassades));
      });
    }

    function vistaAny(r) {
      var tots = r.evs.map(function (e) { return e.inici; }).concat(r.festius.map(function (f) { return f.data; })).sort();
      var ini = tots.length ? tots[0].slice(0, 7) : avuiK.slice(0, 7), fi = tots.length ? r.evs.map(function (e) { return e.fi; }).concat(tots).sort().pop().slice(0, 7) : ini;
      cont.appendChild(el("button", { type: "button", class: "btn2 cal-tog", text: "☰ " + t("calVeureLlista"), onclick: function () { estat.calLlista = true; dibuixa(r); } }));
      // Llegenda de categories que surten
      var cats = {};
      r.evs.forEach(function (e) { if (e.cat && !cats[e.cat]) cats[e.cat] = e.color || "#F1C332"; });
      var lleg = el("div", { class: "any-lleg" });
      Object.keys(cats).forEach(function (c) { var p = el("span", { class: "any-lc" }); p.style.background = cats[c] && cats[c] !== "#ffffff" ? cats[c] : "#F1C332"; lleg.appendChild(el("span", { class: "any-li" }, [p, c])); });
      lleg.appendChild(el("span", { class: "any-li" }, [el("span", { class: "any-lc fest" }), t("festiu")]));
      cont.appendChild(lleg);
      var graella = el("div", { class: "any" });
      var y = Number(ini.slice(0, 4)), m = Number(ini.slice(5, 7)), guard = 0;
      while ((y + "-" + ("0" + m).slice(-2)) <= fi && guard++ < 14) {
        (function (y, m) {
        var mk = y + "-" + ("0" + m).slice(-2);
        var cap = el("button", { type: "button", class: "any-mcap", text: MESOS[estat.idioma][m - 1].slice(0, 3) + " " + String(y).slice(2),
          onclick: function () { mesVist = estat.calMes = mk; zoom = estat.calZoom = "mes"; dibuixa(r); } });
        var g = el("div", { class: "any-g" });
        var off = (new Date(y, m - 1, 1).getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
        for (var i = 0; i < off; i++) g.appendChild(el("span", { class: "any-b" }));
        for (var d = 1; d <= nd; d++) (function (d) {
          var dk = k(y, m, d), info = delDia(r, dk);
          var c = el("button", { type: "button", class: "any-d" + (info.fest.length ? " fest" : "") + (info.comps.length ? " comp" : "") + (dk === avuiK ? " avui" : "") + (dk < avuiK ? " pass" : ""),
            "aria-label": dk + (info.comps.length ? " · " + info.comps[0].nom : ""), text: info.comps.length || info.fest.length || dk === avuiK ? String(d) : "",
            onclick: function () { diaVist = estat.calDia = dk; zoom = estat.calZoom = "dia"; dibuixa(r); } });
          if (info.comps.length) { var col = info.comps[0].color && info.comps[0].color !== "#ffffff" ? info.comps[0].color : "#F1C332"; c.style.background = col; c.style.color = textSobre(col); }
          g.appendChild(c);
        })(d);
        graella.appendChild(el("div", { class: "any-m" + (mk === avuiK.slice(0, 7) ? " ara" : "") }, [cap, g]));
        })(y, m);
        m++; if (m > 12) { m = 1; y++; }
      }
      cont.appendChild(graella);
      // Pròxima competició
      var prox = r.evs.filter(function (e) { return e.fi >= r.avui; }).sort(function (a, b) { return a.inici.localeCompare(b.inici); })[0];
      if (prox) { cont.appendChild(el("h2", { class: "cal-mes", text: t("calProxima") })); cont.appendChild(targeta(prox, r, true)); }
    }

    function vistaMes(r) {
      var y = Number(mesVist.slice(0, 4)), m = Number(mesVist.slice(5, 7));
      function mou(d) { var nm = m + d, ny = y; if (nm < 1) { nm = 12; ny--; } if (nm > 12) { nm = 1; ny++; } mesVist = estat.calMes = ny + "-" + ("0" + nm).slice(-2); dibuixa(r); }
      cont.appendChild(el("div", { class: "cal-nav" }, [
        el("button", { type: "button", class: "cal-fl", "aria-label": "‹", text: "‹", onclick: function () { mou(-1); } }),
        el("strong", { text: MESOS[estat.idioma][m - 1] + " " + y }),
        el("button", { type: "button", class: "cal-fl", "aria-label": "›", text: "›", onclick: function () { mou(1); } })
      ]));
      var graella = el("div", { class: "cal-graella" });
      var noms = estat.idioma === "es" ? ["L", "M", "X", "J", "V", "S", "D"] : ["DL", "DT", "DC", "DJ", "DV", "DS", "DG"];
      noms.forEach(function (n) { graella.appendChild(el("div", { class: "cal-gcap", text: n })); });
      var primer = new Date(y, m - 1, 1), offset = (primer.getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
      for (var i = 0; i < offset; i++) graella.appendChild(el("div", { class: "cal-gbuit" }));
      var delMes = [];
      for (var d = 1; d <= nd; d++) (function (d) {
        var dk = k(y, m, d), info = delDia(r, dk);
        var cel = el("button", { type: "button", class: "cal-gdia" + (dk === avuiK ? " avui" : "") + (info.fest.length ? " fest" : "") + (info.comps.length ? " comp" : "") + (dk === diaVist ? " sel" : ""),
          "aria-label": dk, onclick: function () { diaVist = estat.calDia = dk; zoom = estat.calZoom = "dia"; dibuixa(r); } },
          [el("span", { text: String(d) })]);
        if (info.comps.length) {
          var c0 = info.comps[0];
          var punt = el("span", { class: "cal-punt" });
          punt.style.background = c0.color && c0.color !== "#ffffff" ? c0.color : "#F1C332";
          cel.appendChild(punt);
          info.comps.forEach(function (c) { if (delMes.indexOf(c) < 0) delMes.push(c); });
        }
        graella.appendChild(cel);
      })(d);
      cont.appendChild(graella);
      cont.appendChild(el("div", { class: "cal-llegenda gris" }, [el("span", { class: "cal-punt" }), " " + t("calLlegComp") + "   ", el("span", { class: "cal-quad" }), " " + t("calLlegFest")]));
      if (delMes.length) delMes.forEach(function (e) { cont.appendChild(targeta(e, r, true)); });
      else cont.appendChild(el("div", { class: "caixa gris", text: t("calMesBuit") }));
    }

    function vistaDia(r) {
      var x = dObj(diaVist);
      function mou(dd) { var n = new Date(x.getTime() + dd * 864e5); diaVist = estat.calDia = k(n.getFullYear(), n.getMonth() + 1, n.getDate()); mesVist = estat.calMes = diaVist.slice(0, 7); dibuixa(r); }
      cont.appendChild(el("div", { class: "cal-nav" }, [
        el("button", { type: "button", class: "cal-fl", "aria-label": "‹", text: "‹", onclick: function () { mou(-1); } }),
        el("strong", { text: dCurt(diaVist) + " " + MESOS[estat.idioma][x.getMonth()] + (diaVist === avuiK ? " · " + t("avuiMin") : "") }),
        el("button", { type: "button", class: "cal-fl", "aria-label": "›", text: "›", onclick: function () { mou(1); } })
      ]));
      var info = delDia(r, diaVist), res = false;
      info.fest.forEach(function (f) { res = true; cont.appendChild(el("div", { class: "caixa cal-festiu", text: "🔴 " + t("festiu") + " · " + f.nom })); });
      info.comps.forEach(function (e) { res = true; cont.appendChild(targeta(e, r, true)); });
      // Entreno d'aquell dia, si la setmana està publicada
      var sm = estat.cacheSetmana;
      if (sm && sm.setmanes) sm.setmanes.forEach(function (s) {
        s.dies.forEach(function (dd) {
          if (dd.data !== diaVist) return;
          var lin = [];
          [["mati", dd.am], ["tarda", dd.pm]].forEach(function (p) {
            if (!p[1]) return;
            var xip = el("span", { class: "setm-xip", text: p[1].t });
            if (p[1].c) { xip.style.background = p[1].c; xip.style.color = textSobre(p[1].c); }
            lin.push(el("div", { class: "setm-lin" }, [el("span", { class: "setm-fr", text: t(p[0]) }), xip]));
          });
          if (dd.sec) lin.push(el("div", { class: "setm-lin" }, [el("span", { class: "setm-fr", text: t("sec") }), el("span", { class: "setm-xip sec", text: dd.sec.t })]));
          (sm.sessions || []).filter(function (q) { return q.data === diaVist; }).forEach(function (q) { lin.push(botoSessio(q, true)); });
          if (lin.length) { res = true; cont.appendChild(el("div", { class: "setm-dia" }, [el("strong", { text: t("entrenoTit") })].concat(lin))); }
        });
      });
      if (!res) cont.appendChild(el("div", { class: "caixa gris", text: t("calDiaBuit") }));
    }

    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.senseCategoria) cont.appendChild(el("div", { class: "caixa gris", text: t("senseCategoria") }));
      if (r._orig) r = r._orig;   // les vistes tornen a cridar dibuixa amb la còpia filtrada
      var rr = r;
      if (r.fills && r.fills.length > 1) {
        var sel = r.fills.some(function (f) { return f.id === estat.calFill; }) ? estat.calFill : "";
        var noms = {}; r.fills.forEach(function (f) { noms[f.id] = f.nom; });
        cont.appendChild(el("div", { class: "cal-zoom as-sel" }, [{ id: "", nom: t("calTots") }].concat(r.fills).map(function (f) {
          return el("button", { type: "button", class: f.id === sel ? "on" : "", "aria-pressed": f.id === sel ? "true" : "false", text: f.nom, onclick: function () { estat.calFill = f.id; dibuixa(r); } });
        })));
        rr = Object.assign({}, r, { _orig: r, evs: r.evs.filter(function (e) { return !sel || !e.per || e.per.indexOf(sel) >= 0; }).map(function (e) {
          if (sel || !e.per) return e;
          return Object.assign({}, e, { cat: (e.cat ? e.cat + " · " : "") + e.per.map(function (id) { return noms[id] || id; }).join(" + ") });
        }) });
      }
      cont.appendChild(selector(rr));
      if (zoom === "temp") vistaTemp(rr); else if (zoom === "dia") vistaDia(rr); else vistaMes(rr);
    }
    var kCal = estat.veureCom ? null : clauRapida("calendari+", {});                                   // v121
    if (!estat.cacheCal && kCal) estat.cacheCal = llegeixRapida(kCal);
    if (estat.cacheCal) dibuixa(estat.cacheCal); else cont.appendChild(el("div", { class: "carrega", text: t("carregant") }));
    var reuP = estatModul("reunions") === "no" ? Promise.resolve(null) : crida("reunions", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }).catch(function () { return null; });
    Promise.all([crida("calendari", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }), reuP]).then(function (a) {
      var r = a[0], rr2 = a[1];
      if (r.ok && rr2 && rr2.ok && !rr2.demo) (rr2.reunions || []).filter(function (x) { return x.estat === "Confirmada" && x.data; }).forEach(function (x) {
        r.evs.push({ nom: "🤝 " + t("reCalNom").replace("{h}", x.hora) + (rr2.tecnic ? " · " + x.nom : "") + " · " + x.lloc + (x.aten ? " (" + x.aten + ")" : ""), inici: x.data, fi: x.data, cat: t("reCalCat"), color: "#F1C332", per: null });
      });
      if (r.ok && r.evs) r.evs.sort(function (x, y) { return String(x.inici).localeCompare(String(y.inici)); });
      if (r.ok && estat.cacheCal && JSON.stringify(estat.cacheCal) === JSON.stringify(r)) return;   // v121: res de nou
      if (r.ok) { estat.cacheCal = r; if (kCal) desaRapida(kCal, r); }
      if (estat.pestanya === "calendari" && cont.isConnected) dibuixa(r.ok || !estat.cacheCal ? r : estat.cacheCal);
    });
    if (!estat.cacheSetmana && estatModul("setmana") !== "no") crida("setmana", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }).then(function (r) { if (r.ok) estat.cacheSetmana = r; });
    return cont;
  }

  // v118 · qui pot avisar d'una falta (Avui i Assistència)
  function potAvisarD(d) {
    d = d || {};
    return (d.rol === "NEDADOR" || d.rol === "PARE" || d.rol === "MASTER" || d.rol === "ADMIN") && !estat.veureCom &&
      (estatModul("avisar") === "on" || d.rol === "ADMIN") && (d.rol === "ADMIN" || (d.fills || []).some(function (f) { return f.entreno; }));
  }
  function pantallaAvisar() {
    var d = estat.inici || {};
    var fills = (d.fills || []).filter(function (f) { return f.entreno; });
    var s = { id: fills.length ? fills[0].id : "", data: null, tipus: null, sessio: "" };
    var err = el("div", { class: "err", role: "alert" });
    var motiu = el("textarea", { class: "wtx", rows: "3", maxlength: "300", placeholder: t("motiuPh") });
    function avuiMes(n) { var x = new Date(Date.now() + n * 864e5); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
    function pinta2() {
      var fillsB = fills.length > 1 ? el("div", { class: "wq" }, [el("div", { class: "wq-t", text: t("quiFalta") }), el("div", { class: "wb" }, fills.map(function (f) {
        return el("button", { type: "button", class: "wbtn" + (s.id === f.id ? " on" : ""), text: f.nom, onclick: function () { s.id = f.id; pinta2(); } }); }))]) : null;
      var dies = el("div", { class: "dies-av" });
      for (var n = 0; n < 14; n++) (function (k) {
        dies.appendChild(el("button", { type: "button", class: "dia-av" + (s.data === k ? " on" : ""),
          onclick: function () { s.data = k; pinta2(); } }, [el("span", { text: n === 0 ? t("avuiMin") : nomDia(k) }), el("span", { class: "dia-av-n", text: k.slice(8, 10) + "/" + k.slice(5, 7) })]));
      })(avuiMes(n));
      var tipus = el("div", { class: "wb" }, [t("tNoVinc"), t("tTard"), t("tAbans")].map(function (tx, i) {
        var val = ["No vinc", "Arribaré tard", "Marxaré abans"][i];
        return el("button", { type: "button", class: "wbtn" + (s.tipus === val ? " on" : ""), text: tx, onclick: function () { s.tipus = val; pinta2(); } });
      }));
      // v120 · a quina sessió: tot el dia (per defecte), només aigua o només físic
      var sessio = el("div", { class: "wb" }, [["", t("sesTot")], ["aigua", t("sesAigua")], ["fisic", t("sesFisic")]].map(function (o) {
        return el("button", { type: "button", class: "wbtn" + (s.sessio === o[0] ? " on" : ""), text: o[1], onclick: function () { s.sessio = o[0]; pinta2(); } });
      }));
      var bt = el("button", { type: "button", class: "btn", text: t("enviarAvis"), onclick: function () {
        err.textContent = "";
        if (!s.data || !s.tipus || motiu.value.trim().length < 3) { err.textContent = t("avisFalta"); return; }
        bt.disabled = true; bt.textContent = t("carregant");
        crida("avisarFalta", { token: estat.token, idCnn: s.id, data: s.data, tipus: s.tipus, motiu: motiu.value, sessio: s.sessio }).then(function (r) {
          if (r.ok) { window.alert(r.prova ? t("avisProva") : t("avisEnviat")); estat.pestanya = "avui"; carregaInici(); }
          else { err.textContent = terr(r.error); bt.disabled = false; bt.textContent = t("enviarAvis"); }
        });
      } });
      var y = window.scrollY || 0;
      pantallaSimple(t("avisarTit"), [
        fillsB,
        el("div", { class: "wq" }, [el("div", { class: "wq-t", text: t("quinDia") }), dies]),
        el("div", { class: "wq" }, [el("div", { class: "wq-t", text: t("queFas") }), tipus]),
        el("div", { class: "wq" }, [el("div", { class: "wq-t", text: t("quinaSes") }), sessio]),
        el("div", { class: "wq" }, [el("div", { class: "wq-t", text: t("motiu") }), motiu, el("div", { class: "gris", text: t("motiuAjuda") })]),
        err, bt
      ]);
      window.scrollTo(0, y);
    }
    pinta2();
  }

  var PRIV = {
    ca: [
      ["Qui és el responsable", "Club Natació Navàs (NIF G59519678), Pla d'Alzineta s/n, 08670 Navàs. Correu: cnatacio_navas@hotmail.com."],
      ["Quines dades fa servir", "Compte (nom, usuari, rol i nedadors vinculats; la contrasenya va xifrada), activitat esportiva (planificació, sessions, calendari), wellness (inclou dades de salut; el cicle és opcional), avisos de falta i un registre d'ús sense contingut. Mai mostra telèfons, comptes bancaris ni documents privats."],
      ["Qui ho veu", "Cada nedador veu només el seu. Les famílies veuen la informació esportiva dels seus fills, però mai el wellness. L'equip tècnic (Jaime, Eudald, Ilona) veu el necessari per entrenar. No es compara ningú amb ningú."],
      ["Menors", "Fins als 14 anys, el compte l'activa i l'autoritza el pare, mare o tutor. De 14 a 17, el nedador. Les famílies poden demanar en qualsevol moment que es desactivi el compte d'un menor."],
      ["On es guarda", "En fulls privats del compte de Google del club. La pàgina de l'app (GitHub) no conté dades personals. Accés amb codi personal i contrasenya; bloqueig després de 5 intents."],
      ["Quant de temps", "Compte: mentre estiguis actiu al club. Wellness: aquesta temporada i la següent. Sessions en PDF: 31 dies. Avisos de falta: fins al final de la temporada. Registre d'ús: 12 mesos."],
      ["Els teus drets", "Pots demanar accedir, corregir o esborrar les teves dades, i retirar el permís del wellness quan vulguis (menú ☰ › Privacitat). Per correu al club o en persona. També pots reclamar a l'Agència Espanyola de Protecció de Dades (aepd.es)."]
    ]
  };
  PRIV.es = PRIV.ca;

  // ---------- Selector de nedador per a l'equip tècnic ----------
  var recarregaTec = null;
  function selectorTecnic(r, redibuixa) {
    var actual = (r.nedadors[0] && r.nedadors[0].id) || estat.tecSel;
    var nomA = (r.llista.filter(function (x) { return x.id === actual; })[0] || {}).nom || "—";
    var caixa = el("div", { class: "cal" });
    var obre = !!estat.tecObr;
    caixa.appendChild(el("button", { type: "button", class: "tm-sel", "aria-expanded": obre ? "true" : "false", onclick: function () { estat.tecObr = !obre; redibuixa(); } },
      [el("span", { text: "👤 " + nomA }), el("span", { class: "tm-sel-f", text: obre ? "▴" : "▾" })]));
    if (obre) {
      var cerca = el("input", { type: "search", class: "tec-cerca", placeholder: t("tecCerca"), "aria-label": t("tecCerca") });
      var llista = el("div", { class: "tm-opcions tec-llista", role: "listbox" });
      function omple() {
        llista.textContent = "";
        // v106: sense accents ni majúscules i per paraules («tania vila» → Tània Vilajosana)
        var nrm = function (z) { return String(z || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
        var q = nrm(cerca.value.trim()), w = q.split(/\s+/).filter(Boolean);
        r.llista.filter(function (x) { var n = nrm(x.nom); return !w.length || w.every(function (p) { return n.indexOf(p) >= 0; }); }).forEach(function (x) {
          llista.appendChild(el("button", { type: "button", role: "option", class: "tm-op" + (x.id === actual ? " on" : ""),
            onclick: function () { estat.tecSel = x.id; estat.tecObr = false; if (recarregaTec) recarregaTec(); } },
            [el("span", { text: x.nom }), x.meu ? el("span", { class: "tm-op-n", text: t("tecMeu") }) : null]));
        });
      }
      cerca.addEventListener("input", omple);
      omple();
      caixa.appendChild(cerca);
      caixa.appendChild(llista);
    }
    return caixa;
  }

  // ---------- 🏊 Accés a l'Eix (registre + targeta) ----------
  // ---------- 👋 Sol·licitud de baixa (v60) ----------
  // Dos passos (revisar → «Sí, demanar la baixa»). Un menor la deixa en espera fins que el pare/mare l'accepta.
  function pantallaBaixa() {
    var cont = el("div", { class: "eq bx" }, [el("div", { class: "carrega", text: t("carregant") })]);
    pantallaSimple("👋 " + t("baixa"), [cont]);
    var tria = { id: "", tipus: "", motiu: "" };
    function carrega() { crida("baixa", { token: estat.token, prova: !!estat.veureCom, rolProva: (dades() || {}).rol }).then(function (r) { if (r.error === "sessio") { oblida(); pantallaEntrar(); return; } dibuixa(r); }); }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("bxTec") })); return; }
      // 1) Pares: sol·licituds dels fills que esperen la seva resposta
      (r.pendents || []).forEach(function (x) {
        var msg = el("div", { class: "err", role: "alert" });
        var bSi = el("button", { type: "button", class: "btn", text: "✅ " + t("bxAcceptar") });
        var bNo = el("button", { type: "button", class: "btn2", text: "✖ " + t("bxNoAcceptar") });
        function respon(acc, b) {
          if (!b.getAttribute("data-segur")) { b.setAttribute("data-segur", "1"); b.textContent = acc ? t("bxSegurAcc") : t("bxSegurNo"); return; }
          bSi.disabled = bNo.disabled = true;
          crida("baixaTutor", { token: estat.token, fila: x.fila, accepta: acc }).then(function (z) {
            if (z.ok) { if (estat.inici) estat.inici.baixesPend = Math.max(0, (estat.inici.baixesPend || 1) - 1); carrega(); }
            else { bSi.disabled = bNo.disabled = false; msg.textContent = terr(z.error); }
          });
        }
        bSi.addEventListener("click", function () { respon(true, bSi); });
        bNo.addEventListener("click", function () { respon(false, bNo); });
        cont.appendChild(el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "⏳ " + t("bxPendTit").replace("{n}", x.nom) }),
          el("div", { text: t("bxPendTxt").replace("{t}", (x.tipus || "").toLowerCase()).replace("{d}", x.data).replace("{e}", x.efectiva || r.efectiva) }), bSi, bNo, msg]));
      });
      // 2) Estat de cada nedador
      var lliures = (r.nedadors || []).filter(function (n) { return !n.sol; });
      (r.nedadors || []).forEach(function (n) {
        if (!n.sol) return;
        var s = n.sol, txt = /espera/i.test(s.estat) ? t("bxEstEspera") : /acceptada/i.test(s.estat) || !/rebutjada/i.test(s.estat) ? (s.confirmada ? t("bxEstConf") : t("bxEstRebuda")) : "";
        cont.appendChild(el("div", { class: "caixa" }, [el("strong", { text: n.nom }),
          el("div", { class: "gris", text: t("bxEstTxt").replace("{t}", (s.tipus || "").toLowerCase()).replace("{d}", s.data) + (s.efectiva ? " · " + t("bxEfectiva") + " " + s.efectiva : "") }),
          el("div", { text: txt })]));
      });
      if (!lliures.length) { cont.appendChild(el("p", { class: "gris", text: t("bxDubtes") })); return; }
      if (!tria.id || !lliures.some(function (n) { return n.id === tria.id; })) tria.id = lliures[0].id;
      // 3) Formulari
      var f = el("div", { class: "caixa" });
      if (r.menor) f.appendChild(el("div", { class: "caixa avis", text: "👪 " + t("bxMenor") }));
      if (lliures.length > 1 || r.rol === "PARE") {
        f.appendChild(el("label", { text: t("bxQui") }));
        f.appendChild(el("div", { class: "pf-chips" }, lliures.map(function (n) {
          return el("button", { type: "button", class: "wm-mes pf-chip" + (n.id === tria.id ? " on" : ""), "aria-pressed": n.id === tria.id ? "true" : "false", text: n.nom, onclick: function () { tria.id = n.id; dibuixa(r); } });
        })));
      }
      f.appendChild(el("label", { text: t("bxTipus") }));
      [["Temporal", t("bxTemporal"), t("bxTemporalTxt")], ["Definitiva", t("bxDefinitiva"), t("bxDefinitivaTxt")]].forEach(function (x) {
        var on = tria.tipus === x[0];
        f.appendChild(el("button", { type: "button", class: "bx-tip" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false", onclick: function () { tria.tipus = x[0]; dibuixa(r); } },
          [el("strong", { text: (on ? "● " : "○ ") + x[1] }), el("span", { class: "gris", text: x[2] })]));
      });
      f.appendChild(el("div", { class: "bx-perd" }, [el("strong", { text: t("bxPerdTit") }), el("ul", {}, [t("bxPerd1"), t("bxPerd2"), t("bxPerd3")].map(function (x) { return el("li", { text: x }); }))]));
      f.appendChild(el("div", { class: "gris", text: t("bxCond").replace("{e}", r.efectiva).replace("{m}", r.mes) }));
      f.appendChild(el("label", { for: "bxm", text: t("bxMotiu") }));
      var sel = el("select", { id: "bxm" }, [el("option", { value: "", text: "—" })].concat((r.motius || []).map(function (m) { return el("option", { value: m, text: m }); })));
      sel.value = tria.motiu; sel.addEventListener("change", function () { tria.motiu = sel.value; });
      f.appendChild(sel);
      var mt = el("textarea", { id: "bxt", rows: "2", maxlength: "300", placeholder: t("bxMotiuTxt") }); f.appendChild(mt);
      function check(id, txt) { var c = el("input", { type: "checkbox", id: id }); f.appendChild(el("label", { class: "check", for: id }, [c, txt])); return c; }
      var cNoW = check("bxw", t("bxNoWhats")), cNoI = check("bxi", t("bxNoInfo")), cAcc = check("bxa", t("bxAccepto"));
      var err = el("div", { class: "err", role: "alert" });
      var bt = el("button", { type: "button", class: "btn", text: t("bxContinuar") });
      bt.addEventListener("click", function () {
        if (!tria.tipus) { err.textContent = t("bxFaltaTipus"); return; }
        if (!cAcc.checked) { err.textContent = t("bxFaltaAcc"); return; }
        var n = lliures.filter(function (x) { return x.id === tria.id; })[0];
        confirma(r, n, { motiuTxt: mt.value, whats: !cNoW.checked, dades: !cNoI.checked });
      });
      f.appendChild(err); f.appendChild(bt);
      cont.appendChild(f);
    }
    function confirma(r, n, extra) {
      cont.textContent = "";
      var err = el("div", { class: "err", role: "alert" });
      var bSi = el("button", { type: "button", class: "btn bx-si", text: t("bxSi") });
      var bNo = el("button", { type: "button", class: "btn2", text: t("bxTornar"), onclick: function () { dibuixa(r); } });
      bSi.addEventListener("click", function () {
        if (r.prova) {   // mode prova de l'admin: no s'envia res
          cont.textContent = "";
          cont.appendChild(el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "🧪 " + t("bxProvaTit") }), el("div", { text: t("bxProvaTxt") })]));
          return;
        }
        bSi.disabled = bNo.disabled = true; bSi.textContent = t("bxEnviant");
        crida("baixaDemanar", { token: estat.token, id: n.id, tipus: tria.tipus, motiu: tria.motiu, motiuTxt: extra.motiuTxt, whats: extra.whats, dades: extra.dades, condicions: true, segur: true }).then(function (z) {
          if (!z.ok) { bSi.disabled = bNo.disabled = false; bSi.textContent = t("bxSi"); err.textContent = terr(z.error); return; }
          cont.textContent = "";
          cont.appendChild(el("div", { class: "caixa ok-gran" }, [el("div", { class: "tit", text: "✅ " + t("bxFetTit") }),
            el("div", { text: (z.espera ? t("bxFetEspera") : t("bxFetTxt")).replace("{n}", n.nom).replace("{e}", z.efectiva).replace("{m}", z.mes) })]));
          cont.appendChild(el("p", { class: "gris", text: t("bxDubtes") }));
        });
      });
      cont.appendChild(el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "⚠️ " + t("bxSegurTit") }),
        el("div", { text: t("bxResum").replace("{t}", (tria.tipus === "Temporal" ? t("bxTemporal") : t("bxDefinitiva")).toLowerCase()).replace("{n}", n.nom).replace("{e}", r.efectiva).replace("{m}", r.mes) }),
        el("div", { class: "gris", text: tria.tipus === "Temporal" ? t("bxResumTemp") : t("bxResumDef") }),
        r.menor ? el("div", { class: "gris", text: "👪 " + t("bxMenor") }) : null, bSi, bNo, err]));
      window.scrollTo(0, 0);
    }
    carrega();
  }

  function pantallaEix() {
    var cont = el("div", { class: "eq" }, [el("div", { class: "carrega", text: t("carregant") })]);
    pantallaSimple("🏊 " + t("eixTit"), [cont]);
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.url) cont.appendChild(el("a", { href: r.url, target: "_blank", rel: "noopener noreferrer", class: "btn", text: t("eixObrir") }));
      cont.appendChild(el("div", { class: "gris", text: t("eixInfo").replace("{p}", r.preu) }));
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("eixTec") })); return; }
      if (!r.nedadors.length) cont.appendChild(el("div", { class: "caixa gris", text: t("eixCap") }));
      r.nedadors.forEach(function (n) {
        var fills = [el("h2", { text: n.nom })];
        fills.push(el("div", { class: n.registre ? "ok" : "err", text: n.registre ? "✅ " + t("eixRegOk") : "⚠️ " + t("eixRegNo") }));
        if (!n.registre) fills.push(el("button", { type: "button", class: "btn2", text: "✅ " + t("eixFet"), onclick: function (ev) {
          ev.currentTarget.disabled = true;
          crida("eixFet", { token: estat.token, id: n.id }).then(function () { if (estat.inici) estat.inici.eixPend = (estat.inici.eixPend || []).filter(function (y) { return y.id !== n.id; }); carrega(); });
        } }));
        var tg = n.targeta;
        fills.push(el("div", { class: "eq-l" }, [el("strong", { text: t("eixAcces") + ": " }),
          el("span", { text: !tg ? "📱 " + t("eixMobil") : "💳 " + t("eixTarg") + " · " + tg.estat.toLowerCase() + " (" + tg.data + ")" })]));
        var enCurs = tg && (tg.estat === "Sol·licitada" || tg.estat === "Pagada");
        var msg = el("div", { class: "err", role: "alert" });
        if (enCurs) fills.push(el("div", { class: "gris", text: "⏳ " + t("eixEnCurs") }));
        else if (!n.pot) fills.push(el("div", { class: "gris", text: t("eixPares") }));
        else {
          var txt = tg ? "🔁 " + t("eixPerduda").replace("{p}", r.preu) : "💳 " + t("eixDemana").replace("{p}", r.preu);
          var b = el("button", { type: "button", class: "btn2", text: txt });
          b.addEventListener("click", function () {
            if (!b.getAttribute("data-segur")) { b.setAttribute("data-segur", "1"); b.textContent = t("eixSegur").replace("{p}", r.preu); b.className = "btn"; return; }
            b.disabled = true;
            crida("eixTargeta", { token: estat.token, id: n.id }).then(function (x) {
              if (x.ok) carrega(); else { b.disabled = false; msg.textContent = terr(x.error); }
            });
          });
          fills.push(b);
        }
        fills.push(msg);
        cont.appendChild(el("div", { class: "caixa" }, fills));
      });
      cont.appendChild(el("p", { class: "gris", text: t("eixPagament") }));
    }
    function carrega() { crida("eix", { token: estat.token }).then(function (r) { if (r.error === "sessio") { oblida(); pantallaEntrar(); return; } if (cont.isConnected) dibuixa(r); }); }
    carrega();
  }

  // ---------- ❤️ El meu Polar ----------
  function veuPolar(d) {
    if (!d || d.rol === "PARE") return false;
    var e = estatModul("polar");
    return e === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && e !== "no");
  }
  function vistaPolar() {
    var cont = el("div", { class: "cal" }, [el("div", { class: "carrega", text: t("carregant") })]);
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("wmTecnic") })); return; }
      if (r.llista) cont.appendChild(selectorTecnic({ llista: r.llista, nedadors: r.id ? [{ id: r.id }] : [] }, function () { dibuixa(r); }));
      cont.appendChild(el("div", { class: "gris", text: t("plPriv") }));
      if (r.pendents) cont.appendChild(el("div", { class: "caixa avis", text: "⚠️ " + t("plPendents").replace("{n}", r.pendents) }));
      if (!r.sessions.length) { cont.appendChild(el("div", { class: "caixa gris", text: r.sensePerfil ? t("wmSense") : t("plBuit") })); return; }
      r.sessions.forEach(function (s) {
        var b = el("button", { type: "button", class: "btn3 sbtn" }, [
          el("span", { class: "sbtn-ic", "aria-hidden": "true", text: "❤️" }),
          el("span", { class: "sbtn-t" }, [el("strong", { text: nomDia(s.data) + " " + s.data.slice(8, 10) + "/" + s.data.slice(5, 7) }), el("span", { class: "gris", text: t("plSessio") + " · " + s.hora })])]);
        b.addEventListener("click", function () {
          b.disabled = true; var orig = b.firstChild.textContent; b.firstChild.textContent = "⏳";
          crida("polarPdf", { token: estat.token, k: s.k }).then(function (x) {
            b.disabled = false; b.firstChild.textContent = orig;
            if (!x.ok) { cont.appendChild(el("div", { class: "err", text: terr(x.error) })); return; }
            var bin = atob(x.b64), arr = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
            var url = URL.createObjectURL(new Blob([arr], { type: "application/pdf" }));
            var a = el("a", { href: url, download: x.nom || "polar.pdf" });
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
          });
        });
        cont.appendChild(b);
      });
    }
    function carrega() {
      crida("polar", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, idCnn: estat.tecSel || null }).then(function (r) {
        if (estat.pestanya === "polar" && cont.isConnected) dibuixa(r);
      });
    }
    recarregaTec = carrega;
    carrega();
    return cont;
  }

  // v119 · Avui net per a l'equip tècnic: la targeta de prova del wellness no surt (es pot tornar a ensenyar des del menú ☰)
  function esStaff() { var d = estat.inici || {}; return d.rol === "ADMIN" || d.rol === "TECNIC"; }
  function avuiNet() { return esStaff() && !estat.veureCom && llegeix("veureWell") !== "1"; }
  // ---------- El meu wellness ----------
  function veuWmeu(d) {
    if (!d || d.rol === "PARE" || (d.wellness && d.wellness.no)) return false;
    var e = estatModul("wmeu");
    return e === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && e !== "no");
  }
  function numW(v) { var n = parseFloat(String(v === undefined ? "" : v).replace(",", ".")); return isNaN(n) ? null : n; }
  function vistaWellnessMeu() {
    var cont = el("div", { class: "cal" }, [el("div", { class: "carrega", text: t("carregant") })]);
    function mitjana(l, k) { var x = l.map(function (o) { return numW(o[k]); }).filter(function (n) { return n !== null; }); return x.length ? x.reduce(function (a, b) { return a + b; }, 0) / x.length : null; }
    function fmt1(n) { return n === null ? "—" : (Math.round(n * 10) / 10).toString().replace(".", ","); }
    function colorDia(o) {
      var v = numW(o.trobes); if (v === null) v = numW(o.arribat);
      if (v === null) return "as-av";
      return v >= 4 ? "as-ok" : (v >= 3 ? "as-t" : "as-no");
    }
    function teDolor(o) { return o.dolor && !/^no/i.test(String(o.dolor)); }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("wmTecnic") })); return; }
      if (r.llista) cont.appendChild(selectorTecnic({ llista: r.llista, nedadors: r.id ? [{ id: r.id }] : [] }, function () { dibuixa(r); }));
      cont.appendChild(el("div", { class: "gris", text: t("wmPriv") }));
      var rs = r.resums || (r.resum ? [r.resum] : []);
      if (rs.length) {
        var sel = rs.filter(function (x) { return x.mes === estat.wmResum; })[0] || rs[0];
        var nomMes = function (k) { return MESOS[estat.idioma][Number(k.slice(5, 7)) - 1] + " " + k.slice(0, 4); };
        var cx = el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: t("wmMissatge") })]);
        if (rs.length > 1) cx.appendChild(el("div", { class: "wm-mesos" }, rs.map(function (x) {
          return el("button", { type: "button", class: "wm-mes" + (x.mes === sel.mes ? " on" : ""), text: nomMes(x.mes), onclick: function () { estat.wmResum = x.mes; dibuixa(r); } }); })));
        else cx.appendChild(el("div", { class: "gris", text: nomMes(sel.mes) }));
        cx.appendChild(el("div", { class: "txt", text: sel.text }));
        cont.appendChild(cx);
      }
      if (r.sensePerfil) { cont.appendChild(el("div", { class: "caixa gris", text: t("wmSense") })); return; }
      var dies = r.dies || [];
      if (!dies.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("wmBuit") })); return; }
      // Últimes 4 setmanes
      var ara = new Date(), lim = new Date(ara.getTime() - 27 * 864e5);
      var limK = lim.getFullYear() + "-" + ("0" + (lim.getMonth() + 1)).slice(-2) + "-" + ("0" + lim.getDate()).slice(-2);
      var l4 = dies.filter(function (o) { return o.dia >= limK; });
      var ambDolor = l4.filter(teDolor);
      var kpi = [[t("wmFets"), String(l4.length)], [t("wmSon"), fmt1(mitjana(l4, "hores")) + " h"], [t("wmDesc"), fmt1(mitjana(l4, "descansat")) + "/5"],
        [t("wmTrobes"), fmt1(mitjana(l4, "trobes")) + "/5"], [t("wmAigua"), fmt1(mitjana(l4, "duresaAigua")) + "/10"], [t("wmDolor"), String(ambDolor.length)]];
      cont.appendChild(el("h2", { class: "cal-mes", text: t("wm4") }));
      cont.appendChild(el("div", { class: "wm-kpi" }, kpi.map(function (k) { return el("div", { class: "as-n" }, [el("strong", { text: k[1] }), el("span", { class: "gris", text: k[0] })]); })));
      // Gràfics dia a dia (28 dies)
      var dies28 = [];
      for (var i = 27; i >= 0; i--) { var d0 = new Date(ara.getTime() - i * 864e5); dies28.push(d0.getFullYear() + "-" + ("0" + (d0.getMonth() + 1)).slice(-2) + "-" + ("0" + d0.getDate()).slice(-2)); }
      var perDia = {}; dies.forEach(function (o) { perDia[o.dia] = o; });
      var graf = el("div", { class: "caixa" }, [el("h2", { text: t("wmGraf") })]);
      [["hores", t("wmSon"), 10], ["descansat", t("wmDesc"), 5], ["trobes", t("wmTrobes"), 5], ["duresaAigua", t("wmAigua"), 10], ["duresaSec", t("wmSec"), 10]].forEach(function (g) {
        var barres = el("div", { class: "wm-barres", "aria-hidden": "true" });
        dies28.forEach(function (k) {
          var v = perDia[k] ? numW(perDia[k][g[0]]) : null;
          var b = el("span", { class: "wm-b" + (v === null ? " buit" : "") });
          b.style.height = v === null ? "3px" : Math.max(6, Math.min(100, v / g[2] * 100)) + "%";
          barres.appendChild(b);
        });
        graf.appendChild(el("div", { class: "wm-g" }, [el("div", { class: "conv-h" }, [el("span", { text: g[1] }), el("strong", { text: fmt1(mitjana(l4, g[0])) })]), barres]));
      });
      cont.appendChild(graf);
      // On fa mal
      if (ambDolor.length) {
        var zones = {};
        ambDolor.forEach(function (o) { String(o.on || "").split(/\s*,\s*/).filter(Boolean).forEach(function (z) { zones[z] = (zones[z] || 0) + 1; }); });
        var zl = Object.keys(zones).sort(function (a, b) { return zones[b] - zones[a]; });
        if (zl.length) cont.appendChild(el("div", { class: "caixa" }, [el("h2", { text: t("wmOn") })].concat(zl.map(function (z) {
          return el("div", { class: "conv-h" }, [el("span", { text: z }), el("strong", { text: zones[z] + " " + t("wmDies") })]); }))));
      }
      // Calendari
      var mesos = [];
      dies.slice().reverse().forEach(function (o) { var k = o.dia.slice(0, 7); if (mesos.indexOf(k) < 0) mesos.push(k); });
      if (!estat.wmMes || mesos.indexOf(estat.wmMes) < 0) estat.wmMes = mesos[0];
      var mk = estat.wmMes, y = Number(mk.slice(0, 4)), m = Number(mk.slice(5, 7)), ix = mesos.indexOf(mk);
      cont.appendChild(el("div", { class: "cal-nav" }, [
        el("button", { type: "button", class: "cal-fl", "aria-label": "‹", text: "‹", disabled: ix >= mesos.length - 1, onclick: function () { estat.wmMes = mesos[ix + 1]; estat.wmDia = null; dibuixa(r); } }),
        el("strong", { text: MESOS[estat.idioma][m - 1] + " " + y }),
        el("button", { type: "button", class: "cal-fl", "aria-label": "›", text: "›", disabled: ix <= 0, onclick: function () { estat.wmMes = mesos[ix - 1]; estat.wmDia = null; dibuixa(r); } })
      ]));
      var g2 = el("div", { class: "cal-graella" });
      (estat.idioma === "es" ? ["L", "M", "X", "J", "V", "S", "D"] : ["DL", "DT", "DC", "DJ", "DV", "DS", "DG"]).forEach(function (n) { g2.appendChild(el("div", { class: "cal-gcap", text: n })); });
      var off = (new Date(y, m - 1, 1).getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
      for (var b0 = 0; b0 < off; b0++) g2.appendChild(el("div", { class: "cal-gbuit" }));
      for (var dd = 1; dd <= nd; dd++) (function (dd) {
        var k = mk + "-" + ("0" + dd).slice(-2), o = perDia[k];
        var cel = el("button", { type: "button", class: "cal-gdia " + (o ? colorDia(o) : "") + (k === estat.wmDia ? " sel" : ""), disabled: !o, "aria-label": k,
          onclick: function () { estat.wmDia = k; dibuixa(r); } }, [el("span", { text: String(dd) })]);
        if (o && teDolor(o)) cel.appendChild(el("span", { class: "cal-punt wm-dolor" }));
        g2.appendChild(cel);
      })(dd);
      cont.appendChild(g2);
      cont.appendChild(el("div", { class: "as-lleg gris" }, [["as-ok", t("wmLlegB")], ["as-t", t("wmLlegR")], ["as-no", t("wmLlegM")]].map(function (x) {
        return el("span", {}, [el("span", { class: "as-q " + x[0] }), x[1]]); }).concat([el("span", {}, [el("span", { class: "cal-punt wm-dolor" }), t("wmLlegD")])])));
      var od = estat.wmDia && perDia[estat.wmDia];
      if (od) {
        var det = el("div", { class: "caixa" }, [el("h2", { text: dCurt(od.dia) + " " + MESOS[estat.idioma][Number(od.dia.slice(5, 7)) - 1] })]);
        Object.keys(r.titols || {}).forEach(function (k) {
          if (od[k] === undefined || od[k] === "") return;
          det.appendChild(el("div", { class: "wm-r" }, [el("span", { class: "gris", text: r.titols[k] }), el("strong", { text: String(od[k]) })]));
        });
        cont.appendChild(det);
      } else cont.appendChild(el("div", { class: "gris", text: t("wmToca") }));
    }
    function carrega() {
      crida("wellnessMeu", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, idCnn: estat.tecSel || null }).then(function (r) {
        if (estat.pestanya === "wmeu" && cont.isConnected) dibuixa(r);
      });
    }
    recarregaTec = carrega;
    carrega();
    return cont;
  }

  // ---------- Temps ----------
  function fmtT(s) {
    s = Number(s); if (!(s > 0)) return "—";
    var m = Math.floor(s / 60), r = (s - m * 60).toFixed(2);
    if (m === 0) return r.replace(".", ",");
    return m + ":" + (r.length < 5 ? "0" + r : r).replace(".", ",");
  }
  function dataCurta(k) { return k.slice(8, 10) + "/" + k.slice(5, 7) + "/" + k.slice(2, 4); }
  function fmtDif(d) { d = Number(d); return (d > 0 ? "+" : (d < 0 ? "−" : "±")) + Math.abs(d).toFixed(2).replace(".", ",") + " s"; }
  function fmtN(x, dec) { return Number(x).toFixed(dec).replace(".", ","); }
  function fmtPc(x) { return (x > 0 ? "+" : (x < 0 ? "−" : "")) + fmtN(Math.abs(x) * 100, 1) + " %"; }
  function txtClau(c) {
    return t("tsK_" + c.k).replace("{v}", c.v != null ? fmtN(c.v, 2) : "").replace("{u}", c.u != null ? fmtN(c.u, 2) : "")
      .replace("{ini}", c.ini != null ? fmtN(c.ini, c.ini % 1 ? 1 : 0) : "").replace("{fi}", c.fi != null ? fmtN(c.fi, c.fi % 1 ? 1 : 0) : "")
      .replace("{c}", c.c != null ? fmtN(c.c, c.c % 1 ? 1 : 0) : "").replace("{cb}", c.cb != null ? fmtN(c.cb, c.cb % 1 ? 1 : 0) : "");
  }
  // v62 · Anàlisi d'un test (només el nadador i l'equip tècnic)
  function detallTest(det, x, g) {
    var lin = function (cls, txt) { det.appendChild(el("div", { class: cls, text: txt })); };
    // Comparació amb la millor marca de test i amb el test anterior
    if (x.nouMillor && x.dMillor != null) lin("ts-bo", t("tsNouMillor").replace("{d}", fmtN(-x.dMillor, 2)).replace("{t}", x.millorTest || "").replace("{f}", dataCurta(x.millorData)));
    else if (x.nouMillor) lin("gris", t("tsPrimer"));
    else lin("ts-l", t("tsVsMillor").replace("{d}", fmtN(x.dMillor, 2)).replace("{t}", x.millorTest || "").replace("{f}", dataCurta(x.millorData)));
    if (x.dAnt != null) lin("ts-l", t("tsVsAnt").replace("{d}", fmtDif(x.dAnt)));
    // Parcials
    if (x.parc && x.parc.length) {
      det.appendChild(el("div", { class: "ts-tit", text: t("tsParc") }));
      det.appendChild(el("div", { class: "ts-parc" }, x.parc.map(function (p, i) { return el("span", { class: "ts-p" }, [el("small", { class: "gris", text: ((i + 1) * 50) + " m" }), el("strong", { text: fmtN(p, 2) })]); })));
      if (x.meitats != null) lin("ts-l gris", t("tsMeitats").replace("{d}", fmtDif(x.meitats)));
    }
    if (x.repartits) lin("gris ts-mini", t("tsRepartits"));
    // Freqüència, amplitud i SWOLF
    var c = x.cicles;
    if (c) {
      det.appendChild(el("div", { class: "ts-tit", text: t("tsTecnica") }));
      var gr = el("div", { class: "ts-gr" }, [el("span"), el("small", { class: "gris", text: t("tsInici") }), el("small", { class: "gris", text: t("tsFinal") }), el("small", { class: "gris", text: t("tsCanvi") })]);
      [[t("tsCicles"), fmtN(c.ini, 1), fmtN(c.fi, 1), ""],
       [t("tsFreq"), fmtN(c.fIni, 1), fmtN(c.fFi, 1), fmtPc(c.df)],
       [t("tsAmp"), fmtN(c.aIni, 2), fmtN(c.aFi, 2), fmtPc(c.da)],
       ["SWOLF", fmtN(c.swIni, 1), fmtN(c.swFi, 1), ""]].forEach(function (r) {
        gr.appendChild(el("span", { text: r[0] })); gr.appendChild(el("strong", { text: r[1] })); gr.appendChild(el("strong", { text: r[2] })); gr.appendChild(el("span", { class: "gris", text: r[3] }));
      });
      det.appendChild(gr);
      lin("gris ts-mini", t("tsSwolf"));
    }
    // Cor i esforç
    var cor = [];
    if (x.fcPic) cor.push(t("tsFcPic") + " " + x.fcPic + (x.pctFC ? " (" + Math.round(x.pctFC * 100) + " % " + t("tsDeMax") + ")" : "") + (x.fcDubte ? " ❓" : ""));
    if (x.rpe) cor.push(t("tsRpe") + " " + x.rpe + "/10");
    if (cor.length || x.baixa != null || x.polDia) det.appendChild(el("div", { class: "ts-tit", text: t("tsCor") }));
    if (cor.length) lin("ts-l", "❤️ " + cor.join(" · "));
    if (x.fcDubte) lin("gris ts-mini", t("tsFcDubte"));
    if (x.fcManual) lin("gris ts-mini", t("tsFcManual"));
    if (x.polDia) lin("ts-l", "⌚ " + t("tsPolDia").replace("{s}", x.polDia.ses || "").replace("{m}", x.polDia.max) + (x.polDia.pct ? " (" + Math.round(x.polDia.pct * 100) + " % " + t("tsDeMax") + ")" : "") + "."
      + (x.polDia.pct ? " " + t(x.polDia.pct >= 0.95 ? "tsPolTot" : (x.polDia.pct >= 0.90 ? "tsPolAprop" : "tsPolMes")) : ""));
    if (x.baixa != null) {
      lin("ts-l", t("tsBaixa").replace("{b}", x.baixa).replace("{p}", x.fcPic).replace("{u}", x.fc1) + (x.vsRec ? " " + t(x.vsRec > 0 ? "tsRecMes" : "tsRecMenys").replace("{n}", Math.abs(x.vsRec)) : ""));
      lin("gris ts-mini", t("tsRecupTxt"));
    } else if (x.fc1) lin("ts-l", "❤️ " + t("tsFc1") + " " + x.fc1);
    if (x.perfil) lin("ts-perfil", t("tsP_" + x.perfil));
    if (x.claus) { det.appendChild(el("div", { class: "ts-tit", text: "🔑 " + t("tsClausTit") })); x.claus.forEach(function (c) { lin("ts-clau", txtClau(c)); }); }
    (x.alertes || []).forEach(function (a) { lin("ts-obs", t("tsA_" + a)); });
    if (x.obs) lin("ts-obs", "📝 " + x.obs);
    if (!x.parc && !c && !cor.length && !x.perfil) lin("gris ts-mini", t("tsSenseDades"));
  }
  var ESTILS = ["lliure", "esquena", "braça", "papallona", "estils"];
  function ordreProva(p) {
    var x = String(p).toLowerCase(), e = 9;
    ESTILS.forEach(function (n, i) { if (x.indexOf(n.slice(0, 4)) >= 0 || (n === "lliure" && x.indexOf("libre") >= 0) || (n === "papallona" && x.indexOf("mariposa") >= 0) || (n === "esquena" && x.indexOf("espalda") >= 0) || (n === "braça" && x.indexOf("braza") >= 0)) e = Math.min(e, i); });
    return e * 10000 + (parseInt(x, 10) || 0);
  }
  function vistaTemps() {
    var cont = el("div", { class: "cal" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var obert = {};

    function vistaMinimes(n, r) {
      if (!n.minimes) { cont.appendChild(el("div", { class: "caixa gris", text: t("tmMinProx") })); return; }
      if (!n.minimes.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("tmMinCap") })); return; }
      var c = n.minimes.filter(function (x) { return x.clau === estat.tmComp; })[0] || n.minimes[0];
      var obre = !!estat.tmLlistaObr;
      cont.appendChild(el("button", { type: "button", class: "tm-sel" + (obre ? " obert" : ""), "aria-expanded": obre ? "true" : "false",
        onclick: function () { estat.tmLlistaObr = !obre; dibuixa(r); } }, [el("span", { text: c.nom || c.clau }), el("span", { class: "tm-sel-f", text: obre ? "▴" : "▾" })]));
      if (obre) cont.appendChild(el("div", { class: "tm-opcions", role: "listbox" }, n.minimes.map(function (x) {
        return el("button", { type: "button", role: "option", class: "tm-op" + (x.clau === c.clau ? " on" : ""), "aria-selected": x.clau === c.clau ? "true" : "false",
          onclick: function () { estat.tmComp = x.clau; estat.tmLlistaObr = false; dibuixa(r); } }, [
          el("span", { text: x.nom || x.clau }),
          n.veuProp && x.assolides !== null ? el("span", { class: "tm-op-n", text: x.assolides + "/" + x.proves.length }) : null]);
      })));
      var cap = [el("h2", { text: c.nom || c.clau }), el("span", { class: "gris", text: [c.dates, c.pisc ? t("tmP") + " " + c.pisc : ""].filter(Boolean).join(" · ") })];
      if (n.veuProp) cap.push(el("div", { class: "tm-assol" }, [el("strong", { text: String(c.assolides) }), el("span", { text: t("tmDe") + " " + c.proves.length + " " + t("tmAssol") })]));
      if (c.superior) cap.push(el("span", { class: "gris", text: t("tmSup").replace("{a}", c.anyTaula) }));
      if (n.veuProp && c.des && c.fins) cap.push(el("span", { class: "gris", text: t("tmMarquesDes").replace("{d}", dataCurta(c.des)).replace("{f}", dataCurta(c.fins)) }));
      cont.appendChild(el("div", { class: "caixa" }, cap));
      var l = c.proves.slice();
      if (n.veuProp) l.sort(function (a, b) { return (a.pct === null ? 9 : a.pct) - (b.pct === null ? 9 : b.pct) || ordreProva(a.prova) - ordreProva(b.prova); });
      else l.sort(function (a, b) { return ordreProva(a.prova) - ordreProva(b.prova); });
      var caixa = el("div", { class: "caixa" });
      l.forEach(function (p) {
        var files = [];
        [["minA", "mA", "dA", t("tmMinA")], ["minB", "mB", "dB", t("tmMinB")]].forEach(function (k) {
          if (!p[k[0]]) return;
          files.push(el("div", { class: "tm-h" }, [el("span", { class: "gris", text: k[3] + ": " + fmtT(p[k[0]]) }),
            n.veuProp ? el("span", { class: "tm-hs" }, [el("span", { class: "gris", text: p[k[1]] !== null ? t("tmTeva") + " " + fmtT(p[k[1]]) : "" }),
              p[k[2]] !== null ? el("strong", { class: p[k[2]] <= 0 ? "tm-millor" : "tm-pitjor", text: (p[k[2]] > 0 ? "+" : "") + p[k[2]].toFixed(2).replace(".", ",") }) : null]) : null]));
        });
        var est = !n.veuProp ? null : (p.d === null ? el("span", { class: "as-x as-av", text: t("tmSense") }) :
          (p.d <= 0 ? el("span", { class: "as-x as-ok", text: t("tmOk") }) : el("span", { class: "as-x as-t", text: t("tmFalten").replace("{s}", p.d.toFixed(2).replace(".", ",")) })));
        caixa.appendChild(el("div", { class: "tm-min" + (n.veuProp && p.d !== null && p.d <= 0 ? " tm-ok" : "") }, [el("div", { class: "tm-mc" }, [el("strong", { text: p.prova }), est])].concat(files)));
      });
      cont.appendChild(caixa);
      cont.appendChild(el("div", { class: "gris", text: t("tmMinTxt") }));
    }
    // v63 · Pestanya Tests (només el nadador i l'equip tècnic)
    function vistaTests(n) {
      if (!n.tests.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("tsBuit") })); return; }
      cont.appendChild(el("div", { class: "gris ts-intro", text: "🔒 " + t("tmTestsTxt") + " " + t("tsIntro") }));
      n.tests.forEach(function (g) {
        if (!g || !g.tests) return;
        var cx = el("div", { class: "caixa" }, [el("div", { class: "ts-g ts-g0" }, [el("h2", { text: g.prova + (g.pisc ? " · " + g.pisc + " m" : "") }),
          el("span", { class: "ts-pb", text: "🏅 " + fmtT(g.millor.s) })])]);
        var R = g.resum, u = g.tests[0];
        if (R) {
          cx.appendChild(el("div", { class: "ts-tit", text: "📊 " + t("tsVs") }));
          var cmp = el("div", { class: "ts-cmp" }, [
            el("div", {}, [el("small", { class: "gris", text: t("tsUltim") + " · " + dataCurta(R.ult.data) }), el("strong", { text: fmtT(R.ult.s) })]),
            el("div", {}, [el("small", { class: "gris", text: (R.esMillor ? t("tsAnterior") : t("tsMillor")) + " · " + dataCurta(R.ref.data) }), el("strong", { text: fmtT(R.ref.s) })]),
            el("div", { class: R.d < 0 ? "ts-bo" : (R.d > 0 ? "ts-av" : "") }, [el("small", { class: "gris", text: t("tsDif") }), el("strong", { text: fmtDif(R.d) }), el("small", { text: fmtPc(R.pc) })])]);
          cx.appendChild(cmp);
          if (R.esMillor) cx.appendChild(el("div", { class: "ts-bo", text: t("tsUltimMillor") }));
          if (R.parcU && R.parcB) {
            var gr = el("div", { class: "ts-gr" }, [el("small", { class: "gris", text: "50 m" }), el("small", { class: "gris", text: t("tsUltim") }), el("small", { class: "gris", text: R.esMillor ? t("tsAnterior") : t("tsMillor") }), el("small", { class: "gris", text: t("tsDif") })]);
            R.parcU.forEach(function (p, i) {
              var d = Math.round((p - R.parcB[i]) * 100) / 100;
              gr.appendChild(el("span", { text: ((i + 1) * 50) + " m" })); gr.appendChild(el("strong", { text: fmtN(p, 2) })); gr.appendChild(el("span", { text: fmtN(R.parcB[i], 2) }));
              gr.appendChild(el("span", { class: d <= -0.3 ? "ts-mi" : (d >= 0.3 ? "ts-pi" : "gris"), text: fmtDif(d) }));
            });
            cx.appendChild(gr);
          }
          if (u && u.perfil) cx.appendChild(el("div", { class: "ts-perfil", text: t("tsP_" + u.perfil) }));
          (R.bo || []).forEach(function (x) { cx.appendChild(el("div", { class: "ts-l ts-bo", text: "✅ " + t("tsR_" + x.k).replace("{v}", x.v != null ? fmtN(x.v, x.v % 1 ? 2 : 0) : "") })); });
          (R.mal || []).forEach(function (x) { cx.appendChild(el("div", { class: "ts-l ts-av", text: "⚠️ " + t("tsR_" + x.k).replace("{v}", x.v != null ? fmtN(x.v, x.v % 1 ? 2 : 0) : "") })); });
          if (R.claus && R.claus.length) {
            cx.appendChild(el("div", { class: "ts-tit", text: "🔑 " + t("tsClausTit") }));
            R.claus.forEach(function (c) { cx.appendChild(el("div", { class: "ts-clau", text: txtClau(c) })); });
          }
        }
        if (!R && u && u.perfil) cx.appendChild(el("div", { class: "ts-perfil", text: t("tsP_" + u.perfil) }));
        if (!R && u && u.claus) { cx.appendChild(el("div", { class: "ts-tit", text: "🔑 " + t("tsClausTit") })); u.claus.forEach(function (c) { cx.appendChild(el("div", { class: "ts-clau", text: txtClau(c) })); }); }
        if (g.comp) {
          var c = g.comp.ultim, tx = t("tsC2_" + g.comp.tipus).replace("{c}", c.comp).replace("{f}", dataCurta(c.dataC)).replace("{s}", fmtT(c.sC) + (c.cronoC ? " M" : ""))
            .replace("{t}", c.test).replace("{pc}", fmtN(Math.abs(c.gap) * 100, 1));
          if (g.comp.tipus === "testMillor") tx += " " + (g.comp.vegadesPitjor >= 2 ? t("tsCompNervis").replace("{n}", g.comp.vegadesPitjor) : t("tsCompUn"));
          cx.appendChild(el("div", { class: "ts-tit", text: "🏁 " + t("tsComp") }));
          cx.appendChild(el("div", { class: "ts-l", text: tx }));
          cx.appendChild(el("div", { class: "gris ts-mini", text: t("tsCompTxt") }));
        }
        cx.appendChild(el("div", { class: "ts-tit", text: "🗂️ " + t("tsTots") + " · " + t("tsToca2") }));
        g.tests.forEach(function (x) {
          var esMillor = x.s === g.millor.s && x.data === g.millor.data;
          var det = el("div", { class: "ts-det", hidden: "" });
          var fila = el("div", { class: "ts-fila" + (esMillor ? " ts-top" : "") }, [
            el("span", { class: "gris", text: dataCurta(x.data) + " · " + (x.test || "") }),
            el("span", { class: "tm-hs" }, [
              x.dAnt != null ? el("span", { class: x.dAnt < 0 ? "ts-mi" : (x.dAnt > 0 ? "ts-pi" : "gris"), text: fmtDif(x.dAnt) }) : null,
              el("strong", { text: fmtT(x.s) + (x.crono ? " M" : "") + (esMillor ? " 🏅" : "") }),
              el("span", { class: "mm-fl", text: "▾" })])
          ]);
          var fet = false;
          fila.addEventListener("click", function () {
            if (!fet) { detallTest(det, x, g); fet = true; }
            var obre = det.hasAttribute("hidden");
            if (obre) det.removeAttribute("hidden"); else det.setAttribute("hidden", "");
            fila.classList.toggle("obert", obre);
          });
          cx.appendChild(fila); cx.appendChild(det);
        });
        cont.appendChild(cx);
      });
    }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("tmTecnic") })); return; }
      if (r.llista) cont.appendChild(selectorTecnic(r, function () { dibuixa(r); }));
      if (!r.nedadors.length) { cont.appendChild(el("div", { class: "caixa gris", text: r.majors ? t("tmMajors") : t("tmBuit") })); return; }
      var n = r.nedadors.filter(function (x) { return x.id === estat.asSel; })[0] || r.nedadors[0];
      if (r.nedadors.length > 1) cont.appendChild(el("div", { class: "cal-zoom as-sel" }, r.nedadors.map(function (x) {
        return el("button", { type: "button", class: x.id === n.id ? "on" : "", text: String(x.nom).split(" ")[0], onclick: function () { estat.asSel = x.id; dibuixa(r); } });
      })));
      cont.appendChild(el("div", { class: "caixa tm-fitxa" }, [
        el("h2", { text: n.nom }),
        el("div", { class: "tm-dades" }, [[t("tmFitxa"), String(n.llicTxt || n.llic).replace(/^(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3")], [t("tmCat"), n.cat], [t("tmAny"), n.any]].filter(function (x) { return x[1]; }).map(function (x) {
          return el("div", {}, [el("span", { class: "gris", text: x[0] }), el("strong", { text: x[1] })]); }))
      ]));
      var vt = estat.tmVista || "marques";
      cont.appendChild(el("div", { class: "cal-zoom as-tog" }, [["marques", "⏱️ " + t("tmMarques")], ["minimes", "🎯 " + t("tmMinimes")]].concat(n.tests ? [["tests", "🧪 " + t("tsTab")]] : []).map(function (z) {
        return el("button", { type: "button", class: vt === z[0] ? "on" : "", text: z[1], onclick: function () { estat.tmVista = z[0]; dibuixa(r); } }); })));
      if (vt === "minimes") { vistaMinimes(n, r); return; }
      if (vt === "tests" && n.tests) { vistaTests(n); return; }
      if (!n.millors.length) cont.appendChild(el("div", { class: "caixa gris", text: t("tmBuit") }));
      ["25", "50"].forEach(function (pisc) {
        var l = n.millors.filter(function (m) { return String(m.pisc).indexOf(pisc) === 0; }).sort(function (a, b) { return ordreProva(a.prova) - ordreProva(b.prova); });
        if (!l.length) return;
        var caixa = el("div", { class: "caixa" }, [el("h2", { text: t("tmMillors") + " · " + t("tmP") + " " + pisc + " m" }), el("span", { class: "gris", text: t("tmToca") })]);
        l.forEach(function (m) {
          var k = m.prova + "|" + m.pisc;
          var det = el("div", { class: "tm-hist" });
          if (obert[k]) m.hist.slice().reverse().forEach(function (h, i, arr) {
            var ant = arr[i + 1], dif = ant ? h.s - ant.s : null;
            det.appendChild(el("div", { class: "tm-h" }, [
              el("span", { class: "gris", text: dataCurta(h.data) + " · " + h.comp }),
              el("span", { class: "tm-hs" }, [el("strong", { text: fmtT(h.s) + (h.crono ? " M" : "") }),
                dif !== null ? el("span", { class: dif < 0 ? "tm-millor" : "tm-pitjor", text: (dif < 0 ? "▼ " : "▲ ") + Math.abs(dif).toFixed(2).replace(".", ",") }) : null])
            ]));
          });
          caixa.appendChild(el("button", { type: "button", class: "tm-m" + (obert[k] ? " obert" : ""), onclick: function () { obert[k] = !obert[k]; dibuixa(r); } }, [
            el("div", { class: "tm-mc" }, [el("span", { text: m.prova }), el("strong", { class: "tm-t", text: fmtT(m.s) + (m.crono ? " M" : "") })]),
            el("div", { class: "gris tm-sub", text: dataCurta(m.data) + " · " + m.comp + "  " + (obert[k] ? "▴" : "▾") }), det]));
        });
        cont.appendChild(caixa);
      });
      if (n.ultimes.length) {
        var u = el("div", { class: "caixa" }, [el("h2", { text: t("tmUltimes") })]);
        n.ultimes.forEach(function (c) {
          u.appendChild(el("div", { class: "tm-comp" }, [el("strong", { text: c.comp }), el("span", { class: "gris", text: dataCurta(c.data) + (c.pisc ? " · " + c.pisc + " m" : "") })].concat(c.proves.map(function (p) {
            return el("div", { class: "conv-h" }, [el("span", { text: p.prova }), el("strong", { text: fmtT(p.s) + (p.crono ? " M" : "") })]); }))));
        });
        cont.appendChild(u);
      }
      cont.appendChild(el("div", { class: "gris", text: t("tmTxt") + " " + t("tmManual") + "." }));
    }
    function carrega() {
      cridaRapida("temps", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, idCnn: estat.tecSel || null }, function (r) {
        if (estat.pestanya === "temps" && cont.isConnected) dibuixa(r);
      });
    }
    recarregaTec = carrega;
    carrega();
    return cont;
  }

  // ---------- Assistència ----------
  // ---------- 💶 Quotes (v76): només informatiu ----------
  // 🍽️ Quedades (v90)
  function targetaQuedadaAvui() {
    var c = el("div", { class: "caixa qd-ocult" });
    crida("quedades", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }).then(function (r) {
      if (!r || !r.ok || !(r.quedades || []).length) return;
      var q = r.quedades.filter(function (x) { return x.estat !== "Cancel·lada"; })[0]; if (!q) return;
      c.classList.remove("qd-ocult");
      c.appendChild(el("h2", { text: "🍽️ " + t("qdProxima") }));
      c.appendChild(el("div", { class: "re-quan", text: q.titol + " · " + q.diaTxt + (q.hora ? " · " + q.hora : "") }));
      c.appendChild(el("div", { class: "gris", text: q.meva ? t("qdTens").replace("{r}", q.meva.resp) : t("qdNoResp") }));
      c.appendChild(el("button", { type: "button", class: q.meva ? "btn3" : "btn", text: q.meva ? t("qdVeure") : "🙋 " + t("qdApunta"), onclick: function () { estat.pestanya = "quedades"; apunta("quedades"); pantallaApp(); } }));
    });
    return c;
  }
  function vistaQuedades() {
    var cont = el("div", { class: "reu" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var vc = estat.veureCom ? estat.veureCom.id : null;
    function accio(o) {
      return crida("quedadaAccio", Object.assign({ token: estat.token, veureCom: vc }, o)).then(function (r) {
        if (r.ok && r.prova) { window.alert(t("reProva")); return false; }
        if (!r.ok) { window.alert(terr(r.error)); return false; }
        carrega(); return true;
      });
    }
    function formNova(r, q) {
      var f = el("div", { class: "caixa re-f" + (q ? "" : "") }, [el("h2", { text: q ? "✏️ " + t("qdEditar") : "➕ " + t("qdNova") })]);
      var ti = el("input", { type: "text", class: "re-in", maxlength: "80", value: q ? q.titol : "", placeholder: t("qdTitPh"), "aria-label": t("qdTitol") });
      var da = el("input", { type: "date", class: "re-in", value: q ? q.data : "", "aria-label": t("reData") });
      var ho = el("input", { type: "time", class: "re-in", value: q ? q.hora : "", step: "900", "aria-label": t("reHora") });
      var ll = el("input", { type: "text", class: "re-in", maxlength: "80", value: q ? q.lloc : "", placeholder: t("qdLlocPh"), "aria-label": t("reLloc") });
      var de = el("textarea", { class: "re-in re-ta", maxlength: "400", rows: "3", placeholder: t("qdDescPh"), "aria-label": t("qdDesc") });
      if (q) de.value = q.desc;
      var pe = el("select", { class: "re-in", "aria-label": t("qdPer") });
      (r.pers || ["Màsters"]).forEach(function (x) { var o = el("option", { value: x, text: x }); if (q && q.per === x) o.selected = true; pe.appendChild(o); });
      var err = el("div", { class: "err" });
      [el("label", {}, [t("qdTitol"), ti]), el("div", { class: "re-2" }, [el("label", {}, [t("reData"), da]), el("label", {}, [t("reHora"), ho])]),
       el("label", {}, [t("reLloc"), ll]), el("label", {}, [t("qdDesc"), de]), el("label", {}, [t("qdPer"), pe]), err,
       el("div", { class: "re-av re-avb", text: "ℹ️ " + t("qdPagament") }),
       el("button", { type: "button", class: "btn", text: q ? t("qdDesar") : t("qdCrear"), onclick: function () {
         if (!ti.value.trim() || !da.value) { err.textContent = t("qdFalta"); return; }
         accio({ op: q ? "editar" : "crear", id: q ? q.id : "", titol: ti.value, data: da.value, hora: ho.value, lloc: ll.value, desc: de.value, per: pe.value });
       } })].forEach(function (x) { f.appendChild(x); });
      return f;
    }
    function targeta(q, r) {
      var c = el("div", { class: "caixa re-c" }, [el("div", { class: "re-top" }, [el("b", { text: q.titol }),
        el("span", { class: "re-et " + (q.estat === "Oberta" ? "re-ok" : "re-ft"), text: q.estat === "Oberta" ? t("qdOberta") : (q.estat === "Tancada" ? t("qdTancada") : t("reECanc")) })]),
        el("div", { class: "re-quan", text: "📅 " + q.diaTxt + (q.hora ? " · " + q.hora : "") + (q.lloc ? " · " + q.lloc : "") })]);
      if (q.desc) c.appendChild(el("div", { class: "mw-ses", text: q.desc }));
      c.appendChild(el("div", { class: "q-r" }, [el("span", { text: t("qdHiVan") }), el("strong", { text: String(q.n) })]));
      if (q.va.length) c.appendChild(el("div", { class: "gris", text: "🙋 " + q.va.join(", ") }));
      if (q.potser.length) c.appendChild(el("div", { class: "gris", text: "🤔 " + t("qdPotser") + ": " + q.potser.join(", ") }));
      if (r.tecnic && q.noPuc.length) c.appendChild(el("div", { class: "gris", text: "🙅 " + t("qdNoPuc") + ": " + q.noPuc.join(", ") }));
      if (q.estat === "Oberta" && !(r.tecnic && !r.prova && !q.permetre)) {
        var acomp = q.meva ? q.meva.acomp : 0;
        var nAc = el("span", { class: "qd-n", text: String(acomp) });
        var box = el("div", { class: "re-chips" });
        [["Hi vaig", "🙋 " + t("qdHiVaig")], ["Potser", "🤔 " + t("qdPotser")], ["No puc", "🙅 " + t("qdNoPuc")]].forEach(function (o) {
          box.appendChild(el("button", { type: "button", class: "re-ch" + (q.meva && q.meva.resp === o[0] ? " on" : ""), text: o[1], onclick: function () { accio({ op: "respondre", id: q.id, resp: o[0], acomp: acomp }); } }));
        });
        c.appendChild(el("label", { text: t("qdTu") })); c.appendChild(box);
        c.appendChild(el("div", { class: "qd-acomp" }, [el("span", { text: t("qdAcomp") }),
          el("button", { type: "button", class: "re-ch", text: "−", "aria-label": "−", onclick: function () { if (acomp > 0) { acomp--; nAc.textContent = acomp; if (q.meva && q.meva.resp !== "No puc") accio({ op: "respondre", id: q.id, resp: q.meva.resp, acomp: acomp }); } } }), nAc,
          el("button", { type: "button", class: "re-ch", text: "+", "aria-label": "+", onclick: function () { if (acomp < 4) { acomp++; nAc.textContent = acomp; if (q.meva && q.meva.resp !== "No puc") accio({ op: "respondre", id: q.id, resp: q.meva.resp, acomp: acomp }); } } })]));
      }
      if (r.tecnic) {
        var bt = el("div", { class: "re-bt" });
        var ed = el("div", { class: "qd-ocult" });
        bt.appendChild(el("button", { type: "button", class: "btn3", text: "✏️ " + t("qdEditar"), onclick: function () { if (!ed.firstChild) ed.appendChild(formNova(r, q)); ed.classList.toggle("qd-ocult"); } }));
        if (q.estat === "Oberta") bt.appendChild(el("button", { type: "button", class: "btn3", text: "🔒 " + t("qdTancar"), onclick: function () { accio({ op: "tancar", id: q.id }); } }));
        else if (q.estat === "Tancada") bt.appendChild(el("button", { type: "button", class: "btn3", text: "🔓 " + t("qdObrir"), onclick: function () { accio({ op: "obrir", id: q.id }); } }));
        if (q.estat !== "Cancel·lada") bt.appendChild(el("button", { type: "button", class: "btn2", text: t("qdCancel"), onclick: function () { if (window.confirm(t("qdCancelSeg"))) accio({ op: "cancellar", id: q.id }); } }));
        c.appendChild(bt); c.appendChild(ed);
      }
      return c;
    }
    function carrega() {
      crida("quedades", { token: estat.token, veureCom: vc }).then(function (r) {
        if (estat.pestanya !== "quedades") return;
        cont.textContent = "";
        if (!r || !r.ok) { cont.appendChild(el("div", { class: "err", text: terr((r && r.error) || "xarxa") })); return; }
        cont.appendChild(el("h1", { class: "re-h1", text: "🍽️ " + t("quedades") }));
        cont.appendChild(el("p", { class: "gris", text: t("qdIntro") }));
        if (!(r.quedades || []).length) cont.appendChild(el("div", { class: "caixa gris", text: t("qdBuit") }));
        (r.quedades || []).forEach(function (q) { q.permetre = true; cont.appendChild(targeta(q, r)); });
        if (r.tecnic && !r.prova) cont.appendChild(formNova(r, null));
      });
    }
    carrega();
    return cont;
  }

  // 🧘 Màsters · fase A (v87): sessió curta a Avui + wellness màster + resums
  var MW_TXT = {   // v99: estil C (gris i, en triar, s'omple del color) amb emoticones adultes
    ca: { Arribo: ["🔋 Amb energia", "😐 Normal", "🪫 Esgotat/da"], Surto: ["👍 Millor que he entrat", "➖ Igual", "👎 Més cansat/da"], Son: ["👍 Bé", "➖ Regular", "👎 Malament"],
      Entreno: ["🐢 Massa suau", "👌 Bé", "🔥 Massa dur"], Proper: ["🎯 Més tècnica", "👌 Així ja està bé", "⚡ Més intensitat", "📏 Més metres"], Aigua: ["😬 Amb por o insegur/a", "🙂 Tranquil/la", "💪 Molt segur/a"],
      Mol: ["Coll", "Espatlla", "Colze / canell", "Esquena alta", "Lumbars", "Maluc", "Genoll", "Turmell / peu", "Altres"], Grau: ["Lleu", "⚠️ Molesta", "⛔ Em limita"] },
    es: { Arribo: ["🔋 Con energía", "😐 Normal", "🪫 Agotado/a"], Surto: ["👍 Mejor que al entrar", "➖ Igual", "👎 Más cansado/a"], Son: ["👍 Bien", "➖ Regular", "👎 Mal"],
      Entreno: ["🐢 Demasiado suave", "👌 Bien", "🔥 Demasiado duro"], Proper: ["🎯 Más técnica", "👌 Así está bien", "⚡ Más intensidad", "📏 Más metros"], Aigua: ["😬 Con miedo o inseguro/a", "🙂 Tranquilo/a", "💪 Muy seguro/a"],
      Mol: ["Cuello", "Hombro", "Codo / muñeca", "Espalda alta", "Lumbares", "Cadera", "Rodilla", "Tobillo / pie", "Otras"], Grau: ["Leve", "⚠️ Molesta", "⛔ Me limita"] }
  };
  function blocConfirma(r) {   // v91 · «Avui ens veiem?» (físic 19:30 · aigua 20:30)
    var b = el("div", { class: "mc" });
    function pinta(conf, canviant) {
      b.textContent = "";
      if (conf && !canviant) {
        var txt = conf.fisic && conf.aigua ? t("mcTot") : (conf.aigua ? t("mcAigua") : (conf.fisic ? t("mcFisic") : t("mcNo")));
        b.appendChild(el("div", { class: "mc-ok" + (conf.fisic || conf.aigua ? "" : " no"), text: txt }));
        if (r.potConfirmar) b.appendChild(el("button", { type: "button", class: "btn3", text: t("mcCanviar"), onclick: function () { pinta(conf, true); } }));
        return;
      }
      if (!r.potConfirmar) return;
      b.appendChild(el("div", { class: "mc-q", text: t("mcQ") }));
      [["tot", "💪🏊 " + t("mcBTot")], ["aigua", "🏊 " + t("mcBAigua")], ["fisic", "💪 " + t("mcBFisic")], ["no", "🙅 " + t("mcBNo")]].forEach(function (o) {
        b.appendChild(el("button", { type: "button", class: o[0] === "no" ? "btn2" : (o[0] === "tot" ? "btn" : "btn3"), text: o[1], onclick: function (ev) {
          ev.currentTarget.disabled = true;
          crida("masterConfirma", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, op: o[0] }).then(function (x) {
            if (x.ok && x.prova) { window.alert(t("reProva")); pinta(conf, false); return; }
            if (!x.ok) { window.alert(terr(x.error)); pinta(conf, false); return; }
            var nc = { fisic: o[0] === "tot" || o[0] === "fisic", aigua: o[0] === "tot" || o[0] === "aigua" };
            r.conf = nc; pinta(nc, false);
          });
        } }));
      });
    }
    pinta(r.conf, false);
    return b;
  }
  function targetaMasterAvui() {
    var c = el("div", { class: "caixa" }, [el("h2", { text: "🏊 " + t("mwAvuiTit") }), el("div", { class: "carrega", text: t("carregant") })]);
    crida("masterAvui", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null }).then(function (r) {
      while (c.childNodes.length > 1) c.removeChild(c.lastChild);
      if (!r || !r.ok) { c.appendChild(el("div", { class: "gris", text: terr((r && r.error) || "xarxa") })); return; }
      if (r.esDia) c.appendChild(blocConfirma(r));
      c.appendChild(el("div", { class: r.sessio ? "mw-ses" : "gris", text: r.sessio ? r.sessio.resum : t("mwSenseSes") }));
      if (r.fet) c.appendChild(el("div", { class: "ok gran", text: "✅ " + t("mwFet").replace("{d}", r.diaWTxt) }));
      else c.appendChild(el("button", { type: "button", class: "btn", text: "🧘 " + t("mwBtn"), onclick: function () { estat.pestanya = "wmaster"; apunta("wmaster"); pantallaApp(); } }));
      c.appendChild(el("button", { type: "button", class: "btn3", text: "📈 " + t("mwVeureResum"), onclick: function () { estat.pestanya = "wmaster"; estat.mwResum = true; pantallaApp(); } }));
    });
    return c;
  }
  function vistaWMaster() {
    var cont = el("div", { class: "mw" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var vc = estat.veureCom ? estat.veureCom.id : null;
    var L = MW_TXT[estat.idioma] || MW_TXT.ca;
    function xips(vals, labels, multi, sel, onch, cols) {
      var box = el("div", { class: "re-chips" });
      vals.forEach(function (v, i) {
        var b = el("button", { type: "button", class: "re-ch" + (cols && cols[i] ? " mwc " + cols[i] : ""), "aria-pressed": "false", text: labels[i], onclick: function () {
          if (multi) sel[v] = !sel[v]; else { Object.keys(sel).forEach(function (k) { sel[k] = false; }); sel[v] = true; }
          Array.prototype.forEach.call(box.childNodes, function (z, j) { var on = !!sel[vals[j]]; z.classList.toggle("on", on); z.setAttribute("aria-pressed", on ? "true" : "false"); });
          if (onch) onch();
        } });
        box.appendChild(b);
      });
      Array.prototype.forEach.call(box.childNodes, function (z, j) { var on = !!sel[vals[j]]; z.classList.toggle("on", on); z.setAttribute("aria-pressed", on ? "true" : "false"); });
      return box;
    }
    function tria(sel) { return Object.keys(sel).filter(function (k) { return sel[k]; }); }
    function formulari(a) {
      var f = el("div", { class: "caixa re-f" }, [el("h2", { text: "🧘 " + t("mwTit") }), el("p", { class: "gris", text: t("mwIntro") })]);
      f.appendChild(el("div", { class: "mw-dia", text: "📅 " + t("mwDeDia").replace("{d}", a.diaWTxt) }));   // v96: el dia el posa l'app (al matí, l'entreno d'ahir)
      var S = { arribo: {}, surto: {}, son: {}, entreno: {}, proper: {}, aigua: {}, mol: {}, est: {} };
      var BMK = ["c-ok", "c-mig", "c-ko"];
      var Q = [["arribo", "mwQ1", a.op.arribo, L.Arribo, BMK], ["surto", "mwQ2", a.op.surto, L.Surto, BMK]];
      Q.forEach(function (q) { f.appendChild(el("label", { text: t(q[1]) })); f.appendChild(xips(q[2], q[3], false, S[q[0]], null, q[4])); });
      f.appendChild(el("label", { text: t("mwQ3") }));
      var esc = xips(["1", "2", "3", "4", "5"], ["1", "2", "3", "4", "5"], false, S.est, null, ["c-s1", "c-s2", "c-s3", "c-s4", "c-s5"]);
      esc.classList.add("mw-esc");
      f.appendChild(esc);
      f.appendChild(el("div", { class: "mw-esc-l" }, [el("span", { text: t("mwQ3a") }), el("span", { text: t("mwQ3z") })]));
      [["son", "mwQ4", a.op.son, L.Son, BMK], ["entreno", "mwQ5", a.op.entreno, L.Entreno, ["c-neu", "c-ok", "c-ko"]], ["proper", "mwQ6", a.op.proper, L.Proper, ["c-neu", "c-ok", "c-neu", "c-neu"]],
       ["aigua", "mwQ7", a.op.aigua, L.Aigua, ["c-ko", "c-ok", "c-ok"]]].forEach(function (q) {
        f.appendChild(el("label", { text: t(q[1]) })); f.appendChild(xips(q[2], q[3], false, S[q[0]], null, q[4]));
      });
      f.appendChild(el("label", { text: t("mwQ8") }));
      S.grau = {};
      var grauBox = el("div", { class: "qd-ocult" }, [el("label", { text: t("mwQ8b") }), xips(a.op.grau || ["Lleu", "Molesta", "Em limita"], L.Grau, false, S.grau, null, ["c-mig", "c-s4", "c-ko"])]);
      f.appendChild(xips(a.op.mol, L.Mol, true, S.mol, function () { grauBox.classList.toggle("qd-ocult", !tria(S.mol).length); }));
      f.appendChild(grauBox);
      var com = el("textarea", { class: "re-in re-ta", maxlength: "200", rows: "2", placeholder: t("mwQ9ph"), "aria-label": t("mwQ9") });
      f.appendChild(el("label", { text: t("mwQ9") })); f.appendChild(com);
      var cons = null;
      if (!a.consent) {
        cons = el("input", { type: "checkbox", id: "mwcons" });
        f.appendChild(el("label", { class: "mw-cons", for: "mwcons" }, [cons, el("span", { text: t("mwCons") })]));
      }
      var err = el("div", { class: "err" }); f.appendChild(err);
      var env = el("button", { type: "button", class: "btn", text: t("mwEnviar"), onclick: function () {
        var o = { arribo: tria(S.arribo)[0], surto: tria(S.surto)[0], son: tria(S.son)[0], entreno: tria(S.entreno)[0], estres: Number(tria(S.est)[0] || 0),
          proper: tria(S.proper)[0] || "", aigua: tria(S.aigua)[0] || "", mol: tria(S.mol), grau: tria(S.grau)[0] || "", comentari: com.value, dia: a.diaW };
        if (!o.arribo || !o.surto || !o.son || !o.entreno || !o.estres) { err.textContent = t("mwFalta"); return; }
        if (cons && !cons.checked) { err.textContent = t("mwFaltaCons"); return; }
        if (cons) o.consent = true;
        err.textContent = ""; env.disabled = true;
        crida("masterWellness", Object.assign({ token: estat.token, veureCom: vc }, o)).then(function (r) {
          env.disabled = false;
          if (r.ok && r.prova) { window.alert(t("reProva")); return; }
          if (!r.ok) { err.textContent = terr(r.error); return; }
          window.alert(t("mwGracies")); estat.mwResum = true; carrega();
        });
      } });
      f.appendChild(env);
      return f;
    }
    function resumMeu(r) {   // v95 · «Com vaig»: barres de colors, constància i últims entrenos
      var c = el("div", { class: "caixa" }, [el("h2", { text: "📈 " + t("mwResumTit") })]);
      if (r.prova) { c.appendChild(el("div", { class: "gris", text: t("reProva") })); return c; }
      if (!r.n) { c.appendChild(el("div", { class: "gris", text: t("mwResumBuit") })); return c; }
      c.appendChild(el("div", { class: "mw-big", text: t("mwResumMillor").replace("{p}", r.millor) }));
      function barra(lbl, pct, cls, txt) {
        return el("div", { class: "mw-bar" }, [el("div", { class: "q-r" }, [el("span", { text: lbl }), el("strong", { text: txt || pct + " %" })]),
          el("div", { class: "mw-bar-f" }, [el("i", { class: cls, style: "width:" + Math.max(2, Math.min(100, pct)) + "%" })])]);
      }
      c.appendChild(barra(t("mwRMillor"), r.millor, "c-ok"));
      c.appendChild(barra(t("mwRSon"), r.bonSon, "c-ok"));
      c.appendChild(barra(t("mwRArribo"), r.esgotat, "c-ko"));
      c.appendChild(barra(t("mwRCap"), (r.estres - 1) / 4 * 100, r.estres <= 2 ? "c-ok" : (r.estres < 3.5 ? "c-mig" : "c-ko"), String(r.estres).replace(".", ",") + " / 5"));
      if (r.constancia) {
        var k = r.constancia, rb = el("div", { class: "mw-ratx" });
        if (k.ratxa > 0) {
          rb.appendChild(el("div", { class: "mw-rat", text: "🔥 " + t("mwRatxa").replace("{n}", k.ratxa) }));
          if (k.fita) rb.appendChild(el("div", { class: "mw-fita", text: "🏅 " + t("mwFita").replace("{n}", k.fita) }));
          if (k.propera) rb.appendChild(el("div", { class: "gris", text: t("mwPropera").replace("{x}", k.propera - k.ratxa).replace("{n}", k.propera) }));
          if (!k.aquesta) rb.appendChild(el("div", { class: "gris", text: t("mwAquesta") }));
        } else rb.appendChild(el("div", { class: "mw-rat", text: "🌱 " + t("mwRatxa0") }));
        if (k.millor > 1) rb.appendChild(el("div", { class: "gris", text: t("mwMillorR").replace("{n}", k.millor) }));
        rb.appendChild(el("div", { class: "gris mw-lleg", text: t("mwRatxaNota") }));
        c.appendChild(rb);
      }
      var ll = el("div", { class: "mw-ults" }, [el("div", { class: "gris", text: t("mwUltims") })]);
      var COL = { "Amb energia": "c-ok", "Normal": "c-mig", "Esgotat/da": "c-ko", "Millor": "c-ok", "Igual": "c-mig", "Més cansat/da": "c-ko" };
      (r.ultims || []).forEach(function (x) {
        ll.appendChild(el("div", { class: "mw-ult" }, [el("span", { class: "mw-d", text: x.diaTxt }),
          el("span", { class: "mw-p2 " + (COL[x.arribo] || ""), title: x.arribo }), el("span", { class: "mw-fl", text: "→" }),
          el("span", { class: "mw-p2 " + (COL[x.surto] || ""), title: x.surto }),
          el("span", { class: "mw-e c-s" + x.estres, text: String(x.estres) })]));
      });
      ll.appendChild(el("div", { class: "gris mw-lleg", text: t("mwLlegenda") }));
      c.appendChild(ll);
      return c;
    }
    function resumTec(r) {
      var c = el("div", {}, [el("h2", { class: "q-h", text: "🧘 " + t("mwTecTit") })]);
      if (!(r.sessions || []).length) { c.appendChild(el("div", { class: "caixa gris", text: t("mwResumBuit") })); return c; }
      r.sessions.forEach(function (s) {
        var cx = el("div", { class: "caixa re-c" }, [el("div", { class: "re-top" }, [el("b", { text: s.diaTxt }), el("span", { class: "re-et re-pr", text: s.n + " " + t("mwResp") })])]);
        [[t("mwTArriben"), s.esgotats], [t("mwTMillor"), s.millor], [t("mwTPitjor"), s.pitjor], [t("mwTDur"), s.dur], [t("mwTSuau"), s.suau],
         [t("mwTInt"), s.mesInt], [t("mwTMet"), s.mesMetres], [t("mwTTec"), s.mesTec], [t("mwTInseg"), s.insegurs]].forEach(function (x) {
          if (x[1]) cx.appendChild(el("div", { class: "q-r" }, [el("span", { text: x[0] }), el("span", { text: String(x[1]) })]));
        });
        cx.appendChild(el("div", { class: "q-r" }, [el("span", { text: t("mwRCap") }), el("span", { text: String(s.estres).replace(".", ",") + " / 5" })]));
        var det = el("details", { class: "re-hist" }, [el("summary", { text: t("mwPersones") })]);
        s.persones.forEach(function (p) {
          det.appendChild(el("div", { class: "mw-p" }, [el("b", { text: p.nom }),
            el("div", { class: "gris", text: [p.arribo + " → " + p.surto, t("mwCapC") + " " + p.estres + "/5", p.son, p.entreno, p.proper, p.aigua, p.mol ? "🩹 " + p.mol : ""].filter(Boolean).join(" · ") }),
            p.com ? el("div", { class: "re-nota", text: "«" + p.com + "»" }) : null]));
        });
        cx.appendChild(det);
        c.appendChild(cx);
      });
      return c;
    }
    function carrega() {
      Promise.all([crida("masterAvui", { token: estat.token, veureCom: vc }), crida("masterResum", { token: estat.token, veureCom: vc })]).then(function (rr) {
        if (estat.pestanya !== "wmaster") return;
        cont.textContent = "";
        var a = rr[0], r = rr[1];
        if (!a || !a.ok) { cont.appendChild(el("div", { class: "err", text: terr((a && a.error) || "xarxa") })); return; }
        if (a.sessio) cont.appendChild(el("div", { class: "caixa" }, [el("h2", { text: "🏊 " + t("mwAvuiTit") }), el("div", { class: "mw-ses", text: a.sessio.resum })]));
        var esMas = !a.tecnic || a.prova;
        if (a.confs) {
          var cf = el("div", { class: "caixa" }, [el("h2", { text: "🏊 " + t("mcTecTit") })]);
          [[t("mcTFisic"), a.confs.fisic], [t("mcTAigua"), a.confs.aigua], [t("mcTNo"), a.confs.no]].forEach(function (x) {
            cf.appendChild(el("div", { class: "q-r" }, [el("span", { text: x[0] }), el("strong", { text: String(x[1].length) })]));
            if (x[1].length) cf.appendChild(el("div", { class: "gris", text: x[1].join(", ") }));
          });
          if (!a.esDia) cf.appendChild(el("div", { class: "gris", text: t("mcNoDia") }));
          cont.appendChild(cf);
        }
        if (r && r.ok && r.tecnic) cont.appendChild(resumTec(r));
        if (esMas) {
          if (a.fet && !estat.mwRefer) {
            cont.appendChild(el("div", { class: "caixa" }, [el("div", { class: "ok gran", text: "✅ " + t("mwFet").replace("{d}", a.diaWTxt) }),
              el("button", { type: "button", class: "btn3", text: "✏️ " + t("mwRefer"), onclick: function () { estat.mwRefer = true; carrega(); } })]));
          } else cont.appendChild(formulari(a));
          estat.mwRefer = false;
          if (r && r.ok && !r.tecnic) cont.appendChild(resumMeu(r));
        }
        if (estat.mwResum) { estat.mwResum = false; var ult = cont.lastChild; if (ult && ult.scrollIntoView) setTimeout(function () { ult.scrollIntoView({ behavior: "smooth" }); }, 50); }
      });
    }
    carrega();
    return cont;
  }

  // 🤝 Reunions amb l'equip tècnic (v83)
  function vistaReunions() {
    var cont = el("div", { class: "reu" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var vc = estat.veureCom ? estat.veureCom.id : null;
    function dLl(k) { if (!/^\d{4}-\d{2}-\d{2}$/.test(k || "")) return k || ""; var d = dObj(k); return DSEM_LL[estat.idioma][d.getDay()] + " " + d.getDate() + " " + MESOS[estat.idioma][d.getMonth()]; }
    function estatEt(e) { var m = { "Pendent": ["reEPend", "re-pd"], "Proposada": ["reEProp", "re-pr"], "Canvi demanat": ["reECanvi", "re-pd"], "Confirmada": ["reEConf", "re-ok"], "Feta": ["reEFeta", "re-ft"], "Cancel·lada": ["reECanc", "re-ft"] }[e] || [e, "re-ft"];
      return el("span", { class: "re-et " + m[1], text: t(m[0]) }); }
    function accio(op, dades, ok) {
      return crida("reunioAccio", Object.assign({ token: estat.token, veureCom: vc, op: op }, dades)).then(function (r) {
        if (r.ok && r.prova) { window.alert(t("reProva")); return; }
        if (!r.ok) { window.alert(terr(r.error)); return; }
        if (ok) ok(); carrega();
      });
    }
    function quan(x) { return x.data ? dLl(x.data) + " · " + x.hora + (x.lloc ? " · " + x.lloc : "") + (x.aten ? " · " + t("reAmb") + " " + x.aten : "") : ""; }
    function fila(a, b) { return b ? el("div", { class: "q-r" }, [el("span", { text: a }), el("span", { text: b })]) : null; }

    function targetaFamilia(x) {
      var c = el("div", { class: "caixa re-c" }, [el("div", { class: "re-top" }, [el("b", { text: x.tema }), estatEt(x.estat)]),
        el("div", { class: "gris", text: x.nom + (x.creada ? " · " + t("reDemanada") + " " + x.creada.split("-").reverse().slice(0, 2).join("/") : "") })]);
      if (x.data && (x.estat === "Proposada" || x.estat === "Confirmada")) c.appendChild(el("div", { class: "re-quan", text: "📅 " + quan(x) }));
      if (x.disp) c.appendChild(el("div", { class: "gris", text: t("reDisp") + ": " + x.disp + (x.pref && x.pref !== "Indiferent" ? " · " + t("rePrefC").toLowerCase() + ": " + x.pref : "") }));
      if (x.estat === "Pendent") c.appendChild(el("div", { class: "gris", text: t("rePendTxt") }));
      if (x.estat === "Canvi demanat") c.appendChild(el("div", { class: "gris", text: t("reCanviTxt") }));
      var bt = el("div", { class: "re-bt" });
      if (x.estat === "Proposada") {
        bt.appendChild(el("button", { type: "button", class: "btn", text: "✅ " + t("reConfirmo"), onclick: function () { accio("confirmar", { id: x.id }); } }));
        bt.appendChild(el("button", { type: "button", class: "btn3", text: "🔁 " + t("reAltreDia"), onclick: function () {
          var n = window.prompt(t("reAltreDiaQ"), ""); if (n === null) return; accio("canvi", { id: x.id, nota: n }); } }));
      }
      if (x.estat === "Confirmada") bt.appendChild(el("button", { type: "button", class: "btn3", text: "🔁 " + t("reAltreDia"), onclick: function () {
          var n = window.prompt(t("reAltreDiaQ"), ""); if (n === null) return; accio("canvi", { id: x.id, nota: n }); } }));
      if (["Pendent", "Proposada", "Canvi demanat", "Confirmada"].indexOf(x.estat) >= 0)
        bt.appendChild(el("button", { type: "button", class: "btn2", text: t("reCancel"), onclick: function () { if (window.confirm(t("reCancelSeg"))) accio("cancellar", { id: x.id }); } }));
      if (bt.childNodes.length) c.appendChild(bt);
      return c;
    }

    function formulari(r) {
      var obertes = (r.reunions || []).filter(function (x) { return ["Pendent", "Proposada", "Canvi demanat", "Confirmada"].indexOf(x.estat) >= 0; });
      var lliures = (r.persones || []).filter(function (p) { return !obertes.some(function (x) { return x.idCnn === p.id; }); });
      var f = el("div", { class: "caixa re-f" }, [el("h2", { text: t("reNova") }), el("p", { class: "gris", text: t("reIntro") })]);
      if (!lliures.length) { f.appendChild(el("div", { class: "gris", text: t("reJaOberta") })); return f; }
      var selP = null;
      if (lliures.length > 1) {
        selP = el("select", { class: "re-in", "aria-label": t("rePer") });
        lliures.forEach(function (p) { selP.appendChild(el("option", { value: p.id, text: p.nom })); });
        f.appendChild(el("label", { text: t("rePer") })); f.appendChild(selP);
      } else f.appendChild(el("div", { class: "gris", text: t("rePer") + ": " + lliures[0].nom }));
      var selT = el("select", { class: "re-in", "aria-label": t("reTema") });
      selT.appendChild(el("option", { value: "", text: t("reTria") }));
      (r.temes || []).forEach(function (x) { selT.appendChild(el("option", { value: x, text: x })); });
      f.appendChild(el("label", { text: t("reTema") })); f.appendChild(selT);
      var nota = el("textarea", { class: "re-in re-ta", maxlength: "200", rows: "3", placeholder: t("reNotaPh"), "aria-label": t("reNota") });
      f.appendChild(el("label", { text: t("reNota") })); f.appendChild(nota);
      f.appendChild(el("div", { class: "re-av", text: "🔒 " + t("reNoDades") }));
      function chips(llista, sel) {
        return el("div", { class: "re-chips" }, llista.map(function (x) {
          var b = el("button", { type: "button", class: "re-ch", "aria-pressed": "false", text: x, onclick: function () { sel[x] = !sel[x]; b.classList.toggle("on", !!sel[x]); b.setAttribute("aria-pressed", sel[x] ? "true" : "false"); } });
          return b;
        }));
      }
      var pref = {}, fr = {}, ordreDies = r.dies || ["Dl", "Dt", "Dc", "Dj", "Dv"], ultDe = "17:00", ultFins = "19:30";
      var NOMDIA = { Dl: "dilluns", Dt: "dimarts", Dc: "dimecres", Dj: "dijous", Dv: "divendres" };
      var caixaFr = el("div", { class: "re-frs" });
      function pintaFr() {
        caixaFr.textContent = "";
        ordreDies.forEach(function (d) {
          var x = fr[d]; if (!x) return;
          var de = el("input", { type: "time", class: "re-in", value: x.de, step: "900", "aria-label": t("reDe") + " " + d, oninput: function () { x.de = ultDe = de.value; } });
          var fi = el("input", { type: "time", class: "re-in", value: x.fins, step: "900", "aria-label": t("reFins") + " " + d, oninput: function () { x.fins = ultFins = fi.value; } });
          caixaFr.appendChild(el("div", { class: "re-fr" }, [el("b", { text: estat.idioma === "es" ? ({ Dl: "lunes", Dt: "martes", Dc: "miércoles", Dj: "jueves", Dv: "viernes" })[d] : NOMDIA[d] }),
            el("div", { class: "re-2" }, [el("label", {}, [t("reDe"), de]), el("label", {}, [t("reFins"), fi])])]));
        });
      }
      f.appendChild(el("label", { text: t("reDies") }));
      f.appendChild(el("div", { class: "re-chips" }, ordreDies.map(function (d) {
        var b = el("button", { type: "button", class: "re-ch", "aria-pressed": "false", text: d, onclick: function () {
          if (fr[d]) delete fr[d]; else fr[d] = { de: ultDe, fins: ultFins };
          b.classList.toggle("on", !!fr[d]); b.setAttribute("aria-pressed", fr[d] ? "true" : "false"); pintaFr(); } });
        return b;
      })));
      f.appendChild(el("div", { class: "gris re-pet", text: t("reFrTxt") }));
      f.appendChild(caixaFr);
      if ((r.tecnics || []).length) {
        f.appendChild(el("label", { text: t("rePref") }));
        f.appendChild(chips(r.tecnics, pref));
        f.appendChild(el("div", { class: "gris re-pet", text: t("rePrefTxt") }));
      }
      var format = "Indiferent";
      f.appendChild(el("label", { text: t("reFormat") }));
      var fb = el("div", { class: "re-chips" });
      (r.formats || []).forEach(function (x) {
        var b = el("button", { type: "button", class: "re-ch" + (x === format ? " on" : ""), text: x, onclick: function () { format = x; Array.prototype.forEach.call(fb.childNodes, function (z) { z.classList.toggle("on", z === b); }); } });
        fb.appendChild(b);
      });
      f.appendChild(fb);
      f.appendChild(el("div", { class: "re-av re-avb", text: "ℹ️ " + t("reGarantia") }));
      var err = el("div", { class: "err" });
      f.appendChild(err);
      var env = el("button", { type: "button", class: "btn", text: t("reEnviar"), onclick: function () {
        var franges = ordreDies.filter(function (k) { return fr[k]; }).map(function (k) { return { dia: k, de: fr[k].de, fins: fr[k].fins }; });
        var pr = Object.keys(pref).filter(function (k) { return pref[k]; });
        if (!selT.value) { err.textContent = t("reFaltaTema"); return; }
        if (!franges.length) { err.textContent = t("reFaltaDisp"); return; }
        if (franges.some(function (x) { return !x.de || !x.fins || x.de >= x.fins; })) { err.textContent = t("reFaltaFranja"); return; }
        err.textContent = ""; env.disabled = true;
        accio("demanar", { idCnn: selP ? selP.value : lliures[0].id, tema: selT.value, nota: nota.value, franges: franges, pref: pr, format: format }, function () { window.alert(t("reEnviada")); })
          .then(function () { env.disabled = false; });
      } });
      f.appendChild(env);
      return f;
    }

    function targetaTecnic(x, r) {
      var c = el("div", { class: "caixa re-c" }, [el("div", { class: "re-top" }, [el("b", { text: (x.nom || "—") + " · " + x.tema }), estatEt(x.estat)])]);
      [fila(t("reQui"), x.qui + (x.rol ? " (" + x.rol.toLowerCase() + ")" : "")), fila(t("reDisp"), x.disp), fila(t("rePrefC"), x.pref), fila(t("reFormat"), x.format),
       fila(t("reDemanadaEl"), x.creada ? x.creada.split("-").reverse().join("/") : "")].forEach(function (z) { if (z) c.appendChild(z); });
      if (x.nota) c.appendChild(el("div", { class: "re-nota", text: "«" + x.nota + "»" }));
      if (x.resposta) c.appendChild(el("div", { class: "re-nota", text: "🔁 " + x.resposta }));
      if (x.data && (x.estat === "Proposada" || x.estat === "Confirmada")) c.appendChild(el("div", { class: "re-quan", text: "📅 " + quan(x) }));
      if (["Pendent", "Canvi demanat", "Proposada", "Confirmada"].indexOf(x.estat) < 0) return c;
      var obre = x.estat === "Pendent" || x.estat === "Canvi demanat";
      var fd = el("input", { type: "date", class: "re-in", value: x.data || "", "aria-label": t("reData") });
      var fh = el("input", { type: "time", class: "re-in", value: x.hora || "", step: "300", "aria-label": t("reHora") });
      var fl = el("input", { type: "text", class: "re-in", value: x.lloc || (x.format === "Telèfon" ? "Per telèfon" : "Piscina"), maxlength: "60", "aria-label": t("reLloc") });
      var fa = el("select", { class: "re-in", "aria-label": t("reAten") });
      var prefer = x.aten || String(x.pref || "").split(", ")[0];
      (r.tecnics || []).forEach(function (n) { var o = el("option", { value: n, text: n }); if (n === prefer) o.selected = true; fa.appendChild(o); });
      var err = el("div", { class: "err" });
      var form = el("div", { class: "re-pf" + (obre ? "" : " amagat") }, [
        el("div", { class: "re-2" }, [el("label", {}, [t("reData"), fd]), el("label", {}, [t("reHora"), fh])]),
        el("label", {}, [t("reLloc"), fl]), el("label", {}, [t("reAten"), fa]), err,
        el("button", { type: "button", class: "btn", text: t("reProposar"), onclick: function () {
          if (!fd.value || !fh.value) { err.textContent = t("reFaltaData"); return; }
          accio("proposar", { id: x.id, data: fd.value, hora: fh.value, lloc: fl.value, aten: fa.value });
        } })]);
      c.appendChild(form);
      var bt = el("div", { class: "re-bt" });
      if (!obre) bt.appendChild(el("button", { type: "button", class: "btn3", text: "📅 " + t("reCanviarData"), onclick: function () { form.classList.toggle("amagat"); } }));
      if (x.estat === "Confirmada") bt.appendChild(el("button", { type: "button", class: "btn3", text: "✔️ " + t("reFeta"), onclick: function () { accio("feta", { id: x.id }); } }));
      bt.appendChild(el("button", { type: "button", class: "btn2", text: t("reCancel"), onclick: function () { if (window.confirm(t("reCancelSeg"))) accio("cancellar", { id: x.id }); } }));
      c.appendChild(bt);
      return c;
    }

    function dibuixa(r) {
      cont.textContent = "";
      if (!r || !r.ok) { cont.appendChild(el("div", { class: "err", text: terr((r && r.error) || "xarxa") })); return; }
      if (r.prova) { cont.appendChild(el("div", { class: "caixa gris", text: t("reProva") })); return; }
      cont.appendChild(el("h1", { class: "re-h1", text: "🤝 " + t("reunio") }));
      var rs = r.reunions || [];
      if (r.tecnic) {
        var grups = [["reGPend", ["Pendent", "Canvi demanat"]], ["reGProp", ["Proposada"]], ["reGConf", ["Confirmada"]]];
        grups.forEach(function (g) {
          var xs = rs.filter(function (x) { return g[1].indexOf(x.estat) >= 0; }).sort(function (a, b) { return String(a.data || a.creada).localeCompare(String(b.data || b.creada)); });
          cont.appendChild(el("h3", { class: "q-h", text: t(g[0]) + " (" + xs.length + ")" }));
          if (!xs.length) cont.appendChild(el("div", { class: "gris", text: t("reCap") }));
          xs.forEach(function (x) { cont.appendChild(targetaTecnic(x, r)); });
        });
        var hist = rs.filter(function (x) { return x.estat === "Feta" || x.estat === "Cancel·lada"; });
        if (hist.length) {
          var det = el("details", { class: "re-hist" }, [el("summary", { text: t("reHist") + " (" + hist.length + ")" })]);
          hist.forEach(function (x) { det.appendChild(targetaTecnic(x, r)); });
          cont.appendChild(det);
        }
        return;
      }
      rs.filter(function (x) { return x.estat !== "Feta" && x.estat !== "Cancel·lada"; }).forEach(function (x) { cont.appendChild(targetaFamilia(x)); });
      cont.appendChild(formulari(r));
      var hist2 = rs.filter(function (x) { return x.estat === "Feta" || x.estat === "Cancel·lada"; });
      if (hist2.length) {
        var d2 = el("details", { class: "re-hist" }, [el("summary", { text: t("reHist") + " (" + hist2.length + ")" })]);
        hist2.forEach(function (x) { d2.appendChild(targetaFamilia(x)); });
        cont.appendChild(d2);
      }
    }
    function carrega() {
      crida("reunions", { token: estat.token, veureCom: vc }).then(function (r) {
        if (estat.pestanya === "reunions" && cont.isConnected !== false) dibuixa(r);
      });
    }
    carrega();
    return cont;
  }

  function vistaQuotes() {
    var cont = el("div", { class: "qt" }, [el("div", { class: "carrega", text: t("carregant") })]);
    function eur(x) { return (Math.round(Number(x || 0) * 100) / 100).toLocaleString(estat.idioma === "es" ? "es-ES" : "ca-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €"; }
    function dataTxt(k) { if (!k) return ""; var p = String(k).slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] : k; }
    function dataLlarga(k) { if (!k) return ""; var p = String(k).split("-"); return p.length === 3 ? Number(p[2]) + " " + MESOS[estat.idioma][Number(p[1]) - 1].toLowerCase() : k; }
    var SIMB = { p: "✓", v: "✗", r: "⏳", d: "↩", f: "·", n: "–", b: "B" };
    function fila(a, b) { return b ? el("div", { class: "q-r" }, [el("span", { text: a }), el("span", { text: b })]) : null; }
    function compres(c, x) {
      c.appendChild(el("h3", { class: "q-h", text: t("qBot") }));
      if (!x.compres || !x.compres.length) { c.appendChild(el("div", { class: "gris", text: t("qBotCap") })); return; }
      x.compres.forEach(function (b) {
        var foto = b.img ? el("img", { class: "q-bi", src: b.img, alt: "", loading: "lazy" }) : el("span", { class: "q-bi q-bi0", "aria-hidden": "true", text: "🛍️" });
        if (b.img) foto.addEventListener("error", function () { if (foto.parentNode) foto.parentNode.replaceChild(el("span", { class: "q-bi q-bi0", "aria-hidden": "true", text: "🛍️" }), foto); });
        c.appendChild(el("div", { class: "q-bv" }, [foto,
          el("div", { class: "q-bt" }, [el("b", { text: b.article }), el("span", { class: "gris", text: dataTxt(b.data) + (b.talla && !/^[uú]nica$/i.test(b.talla) ? " · talla " + b.talla : "") + (b.qty > 1 ? " · ×" + b.qty : "") + (b.compartida ? " · " + t("qBotComp") : "") })]),
          el("div", { class: "q-be" }, [el("span", { text: eur(b.total) }), el("span", { class: b.pagat ? "q-pg" : "q-pd", text: b.pagat ? t("qBotPagat") : t("qBotPend") })])]));
      });
    }
    function targeta(x, avis) {
      var c = el("div", { class: "caixa q-c" }, [el("h2", { text: t("qTit") + (x.nom ? " · " + x.nom : "") })]);
      if (x.sense) { c.appendChild(el("p", { class: "gris", text: t("qSense") })); compres(c, x); c.appendChild(avis()); return c; }
      [fila(t("qModalitat"), x.modalitat), fila(t("qForma"), [x.forma, x.mitja].filter(Boolean).join(" · ")), fila(t("qDesc"), x.descompte),
       x.particular ? null : fila(t("qRebut"), x.import ? eur(x.import) : ""),
       x.particular ? null : fila(t("qPropera"), x.propera ? dataLlarga(x.propera.data) + " · " + eur(x.propera.import) : (x.totPagat ? t("qPagada") : ""))].forEach(function (f) { if (f) c.appendChild(f); });
      if (x.inclou) c.appendChild(el("div", { class: "q-inc" }, [el("b", { text: t("qInclou") + ": " }), el("span", { text: x.inclou })]));
      if (x.baixa) c.appendChild(el("div", { class: "q-av", text: t("qBaixa").replace("{d}", x.baixa) }));
      if (x.pendent > 0) c.appendChild(el("div", { class: "q-av", text: t("qPendent").replace("{x}", eur(x.pendent)) + (x.extres > 0 ? " " + t("qExtres").replace("{x}", eur(x.extres)) : "") }));
      else c.appendChild(el("div", { class: "q-ok", text: t("qAlDia") }));
      if (x.intensiu) c.appendChild(el("div", { class: "q-ok", text: "☀️ " + t("qIntensiu") }));
      if (x.particular) c.appendChild(el("div", { class: "q-inc" }, [el("b", { text: t("qPart") + ": " }),
        el("span", { text: t("qPartTxt").replace("{s}", x.particular.sessions).replace("{h}", x.particular.hores).replace("{e}", eur(x.particular.hores * x.particular.preu)) })]));
      if (x.mesos && x.mesos.length) {
        c.appendChild(el("h3", { class: "q-h", text: t("qMapa") }));
        c.appendChild(el("div", { class: "q-mg" }, x.mesos.map(function (m) {
          return el("div", { class: "q-m qe-" + (m.e || "x") }, [el("span", { text: m.m }), el("b", { text: SIMB[m.e] || " " })]);
        })));
        c.appendChild(el("div", { class: "gris q-ll", text: t("qLlegenda") }));
      }
      c.appendChild(el("h3", { class: "q-h", text: t("qMovs") }));
      if (!x.movs || !x.movs.length) c.appendChild(el("div", { class: "gris", text: t("qCap") }));
      else x.movs.forEach(function (m) {
        var desc = m.concepte + (m.detall ? ": " + m.detall : "") + (m.mes ? " (" + m.mes + ")" : "");
        var imp = m.pagament ? t("qPagat") + " " + eur(m.pagament) : (m.carrec ? t("qCarrec") + " " + eur(m.carrec) : "");
        c.appendChild(el("div", { class: "q-mv" }, [el("span", { class: "q-d", text: dataTxt(m.data) }), el("span", { class: "q-t", text: desc }), el("span", { class: "q-i" + (m.pagament ? " ok" : " ko"), text: imp })]));
      });
      compres(c, x);
      c.appendChild(avis());
      return c;
    }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r || !r.ok) { cont.appendChild(el("div", { class: "err", text: terr((r && r.error) || "xarxa") })); return; }
      var avis = function () { return el("div", { class: "q-nt", text: t("qAvis").replace("{tel}", r.tel || "") }); };
      if (r.menor) { cont.appendChild(el("div", { class: "caixa gris", text: t("qMenor") })); return; }
      if (r.sensedades || r.prova) { cont.appendChild(el("div", { class: "caixa gris", text: t("qSenseDades") })); return; }
      if (r.llista && r.llista.length) {
        var sel = el("select", { "aria-label": t("qTria") });
        r.llista.forEach(function (x) { var o = el("option", { value: x.id, text: x.nom + " (" + x.id + ")" }); if (r.persones[0] && r.persones[0].id === x.id) o.selected = true; sel.appendChild(o); });
        sel.addEventListener("change", function () { estat.qSel = sel.value; carrega(); });
        cont.appendChild(el("div", { class: "q-sel" }, [sel]));
      }
      var ps = r.persones || [];
      if (!ps.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("qSense") })); return; }
      if (ps.length > 1 && !r.llista) {
        if (!estat.qFill || !ps.some(function (x) { return x.id === estat.qFill; })) estat.qFill = ps[0].id;
        cont.appendChild(el("div", { class: "q-tabs" }, ps.map(function (x) {
          return el("button", { type: "button", class: "q-tab" + (x.id === estat.qFill ? " on" : ""), text: x.nom || x.id, onclick: function () { estat.qFill = x.id; dibuixa(r); } });
        })));
      }
      var x = ps.length > 1 && !r.llista ? ps.filter(function (p) { return p.id === estat.qFill; })[0] : ps[0];
      cont.appendChild(targeta(x, avis));
      if (r.actualitzat) cont.appendChild(el("div", { class: "gris q-ll", text: t("qActual").replace("{d}", r.actualitzat) }));
    }
    function carrega() {
      crida("quotes", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, idCnn: estat.qSel || null }).then(function (r) {
        if (estat.pestanya === "quotes" && cont.isConnected !== false) dibuixa(r);
      });
    }
    carrega();
    return cont;
  }

  function vistaAssistencia() {
    var cont = el("div", { class: "cal" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var mostraTot = false;
    function estatFila(f) {
      if (f.present) {
        if (/tard i/i.test(f.punt)) return ["as-t", t("pTardAbans")];
        if (/tard/i.test(f.punt)) return ["as-t", t("pTard")];
        if (/abans/i.test(f.punt)) return ["as-t", t("pAbans")];
        return ["as-ok", t("asPresent")];
      }
      if (f.comp) return ["as-cp", "🏆 " + t("asComp")];   // v122: era en una competició
      return (/avisat/i.test(f.punt) || f.app) ? ["as-av", t("asFaltaAv")] : ["as-no", t("asFalta")];
    }
    function pct(a, b) { return b ? Math.round(a / b * 100) + "%" : "—"; }
    // v117 · «💧 Aigua · Federats petits» / «🏋️ Físic · Físic petits»
    function nomSessio(f) { if (f.sint) return "🏆 " + f.comp; return (f.tipus === "fisic" ? t("asFisic") : t("asAigua")) + " · " + f.grup.replace(/^(Dl|Dt|Dc|Dj|Dv|Ds|Dg)\s+/, "").replace(/·\s*F[ií]sic\s+/i, "· "); }
    function clauEstat(f) {
      if (f.present) return /tard i/i.test(f.punt) ? "tardabans" : (/tard/i.test(f.punt) ? "tard" : (/abans/i.test(f.punt) ? "abans" : "present"));
      return /avisat/i.test(f.punt) ? "avisat" : "falta";
    }
    // v117 · l'admin pot canviar l'estat (es desa a Inscripcions › Assistència)
    function editor(f, sel) {
      var ara = clauEstat(f), msgEl = el("div", { class: "gris" });
      var bts = el("div", { class: "as-ed" }, ["present", "tard", "abans", "tardabans", "avisat", "falta"].map(function (k) {
        return el("button", { type: "button", class: k === ara ? "on" : "", text: t("asOp_" + k), onclick: function () {
          if (k === ara) return;
          Array.prototype.forEach.call(bts.querySelectorAll("button"), function (b) { b.disabled = true; });
          msgEl.textContent = t("carregant");
          crida("assistenciaEdita", { token: estat.token, idCnn: sel.id, data: f.data, grup: f.grup, estat: k }).then(function (r) {
            if (!r.ok) { msgEl.textContent = terr(r.error); Array.prototype.forEach.call(bts.querySelectorAll("button"), function (b) { b.disabled = false; }); return; }
            msgEl.textContent = t("asDesat"); carrega();
          });
        } });
      }));
      return el("div", { class: "as-edc" }, [el("div", { class: "gris as-edt", text: t("asCanvia") }), bts, msgEl]);
    }
    function calAssist(fs, mesos, sel) {
      if (!estat.asMes || mesos.indexOf(estat.asMes) < 0) estat.asMes = mesos[0];
      var mk = estat.asMes, y = Number(mk.slice(0, 4)), m = Number(mk.slice(5, 7));
      var i = mesos.indexOf(mk);
      var l = fs.filter(function (f) { return f.data.slice(0, 7) === mk; });
      function compta(x) { return x.filter(function (f) { return !f.sint && (f.present || f.comp); }).length; }
      function nReals(x) { return x.filter(function (f) { return !f.sint; }).length; }   // v125: els dies de competició sense sessió no compten
      cont.appendChild(el("div", { class: "cal-nav" }, [
        el("button", { type: "button", class: "cal-fl", "aria-label": "‹", text: "‹", disabled: i >= mesos.length - 1, onclick: function () { estat.asMes = mesos[i + 1]; estat.asDia = null; dibuixa(ultimaR); } }),
        el("strong", { text: MESOS[estat.idioma][m - 1] + " " + y + " · " + pct(compta(l), nReals(l)) }),
        el("button", { type: "button", class: "cal-fl", "aria-label": "›", text: "›", disabled: i <= 0, onclick: function () { estat.asMes = mesos[i - 1]; estat.asDia = null; dibuixa(ultimaR); } })
      ]));
      var g = el("div", { class: "cal-graella" });
      (estat.idioma === "es" ? ["L", "M", "X", "J", "V", "S", "D"] : ["DL", "DT", "DC", "DJ", "DV", "DS", "DG"]).forEach(function (n) { g.appendChild(el("div", { class: "cal-gcap", text: n })); });
      var off = (new Date(y, m - 1, 1).getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
      for (var b = 0; b < off; b++) g.appendChild(el("div", { class: "cal-gbuit" }));
      for (var d = 1; d <= nd; d++) (function (d) {
        var dk = mk + "-" + ("0" + d).slice(-2);
        var del = l.filter(function (f) { return f.data === dk; });
        var cls = "";
        if (del.length) {
          var es = del.map(function (f) { return estatFila(f)[0]; });
          cls = es.indexOf("as-no") >= 0 ? "as-no" : (es.indexOf("as-av") >= 0 ? "as-av" : (es.indexOf("as-t") >= 0 ? "as-t" : (es.indexOf("as-cp") >= 0 ? "as-cp" : "as-ok")));
        }
        g.appendChild(el("button", { type: "button", class: "cal-gdia " + cls + (dk === estat.asDia ? " sel" : ""), disabled: !del.length, "aria-label": dk,
          onclick: function () { estat.asDia = dk; dibuixa(ultimaR); } }, [el("span", { text: String(d) })]));
      })(d);
      cont.appendChild(g);
      cont.appendChild(el("div", { class: "as-lleg gris" }, [["as-ok", t("asPresent")], ["as-t", "⏰ " + t("asTardC")], ["as-cp", "🏆 " + t("asComp")], ["as-av", t("asFaltaAv")], ["as-no", t("asFalta")]].map(function (x) {
        return el("span", {}, [el("span", { class: "as-q " + x[0] }), x[1].replace(/^\S+\s/, "")]); })));
      var dia = estat.asDia && estat.asDia.slice(0, 7) === mk ? estat.asDia : null;
      if (dia) {
        var caixa = el("div", { class: "caixa" }, [el("h2", { text: dCurt(dia) + " " + MESOS[estat.idioma][m - 1] })]);
        l.filter(function (f) { return f.data === dia; }).sort(function (a, b) { return (a.tipus === "fisic") - (b.tipus === "fisic"); }).forEach(function (f) {
          var e = estatFila(f);
          caixa.appendChild(el("div", { class: "as-f" }, [el("div", { text: nomSessio(f) }), el("span", { class: "as-x " + e[0], text: e[1] })]));
          if (ultimaR && ultimaR.admin && !f.sint) caixa.appendChild(editor(f, sel));
        });
        cont.appendChild(caixa);
      } else cont.appendChild(el("div", { class: "gris", text: t("asToca") }));
    }
    var ultimaR = null;
    function dibuixa(r) {
      ultimaR = r;
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      // v118 · també es pot avisar des d'Assistència (no només des d'Avui)
      var di = estat.inici || {};
      if (di.rol !== "ADMIN" && di.rol !== "TECNIC" && potAvisarD(di)) {
        var fa = (di.faltes || []).map(function (f) {
          return el("div", { class: "falta" }, [el("div", {}, [el("strong", { text: ((di.fills || []).length > 1 ? f.nom + " · " : "") + f.tipus + (f.sessio ? " (" + t(f.sessio === "fisic" ? "sesNomesF" : "sesNomesA") + ")" : "") + " · " + dCurt(f.data) }),
            el("div", { class: "gris", text: f.motiu + (f.perPares ? " (" + t("perPares") + ")" : "") })])]);
        });
        cont.appendChild(el("div", { class: "caixa" }, [el("h2", { text: t("avisarTit") })].concat(fa.length ? fa : [el("span", { class: "gris", text: t("avisarTxt") })])
          .concat([el("button", { type: "button", class: "btn3", text: "📢 " + t("avisarBtn"), onclick: pantallaAvisar })])));
      }
      if (r.tecnic) { cont.appendChild(el("div", { class: "caixa gris", text: t("asTecnic") })); return; }
      if (r.llista) cont.appendChild(selectorTecnic(r, function () { dibuixa(r); }));
      if (!r.nedadors.length) { cont.appendChild(el("div", { class: "caixa gris", text: r.majors ? t("asMajors") : t("asBuit") })); return; }
      var sel = r.nedadors.filter(function (n) { return n.id === estat.asSel; })[0] || r.nedadors[0];
      if (r.nedadors.length > 1) cont.appendChild(el("div", { class: "cal-zoom as-sel" }, r.nedadors.map(function (n) {
        return el("button", { type: "button", class: n.id === sel.id ? "on" : "", text: String(n.nom).split(" ")[0], onclick: function () { estat.asSel = n.id; dibuixa(r); } });
      })));
      var fs = sel.files;
      // v125: dies de competició sense cap sessió (caps de setmana…): surten al calendari i a la llista, però no compten al %
      var ambSes = {}; fs.forEach(function (f) { ambSes[f.data] = 1; });
      var fsTot = fs.concat((sel.comps || []).filter(function (c) { return !ambSes[c.data]; })
        .map(function (c) { return { data: c.data, grup: c.nom, tipus: "comp", present: false, punt: "", app: "", comp: c.nom, sint: true }; }))
        .sort(function (a, b) { return b.data.localeCompare(a.data); });
      if (!fsTot.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("asBuit") })); return; }
      var mesK = fsTot[0].data.slice(0, 7);
      var delMes = fs.filter(function (f) { return f.data.slice(0, 7) === mesK; });
      function compta(l) { return l.filter(function (f) { return f.present || f.comp; }).length; }
      var tard = fs.filter(function (f) { return f.present && /tard/i.test(f.punt); }).length;
      var abans = fs.filter(function (f) { return f.present && /abans/i.test(f.punt); }).length;
      cont.appendChild(el("div", { class: "as-res" }, [
        el("div", { class: "as-n" }, [el("strong", { text: pct(compta(delMes), delMes.length) }), el("span", { text: t("asMes") }), el("span", { class: "gris", text: compta(delMes) + " " + t("asDe") + " " + delMes.length })]),
        el("div", { class: "as-n" }, [el("strong", { text: pct(compta(fs), fs.length) }), el("span", { text: t("asTemp") }), el("span", { class: "gris", text: compta(fs) + " " + t("asDe") + " " + fs.length })])
      ]));
      if (tard || abans) cont.appendChild(el("div", { class: "caixa" }, [
        el("div", { class: "conv-h" }, [el("span", { text: t("asTard") }), el("strong", { text: String(tard) })]),
        el("div", { class: "conv-h" }, [el("span", { text: t("asAbans") }), el("strong", { text: String(abans) })])]));
      var mesos = [];
      fsTot.forEach(function (f) { var k = f.data.slice(0, 7); if (mesos.indexOf(k) < 0) mesos.push(k); });
      var vista = estat.asVista || "cal";
      var tog = el("div", { class: "cal-zoom as-tog" }, [["cal", "🗓️ " + t("calendari")], ["llista", "☰ " + t("asLlista")]].map(function (z) {
        return el("button", { type: "button", class: vista === z[0] ? "on" : "", text: z[1], onclick: function () { estat.asVista = z[0]; dibuixa(r); } });
      }));
      cont.appendChild(tog);
      if (vista === "cal") { calAssist(fsTot, mesos, sel); cont.appendChild(el("div", { class: "gris", text: t("asTxt") })); return; }
      (mostraTot ? mesos : mesos.slice(0, 2)).forEach(function (mk) {
        var l = fsTot.filter(function (f) { return f.data.slice(0, 7) === mk; }), lr = l.filter(function (f) { return !f.sint; });
        var caixa = el("div", { class: "caixa" }, [el("h2", { text: MESOS[estat.idioma][Number(mk.slice(5)) - 1] + " " + mk.slice(0, 4) + " · " + pct(compta(lr), lr.length) })]);
        l.forEach(function (f) {
          var e = estatFila(f);
          caixa.appendChild(el("div", { class: "as-f" }, [
            el("div", {}, [el("strong", { text: dCurt(f.data) }), el("div", { class: "gris", text: nomSessio(f) })]),
            el("span", { class: "as-x " + e[0], text: e[1] })]));
        });
        cont.appendChild(caixa);
      });
      if (!mostraTot && mesos.length > 2) cont.appendChild(el("button", { type: "button", class: "btn3", text: t("asMesBtn"), onclick: function () { mostraTot = true; dibuixa(r); } }));
      cont.appendChild(el("div", { class: "gris", text: t("asTxt") }));
    }
    function carrega() {
      cridaRapida("assistencia", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, idCnn: estat.tecSel || null }, function (r) {
        if (estat.pestanya === "assistencia" && cont.isConnected) dibuixa(r);
      });
    }
    recarregaTec = carrega;
    carrega();
    return cont;
  }

  // ---------- Convocatòries ----------
  function clauNom(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim(); }
  function convDe(e) {
    var cs = ((dades() || {}).convs || []).filter(function (c) { return c.data <= e.fi && (c.fi || c.data) >= e.inici; });
    if (!cs.length) return null;
    var ke = clauNom(e.nom);
    var bo = cs.filter(function (c) { var kc = clauNom(c.nom); return kc.indexOf(ke) >= 0 || ke.indexOf(kc) >= 0 ||
      kc.split(" ").filter(function (w) { return w.length > 3 && ke.split(" ").indexOf(w) >= 0; }).length >= 2; });
    return bo[0] || (cs.length === 1 ? cs[0] : null);
  }
  function txtTr(v) { return { porto: t("trPorto"), lloc: t("trLloc"), necessita: t("trNecessita"), sol: t("trSol") }[v] || v || "—"; }
  function dataLlarga(k) { var x = dObj(k); return dCurt(k) + " " + MESOS[estat.idioma][x.getMonth()]; }

  // Competicions de diversos dies: proves agrupades per dia (dia, convocatòria i escalfament llegits de les notes «Dv 04/12 - conv. 07:30, esc. 07:45; final 17:26 si es classifica»)
  // v88 · convocatòries: dia de cada prova (de les notes «Dj 10/12» o de l'hora «2026-12-10 10:08»), ordre de prova i nom curt
  function diaProva(c, p) {
    var anyC = Number(String(c.data || "").slice(0, 4)) || new Date().getFullYear(), mesC = Number(String(c.data || "").slice(5, 7)) || 1;
    var h = String(p.hora || ""), iso = /(\d{4})-(\d{2})-(\d{2})/.exec(h);
    if (iso) return iso[1] + "-" + iso[2] + "-" + iso[3];
    var d = /(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/.exec(h) || /\b(?:Dl|Dt|Dc|Dj|Dv|Ds|Dg|Lu|Ma|Mi|Ju|Vi|Sá|Sa|Do)\.?\s*(\d{1,2})\/(\d{1,2})/i.exec(String(p.notes || "")) || /\b(\d{1,2})\/(\d{1,2})\b/.exec(String(p.notes || ""));
    if (!d) return "";
    var mes = Number(d[2]), any = d[3] ? Number(d[3]) : (mes < mesC - 6 ? anyC + 1 : anyC);
    return any + "-" + ("0" + mes).slice(-2) + "-" + ("0" + d[1]).slice(-2);
  }
  function horaProva(p) { var m = /(\d{1,2}):(\d{2})/.exec(String(p.hora || "")); return m ? ("0" + m[1]).slice(-2) + ":" + m[2] : String(p.hora || ""); }
  function ordreProves(a, b) {
    var na = parseInt(a.num, 10), nb = parseInt(b.num, 10);
    if (!isNaN(na) && !isNaN(nb) && na !== nb) return na - nb;
    return horaProva(a).localeCompare(horaProva(b));
  }
  function curtProva(s) {
    var x = String(s || "");
    var rel = /relleu|relevo/i.test(x);
    x = x.replace(/relleu|relevo/ig, "").replace(/\s*m\b/g, "").replace(/×/g, "x");
    var E = [[/lliure|libre/i, "LL"], [/esquena|espalda/i, "ESQ"], [/bra[çc]a|braza/i, "BRA"], [/papallona|mariposa/i, "PAP"], [/estils|estilos/i, "EST"]];
    E.forEach(function (e) { x = x.replace(e[0], e[1]); });
    x = x.replace(/\s+/g, " ").trim();
    return (rel ? "R " : "") + x;
  }
  function blocProvesDies(c, proves) {   // llista compacta agrupada per dies
    var dies = {}, ordre = [];
    proves.forEach(function (p) { var k = diaProva(c, p) || "—"; if (!dies[k]) { dies[k] = []; ordre.push(k); } dies[k].push(p); });
    ordre.sort();
    var out = [], variosDies = ordre.length > 1;
    ordre.forEach(function (k) {
      if (variosDies && k !== "—") out.push(el("div", { class: "conv-dia", text: "📅 " + nomDia(k) + " " + Number(k.slice(8, 10)) + "/" + Number(k.slice(5, 7)) }));
      dies[k].sort(ordreProves).forEach(function (p) {
        out.push(el("div", { class: "conv-ll-p conv-ll-c" }, [el("strong", { class: "conv-nom-p", text: curtProva(p.prova) }),
          el("span", { class: "gris conv-det-p", text: [horaProva(p), p.serie ? "S" + p.serie : "", p.carrer ? "C" + p.carrer : "", p.num ? "#" + p.num : ""].filter(Boolean).join(" · ") })]));
        var fin = /final[^0-9]*(\d{1,2}):(\d{2})/i.exec(String(p.notes || ""));
        if (fin) out.push(el("div", { class: "conv-final", text: "🏁 " + t("convFinal").replace("{h}", ("0" + fin[1]).slice(-2) + ":" + fin[2]) }));
      });
    });
    return out;
  }
  function provesPerDia(c, proves) {
    var anyC = Number(String(c.data || "").slice(0, 4)) || new Date().getFullYear(), mesC = Number(String(c.data || "").slice(5, 7)) || 1;
    var dies = {}, ordre = [];
    function hm(x) { var m = /(\d{1,2}):(\d{2})/.exec(x || ""); return m ? ("0" + m[1]).slice(-2) + ":" + m[2] : ""; }
    proves.forEach(function (p) {
      var n = String(p.notes || "");
      var d = /\b(?:Dl|Dt|Dc|Dj|Dv|Ds|Dg|Lu|Ma|Mi|Ju|Vi|Sá|Sa|Do)\.?\s*(\d{1,2})\/(\d{1,2})/i.exec(n) || /\b(\d{1,2})\/(\d{1,2})\b/.exec(n);
      if (!d) return;
      var mes = Number(d[2]), any = mes < mesC - 6 ? anyC + 1 : anyC;
      var k = any + "-" + ("0" + mes).slice(-2) + "-" + ("0" + d[1]).slice(-2);
      var conv = hm((/conv[^0-9]*(\d{1,2}:\d{2})/i.exec(n) || [])[1]), esc = hm((/esc[^0-9]*(\d{1,2}:\d{2})/i.exec(n) || [])[1]);
      var fin = hm((/final[^0-9]*(\d{1,2}:\d{2})/i.exec(n) || [])[1]);
      var resta = n.replace(d[0], "").replace(/conv[^0-9]*\d{1,2}:\d{2}/i, "").replace(/esc[^0-9]*\d{1,2}:\d{2}/i, "").replace(/final[^0-9]*\d{1,2}:\d{2}\s*(si es classifica|si se clasifica)?/i, "").replace(/^[\s\-–;,.]+|[\s\-–;,.]+$/g, "").replace(/\s*[;,]\s*[;,]\s*/g, "; ");
      if (!dies[k]) { dies[k] = { conv: "", esc: "", mati: [], tarda: [] }; ordre.push(k); }
      var o = dies[k];
      if (conv && (!o.conv || conv < o.conv)) o.conv = conv;
      if (esc && (!o.esc || esc < o.esc)) o.esc = esc;
      o.mati.push({ p: p, resta: resta });
      if (fin) o.tarda.push({ prova: p.prova, hora: fin });
    });
    if (ordre.length < 2 || ordre.length !== Object.keys(dies).length || Object.keys(dies).reduce(function (s, k) { return s + dies[k].mati.length; }, 0) !== proves.length) return null;
    ordre.sort();
    var out = [];
    ordre.forEach(function (k) {
      var o = dies[k];
      o.mati.sort(function (a, b) { return ordreProves(a.p, b.p); });
      o.tarda.sort(function (a, b) { return a.hora.localeCompare(b.hora); });
      var cos = [el("div", { class: "cd-cap" }, [el("strong", { text: "📅 " + nomDia(k) + " " + Number(k.slice(8, 10)) + " " + MESOS[estat.idioma][Number(k.slice(5, 7)) - 1] })])];
      if (o.conv || o.esc) cos.push(el("div", { class: "cd-arr" }, [
        o.conv ? el("span", {}, [el("span", { class: "gris", text: t("convHConv") + " " }), el("strong", { text: o.conv })]) : null,
        o.esc ? el("span", {}, [el("span", { class: "gris", text: t("convHEscalf") + " " }), el("strong", { text: o.esc })]) : null]));
      cos.push(el("div", { class: "cd-sub", text: "☀️ " + t("cdMati") }));
      o.mati.forEach(function (x) {
        var p = x.p;
        cos.push(el("div", { class: "conv-prova" }, [
          el("div", { class: "conv-pl" }, [el("strong", { text: p.prova }), p.hora ? el("span", { class: "conv-hora", text: p.hora }) : null]),
          el("div", { class: "gris", text: [p.num ? t("convNum") + " " + p.num : "", p.serie ? t("convSerie") + " " + p.serie : "", p.carrer ? t("convCarrer") + " " + p.carrer : ""].filter(Boolean).join(" · ") }),
          x.resta ? el("div", { class: "gris", text: "📝 " + x.resta }) : null]));
      });
      if (o.tarda.length) {
        cos.push(el("div", { class: "cd-sub", text: "🌆 " + t("cdTarda") }));
        o.tarda.forEach(function (x) {
          cos.push(el("div", { class: "cd-final" }, [el("span", { text: t("cdFinal") + " · " + x.prova }), el("strong", { text: x.hora })]));
        });
      }
      out.push(el("div", { class: "cd-dia" }, cos));
    });
    return out;
  }

  function targetaConv(c) {
    var pendents = (c.meus || []).filter(function (m) { return m.potRespondre && (!m.resposta || m.faltaDinarN); }).length;
    var perNed = (dades() || {}).rol === "PARE" ? (c.meus || []).filter(function (m) { return m.resposta && m.resposta.per === "NEDADOR"; }) : [];
    var fills = [
      el("h2", { text: "📣 " + t("convTit") + " · " + c.fase }),
      el("strong", { text: c.nom }),
      el("span", { class: "gris", text: datesConv(c) + (c.sede ? " · " + c.sede : "") + (c.hConv ? " · " + c.hConv : "") }),
      c.noPublicada ? el("span", { class: "gris", text: t("convNoPub") }) : null,
      (c.meus || []).length ? el("span", { class: pendents ? "conv-pend" : "ok", text: pendents ? t("convFalta") : ((c.meus || []).some(function (m) { return m.resposta; }) ? t("convRespost") : "") }) : null,
      perNed.length ? el("span", { class: "conv-pend", text: perNed.map(function (m) { return t("convNedResp").replace("{n}", String(m.nom).split(" ")[0]) + ": " + (m.resposta.va === "Sí" ? t("convSi") : t("convNo")); }).join(" · ") }) : null,
      el("button", { type: "button", class: "btn", text: t("convVeure"), onclick: function () { pantallaConv(c.k); } })
    ];
    return el("div", { class: "caixa conv" }, fills);
  }

  function pantallaConv(k, missatge) {
    var c = ((dades() || {}).convs || []).filter(function (x) { return x.k === k; })[0];
    if (!c) { pantallaApp(); return; }
    apunta("convocatories");
    var y = window.scrollY || 0;
    var f = [];
    f.push(el("div", { class: "conv-cap" }, [el("span", { class: "conv-fase", text: c.fase }), el("span", { class: "gris", text: datesConv(c) + (c.franja ? " · " + c.franja : "") })]));
    f.push(el("h2", { class: "conv-nom", text: c.nom }));
    if (c.noPublicada) f.push(el("div", { class: "caixa gris", text: t("convNoPub") }));
    if (c.noPublicada && !estat.veureCom && estat.inici && estat.inici.rol === "ADMIN") f.push(botoPublicar(c.k));   // v113
    if (missatge) f.push(el("div", { class: "ok gran", text: missatge }));
    if (/^pre/i.test(c.fase)) f.push(el("div", { class: "caixa gris", text: t("convPreAvis") }));
    // Lloc
    var lloc = [el("strong", { text: c.sede || "" }), c.adreca ? el("span", { class: "gris", text: c.adreca }) : null];
    if (c.maps) lloc.push(el("a", { href: c.maps, target: "_blank", rel: "noopener noreferrer", class: "btn3", text: t("convMaps") }));
    if (c.sede || c.adreca) f.push(el("div", { class: "caixa" }, lloc));
    // Horaris
    var hs = [[t("convHConv"), c.hConv], [t("convHEscalf"), c.hEscalf], [t("convHInici"), c.hInici]].filter(function (h) { return h[1]; });
    if (hs.length) f.push(el("div", { class: "caixa" }, [el("h2", { text: t("convHores") })].concat(hs.map(function (h) {
      return el("div", { class: "conv-h" }, [el("span", { text: h[0] }), el("strong", { text: h[1] })]); }))));
    if (c.avisos) f.push(el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "⚠️ " + t("convAvisos") }), el("div", { class: "txt", text: c.avisos })]));
    var enl = [];
    if (c.llistat) enl.push(el("a", { href: c.llistat, target: "_blank", rel: "noopener noreferrer", class: "btn3", text: t("convLlistat") }));
    if (c.resultats) enl.push(el("a", { href: c.resultats, target: "_blank", rel: "noopener noreferrer", class: "btn3", text: t("convResultats") }));
    if (enl.length) f.push(el("div", { class: "caixa" }, enl));
    // Els meus nedadors
    (c.meus || []).forEach(function (m) {
      var bloc = [el("h2", { text: m.nom }), m.llic ? el("span", { class: "gris", text: t("convLlic") + ": " + m.llic }) : null];
      if (esVisor(c.llistat)) bloc.push(el("button", { type: "button", class: "btn", text: t("visorNed"), onclick: function () { pantallaVisor(c.llistat.split("#")[0] + "#" + (c.llistat.split("#")[1] || "").split("/")[0] + "/" + encodeURIComponent(m.nom), function () { pantallaConv(c.k); }); } }));   // v113
      var perDia = provesPerDia(c, m.proves);
      if (perDia) bloc = bloc.concat(perDia);
      else m.proves.slice().sort(ordreProves).forEach(function (p) {
        bloc.push(el("div", { class: "conv-prova" }, [
          el("div", { class: "conv-pl" }, [el("strong", { text: p.prova }), p.hora ? el("span", { class: "conv-hora", text: p.hora }) : null]),
          el("div", { class: "gris", text: [p.num ? t("convNum") + " " + p.num : "", p.serie ? t("convSerie") + " " + p.serie : "", p.carrer ? t("convCarrer") + " " + p.carrer : ""].filter(Boolean).join(" · ") }),
          p.notes ? el("div", { class: "gris", text: "📝 " + p.notes }) : null
        ]));
      });
      if (m.potRespondre && estat.veureCom) bloc.push(el("div", { class: "caixa gris", text: t("convVCForm") }));
      else if (m.potRespondre) {
        var rolJo = (dades() || {}).rol, rr = m.resposta;
        if (m.faltaDinarN) bloc.push(el("div", { class: "caixa avis" }, [el("div", { class: "txt", text: "🍽️ " + t("convFaltaDinarN") })]));
        if (rr && rolJo === "PARE" && rr.per === "NEDADOR")
          bloc.push(el("div", { class: "caixa avis" }, [el("div", { class: "txt", text: t("convPerNed").replace("{n}", String(m.nom).split(" ")[0]).replace("{r}", rr.va === "Sí" ? t("convSi") : t("convNo")) })]));
        if (rr && rolJo === "NEDADOR" && rr.per === "PARE") bloc.push(el("div", { class: "gris", text: t("convPerPare") }));
        bloc.push(formResposta(c, m));
        if (rolJo === "NEDADOR") bloc.push(el("div", { class: "gris", text: t("convAvisPares") }));
      }
      else if (m.resposta) bloc.push(el("div", { class: "ok", text: t("convRespost") + ": " + (m.resposta.va === "Sí" ? t("convSi") : t("convNo")) }));
      else if (!estat.veureCom && (dades() || {}).rol === "NEDADOR") bloc.push(el("div", { class: "gris", text: t("convPares") }));
      f.push(el("div", { class: "caixa" }, bloc));
    });
    // Resum per a l'equip tècnic (v65: més visual)
    if (c.resum) {
      var van = c.resum.filter(function (r) { return r.va === "Sí"; }), no = c.resum.filter(function (r) { return r.va === "No"; }), sense = c.resum.filter(function (r) { return !r.va; });
      var curt = function (n) { return String(n || "").split(" ")[0]; };
      var noms = function (l) { return l.map(function (r) { return curt(r.nom); }).join(", "); };
      var res = [el("h2", { text: t("convResum") }),
        el("div", { class: "cr-tot" }, [
          el("div", { class: "cr-n ok" }, [el("strong", { text: String(van.length) }), el("small", { text: t("convVan") })]),
          el("div", { class: "cr-n no" }, [el("strong", { text: String(no.length) }), el("small", { text: t("convNoVan") })]),
          el("div", { class: "cr-n" + (sense.length ? " av" : "") }, [el("strong", { text: String(sense.length) }), el("small", { text: t("convSense") })])])];
      if (sense.length) res.push(el("div", { class: "cr-l av" }, [el("span", { text: "⏳ " + t("convFaltenR") }), el("strong", { text: noms(sense) })]));
      if (no.length) res.push(el("div", { class: "cr-l" }, [el("span", { text: "❌ " + t("convNoVan") }), el("strong", { text: noms(no) })]));
      // Transport: anada i tornada (junts si tothom fa el mateix)
      var igual = van.every(function (r) { return r.anada === r.tornada; });
      var trams = igual ? [["anada", t("convAnadaTornada")]] : [["anada", t("convAnada")], ["tornada", t("convTornada")]];
      if (van.length) {
        res.push(el("div", { class: "ts-tit", text: "🚗 " + t("convTransport") }));
        trams.forEach(function (tr) {
          var k = tr[0];
          var nec = van.filter(function (r) { return r[k] === "necessita"; }), porto = van.filter(function (r) { return r[k] === "porto"; });
          var compte = van.filter(function (r) { return r[k] === "lloc" || r[k] === "sol"; });
          var lliures = porto.reduce(function (sm, r) { return sm + (Number(r.places) || 0); }, 0);
          var saldo = lliures - nec.length;
          var bloc = el("div", { class: "cr-tram" }, [el("div", { class: "cr-tram-t", text: tr[1] })]);
          if (nec.length) bloc.appendChild(el("div", { class: "cr-l av" }, [el("span", { text: "🙋 " + t("convNecCotxe") + " (" + nec.length + ")" }), el("strong", { text: noms(nec) })]));
          if (porto.length) bloc.appendChild(el("div", { class: "cr-l" }, [el("span", { text: "🚗 " + t("convPortenCotxe") + " (" + porto.length + ")" }),
            el("strong", { text: porto.map(function (r) { return curt(r.nom) + (Number(r.places) ? " +" + r.places : ""); }).join(", ") })]));
          if (compte.length) bloc.appendChild(el("div", { class: "cr-l" }, [el("span", { text: "📍 " + t("convPelCompte") + " (" + compte.length + ")" }), el("strong", { text: noms(compte) })]));
          bloc.appendChild(el("div", { class: "cr-saldo " + (saldo < 0 ? "av" : "ok"), text: saldo < 0 ? "⚠️ " + t("convFalten").replace("{n}", -saldo) :
            (nec.length ? "✅ " + t("convSobren").replace("{n}", saldo) : (lliures ? "✅ " + t("convPlacesLl").replace("{n}", lliures) : "✅ " + t("convNingu"))) }));
          res.push(bloc);
        });
      }
      // Dinar: nedadors i persones en total
      if (c.dinar && van.length) {
        var dinen = van.filter(function (r) { return r.dinar === "Sí"; });
        var dinenOk = dinen.filter(function (r) { return Number(r.dinarN) > 0; }), dinenQ = dinen.filter(function (r) { return !(Number(r.dinarN) > 0); });
        var pers = dinenOk.reduce(function (sm, r) { return sm + Number(r.dinarN); }, 0);
        res.push(el("div", { class: "ts-tit", text: "🍽️ " + t("convDinarTit") }));
        res.push(el("div", { class: "cr-tot" }, [
          el("div", { class: "cr-n " + (dinenQ.length ? "av" : "ok") }, [el("strong", { text: String(pers) + (dinenQ.length ? " + ?" : "") }), el("small", { text: t("convPersones") })]),
          el("div", { class: "cr-n" }, [el("strong", { text: String(dinen.length) }), el("small", { text: t("convNedadorsD") })])]));
        if (dinen.length) res.push(el("div", { class: "cr-l" }, [el("span", { text: "🍽️ " + t("convDinen") }),
          el("strong", { text: dinen.map(function (r) { return curt(r.nom) + " (" + (Number(r.dinarN) > 0 ? r.dinarN : "?") + ")"; }).join(", ") })]));
        if (dinenQ.length) res.push(el("div", { class: "cr-l av" }, [el("span", { text: "⏳ " + t("convFaltaQuants") }), el("strong", { text: noms(dinenQ) })]),
          el("div", { class: "gris ts-mini", text: t("convFaltaQuantsTxt") }));
        var noD = van.filter(function (r) { return r.dinar === "No"; });
        if (noD.length) res.push(el("div", { class: "cr-l" }, [el("span", { text: t("convNoDinen") }), el("strong", { text: noms(noD) })]));
      }
      // Detall per nedador (com abans), plegat
      var det = el("div", { class: "cr-det", hidden: "" });
      c.resum.forEach(function (r) {
        var d = !r.va ? t("convSense") : (r.va === "No" ? t("convNo") : t("convAnada") + ": " + txtTr(r.anada) + " · " + t("convTornada") + ": " + txtTr(r.tornada) +
          (Number(r.places) ? " · 🚗 +" + r.places : "") + (r.dinar ? " · 🍽️ " + r.dinar + (r.dinar === "Sí" ? " (" + (Number(r.dinarN) > 0 ? r.dinarN : "?") + ")" : "") : ""));
        det.appendChild(el("div", { class: "conv-r" + (!r.va ? " sense" : "") }, [el("strong", { text: r.nom }), el("div", { class: "gris", text: d }), r.nota ? el("div", { class: "gris", text: "📝 " + r.nota }) : null]));
      });
      var bDet = el("button", { type: "button", class: "btn2", text: "▾ " + t("convDetall") });
      bDet.addEventListener("click", function () { var o = det.hasAttribute("hidden"); if (o) det.removeAttribute("hidden"); else det.setAttribute("hidden", ""); bDet.textContent = (o ? "▴ " : "▾ ") + t("convDetall"); });
      res.push(bDet); res.push(det);
      f.push(el("div", { class: "caixa" }, res));
    }
    // Llista completa
    if (c.llista && c.llista.length) {
      f.push(el("div", { class: "caixa" }, [el("h2", { text: t("convLlista") + " (" + c.llista.length + ")" }), el("span", { class: "gris", text: t("convLlistaTxt") })].concat(c.llista.map(function (x) {
        var det = el("div", { class: "conv-ll-det" });
        if (x.llic) det.appendChild(el("div", { class: "conv-ll-p" }, [el("span", { text: t("convLlic") }), el("strong", { text: x.llic })]));
        blocProvesDies(c, x.proves || []).forEach(function (n) { det.appendChild(n); });
        if ((x.proves || []).length) det.appendChild(el("div", { class: "gris conv-llegenda", text: t("convLlegenda") }));
        var fila = el("button", { type: "button", class: "conv-ll " + (x.sexe === "F" ? "f" : (x.sexe === "M" ? "m" : "")), "aria-expanded": "false" }, [
          el("div", { class: "conv-ll-cap" }, [el("span", { text: x.nom }), el("span", { class: "gris", text: [x.any, x.cat].filter(Boolean).join(" · ") + ((x.proves || []).length ? "  ▾" : "") })]), det]);
        fila.addEventListener("click", function () { var o = fila.classList.toggle("obert"); fila.setAttribute("aria-expanded", o ? "true" : "false"); });
        return fila;
      }))));
    }
    pantallaSimple(t("convTit"), f);
    window.scrollTo(0, missatge ? 0 : y);
  }

  function formResposta(c, m) {
    var jo = (dades() || {}).rol === "NEDADOR";
    var tn = function (k) { return jo && T[estat.idioma][k + "N"] ? t(k + "N") : t(k); };
    var r0 = m.resposta || {};
    var s = { va: r0.va === "Sí" ? "si" : (r0.va === "No" ? "no" : null), anada: r0.anada || null, tornada: r0.tornada || null,
              places: r0.places || "0", dinar: r0.dinar === "Sí" ? "si" : (r0.dinar === "No" ? "no" : null), dinarN: r0.dinarN || "1" };
    var caixa = el("div", { class: "conv-form" });
    var nota = el("textarea", { class: "wtx", rows: "2", maxlength: "200", placeholder: t("convNota") });
    nota.value = r0.nota || "";
    var err = el("div", { class: "err", role: "alert" });
    function botons(opts, clau) {
      return el("div", { class: "wb" }, opts.map(function (o) {
        return el("button", { type: "button", class: "wbtn" + (s[clau] === o[0] ? " on" : ""), text: o[1], onclick: function () { s[clau] = o[0]; dibuixa(); } });
      }));
    }
    function dibuixa() {
      caixa.textContent = "";
      var trs = [["porto", tn("trPorto")], ["lloc", tn("trLloc")], ["necessita", tn("trNecessita")], ["sol", tn("trSol")]];
      caixa.appendChild(el("div", { class: "wq-t", text: tn("convVas") }));
      caixa.appendChild(botons([["si", tn("convSi")], ["no", tn("convNo")]], "va"));
      if (s.va === "si") {
        caixa.appendChild(el("div", { class: "wq-t", text: t("convAnada") })); caixa.appendChild(botons(trs, "anada"));
        caixa.appendChild(el("div", { class: "wq-t", text: t("convTornada") })); caixa.appendChild(botons(trs, "tornada"));
        if (s.anada === "porto" || s.tornada === "porto") {
          caixa.appendChild(el("div", { class: "wq-t", text: t("convPlaces") }));
          var pl = el("div", { class: "conv-places" });
          ["0", "1", "2", "3", "4"].forEach(function (n) { pl.appendChild(el("button", { type: "button", class: "wbtn" + (String(s.places) === n ? " on" : ""), text: n === "4" ? "4+" : n, onclick: function () { s.places = n; dibuixa(); } })); });
          caixa.appendChild(pl);
        }
        if (c.dinar) {
          caixa.appendChild(el("div", { class: "wq-t", text: tn("convDinar") })); caixa.appendChild(botons([["si", t("dSi")], ["no", t("dNo")]], "dinar"));
          if (s.dinar === "si") {
            caixa.appendChild(el("div", { class: "wq-t", text: t("convDinarN") }));
            var dn = el("div", { class: "conv-places" });
            ["1", "2", "3", "4", "5", "6"].forEach(function (n) { dn.appendChild(el("button", { type: "button", class: "wbtn" + (String(s.dinarN) === n ? " on" : ""), text: n === "6" ? "6+" : n, onclick: function () { s.dinarN = n; dibuixa(); } })); });
            caixa.appendChild(dn);
            caixa.appendChild(el("div", { class: "gris", text: t("convDinarNTxt") }));
          }
        }
      }
      caixa.appendChild(nota);
      caixa.appendChild(err);
      var bt = el("button", { type: "button", class: "btn", text: m.resposta ? t("convCanviar") : t("convDesar"), onclick: function () {
        err.textContent = "";
        if (!s.va || (s.va === "si" && (!s.anada || !s.tornada))) { err.textContent = t("convFaltaResp"); return; }
        if (s.va === "si" && c.dinar && !s.dinar) { err.textContent = t("convFaltaDinar"); return; }
        bt.disabled = true; bt.textContent = t("carregant");
        crida("respondreConv", { token: estat.token, k: c.k, idCnn: m.id, va: s.va, anada: s.anada, tornada: s.tornada, places: s.places, dinar: s.dinar, dinarN: s.dinarN, nota: nota.value }).then(function (r) {
          if (!r.ok) { err.textContent = terr(r.error); bt.disabled = false; bt.textContent = t("convDesar"); return; }
          if (r.prova) { window.alert(t("convProvaAdmin")); bt.disabled = false; bt.textContent = t("convDesar"); return; }
          crida("inici", { token: estat.token }).then(function (r2) {
            if (r2.ok) guardaInici(r2);
            pantallaConv(c.k, t("convDesat"));
          });
        });
      } });
      caixa.appendChild(bt);
      caixa.appendChild(el("div", { class: "gris", text: t("convPrivat") }));
    }
    dibuixa();
    return caixa;
  }

  function caixaPrivacitat() {
    var tot = el("div", { class: "priv-tot" });
    var obert = false;
    var bt = el("button", { type: "button", class: "btn2 priv-mes", text: t("privLlegir") });
    bt.addEventListener("click", function () {
      obert = !obert; tot.textContent = "";
      bt.textContent = obert ? t("privAmagar") : t("privLlegir");
      if (obert) PRIV[estat.idioma].forEach(function (s) { tot.appendChild(el("div", { class: "priv-s" }, [el("strong", { text: s[0] }), el("span", { text: s[1] })])); });
    });
    return el("div", { class: "caixa" }, [
      el("span", { text: t("normesTxt") }),
      el("span", { class: "gris", text: t("wellPrivat") }),
      el("span", { class: "gris", text: t("noDadesPrivades") }),
      bt, tot
    ]);
  }

  function pantallaPrivacitat(gate) {
    var d = estat.inici || {};
    var pr = d.privacitat || {};
    var err = el("div", { class: "err", role: "alert" });
    var fills = [];
    if (gate) fills.push(el("div", { class: "caixa avis-menor", text: t("privActualitzat") }));
    fills.push(caixaPrivacitat());
    if (d.rol === "NEDADOR") {
      var estatW = pr.wellness ? t("cwDonat") : t("cwNoDonat");
      fills.push(el("h2", { text: t("cwTit") }));
      fills.push(el("div", { class: "caixa" }, [el("span", { text: estatW }), el("span", { class: "gris", text: t("cwTxt") })]));
      if (!gate) {
        var inT = el("input", { type: "text", maxlength: "80", placeholder: t("tutorNom") });
        var chT = el("input", { type: "checkbox", id: "cwt" });
        if (!pr.wellness && pr.tutelat) { fills.push(inT); fills.push(el("label", { class: "check", for: "cwt" }, [chT, t("tutorWellness")])); }
        fills.push(el("button", { type: "button", class: pr.wellness ? "btn3" : "btn", text: pr.wellness ? t("cwRetirar") : t("cwDonar"), onclick: function () {
          if (pr.wellness && !window.confirm(t("cwRetirarSeg"))) return;
          crida("consentimentWellness", { token: estat.token, valor: !pr.wellness, tutorNom: inT.value.trim(), tutorAccepta: chT.checked === true }).then(function (r) {
            if (r.ok) carregaInici(); else err.textContent = terr(r.error);
          });
        } }));
      }
    }
    fills.push(err);
    if (gate) {
      var ch = el("input", { type: "checkbox", id: "pga" });
      var chW = el("input", { type: "checkbox", id: "pgw" });
      var bt = el("button", { type: "button", class: "btn", text: t("acceptar"), disabled: true });
      ch.addEventListener("change", function () { bt.disabled = !ch.checked; });
      fills.push(el("label", { class: "check", for: "pga" }, [ch, d.rol === "PARE" ? t("privFamilia") : t("privAccepto")]));
      if (d.rol === "NEDADOR" && !pr.wellness && !pr.tutelat) fills.push(el("label", { class: "check", for: "pgw" }, [chW, t("privWellness")]));
      bt.addEventListener("click", function () {
        bt.disabled = true;
        crida("acceptarPrivacitat", { token: estat.token, wellness: chW.checked === true }).then(function (r) {
          if (r.ok) carregaInici(); else { err.textContent = terr(r.error); bt.disabled = false; }
        });
      });
      fills.push(bt);
      pinta(el("div", { class: "pant" }, [el("div", { class: "mig" }, [el("h1", { text: t("privTit") })].concat(fills))]));
    } else {
      pantallaSimple(t("privTit"), fills);
    }
  }

  function proximament() {
    return el("div", { class: "prox" }, [
      el("div", { class: "ic", "aria-hidden": "true", text: "🚧" }),
      el("h2", { text: t("aviat") }),
      el("p", { text: t("aviatTxt") }),
      el("button", { type: "button", class: "btn3", text: t("tornar"), onclick: function () { estat.pestanya = "avui"; pantallaApp(); } })
    ]);
  }

  // ---------- Menú ☰ ----------
  // Força l'última versió: esborra la còpia guardada i torna a carregar (la sessió es manté)
  function actualitzaApp() {
    pinta(el("div", { class: "carrega", text: t("actualitzant") }));
    // v128 · Ja NO es dona de baixa el service worker: fer-ho matava la subscripció dels avisos (Firebase: «UNREGISTERED»)
    // i el mòbil deixava de rebre notificacions fins al cap d'una setmana. Ara només es busca la versió nova del sw.js.
    var p1 = ("serviceWorker" in navigator) ? navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.update().catch(function () {}); })); }) : Promise.resolve();
    var p2 = (window.caches && caches.keys) ? caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }) : Promise.resolve();
    Promise.all([p1, p2]).catch(function () {}).then(function () { location.reload(); });
  }

  // 🧑‍🏫 App Monitors amb passi d'un sol ús (sense PIN)
  function canviaMode() {   // v92 · passar de pare/mare a màster i al revés
    estat.modeMaster = !estat.modeMaster;
    try { if (estat.modeMaster) localStorage.setItem("cnnMode", "M"); else localStorage.removeItem("cnnMode"); } catch (e) {}
    Object.keys(estat).forEach(function (k) { if (/^cache/.test(k)) estat[k] = null; });
    estat.inici = null; estat.pestanya = "avui";
    carregaInici();
  }
  function obreMonitors() {
    var w = null;
    try { w = window.open("", "_blank"); } catch (e) { w = null; }
    if (w) { try { w.document.write("<p style='font-family:sans-serif;padding:20px'>Obrint App Monitors…</p>"); } catch (e) {} }
    crida("pasMonitors", { token: estat.token }).then(function (r) {
      if (r.ok && /^https:\/\/cnnavas\.github\.io\/monitors\//.test(r.url)) { if (w) w.location.href = r.url; else window.location.href = r.url; }
      else { if (w) try { w.close(); } catch (e) {} window.alert(terr(r.error)); }
    });
  }
  function obreMenu() {
    var capa;
    function tanca() { if (capa && capa.parentNode) capa.parentNode.removeChild(capa); }
    function item(ic, text, fn, etiqueta) {
      return el("button", { type: "button", class: "it", onclick: function () { tanca(); fn(); } },
        [el("span", { "aria-hidden": "true", text: ic }), el("span", { text: text }), etiqueta ? el("span", { class: "et", text: etiqueta }) : null]);
    }
    function modul(clau, ic, text) {
      var e = estatModul(clau);
      if (e === "no") return null;
      return item(ic, text, function () { estat.pestanya = clau; apunta(clau); pantallaApp(); }, e === "aviat" ? t("aviatEt") : null);
    }
    var panell = el("div", { class: "panell", role: "dialog", "aria-label": t("menu") }, [
      (dades() || {}).monitorApp && !estat.veureCom ? item("🧑‍🏫", t("monApp"), obreMonitors) : null,
      (bracDades() || {}).veu && !estat.veureCom ? item("🪙", t("brMenu"), pantallaBracades) : null,   // v129
      modul("assistencia", "📊", t("assistencia")),
      veuWmeu(dades() || {}) ? item("📈", t("wmTit"), function () { estat.pestanya = "wmeu"; apunta("wmeu"); pantallaApp(); }) : null,
      veuPolar(dades() || {}) ? item("❤️", t("plTit"), function () { estat.pestanya = "polar"; apunta("polar"); pantallaApp(); }) : null,
      modul("botiga", "🛍️", t("botiga")),
      !estat.veureCom && estat.inici && estat.inici.rol === "ADMIN" && (estat.inici.moduls || {}).fotos ? item("🛡️", t("foRevMenu"), pantallaFotosRevisar) : null,   // v108
      (dades() || {}).eixUrl && !estat.veureCom ? item("🏊", t("eixTit"), pantallaEix) : null,
      modul("wmaster", "🧘", t("wmaster")),
      modul("quedades", "🍽️", t("quedades")),
      modul("reunions", "🤝", t("reunio")),
      modul("quotes", "💶", t("quotes")),
      item("⏱️", t("visorMenu"), function () { obreDirecte(); }),                                     // v113
      item("📲", t("xxTit"), pantallaXarxes),                                                           // v122
      !estat.veureCom && estat.inici && estat.inici.rol === "ADMIN" ? item("✅", t("admTit"), pantallaAprovar) : null,
      (function () { var d0 = dades() || {}; return (d0.rol === "NEDADOR" || d0.rol === "PARE" || d0.rol === "MASTER") ?
        item("👋", t("baixa"), function () { tanca(); pantallaBaixa(); }) : null; })(),
      el("hr"),
      estat.veureCom ? item("👁️", t("sortirVC") + " · " + t("veureCom"), surtVeureCom) : null,
      !estat.veureCom && estat.inici && estat.inici.rol === "ADMIN" ? item("👁️", t("veureCom"), pantallaPerfils) : null,
      (!estat.veureCom || (dades() && dades().rol === "NEDADOR")) ? item("🙂", t("elMeuPerfil"), function () { pantallaContrasenya(false); }) : null,
      estat.veureCom ? null : item("🔔", t("pushTit"), pantallaAvisos),
      !estat.veureCom && esStaff() ? item("🧘", avuiNet() ? t("wellMostra") : t("wellAmaga"), function () { escriu("veureWell", avuiNet() ? "1" : null); tanca(); estat.pestanya = "avui"; pantallaApp(); }) : null,   // v119
      item("🌐", t("idioma"), function () { canviaIdioma(estat.idioma === "ca" ? "es" : "ca"); }),
      estat.veureCom ? null : item("🔒", t("privTit"), function () { pantallaPrivacitat(false); }),
      item("🧭", t("trMenu"), function () { estat.pestanya = "avui"; pantallaApp(); setTimeout(function () { tour(true); }, 200); }),
      item("❓", t("ajuda"), pantallaAjuda),
      item("🔄", t("actualitzar"), actualitzaApp),
      estat.veureCom ? null : el("hr"),
      estat.veureCom ? null : el("div", { class: "m-comptes" }, [el("div", { class: "m-sec", text: "👥 " + t("cmTit") })].concat(
        altresComptes().map(function (c) { return item("⇄", t("cmCanvia").replace("{n}", c.nom), function () { canviaCompte(c); }); }),
        [item("➕", t("cmAfegir"), afegirCompte)])),
      estat.veureCom ? null : item("🚪", t("sortir"), function () { surt(false); }),
      estat.veureCom ? null : item("📵", t("sortirTot"), function () { if (window.confirm(t("sortirSeg"))) surt(true); }),
      el("button", { type: "button", class: "btn2", text: t("tancar"), onclick: tanca }),
      el("div", { class: "gris versio-app", text: "App CN Navàs · v" + VERSIO_APP })
    ]);
    capa = el("div", { class: "menu", onclick: function (e) { if (e.target === capa) tanca(); } }, [panell]);
    document.body.appendChild(capa);
  }

  // ---------- v113 · Competicions en directe (visor) dins l'app ----------
  var VISOR_URL = "https://cnnavas.github.io/competicions/";
  function esVisor(u) { return /^https:\/\/cnnavas\.github\.io\/competicions\//.test(String(u || "")); }
  function pantallaVisor(url, tornar) {
    if (!esVisor(url)) url = VISOR_URL;
    var fr = el("iframe", { src: url, title: t("visorTit"), referrerpolicy: "no-referrer" });
    fr.style.border = "0"; fr.style.width = "100%"; fr.style.flex = "1"; fr.style.background = "#111";
    var barra = el("div", {}, [
      el("button", { type: "button", class: "btn2", text: "← " + t("enrere"), onclick: function () { (tornar || pantallaApp)(); } }),
      el("a", { href: url, target: "_blank", rel: "noopener noreferrer", class: "btn3", text: t("visorObrir") })
    ]);
    barra.style.display = "flex"; barra.style.gap = "8px"; barra.style.padding = "8px"; barra.style.alignItems = "center"; barra.style.background = "#111";
    var pant = el("div", {}, [barra, fr]);
    pant.style.display = "flex"; pant.style.flexDirection = "column"; pant.style.height = "100vh"; pant.style.height = "100dvh";
    pinta(pant);
  }

  // ---------- v114 · «EN DIRECTE» (com Twitter): competició en marxa avui ----------
  var DIRECTE = null, DIRECTE_T = 0;
  function avuiIso() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function carregaDirecte() {
    if (Date.now() - DIRECTE_T < 300000) return;            // com a molt cada 5 min
    DIRECTE_T = Date.now();
    fetch(VISOR_URL + "dades/competicions.json", { cache: "no-cache", credentials: "omit" }).then(function (r) { return r.json(); }).then(function (j) {
      var a = avuiIso();
      var ara = (j.competicions || []).filter(function (c) { return c.inici && c.inici <= a && (c.fi || c.inici) >= a; })
        .sort(function (x, y) { return String(y.updated || "").localeCompare(String(x.updated || "")); })[0] || false;
      DIRECTE = ara; pintaDirecte();
    }).catch(function () {});
  }
  function puntViu(mida, color) {
    var p = el("span", { "aria-hidden": "true" });
    p.style.display = "inline-block"; p.style.width = p.style.height = mida + "px"; p.style.borderRadius = "50%"; p.style.background = color;
    try { p.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0.35, transform: "scale(0.8)" }], { duration: 900, iterations: Infinity, direction: "alternate" }); } catch (e) {}
    return p;
  }
  function pintaDirecte() {
    var bt = document.getElementById("bt-visor"), cx = document.getElementById("directe");
    if (bt) {
      var vell = bt.querySelectorAll(".viu"); for (var i = 0; i < vell.length; i++) vell[i].remove();
      if (bt._anell) { try { bt._anell.cancel(); } catch (e) {} bt._anell = null; bt.style.boxShadow = ""; }
      if (DIRECTE) {
        // v115: punt vermell que parpelleja + anell vermell al voltant del logo + etiqueta «EN DIRECTE»
        bt.style.position = "relative"; bt.style.borderRadius = "12px";
        var d = puntViu(11, "#e0245e"); d.className = "viu";
        d.style.position = "absolute"; d.style.top = "-2px"; d.style.right = "-2px"; d.style.boxShadow = "0 0 0 2px #111";
        bt.appendChild(d);
        var et = el("span", { class: "viu", text: t("directe") });
        et.style.position = "absolute"; et.style.left = "50%"; et.style.bottom = "-9px"; et.style.transform = "translateX(-50%)";
        et.style.background = "#e0245e"; et.style.color = "#fff"; et.style.font = "800 8px system-ui,sans-serif"; et.style.letterSpacing = ".04em";
        et.style.padding = "1px 4px"; et.style.borderRadius = "4px"; et.style.whiteSpace = "nowrap"; et.style.pointerEvents = "none";
        bt.appendChild(et);
        try { bt._anell = bt.animate([{ boxShadow: "0 0 0 0 rgba(224,36,94,.9)" }, { boxShadow: "0 0 0 6px rgba(224,36,94,0)" }], { duration: 1300, iterations: Infinity }); } catch (e) {}
      }
    }
    if (cx) {
      cx.textContent = "";
      if (!DIRECTE) return;
      var pill = el("span", {}, [puntViu(8, "#fff"), el("span", { text: t("directe") })]);
      pill.style.display = "inline-flex"; pill.style.alignItems = "center"; pill.style.gap = "6px"; pill.style.background = "#e0245e"; pill.style.color = "#fff";
      pill.style.fontWeight = "800"; pill.style.fontSize = ".75rem"; pill.style.letterSpacing = ".04em"; pill.style.padding = "4px 10px"; pill.style.borderRadius = "999px";
      var b = el("button", { type: "button", class: "caixa", onclick: function () { obreDirecte(); } }, [
        pill, el("strong", { text: DIRECTE.nom || "" }), el("span", { class: "gris", text: t("directeTxt") })]);
      b.style.display = "flex"; b.style.flexDirection = "column"; b.style.alignItems = "flex-start"; b.style.gap = "4px"; b.style.width = "100%"; b.style.textAlign = "left";
      b.style.borderLeft = "5px solid #e0245e"; b.style.cursor = "pointer";
      cx.appendChild(b);
    }
  }
  function obreDirecte() { pantallaVisor(VISOR_URL + (DIRECTE && DIRECTE.id ? "#" + encodeURIComponent(DIRECTE.id) : "")); }

  // ---------- v113 · Admin: aprovar des del mòbil ----------
  function botoPublicar(k, despres) {
    var segur = false;
    var b = el("button", { type: "button", class: "btn", text: t("admPublicar") });
    b.addEventListener("click", function () {
      if (!segur) { segur = true; b.textContent = t("admSegur"); return; }
      b.disabled = true;
      crida("adminPublicaConv", { token: estat.token, k: k }).then(function (r) {
        if (!r.ok) { b.disabled = false; segur = false; b.textContent = t("admPublicar"); window.alert(terr(r.error)); return; }
        b.replaceWith(el("div", { class: "ok", text: t("admPublicada") }));
        if (despres) despres(r);
      });
    });
    return b;
  }
  function pantallaAprovar() {
    var caixa = el("div", {}, [el("div", { class: "carrega", text: "…" })]);
    pantallaSimple("✅ " + t("admTit"), [el("p", { class: "gris", text: t("admTxt") }), caixa]);
    function dibuixa(r) {
      caixa.textContent = "";
      if (!r.ok) { caixa.appendChild(el("div", { class: "caixa avis", text: terr(r.error) + (r.detall ? " · " + r.detall : "") })); return; }
      if (r.fet) caixa.appendChild(el("div", { class: "ok gran", text: t("admAplicat").replace("{n}", r.fet) }));
      if (!r.convs.length && !r.visor.length) { caixa.appendChild(el("div", { class: "caixa", text: t("admRes") })); return; }
      if (r.convs.length) {
        caixa.appendChild(el("h2", { text: t("admConvs") }));
        r.convs.forEach(function (c) {
          var falta = (c.falta || []).map(function (x) { return x === "sede" ? t("admSede") : t("admHora"); });
          caixa.appendChild(el("div", { class: "caixa" }, [
            el("strong", { text: c.nom }),
            el("span", { class: "gris", text: c.data + " · " + c.fase + " · " + t("admProves").replace("{p}", c.proves).replace("{n}", c.nedadors) }),
            falta.length ? el("div", { class: "conv-pend", text: t("admFalta") + falta.join(", ") }) : null,
            el("button", { type: "button", class: "btn3", text: t("admVeure"), onclick: function () { pantallaConv(c.k); } }),
            botoPublicar(c.k)
          ]));
        });
      }
      if (r.visor.length) {
        caixa.appendChild(el("h2", { text: t("admVisor") }));
        r.visor.forEach(function (v) {
          var segur = false;
          var ap = el("button", { type: "button", class: "btn", text: t("admAplicar") });
          ap.addEventListener("click", function () {
            if (!segur) { segur = true; ap.textContent = t("admSegurAp"); return; }
            ap.disabled = true; crida("adminAplicaVisor", { token: estat.token, clau: v.clau }).then(dibuixa);
          });
          caixa.appendChild(el("div", { class: "caixa" }, [
            el("strong", { text: v.nom }), el("span", { class: "gris", text: v.data }), ap,
            el("button", { type: "button", class: "btn3", text: t("admDescartar"), onclick: function () { crida("adminAplicaVisor", { token: estat.token, clau: v.clau, descartar: true }).then(dibuixa); } })
          ]));
        });
      }
    }
    crida("adminPendents", { token: estat.token }).then(dibuixa);
  }

  function pantallaSimple(titol, fills) {
    pinta(el("div", { class: "pant" }, [
      el("div", { class: "mig" }, [el("h1", { text: titol })].concat(fills)),
      el("div", { class: "botons" }, [el("button", { type: "button", class: "btn2", text: t("enrere"), onclick: pantallaApp })])
    ]));
  }

  // ---------- v129 · 💧 BRAÇADES (part 1): saldo a la barra de dalt i pantalla «Les meves braçades» ----------
  // El servidor decideix qui ho veu (CONFIG › BRAÇADES_MODE: Apagat / Prova / Aparador / Actiu). Les calcula el servidor, mai el mòbil.
  Object.assign(T.ca, { brTit: "Les meves braçades", brSaldo: "braçades", brCaduca: "Caduquen el {d}", brHist: "Què he guanyat", brCom: "Com en guanyo més",
    brBuit: "Encara no n'has guanyat cap. Entra cada dia a l'app i respon el wellness!", brProva: "🧪 Mode prova: només ho veus tu. La resta de l'equip encara no veu les braçades.",
    brAparador: "🔜 Pròximament! Aviat començaràs a guanyar braçades i les podràs canviar per material de la botiga.", brValor: "300 braçades = 1 € de material de la botiga",
    brBotiga: "🛍️ Canviar-les a la botiga i els bons de descompte: aviat.", brBotBt: "🛍️ Què puc canviar a la botiga?", brBotTxt: "A la botiga cada article té el seu preu en braçades. Es canvia sempre l'article sencer (sense pagar res) o un bo de descompte. Les braçades no es poden combinar amb diners.", brCondTit: "Condicions d'ús", brCondIntro: "Abans de començar, llegeix com funcionen les Braçades. Són un gest del club per premiar que facis servir l'app i participis en la vida del club.", brAccepto: "He llegit i accepto les condicions d'ús", brTutor: "Nom i cognoms del pare, mare o tutor/a", brTutorAcc: "Com a pare, mare o tutor/a, accepto les condicions en nom del/la menor", brComenca: "Acceptar i començar", brNou: "Nou!", brVeureCond: "Veure les condicions d'ús", brErrTutor: "Escriu el nom del tutor/a i marca la casella.", brAcc: "Acció", brBr: "Braçades", brTop: "Topall", brMenu: "Les meves braçades" });
  Object.assign(T.es, { brTit: "Mis braçades", brSaldo: "braçades", brCaduca: "Caducan el {d}", brHist: "Qué he ganado", brCom: "Cómo gano más",
    brBuit: "Todavía no has ganado ninguna. ¡Entra cada día en la app y responde el wellness!", brProva: "🧪 Modo prueba: solo lo ves tú. El resto del equipo todavía no ve las braçades.",
    brAparador: "🔜 ¡Próximamente! Pronto empezarás a ganar braçades y las podrás cambiar por material de la tienda.", brValor: "300 braçades = 1 € de material de la tienda",
    brBotiga: "🛍️ Canjearlas en la tienda y los vales de descuento: pronto.", brBotBt: "🛍️ ¿Qué puedo canjear en la tienda?", brBotTxt: "En la tienda cada artículo tiene su precio en braçades. Se canjea siempre el artículo entero (sin pagar nada) o un vale de descuento. Las braçades no se pueden combinar con dinero.", brCondTit: "Condiciones de uso", brCondIntro: "Antes de empezar, lee cómo funcionan las Braçades. Son un gesto del club para premiar que uses la app y participes en la vida del club.", brAccepto: "He leído y acepto las condiciones de uso", brTutor: "Nombre y apellidos del padre, madre o tutor/a", brTutorAcc: "Como padre, madre o tutor/a, acepto las condiciones en nombre del/la menor", brComenca: "Aceptar y empezar", brNou: "¡Nuevo!", brVeureCond: "Ver las condiciones de uso", brErrTutor: "Escribe el nombre del tutor/a y marca la casilla.", brAcc: "Acción", brBr: "Braçades", brTop: "Tope", brMenu: "Mis braçades" });
  function bracClau() { return "brac_" + String(estat.token || "").slice(0, 10); }
  function bracDades() { try { return JSON.parse(llegeix(bracClau()) || "null"); } catch (e) { return null; } }
  function bracNum(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function bracPill() {
    var b = bracDades();
    if (!b || !b.veu || estat.veureCom) return null;
    return el("button", { type: "button", class: "brac-pill", id: "bt-brac", "aria-label": t("brTit") + (b.guanya ? ": " + bracNum(b.saldo) : ""), onclick: pantallaBracades },
      [el("img", { class: "gota", src: "bracada-96.png", alt: "" }), el("span", { class: "n", text: b.cal ? t("brNou") : (b.guanya ? bracNum(b.saldo) : "…") })]);
  }
  function bracAnima(nou) {
    var bt = document.getElementById("bt-brac"); if (!bt) return;
    var tot = nou.reduce(function (s, x) { return s + x.n; }, 0); if (!tot) return;
    var f = el("span", { class: "brac-mes", "aria-hidden": "true", text: "+" + bracNum(tot) });
    bt.appendChild(f); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1900);
  }
  function bracCarrega() {
    if (estat.bracFet || estat.veureCom || !estat.token) return;
    estat.bracFet = true;
    setTimeout(function () {
      crida("bracades", { token: estat.token }).then(function (r) {
        if (!r || !r.ok) { estat.bracFet = false; return; }
        bracResposta(r);
      });
    }, 1200);
  }
  // v132 · entrar a Navàs Swim Pro des de l'app: 5 braçades, 1 cop al dia (ho controla el servidor)
  function bracSwimPro() {
    if (!estat.token || estat.veureCom) return;
    crida("bracades", { token: estat.token, swimpro: true }).then(function (r) { if (r && r.ok) bracResposta(r); });
  }
  function bracResposta(r) {
        var abans = bracDades();
        escriu(bracClau(), r.veu ? JSON.stringify({ veu: true, guanya: !!r.guanya, cal: !!r.cal, saldo: r.saldo || 0, mode: r.mode }) : null);
        var bt = document.getElementById("bt-brac");
        if (!r.veu) { if (bt && bt.parentNode) bt.parentNode.removeChild(bt); return; }
        if (!bt) { var cb = document.querySelector(".cap-bt"), nb = bracPill(); if (cb && nb) cb.insertBefore(nb, cb.lastChild); bt = document.getElementById("bt-brac"); }
        else { var n = bt.querySelector(".n"); if (n) n.textContent = r.cal ? t("brNou") : (r.guanya ? bracNum(r.saldo) : "…"); }
        if (r.nou && r.nou.length) bracAnima(r.nou);
  }
  function bracLlistaCond(cond) {
    return el("ol", { class: "brac-cond" }, (cond || []).map(function (c) { return el("li", {}, [el("b", { text: c[0] + ". " }), document.createTextNode(c[1])]); }));
  }
  function bracVeuCond(cond) {
    var c = el("div", { class: "brac" }, [bracLlistaCond(cond)]);
    pantallaSimple(t("brCondTit"), [c]);
  }
  function bracCondicions(cont, r) {
    cont.appendChild(el("div", { class: "brac-gran" }, [el("img", { class: "gota", src: "bracada.png", alt: "" }), el("div", { class: "lbl", text: t("brCondTit") })]));
    cont.appendChild(el("p", { text: t("brCondIntro") }));
    cont.appendChild(bracLlistaCond(r.condicions));
    var chk = el("input", { type: "checkbox", id: "brAcc" }), nomT = null, chkT = null;
    cont.appendChild(el("label", { class: "brac-chk", "for": "brAcc" }, [chk, el("span", { text: t("brAccepto") })]));
    if (r.tutelat) {
      nomT = el("input", { type: "text", id: "brTutNom", autocomplete: "name", maxlength: "80" });
      chkT = el("input", { type: "checkbox", id: "brTutAcc" });
      cont.appendChild(el("label", { class: "brac-camp", "for": "brTutNom" }, [el("span", { text: t("brTutor") }), nomT]));
      cont.appendChild(el("label", { class: "brac-chk", "for": "brTutAcc" }, [chkT, el("span", { text: t("brTutorAcc") })]));
    }
    var err = el("div", { class: "caixa avis", role: "alert" });
    var bt = el("button", { type: "button", class: "btn", text: t("brComenca"), disabled: true });
    function valida() { bt.disabled = !chk.checked || (r.tutelat && (!chkT.checked || nomT.value.trim().length < 5)); }
    chk.onchange = valida; if (chkT) { chkT.onchange = valida; nomT.oninput = valida; }
    bt.onclick = function () {
      bt.disabled = true; bt.textContent = t("carregant");
      crida("bracades", { token: estat.token, hist: true, accepta: true, tutorNom: nomT ? nomT.value.trim() : "", tutorAccepta: chkT ? chkT.checked : false }).then(function (x) {
        if (!x.ok) { err.textContent = x.error === "tutor" ? t("brErrTutor") : terr(x.error); if (!err.parentNode) cont.insertBefore(err, bt); bt.disabled = false; bt.textContent = t("brComenca"); return; }
        escriu(bracClau(), JSON.stringify({ veu: true, guanya: !!x.guanya, cal: !!x.cal, saldo: x.saldo || 0, mode: x.mode }));
        estat.bracFet = false; pantallaBracades();
        setTimeout(function () { if (x.nou && x.nou.length) bracAnima(x.nou); }, 600);
      });
    };
    cont.appendChild(bt);
  }
  function pantallaBracades() {
    var cont = el("div", { class: "brac" }, [el("div", { class: "carrega", text: t("carregant") })]);
    pantallaSimple(t("brTit"), [cont]);
    crida("bracades", { token: estat.token, hist: true }).then(function (r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      if (!r.veu) { cont.appendChild(el("div", { class: "caixa gris", text: t("brAparador") })); return; }
      if (r.cal) { bracCondicions(cont, r); return; }   // v130 · primer cal acceptar les condicions
      escriu(bracClau(), JSON.stringify({ veu: true, guanya: !!r.guanya, cal: !!r.cal, saldo: r.saldo || 0, mode: r.mode }));
      if (r.prova) cont.appendChild(el("div", { class: "caixa avis", text: t("brProva") }));
      if (!r.guanya) cont.appendChild(el("div", { class: "caixa avis", text: t("brAparador") }));
      if (r.guanya) cont.appendChild(el("div", { class: "brac-gran" }, [
        el("img", { class: "gota", src: "bracada.png", alt: "" }),
        el("div", { class: "num", text: bracNum(r.saldo) }), el("div", { class: "lbl", text: t("brSaldo") }),
        el("div", { class: "gris", text: t("brCaduca").replace("{d}", r.caduca) })]));
      if (r.guanya) {
        var h = el("div", { class: "pf-sec" }, [el("h2", { text: t("brHist") })]);
        if (!(r.hist || []).length) h.appendChild(el("div", { class: "gris", text: t("brBuit") }));
        (r.hist || []).forEach(function (x) { h.appendChild(el("div", { class: "brac-fila" }, [el("span", { class: "d", text: x.d }), el("span", { class: "t", text: x.txt }), el("b", { class: x.n < 0 ? "neg" : "", text: (x.n > 0 ? "+" : "") + bracNum(x.n) })])); });
        cont.appendChild(h);
      }
      var g = el("div", { class: "pf-sec" }, [el("h2", { text: t("brCom") })]);
      (r.regles || []).forEach(function (x) {
        if (x.length === 1) { g.appendChild(el("h3", { class: "brac-sec", text: x[0] })); return; }   // títol d'apartat
        g.appendChild(el("div", { class: "brac-fila" }, [el("span", { class: "d", "aria-hidden": "true", text: x[0] }), el("span", { class: "t" }, [document.createTextNode(x[1]), el("small", { text: x[3] })]), el("b", { text: /^\d/.test(x[2]) ? "+" + x[2] : x[2] })]));
      });
      cont.appendChild(g);
      if (r.botiga) {   // v131 · enllaç a la botiga amb un passi signat (caduca sol)
        cont.appendChild(el("div", { class: "pf-sec" }, [el("p", { class: "gris", text: t("brBotTxt") }),
          el("a", { href: r.botiga, target: "_blank", rel: "noopener noreferrer", class: "btn", text: t("brBotBt") })]));
      } else cont.appendChild(el("div", { class: "caixa gris", text: t("brBotiga") }));
      if (r.condicions) cont.appendChild(el("button", { type: "button", class: "btn2", text: t("brVeureCond"), onclick: function () { bracVeuCond(r.condicions); } }));
      var bt = document.getElementById("bt-brac"); if (bt) { var n = bt.querySelector(".n"); if (n) n.textContent = r.guanya ? bracNum(r.saldo) : "…"; }
    });
  }

  function pantallaAjuda() { pantallaSimple(t("ajuda"), [el("p", { text: t("ajudaTxt") })]); }

  // ---------- El meu perfil ----------
  function desaAliesLocal(al) {
    if (!estat.inici) return;
    estat.inici.alies = al || "";
    try { var cp = {}; for (var k in estat.inici) if (k !== "convs") cp[k] = estat.inici[k]; escriu("inici", JSON.stringify(cp)); } catch (e) {}
  }
  function formPerfil(cont) {
    var prova = !!(estat.veureCom && dades() && dades().rol === "NEDADOR");
    var esNed = (estat.inici && estat.inici.rol === "NEDADOR" && !estat.veureCom) || prova;
    var esMaster = !!(!estat.veureCom && estat.inici && estat.inici.rol === "MASTER");
    var esStaff = !estat.veureCom && estat.inici && (estat.inici.rol === "ADMIN" || estat.inici.rol === "TECNIC" || esMaster);
    function pinta_(r) {
      cont.textContent = "";
      var camps = (r && r.camps) || {};
      var vals = {}, valsR = {};
      var nm = el("input", { id: "nm", type: "text", autocomplete: "nickname", maxlength: "25" });
      nm.value = (r && r.ok) ? (r.alies || r.nom || "") : ((estat.inici && (estat.inici.alies || String(estat.inici.nom || "").split(" ")[0])) || "");
      cont.appendChild(el("label", { for: "nm", text: t("comEtDiem") }));
      cont.appendChild(el("div", { class: "gris", text: (esNed || esStaff) ? t("comEtDiemEq") : t("comEtDiemAj") }));
      cont.appendChild(nm);

      function text_(k, max, opts) {
        opts = opts || {};
        var inp = el(opts.llarg ? "textarea" : "input", opts.llarg ? { id: "pf-" + k, maxlength: String(max), rows: "3", class: "pf-ta" } : { id: "pf-" + k, type: "text", inputmode: opts.num ? (opts.dec ? "decimal" : "numeric") : null, maxlength: String(max) });
        inp.value = camps[k] || "";
        vals[k] = function () { return inp.value; };
        return [el("label", { for: "pf-" + k, text: t("pf_" + k) }), inp];
      }
      function tria_(k, opcions, multi) {
        var sel = multi ? String(camps[k] || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean) : (camps[k] ? [camps[k]] : []);
        var caixa = el("div", { class: "pf-chips", role: "group", "aria-label": t("pf_" + k) });
        function dib() {
          caixa.textContent = "";
          opcions.forEach(function (o) {
            var on = sel.indexOf(o) >= 0;
            caixa.appendChild(el("button", { type: "button", class: "wm-mes pf-chip" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false", text: o,
              onclick: function () {
                if (multi) { if (on) sel = sel.filter(function (x) { return x !== o; }); else sel.push(o); }
                else sel = on ? [] : [o];
                dib();
              } }));
          });
        }
        dib();
        vals[k] = function () { return sel.join(", "); };
        return [el("label", { text: t("pf_" + k) }), multi ? el("div", { class: "gris", text: t("pfTriaVaries") }) : null, caixa];
      }
      function seccio_(tit, nota, fills) {
        var s = el("div", { class: "pf-sec" }, [el("h2", { text: tit }), el("div", { class: "pf-nota", text: nota })]);
        fills.forEach(function (f) { if (f) s.appendChild(f); });
        cont.appendChild(s);
      }
      var ambR = (esNed || esStaff) && r && r.ok;
      if (ambR && esStaff) cont.appendChild(el("div", { class: "caixa gris", text: esMaster ? t("pfMaster") : t("pfStaff") }));
      if (ambR) {
        if (esNed) {
        if (prova) cont.appendChild(el("div", { class: "caixa avis", text: t("pfProva") }));
        cont.appendChild(el("div", { class: "caixa gris", text: t("pfIntro") }));
        seccio_(t("pfSecJo"), t("pfNomesTec"), [].concat(text_("alcada", 3, { num: 1 }), text_("pes", 5, { num: 1, dec: 1 })));
        seccio_(t("pfSecAigua"), t("pfNomesTec"), [].concat(tria_("estilFav", r.estils || []), text_("prova", 40), tria_("estilPitjor", r.estils || []), tria_("treball", r.treballs || [], true)));
        seccio_(t("pfSecTu"), t("pfNomesTec"), [].concat(text_("paraules", 60), text_("objEsport", 300, { llarg: 1 }), text_("objFora", 300, { llarg: 1 })));
        }
        var resp = camps.r || {};
        var fR = [el("div", { class: "gris", text: t("pfConeixerTxt") })];
        // 🎂 Aniversari (opcional)
        var anivOn = camps.aniv === "Sí";
        var anivBt = el("button", { type: "button", class: "pf-tg" + (anivOn ? " on" : ""), role: "switch", "aria-checked": anivOn ? "true" : "false" }, [
          el("span", { class: "pf-tg-t", text: t("pfAniv") }), el("span", { class: "pf-tg-s", "aria-hidden": "true", text: anivOn ? "🎂" : "—" })]);
        anivBt.addEventListener("click", function () { anivOn = !anivOn; anivBt.className = "pf-tg" + (anivOn ? " on" : ""); anivBt.setAttribute("aria-checked", anivOn ? "true" : "false"); anivBt.lastChild.textContent = anivOn ? "🎂" : "—"; });
        vals.aniv = function () { return anivOn ? "Sí" : ""; };
        fR.push(anivBt, el("div", { class: "gris", text: esNed ? t("pfAnivNed") : t("pfAnivTec") }));
        if (!esNed) {
          var anivD = el("input", { id: "pf-anivData", type: "text", inputmode: "numeric", maxlength: "5", placeholder: "dd/mm" });
          anivD.value = String(camps.anivData || "").replace(/^'/, "");
          // Només cal escriure els números (0809): la barra es posa sola
          anivD.addEventListener("input", function () {
            var n = anivD.value.replace(/\D/g, "").slice(0, 4);
            anivD.value = n.length > 2 ? n.slice(0, 2) + "/" + n.slice(2) : n;
          });
          vals.anivData = function () { var n = anivD.value.replace(/\D/g, ""); return n.length === 4 ? n.slice(0, 2) + "/" + n.slice(2) : (n.length === 3 ? "0" + n.slice(0, 1) + "/" + n.slice(1) : anivD.value.trim()); };
          fR.push(el("label", { for: "pf-anivData", text: t("pfAnivData") }), anivD);
        }
        (r.preguntes || []).forEach(function (q) {
          var inp = el("input", { id: "pq-" + q.clau, type: "text", maxlength: "120" });
          inp.value = resp[q.clau] || "";
          valsR[q.clau] = function () { return inp.value; };
          fR.push(el("label", { for: "pq-" + q.clau, text: (q.icona ? q.icona + " " : "") + (estat.idioma === "es" ? q.es : q.ca) }), inp);
        });
        seccio_(t("pfSecConeixer"), t("pfEquipVeu"), fR);
      }
      var errN = el("div", { class: "err", role: "alert" });
      var btN = el("button", { type: "button", class: "btn", text: ambR ? t("pfDesar") : t("desarNom") });
      btN.addEventListener("click", function () {
        if (prova) { errN.className = "err"; errN.textContent = t("pfProva"); return; }
        errN.className = "err"; errN.textContent = "";
        var v = nm.value.replace(/\s+/g, " ").trim();
        if (v.length > 25) { errN.textContent = terr("nom_llarg"); nm.focus(); return; }
        var cs = null, rs = null;
        if (ambR) { cs = {}; for (var k in vals) cs[k] = vals[k](); rs = {}; for (var q in valsR) rs[q] = valsR[q](); }
        btN.disabled = true;
        crida("desarPerfil", { token: estat.token, alies: v, camps: cs, respostes: rs }).then(function (x) {
          btN.disabled = false;
          if (x.ok) { desaAliesLocal(x.alies); errN.className = "ok"; errN.textContent = cs ? t("pfDesat") : (rs ? t("pfDesat") : t("nomDesat")); }
          else if (x.error === "sessio") { oblida(); pantallaEntrar(); }
          else { errN.textContent = terr(x.error); }
        });
      });
      cont.appendChild(errN); cont.appendChild(btN);
    }
    if (!esNed && !esStaff) { pinta_(null); return; }
    crida("perfil", { token: estat.token, prova: prova || null }).then(function (r) {
      if (r.error === "sessio") { oblida(); pantallaEntrar(); return; }
      pinta_(r);
    });
  }

  // ---------- Equip interactiu: reptes + xat ----------
  function vistaEquipTot() {
    var cont = el("div", { class: "eq" });
    if ((dades() || {}).rol === "MONITOR" || (dades() || {}).rol === "PARE") {   // v108: Joc + Fotos
      var esPare = (dades() || {}).rol === "PARE";
      if (veuFotos()) {
        var tb = estat.eqTab === "fotos" ? "fotos" : "joc";
        cont.appendChild(el("div", { class: "cal-zoom c2" }, [["joc", "🎯 " + t("eqJoc")], ["fotos", "📷 " + t("fotos")]].map(function (x) {
          return el("button", { type: "button", class: x[0] === tb ? "on" : "", "aria-pressed": x[0] === tb ? "true" : "false", text: x[1], onclick: function () { estat.eqTab = x[0]; pantallaApp(); } });
        })));
        if (tb === "fotos") { cont.appendChild(vistaFotos()); return cont; }
      }
      if (esPare) cont.appendChild(el("div", { class: "gris jc-fam", text: t("jcFamTxt") }));
      cont.appendChild(targetaJocDemo(false)); cont.appendChild(vistaJoc()); cont.appendChild(trailerJoc()); return cont;
    }
    var dEq = dades() || {};
    var esMas = dEq.rol === "MASTER", esTec = dEq.rol === "ADMIN" || dEq.rol === "TECNIC";
    var tabs = [["joc", "🎯 " + t("eqJoc")], ["forca", "🏋️ " + t("eqForca")], ["reptes", "🏆 " + t("eqReptes")], ["xat", "💬 " + t("eqXat")], ["equip", "👥 " + t("eqGent")]];
    if (esMas || (esTec && salaEq() === "M")) tabs = tabs.filter(function (x) { return x[0] !== "forca"; });   // els màsters no tenen força
    if (veuFotos()) tabs.push(["fotos", "📷 " + t("fotos")]);   // v108
    var tab = estat.eqTab || "joc";
    if (!tabs.some(function (x) { return x[0] === tab; })) tab = "joc";
    if (esTec) {   // l'equip tècnic tria la sala: grans o màsters (xat, reptes i equip separats)
      var sl = salaEq();
      cont.appendChild(el("div", { class: "cal-zoom eq-sala", role: "group", "aria-label": t("eqSala") }, [["G", "🏊 " + t("eqSalaG")], ["M", "🏊‍♂️ " + t("eqSalaM")]].map(function (x) {
        return el("button", { type: "button", class: x[0] === sl ? "on" : "", "aria-pressed": x[0] === sl ? "true" : "false", text: x[1], onclick: function () { estat.sala = x[0]; pantallaApp(); } });
      })));
    }
    cont.appendChild(liniaConnectats());
    var sel = el("div", { class: "cal-zoom" + (tabs.length === 4 ? " c4" : (tabs.length === 6 ? " c6" : "")) }, tabs.map(function (x) {
      return el("button", { type: "button", class: x[0] === tab ? "on" : "", "aria-pressed": x[0] === tab ? "true" : "false", text: x[1], onclick: function () { estat.eqTab = x[0]; pantallaApp(); } });
    }));
    cont.appendChild(sel);
    if (estat.xatTimer) { clearInterval(estat.xatTimer); estat.xatTimer = null; }
    if (tab === "xat") cont.appendChild(vistaXat());
    else if (tab === "equip") cont.appendChild(vistaEquip());
    else if (tab === "joc") { cont.appendChild(targetaJocDemo(false)); cont.appendChild(vistaJoc()); cont.appendChild(trailerJoc()); }
    else if (tab === "forca") cont.appendChild(vistaForca());
    else if (tab === "fotos") cont.appendChild(vistaFotos());
    else cont.appendChild(vistaReptes());
    return cont;
  }

  // ---------- 🏋️ Força ----------
  function vistaForca() {
    var cont = el("div", { class: "eq" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var exSel = 0, vista = "rel";
    function llista(l) {
      var med = ["🥇", "🥈", "🥉"];
      return el("ol", { class: "jc-rank" }, l.map(function (z) {
        return el("li", { class: z.jo ? "jo" : "" }, [el("span", { class: "jc-p", text: med[z.pos - 1] || String(z.pos) }), el("span", { class: "jc-n", text: z.nom }), el("strong", { text: z.val })]);
      }));
    }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      var exs = r.exercicis || [];
      if (!exs.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("fcBuit") })); return; }
      if (exSel >= exs.length) exSel = 0;
      var e = exs[exSel];
      var c = [el("div", { class: "gris fc-intro", text: t("fcIntro") })];
      c.push(el("div", { class: "pf-chips fc-exs" }, exs.map(function (x, i) {
        return el("button", { type: "button", class: "wm-mes pf-chip" + (i === exSel ? " on" : ""), "aria-pressed": i === exSel ? "true" : "false", text: x.ex, onclick: function () { exSel = i; dibuixa(r); } });
      })));
      var pest = [["rel", t("fcRel")], ["mil", t("fcMil")], ["grup", t("fcGrup")]];
      if (!r.staff) pest.push(["meus", t("fcMeus")]);
      c.push(el("div", { class: "cal-zoom fc-pest" }, pest.map(function (x) {
        return el("button", { type: "button", class: x[0] === vista ? "on" : "", "aria-pressed": x[0] === vista ? "true" : "false", text: x[1], onclick: function () { vista = x[0]; dibuixa(r); } });
      })));
      if (vista === "rel") {
        c.push(el("div", { class: "gris", text: e.tipus === "rm" ? t("fcRelTxt") : t("fcRelTxt2") }));
        c.push(e.rel.length ? llista(e.rel) : el("div", { class: "gris", text: t("fcSense") }));
      } else if (vista === "mil") {
        c.push(el("div", { class: "gris", text: t("fcMilTxt") }));
        c.push(e.mil.length ? llista(e.mil) : el("div", { class: "gris", text: t("fcMilNo") }));
      } else if (vista === "grup") {
        c.push(el("div", { class: "gris", text: t("fcGrupTxt") }));
        if (!e.grup.length) c.push(el("div", { class: "gris", text: t("fcSense") }));
        else {
          var max = Math.max.apply(null, e.grup.map(function (g) { return g.mitjana; })) || 1;
          c.push(el("div", { class: "fc-barres" }, e.grup.map(function (g) {
            var b = el("div", { class: "fc-barra" }); b.style.width = Math.max(8, Math.round(100 * g.mitjana / max)) + "%";
            return el("div", { class: "fc-fila" }, [el("span", { class: "fc-mes", text: nomMesCurt(g.mes) }), el("div", { class: "fc-pista" }, [b]),
              el("strong", { text: (e.tipus === "rm" ? String(g.mitjana.toFixed(2)).replace(".", ",") + " ×" : g.mitjana + " " + e.unitat) })]);
          })));
        }
      } else {
        c.push(el("div", { class: "gris", text: t("fcMeusTxt") }));
        if (!e.meus || !e.meus.length) c.push(el("div", { class: "gris", text: t("fcSenseMeus") }));
        else c.push(el("ol", { class: "jc-rank" }, e.meus.slice().reverse().map(function (m) {
          return el("li", {}, [el("span", { class: "fc-data", text: m.data.slice(8, 10) + "/" + m.data.slice(5, 7) + "/" + m.data.slice(2, 4) }), el("span", { class: "jc-n", text: m.val }), el("strong", { text: m.rel })]);
        })));
      }
      cont.appendChild(el("div", { class: "caixa" }, c));
    }
    function nomMesCurt(m) {
      var ca = ["gen", "febr", "març", "abr", "maig", "juny", "jul", "ag", "set", "oct", "nov", "des"], es = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
      var i = Number(m.slice(5, 7)) - 1;
      return ((estat.idioma === "es" ? es : ca)[i] || m) + " " + m.slice(2, 4);
    }
    crida("forca", { token: estat.token }).then(function (r) { if (r.error === "sessio") { oblida(); pantallaEntrar(); return; } dibuixa(r); });
    return cont;
  }

  // ---------- 🎯 Joc: pregunta del dia ----------
  // ---------- v103 · tutorial (bombolles), aniversaris per a l'equip, millors marques i millors temps del club ----------
  function tourClau() { var d = dades() || {}; return "tour1_" + (d.rol || "") + (estat.modeMaster ? "M" : ""); }
  function tour(forcat) {
    var d = dades() || {};
    if (!forcat && (llegeix(tourClau()) || document.querySelector(".tr-capa") || document.querySelector(".menu"))) return;
    if (!d.rol) return;
    var eq = d.rol === "PARE" ? "tr_equipP" : (d.rol === "MASTER" ? "tr_equipM" : (d.rol === "MONITOR" ? "tr_equipMon" : "tr_equipN"));
    var passos = [{ txt: t("trT0") }];
    if (document.querySelector(".mon-gran")) passos.push({ sel: ".mon-gran", txt: t("tr_monGran") });
    ["avui", "setmana", "calendari", "temps", "equip"].forEach(function (k) {
      if (document.querySelector('.barra button[data-k="' + k + '"]')) passos.push({ sel: '.barra button[data-k="' + k + '"]', txt: t(k === "equip" ? eq : "tr_" + k) });
    });
    if (document.querySelector(".cap .mode-pill")) passos.push({ sel: ".cap .mode-pill", txt: t("tr_mode") });
    if (document.querySelector(".cap .ham.mon")) passos.push({ sel: ".cap .ham.mon", txt: t("tr_mon") });
    passos.push({ sel: ".cap .ham:not(.mon)", txt: t("tr_menu") });
    passos.push({ txt: t("trFi") });
    var i = 0, capa = el("div", { class: "tr-capa" }), forat = el("div", { class: "tr-forat" }), bomb = el("div", { class: "tr-bomb" });
    capa.appendChild(forat); capa.appendChild(bomb); document.body.appendChild(capa);
    function tanca() { escriu(tourClau(), "1"); if (capa.parentNode) capa.parentNode.removeChild(capa); window.removeEventListener("resize", mostra); }
    function mostra() {
      var p = passos[i], o = p.sel ? document.querySelector(p.sel) : null;
      bomb.innerHTML = "";
      bomb.appendChild(el("div", { class: "tr-txt", text: p.txt }));
      bomb.appendChild(el("div", { class: "tr-peu" }, [
        el("span", { class: "gris", text: (i + 1) + " / " + passos.length }),
        i < passos.length - 1 ? el("button", { type: "button", class: "btn2 tr-salta", text: t("trSalta"), onclick: tanca }) : null,
        el("button", { type: "button", class: "btn tr-seg", text: i < passos.length - 1 ? t("trSeg") : t("trFet"), onclick: function () { i++; if (i >= passos.length) tanca(); else mostra(); } })]));
      if (o) {
        var r = o.getBoundingClientRect(), m = 6;
        forat.style.display = "block";
        forat.style.left = (r.left - m) + "px"; forat.style.top = (r.top - m) + "px"; forat.style.width = (r.width + 2 * m) + "px"; forat.style.height = (r.height + 2 * m) + "px";
        capa.classList.remove("tr-sense");
        var dalt = r.top > window.innerHeight / 2;
        bomb.style.top = dalt ? "" : (r.bottom + 14) + "px"; bomb.style.bottom = dalt ? (window.innerHeight - r.top + 14) + "px" : "";
      } else {
        forat.style.display = "none"; capa.classList.add("tr-sense");
        bomb.style.top = "30%"; bomb.style.bottom = "";
      }
    }
    window.addEventListener("resize", mostra);
    mostra();
  }
  function targetaAnivStaff() {
    var a = (dades() || {}).anivStaff || (estat.inici && !estat.veureCom ? estat.inici.anivStaff : null);
    if (!a || (!a.avui.length && !a.propers.length)) return null;
    var fills = [el("div", { class: "tit", text: t("asTit") })];
    if (a.avui.length) fills.push(el("div", { class: "as-avui", text: a.avui.map(function (x) { return x.nom + (x.mod ? " (" + x.mod + ")" : ""); }).join(" · ") }));
    if (a.propers.length) fills.push(el("div", { class: "gris", text: t("asProp") + " " + a.propers.map(function (x) { return x.d + " " + x.nom; }).join(" · ") }));
    fills.push(el("div", { class: "gris as-priv", text: "🔒 " + t("asNomes") }));
    return el("div", { class: "caixa as" }, fills);
  }
  function targetaMillorsClub() {
    var m = (dades() || {}).mmClub;
    if (!m || !m.total) return null;
    var fills = [el("div", { class: "tit", text: t("mcTit") }), el("div", { class: "mc-total", text: t("mcTotal").replace("{t}", m.temporada || "").replace("{n}", m.total) })];
    if ((m.recents || []).length) {
      fills.push(el("div", { class: "gris", text: t("mcUlt") }));
      m.recents.slice(0, 5).forEach(function (x) {
        fills.push(el("div", { class: "mc-it" }, [el("b", { text: "🎉 " + x.nom }), el("span", { text: " · " + x.proves.map(function (p) { return p.p + " " + p.t; }).join(" · ") })]));
      });
    }
    fills.push(el("button", { type: "button", class: "btn2 mc-rec", text: t("rcVeure"), onclick: pantallaRecords }));
    return el("div", { class: "caixa mc" }, fills);
  }

  // ===================== v107 · FOTOS (àlbum del club) =====================
  Object.assign(T.ca, { fotos: "Fotos", foTit: "📷 Fotos del club", foTxt: "Fotos d'activitats del club. Només es veuen dins l'app i no es poden descarregar.",
    foPujar: "➕ Pujar una foto", foRevisar: "🛡️ Per revisar", foBuit: "Encara no hi ha cap foto. Aviat n'hi haurà! 📸", foMes: "Veure'n més",
    foMeves: "Les teves fotos", foEPend: "⏳ Pendent de revisió", foERebut: "❌ No s'ha publicat", foEAvis: "⚠️ En revisió", foVisG: "🔵 Només grans", foVisT: "🟢 Tot el club", foVisP: "🟡 Només petits",
    foVisGTxt: "La veuran només els nedadors grans (i l'equip tècnic).", foVisTTxt: "La veuran també les famílies (grans i petits).", foVisPTxt: "La veuran les famílies dels petits.",
    foAvisar: "⚠️ Avisar d'aquesta foto", foAvisarQ: "Vols avisar els entrenadors d'aquesta foto? S'amagarà fins que la revisin.", foAvisat: "Gràcies. La foto s'ha amagat i els entrenadors la revisaran.",
    foTreure: "Treure de l'àlbum (tornar a revisió)", foEsborrar: "🗑️ Esborrar la foto", foEsbQ: "Segur que vols esborrar aquesta foto? No es pot desfer.",
    foTriar: "📷 Triar o fer una foto", foPeu: "Peu de foto (opcional)", foPeuEx: "Ex.: Trofeu de Nadal a Navàs", foQui: "Qui la pot veure?",
    foAcord: "Totes les persones que hi surten estan d'acord que es publiqui", foNormes: "Només fotos d'activitats del club. Un entrenador la revisarà abans de publicar-la i comprovarà els drets d'imatge.",
    foEnviar: "Enviar per revisar", foEnviant: "Enviant…", foPreparant: "Preparant la foto…", foEnviada: "Enviada ✅ Un entrenador la revisarà abans de publicar-la.", foFaltaFoto: "Tria una foto.", foFaltaAcord: "Cal marcar que tothom qui hi surt hi està d'acord.",
    foRevTit: "🛡️ Fotos per revisar", foRevBuit: "No hi ha cap foto per revisar. ✅", foRevTxt: "Marca qui surt a cada foto. Si algú no té autoritzat el dret d'imatge, no es pot publicar.",
    foDe: "De", foAvisada: "⚠️ Avisada per {n} persona/es", foSurten: "Qui hi surt?", foCerca: "Cerca per nom…", foNingu: "No hi surt ningú identificable (esquena, de lluny…)",
    foNoDrets: "⚠️ {n} no ha autoritzat el dret d'imatge", foNoDretsTot: "No es pot publicar: hi surt algú sense autorització. Retalla la foto o no la publiquis.", foDretOk: "autoritzat",
    foPublicar: "✅ Publicar", foNoPublicar: "❌ No publicar", foMotiu: "Motiu (opcional, només el veu l'equip tècnic):", foFetPub: "Publicada ✅", foFaltaSurten: "Marca qui hi surt (o «No hi surt ningú identificable»).",
    foPublicades: "Publicades a l'àlbum: {n}. Per treure'n una, obre-la a l'àlbum.", foTancar: "Tancar",
    foMTit: "Per què no es publica?", foM_ofensiva: "🚫 Ofensiva o insultant", foM_permis: "🙅 Hi surt algú sense permís", foM_club: "🏊 No és una activitat del club",
    foM_adequada: "👕 Poc adequada (vestidor, roba, postura…)", foM_dades: "🔒 Es veuen dades personals", foM_qualitat: "📷 Borrosa o repetida", foM_altre: "✏️ Altre",
    foMAltreTxt: "Escriu el motiu…", foMAltreFalta: "Escriu el motiu.", foMTria: "Tria un motiu.", foMExplicar: "Explicar el motiu a qui l'ha pujat (li arribarà un avís)",
    foNoConf: "No publicar", foMotiuEt: "Motiu:",
    foRevMenu: "Fotos per revisar", foNoves: "{n} fotos noves a l'àlbum", foNova1: "1 foto nova a l'àlbum", foVeure: "Veure les fotos" });
  Object.assign(T.es, { fotos: "Fotos", foTit: "📷 Fotos del club", foTxt: "Fotos de actividades del club. Solo se ven dentro de la app y no se pueden descargar.",
    foPujar: "➕ Subir una foto", foRevisar: "🛡️ Por revisar", foBuit: "Todavía no hay ninguna foto. ¡Pronto habrá! 📸", foMes: "Ver más",
    foMeves: "Tus fotos", foEPend: "⏳ Pendiente de revisión", foERebut: "❌ No se ha publicado", foEAvis: "⚠️ En revisión", foVisG: "🔵 Solo grandes", foVisT: "🟢 Todo el club", foVisP: "🟡 Solo pequeños",
    foVisGTxt: "La verán solo los nadadores grandes (y el equipo técnico).", foVisTTxt: "La verán también las familias (grandes y pequeños).", foVisPTxt: "La verán las familias de los pequeños.",
    foAvisar: "⚠️ Avisar de esta foto", foAvisarQ: "¿Quieres avisar a los entrenadores de esta foto? Se ocultará hasta que la revisen.", foAvisat: "Gracias. La foto se ha ocultado y los entrenadores la revisarán.",
    foTreure: "Quitar del álbum (volver a revisión)", foEsborrar: "🗑️ Borrar la foto", foEsbQ: "¿Seguro que quieres borrar esta foto? No se puede deshacer.",
    foTriar: "📷 Elegir o hacer una foto", foPeu: "Pie de foto (opcional)", foPeuEx: "Ej.: Trofeo de Navidad en Navàs", foQui: "¿Quién la puede ver?",
    foAcord: "Todas las personas que salen están de acuerdo en que se publique", foNormes: "Solo fotos de actividades del club. Un entrenador la revisará antes de publicarla y comprobará los derechos de imagen.",
    foEnviar: "Enviar para revisar", foEnviant: "Enviando…", foPreparant: "Preparando la foto…", foEnviada: "Enviada ✅ Un entrenador la revisará antes de publicarla.", foFaltaFoto: "Elige una foto.", foFaltaAcord: "Hay que marcar que todos los que salen están de acuerdo.",
    foRevTit: "🛡️ Fotos por revisar", foRevBuit: "No hay ninguna foto por revisar. ✅", foRevTxt: "Marca quién sale en cada foto. Si alguien no tiene autorizado el derecho de imagen, no se puede publicar.",
    foDe: "De", foAvisada: "⚠️ Avisada por {n} persona/s", foSurten: "¿Quién sale?", foCerca: "Busca por nombre…", foNingu: "No sale nadie identificable (de espaldas, de lejos…)",
    foNoDrets: "⚠️ {n} no ha autorizado el derecho de imagen", foNoDretsTot: "No se puede publicar: sale alguien sin autorización. Recorta la foto o no la publiques.", foDretOk: "autorizado",
    foPublicar: "✅ Publicar", foNoPublicar: "❌ No publicar", foMotiu: "Motivo (opcional, solo lo ve el equipo técnico):", foFetPub: "Publicada ✅", foFaltaSurten: "Marca quién sale (o «No sale nadie identificable»).",
    foPublicades: "Publicadas en el álbum: {n}. Para quitar una, ábrela en el álbum.", foTancar: "Cerrar",
    foMTit: "¿Por qué no se publica?", foM_ofensiva: "🚫 Ofensiva o insultante", foM_permis: "🙅 Sale alguien sin permiso", foM_club: "🏊 No es una actividad del club",
    foM_adequada: "👕 Poco adecuada (vestuario, ropa, postura…)", foM_dades: "🔒 Se ven datos personales", foM_qualitat: "📷 Borrosa o repetida", foM_altre: "✏️ Otro",
    foMAltreTxt: "Escribe el motivo…", foMAltreFalta: "Escribe el motivo.", foMTria: "Elige un motivo.", foMExplicar: "Explicar el motivo a quien la ha subido (le llegará un aviso)",
    foNoConf: "No publicar", foMotiuEt: "Motivo:",
    foRevMenu: "Fotos por revisar", foNoves: "{n} fotos nuevas en el álbum", foNova1: "1 foto nueva en el álbum", foVeure: "Ver las fotos" });
  Object.assign(T.ca.errors, { massa_gran: "La foto és massa gran. Prova'n una altra.", massa_fotos: "Avui ja has pujat moltes fotos. Torna-ho a provar demà.", drets: "Hi surt algú sense autorització d'imatge.", falta_surten: "Marca qui hi surt." });
  Object.assign(T.es.errors, { massa_gran: "La foto es demasiado grande. Prueba con otra.", massa_fotos: "Hoy ya has subido muchas fotos. Vuelve a probarlo mañana.", drets: "Sale alguien sin autorización de imagen.", falta_surten: "Marca quién sale." });

  function foVisTxt(v) { return t(v === "TOTS" ? "foVisT" : (v === "PETITS" ? "foVisP" : "foVisG")); }
  // La foto es pinta com a fons d'un div (no és una <img>): no surt l'opció «Desar la imatge» en mantenir-la premuda
  function foImatge(b64, cls) {
    var d = el("div", { class: cls || "fo-mini", role: "img", "aria-label": "Foto" });
    if (b64) d.style.backgroundImage = "url(data:image/jpeg;base64," + b64 + ")";
    d.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    return d;
  }

  function veuFotos() { var d = dades() || {}; var e = estatModul("fotos"); return !!(d.moduls && d.moduls.fotos) && (e === "on" || ((d.rol === "ADMIN" || d.rol === "TECNIC") && e !== "no")); }
  // v108 · Targeta d'«Avui»: fotos noves des de l'última vegada que es va obrir l'àlbum
  function targetaFotosNoves(d) {
    if (estat.veureCom || !veuFotos()) return null;
    var caixa = el("div", { class: "caixa fo-noves amagat" });
    function pintaT(r) {
      caixa.textContent = "";
      if (!r || !r.ok || !r.n) { caixa.className = "caixa fo-noves amagat"; return; }
      caixa.className = "caixa fo-noves";
      caixa.appendChild(el("h2", { text: "📷 " + (r.n === 1 ? t("foNova1") : t("foNoves").replace("{n}", r.n > 99 ? "99+" : r.n)) }));
      caixa.appendChild(el("div", { class: "fo-noves-m" }, (r.minis || []).map(function (m) { return foImatge(m, "fo-mini"); })));
      caixa.appendChild(el("button", { type: "button", class: "btn3", text: t("foVeure"), onclick: function () { estat.pestanya = "equip"; estat.eqTab = "fotos"; apunta("equip"); pantallaApp(); } }));
    }
    if (estat.fotosNoves) pintaT(estat.fotosNoves);
    else crida("fotos", { token: estat.token, nomesNoves: true, des: Number(llegeix("fotosVist") || 0) }).then(function (r) { estat.fotosNoves = r; if (caixa.isConnected) pintaT(r); });
    return caixa;
  }
  function vistaFotos() {
    var cont = el("div", { class: "fo" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var vc = estat.veureCom ? estat.veureCom.id : null;
    var llista = [], des = 0;
    function carrega(mes) {
      crida("fotos", { token: estat.token, veureCom: vc, des: mes ? des : 0 }).then(function (r) {
        if (!cont.isConnected) return;
        if (r && r.ok && !estat.veureCom && r.ultima) { escriu("fotosVist", String(r.ultima)); estat.fotosNoves = null; }
        if (!r || !r.ok) { cont.textContent = ""; cont.appendChild(el("div", { class: "caixa gris", text: terr((r && r.error) || "xarxa") })); return; }
        llista = mes ? llista.concat(r.fotos) : r.fotos; des = llista.length;
        dibuixa(r);
      });
    }
    function dibuixa(r) {
      cont.textContent = "";
      cont.appendChild(el("h1", { class: "re-h1", text: t("foTit") }));
      cont.appendChild(el("p", { class: "gris fo-txt", text: t("foTxt") }));
      var bts = [];
      if (r.admin) bts.push(el("button", { type: "button", class: "btn3" + (r.pend ? " on" : ""), text: t("foRevisar") + (r.pend ? " (" + r.pend + ")" : ""), onclick: pantallaFotosRevisar }));
      if (r.potPujar) bts.push(el("button", { type: "button", class: "btn", text: t("foPujar"), onclick: function () { pantallaFotoPujar(r.opcions); } }));
      if (bts.length) cont.appendChild(el("div", { class: "fo-bts" }, bts));
      if ((r.meves || []).length) {
        cont.appendChild(el("h3", { class: "q-h", text: t("foMeves") }));
        cont.appendChild(el("div", { class: "fo-meves" }, r.meves.map(function (m) {
          return el("div", { class: "fo-meva" }, [foImatge(m.mini, "fo-mini petita"),
            el("div", {}, [el("div", { text: t(m.estat === "REBUTJADA" ? "foERebut" : (m.estat === "AVISADA" ? "foEAvis" : "foEPend")) }),
              m.motiu ? el("div", { class: "fo-motiu-txt", text: t("foMotiuEt") + " " + (m.motiu.indexOf("altre:") === 0 ? m.motiu.slice(6) : t("foM_" + m.motiu)) }) : null,
              el("div", { class: "gris", text: m.data + " · " + foVisTxt(m.vis) })])]);
        })));
      }
      if (!llista.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("foBuit") })); return; }
      cont.appendChild(el("div", { class: "fo-graella" }, llista.map(function (f) {
        var m = foImatge(f.mini);
        m.setAttribute("tabindex", "0");
        m.addEventListener("click", function () { obreFoto(f, r); });
        return m;
      })));
      if (r.mes) cont.appendChild(el("button", { type: "button", class: "btn3", text: t("foMes"), onclick: function () { carrega(true); } }));
    }
    carrega(false);
    return cont;
  }

  function obreFoto(f, r) {
    var capa, gran = foImatge(f.mini, "fo-gran");
    function tanca() { if (capa && capa.parentNode) capa.parentNode.removeChild(capa); }
    var err = el("div", { class: "err", role: "alert" });
    var accions = [];
    if (!estat.veureCom && !f.meva) {
      var seg = false, bA = el("button", { type: "button", class: "btn2 fo-avisa", text: t("foAvisar") });
      bA.addEventListener("click", function () {
        if (!seg) { seg = true; bA.textContent = t("foAvisarQ"); return; }
        crida("fotoAvisar", { token: estat.token, id: f.id }).then(function (x) { if (x.ok) { tanca(); window.alert(t("foAvisat")); pantallaApp(); } else err.textContent = terr(x.error); });
      });
      accions.push(bA);
    }
    if (r.admin && !estat.veureCom) {
      accions.push(el("button", { type: "button", class: "btn3", text: t("foTreure"), onclick: function () {
        crida("fotoRevisar", { token: estat.token, id: f.id, op: "treure" }).then(function (x) { if (x.ok) { tanca(); pantallaApp(); } else err.textContent = terr(x.error); });
      } }));
      accions.push(el("button", { type: "button", class: "btn2", text: t("foEsborrar"), onclick: function () {
        if (!window.confirm(t("foEsbQ"))) return;
        crida("fotoRevisar", { token: estat.token, id: f.id, op: "esborrar" }).then(function (x) { if (x.ok) { tanca(); pantallaApp(); } else err.textContent = terr(x.error); });
      } }));
    }
    var panell = el("div", { class: "fo-visor", role: "dialog", "aria-label": "Foto" }, [
      gran,
      f.peu ? el("div", { class: "fo-peu", text: f.peu }) : null,
      el("div", { class: "gris fo-info", text: [f.autor, f.data, f.vis ? foVisTxt(f.vis) : ""].filter(Boolean).join(" · ") }),
      err].concat(accions, [el("button", { type: "button", class: "btn", text: t("foTancar"), onclick: tanca })]));
    capa = el("div", { class: "menu fo-capa", onclick: function (e) { if (e.target === capa) tanca(); } }, [panell]);
    document.body.appendChild(capa);
    crida("fotoVeure", { token: estat.token, veureCom: estat.veureCom ? estat.veureCom.id : null, id: f.id }).then(function (x) {
      if (x && x.ok && x.img) gran.style.backgroundImage = "url(data:image/jpeg;base64," + x.img + ")";
    });
  }

  // Redueix la foto al mòbil abans d'enviar-la (màx. 1600 px; miniatura 480 px)
  function foRedueix(dataUrl, max, q) {
    return new Promise(function (ok, ko) {
      var im = new Image();
      im.onload = function () {
        var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
        var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        var out = c.toDataURL("image/jpeg", q);
        while (out.length > (max > 1000 ? 3800000 : 190000) && q > 0.4) { q -= 0.08; out = c.toDataURL("image/jpeg", q); }
        ok(out);
      };
      im.onerror = ko;
      im.src = dataUrl;
    });
  }

  function pantallaFotoPujar(opcions) {
    var sel = { vis: "GRANS", img: "", mini: "", acord: false };
    var err = el("div", { class: "err", role: "alert" });
    var prev = el("div", { class: "fo-prev buit", text: "📷" });
    var input = el("input", { type: "file", accept: "image/*", class: "amagat", "aria-label": t("foTriar") });
    var bTria = el("button", { type: "button", class: "btn3", text: t("foTriar"), onclick: function () { input.click(); } });
    input.addEventListener("change", function () {
      var fi = input.files && input.files[0]; if (!fi) return;
      err.textContent = ""; prev.textContent = t("foPreparant"); prev.className = "fo-prev buit";
      var rd = new FileReader();
      rd.onload = function () {
        Promise.all([foRedueix(rd.result, 2048, 0.88), foRedueix(rd.result, 720, 0.8)]).then(function (a) {
          sel.img = a[0]; sel.mini = a[1];
          prev.textContent = ""; prev.className = "fo-prev"; prev.style.backgroundImage = "url(" + a[1] + ")";
        }).catch(function () { prev.textContent = "📷"; err.textContent = terr("dades"); });
      };
      rd.readAsDataURL(fi);
    });
    var peu = el("input", { type: "text", maxlength: "140", placeholder: t("foPeuEx"), "aria-label": t("foPeu") });
    var visZona = el("div");
    function pintaVis() {
      visZona.textContent = "";
      visZona.appendChild(el("div", { class: "rc-xips" }, opcions.map(function (v) {
        return el("button", { type: "button", class: "xip" + (sel.vis === v ? " on" : ""), text: foVisTxt(v), onclick: function () { sel.vis = v; pintaVis(); } });
      })));
      visZona.appendChild(el("div", { class: "gris", text: t(sel.vis === "TOTS" ? "foVisTTxt" : (sel.vis === "PETITS" ? "foVisPTxt" : "foVisGTxt")) }));
    }
    pintaVis();
    var chk = el("input", { type: "checkbox", id: "fo-acord" });
    chk.addEventListener("change", function () { sel.acord = chk.checked; });
    var bEnv = el("button", { type: "button", class: "btn", text: t("foEnviar") });
    bEnv.addEventListener("click", function () {
      if (!sel.img) { err.textContent = t("foFaltaFoto"); return; }
      if (!sel.acord) { err.textContent = t("foFaltaAcord"); return; }
      bEnv.disabled = true; bEnv.textContent = t("foEnviant"); err.textContent = "";
      crida("fotoPujar", { token: estat.token, img: sel.img, mini: sel.mini, vis: sel.vis, peu: peu.value }).then(function (r) {
        if (r.ok) { pantallaSimple(t("foTit"), [el("div", { class: "caixa", text: t("foEnviada") })]); return; }
        bEnv.disabled = false; bEnv.textContent = t("foEnviar"); err.textContent = terr(r.error);
      });
    });
    pinta(el("div", { class: "pant" }, [
      el("div", { class: "mig" }, [el("h1", { text: t("foPujar") }), prev, input, bTria,
        el("label", { class: "camp" }, [el("span", { text: t("foPeu") }), peu]),
        el("h3", { class: "q-h", text: t("foQui") }), visZona,
        el("div", { class: "caixa gris", text: t("foNormes") }),
        el("label", { class: "fo-chk", for: "fo-acord" }, [chk, el("span", { text: t("foAcord") })]),
        err, bEnv]),
      el("div", { class: "botons" }, [el("button", { type: "button", class: "btn2", text: t("enrere"), onclick: function () { estat.pestanya = "equip"; estat.eqTab = "fotos"; pantallaApp(); } })])
    ]));
  }

  function pantallaFotosRevisar() {
    var cos = el("div", { class: "fo-rev" }, [el("div", { class: "carrega", text: t("carregant") })]);
    pinta(el("div", { class: "pant" }, [el("div", { class: "mig" }, [el("h1", { text: t("foRevTit") }), cos]),
      el("div", { class: "botons" }, [el("button", { type: "button", class: "btn2", text: t("enrere"), onclick: function () { estat.pestanya = "equip"; estat.eqTab = "fotos"; pantallaApp(); } })])]));
    var nrm = function (z) { return String(z || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
    function carrega() {
      crida("fotosPendents", { token: estat.token }).then(function (r) {
        cos.textContent = "";
        if (!r || !r.ok) { cos.appendChild(el("div", { class: "caixa gris", text: terr((r && r.error) || "xarxa") })); return; }
        cos.appendChild(el("p", { class: "gris", text: t("foRevTxt") }));
        if (r.errDrets) cos.appendChild(el("div", { class: "caixa fo-vermell", text: r.errDrets }));
        if (!r.fotos.length) cos.appendChild(el("div", { class: "caixa gris", text: t("foRevBuit") }));
        var perCodi = {}; r.persones.forEach(function (p) { perCodi[p.codi] = p; });
        r.fotos.forEach(function (f) { cos.appendChild(targeta(f, r, perCodi)); });
        cos.appendChild(el("div", { class: "gris fo-txt", text: t("foPublicades").replace("{n}", r.publicades) }));
      });
    }
    function targeta(f, r, perCodi) {
      var s = { vis: f.vis, surten: (f.surten || []).filter(function (c) { return perCodi[c]; }), ningu: false };
      var err = el("div", { class: "err", role: "alert" });
      var zonaVis = el("div"), zonaSurten = el("div", { class: "fo-surten" }), avisDrets = el("div");
      var bPub = el("button", { type: "button", class: "btn", text: t("foPublicar") });
      function pintaVis() {
        zonaVis.textContent = "";
        zonaVis.appendChild(el("div", { class: "rc-xips" }, ["GRANS", "TOTS", "PETITS"].map(function (v) {
          return el("button", { type: "button", class: "xip" + (s.vis === v ? " on" : ""), text: foVisTxt(v), onclick: function () { s.vis = v; pintaVis(); } });
        })));
      }
      function pintaSurten() {
        zonaSurten.textContent = ""; avisDrets.textContent = "";
        var dolents = [];
        s.surten.forEach(function (c) {
          var p = perCodi[c]; if (!p) return;
          if (!p.ok) dolents.push(p.nom);
          zonaSurten.appendChild(el("button", { type: "button", class: "fo-pers" + (p.ok ? "" : " no"), title: "✕",
            text: (p.ok ? "✅ " : "⛔ ") + p.nom + "  ✕", onclick: function () { s.surten = s.surten.filter(function (x) { return x !== c; }); pintaSurten(); } }));
        });
        dolents.forEach(function (n) { avisDrets.appendChild(el("div", { class: "fo-vermell", text: t("foNoDrets").replace("{n}", n) })); });
        if (dolents.length) avisDrets.appendChild(el("div", { class: "fo-vermell petit", text: t("foNoDretsTot") }));
        bPub.disabled = !!dolents.length || (!s.surten.length && !s.ningu);
      }
      var cerca = el("input", { type: "search", class: "tec-cerca", placeholder: t("foCerca"), "aria-label": t("foCerca") });
      var res = el("div", { class: "fo-res" });
      cerca.addEventListener("input", function () {
        res.textContent = "";
        var ps = nrm(cerca.value).split(/\s+/).filter(Boolean); if (!ps.length) return;
        r.persones.filter(function (p) { var n = " " + nrm(p.nom); return s.surten.indexOf(p.codi) < 0 && ps.every(function (w) { return n.indexOf(" " + w) >= 0; }); })
          .slice(0, 8).forEach(function (p) {
            res.appendChild(el("button", { type: "button", class: "fo-pers-op" + (p.ok ? "" : " no"), text: (p.ok ? "✅ " : "⛔ ") + p.nom + (p.ok ? "" : " · " + t("foNoDrets").replace("⚠️ ", "").replace("{n} ", "")),
              onclick: function () { s.surten.push(p.codi); s.ningu = false; chk.checked = false; cerca.value = ""; res.textContent = ""; pintaSurten(); } }));
          });
      });
      var chk = el("input", { type: "checkbox", id: "fo-n-" + f.id });
      chk.addEventListener("change", function () { s.ningu = chk.checked; pintaSurten(); });
      bPub.addEventListener("click", function () {
        if (!s.surten.length && !s.ningu) { err.textContent = t("foFaltaSurten"); return; }
        bPub.disabled = true; err.textContent = "";
        crida("fotoRevisar", { token: estat.token, id: f.id, op: "publicar", vis: s.vis, surten: s.surten, ningu: s.ningu }).then(function (x) {
          if (x.ok) { carrega(); return; }
          bPub.disabled = false;
          err.textContent = x.error === "drets" ? t("foNoDretsTot") + " (" + (x.noms || []).join(", ") + ")" : terr(x.error);
        });
      });
      // v110 · Motius per no publicar: opcions a triar (només s'escriu si és «Altre»)
      var zonaNo = el("div", { class: "fo-no amagat" });
      var bNo = el("button", { type: "button", class: "btn3", text: t("foNoPublicar"), onclick: function () { zonaNo.className = "fo-no"; bNo.className = "amagat"; } });
      (function () {
        var mt = { k: "", explicar: true };
        var ops = el("div", { class: "fo-motius" });
        var txt = el("input", { type: "text", maxlength: "140", class: "tec-cerca amagat", placeholder: t("foMAltreTxt"), "aria-label": t("foMAltreTxt") });
        var chkE = el("input", { type: "checkbox", id: "fo-e-" + f.id }); chkE.checked = true;
        chkE.addEventListener("change", function () { mt.explicar = chkE.checked; });
        var errNo = el("div", { class: "err", role: "alert" });
        function pintaOps() {
          ops.textContent = "";
          ["ofensiva", "permis", "club", "adequada", "dades", "qualitat", "altre"].forEach(function (k) {
            ops.appendChild(el("button", { type: "button", class: "fo-motiu" + (mt.k === k ? " on" : ""), "aria-pressed": mt.k === k ? "true" : "false", text: t("foM_" + k),
              onclick: function () { mt.k = k; txt.className = "tec-cerca" + (k === "altre" ? "" : " amagat"); if (k === "altre") txt.focus(); pintaOps(); } }));
          });
        }
        pintaOps();
        var bConf = el("button", { type: "button", class: "btn fo-btn-no", text: t("foNoConf") });
        bConf.addEventListener("click", function () {
          if (!mt.k) { errNo.textContent = t("foMTria"); return; }
          if (mt.k === "altre" && !txt.value.trim()) { errNo.textContent = t("foMAltreFalta"); return; }
          bConf.disabled = true; errNo.textContent = "";
          crida("fotoRevisar", { token: estat.token, id: f.id, op: "rebutjar", motiu: mt.k, text: mt.k === "altre" ? txt.value : "", explicar: mt.explicar }).then(function (x) {
            if (x.ok) carrega(); else { bConf.disabled = false; errNo.textContent = terr(x.error); }
          });
        });
        [el("h3", { class: "q-h", text: t("foMTit") }), ops, txt,
         el("label", { class: "fo-chk", for: "fo-e-" + f.id }, [chkE, el("span", { text: t("foMExplicar") })]),
         errNo, bConf,
         el("button", { type: "button", class: "btn2", text: t("cancel"), onclick: function () { zonaNo.className = "fo-no amagat"; bNo.className = "btn3"; } })
        ].forEach(function (n) { zonaNo.appendChild(n); });
      })();
      var bEsb = el("button", { type: "button", class: "btn2", text: t("foEsborrar"), onclick: function () {
        if (!window.confirm(t("foEsbQ"))) return;
        crida("fotoRevisar", { token: estat.token, id: f.id, op: "esborrar" }).then(function (x) { if (x.ok) carrega(); else err.textContent = terr(x.error); });
      } });
      var mini = foImatge(f.mini, "fo-mini fo-rev-img");
      crida("fotoVeure", { token: estat.token, id: f.id }).then(function (x) { if (x && x.ok && x.img) mini.style.backgroundImage = "url(data:image/jpeg;base64," + x.img + ")"; });   // v109
      mini.addEventListener("click", function () { obreFoto({ id: f.id, mini: f.mini, peu: f.peu, autor: f.autor, data: f.data, vis: f.vis, meva: true }, { admin: false }); });
      pintaVis(); pintaSurten();
      return el("div", { class: "caixa fo-targ" }, [
        mini,
        el("div", { class: "gris", text: t("foDe") + " " + f.autor + " · " + f.data }),
        f.estat === "AVISADA" ? el("div", { class: "fo-vermell", text: t("foAvisada").replace("{n}", f.avisos || 1) }) : null,
        f.peu ? el("div", { class: "fo-peu", text: "«" + f.peu + "»" }) : null,
        el("h3", { class: "q-h", text: t("foQui") }), zonaVis,
        el("h3", { class: "q-h", text: t("foSurten") }), zonaSurten, cerca, res,
        el("label", { class: "fo-chk", for: "fo-n-" + f.id }, [chk, el("span", { text: t("foNingu") })]),
        avisDrets, err, bPub, bNo, zonaNo, bEsb]);
    }
    carrega();
  }

  function pantallaRecords() {
    var sel = { pisc: estat.rcPisc || "25", sexe: estat.rcSexe || "F", cat: estat.rcCat || "" };
    var cos = el("div", { class: "rc" }, [el("div", { class: "carrega", text: t("carregant") })]);
    pinta(el("div", { class: "pant" }, [el("div", { class: "mig" }, [el("h1", { text: "🏅 " + t("rcTit") }), cos]),
      el("div", { class: "botons" }, [el("button", { type: "button", class: "btn2", text: t("enrere"), onclick: function () { pantallaApp(); } })])]));
    crida("recordsClub", { token: estat.token }).then(function (r) {
      cos.innerHTML = "";
      if (!r || !r.ok) { cos.appendChild(el("div", { class: "caixa gris", text: terr((r && r.error) || "xarxa") })); return; }
      if (!sel.cat || r.cats.indexOf(sel.cat) < 0) sel.cat = r.cats[0] || "";
      function xips(llista, clau) {
        return el("div", { class: "rc-xips" }, llista.map(function (o) {
          return el("button", { type: "button", class: "xip" + (sel[clau] === o[0] ? " on" : ""), text: o[1], onclick: function () { sel[clau] = o[0]; estat["rc" + clau.charAt(0).toUpperCase() + clau.slice(1)] = o[0]; dibuixa(); } });
        }));
      }
      var ESTILS = ["lliure", "esquena", "braça", "papallona", "estils"];
      function ordre(p) { var n = parseInt(p, 10) || 0, e = ESTILS.findIndex(function (x) { return p.toLowerCase().indexOf(x) >= 0; }); return (e < 0 ? 9 : e) * 10000 + n; }
      var zona = el("div");
      function dibuixa() {
        zona.innerHTML = "";
        zona.appendChild(xips([["25", "25 m"], ["50", "50 m"]], "pisc"));
        zona.appendChild(xips([["F", t("rcNoies")], ["M", t("rcNois")]], "sexe"));
        zona.appendChild(xips(r.cats.map(function (c) { return [c, c]; }), "cat"));
        var l = r.taula.filter(function (x) { return x.pisc === sel.pisc && x.sexe === sel.sexe && x.cat === sel.cat; }).sort(function (a, b) { return ordre(a.prova) - ordre(b.prova); });
        zona.appendChild(l.length ? el("div", { class: "caixa rc-taula" }, l.map(function (x) {
          return el("div", { class: "rc-fila" }, [el("span", { text: x.prova }), el("b", { text: x.t }), el("span", { class: "gris", text: [x.qui, x.any].filter(Boolean).join(" · ") })]);
        })) : el("div", { class: "caixa gris", text: t("rcBuit") }));
      }
      cos.appendChild(el("div", { class: "gris rc-txt", text: t("rcTxt").replace("{d}", r.des ? r.des.split("-").reverse().join("/") : "—") }));
      cos.appendChild(zona);
      dibuixa();
    });
  }

  // v116 · Llançament del visor de competicions: avís a pantalla completa amb el vídeo, fins que toquen «Ja ho he vist» o fins a VISOR_LLANC_FINS
  var VISOR_PROMO = VISOR_URL + "promo.mp4", VISOR_POSTER = VISOR_URL + "promo.jpg", VISOR_LLANC_FINS = "2027-01-10", vpMostrat = false;
  function llancVisor() {
    var a = new Date(), avui = a.getFullYear() + "-" + ("0" + (a.getMonth() + 1)).slice(-2) + "-" + ("0" + a.getDate()).slice(-2);
    if (vpMostrat || llegeix("vpVist") === "1" || avui > VISOR_LLANC_FINS || document.getElementById("vp-llanc")) return;
    vpMostrat = true;
    function st(n, o) { Object.keys(o).forEach(function (k) { n.style[k] = o[k]; }); return n; }
    var fora = st(el("div", { id: "vp-llanc", role: "dialog", "aria-modal": "true" }), { position: "fixed", inset: "0", zIndex: "9999", background: "rgba(0,0,0,.94)", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", padding: "14px 14px 24px", boxSizing: "border-box", color: "#fff", textAlign: "center" });
    function tanca(vist) { if (vist) escriu("vpVist", "1"); try { v.pause(); } catch (e) {} if (fora.parentNode) fora.parentNode.removeChild(fora); document.body.style.overflow = ""; }
    var v = st(el("video", { controls: "", playsinline: "", preload: "auto", poster: VISOR_POSTER, src: VISOR_PROMO }), { width: "100%", maxWidth: "360px", maxHeight: "62vh", borderRadius: "16px", border: "3px solid #FFD400", background: "#000", margin: "10px 0" });
    v.addEventListener("error", function () { tanca(false); });
    var x = st(el("button", { type: "button", "aria-label": t("vpTanca"), text: "✕", onclick: function () { tanca(false); } }), { alignSelf: "flex-end", background: "none", border: "0", color: "#fff", fontSize: "26px", padding: "4px 8px", cursor: "pointer" });
    var obrir = st(el("button", { type: "button", text: "▶ " + t("vpObrir"), onclick: function () { tanca(true); obreDirecte(); } }), { background: "#FFD400", color: "#000", border: "0", borderRadius: "999px", padding: "14px 22px", fontSize: "17px", fontWeight: "800", width: "100%", maxWidth: "360px", cursor: "pointer" });
    var vist = st(el("button", { type: "button", text: t("vpVist"), onclick: function () { tanca(true); } }), { background: "none", color: "#bbb", border: "1px solid #555", borderRadius: "999px", padding: "10px 18px", fontSize: "15px", marginTop: "10px", width: "100%", maxWidth: "360px", cursor: "pointer" });
    fora.appendChild(x);
    fora.appendChild(st(el("div", { text: t("vpNou") }), { color: "#FFD400", fontWeight: "800", letterSpacing: "1px", fontSize: "14px" }));
    fora.appendChild(st(el("div", { text: t("vpTit") }), { fontSize: "26px", fontWeight: "900", margin: "4px 0 6px" }));
    fora.appendChild(st(el("div", { text: t("vpTxt") }), { fontSize: "14px", color: "#ddd", maxWidth: "360px" }));
    fora.appendChild(v);
    fora.appendChild(obrir);
    fora.appendChild(st(el("div", { text: t("vpInst") }), { fontSize: "12px", color: "#aaa", maxWidth: "360px", marginTop: "10px" }));
    fora.appendChild(vist);
    document.body.appendChild(fora); document.body.style.overflow = "hidden";
  }

  // v102 · Demo del joc «Navàs Swim Pro» (a Equip › Joc i, com a llançament, a «Avui» fins que es tanca o fins a JOC_LLANC_FINS)
  var JOC_DEMO = "https://cnnavas.github.io/joc/demo.html";
  var JOC_VIDEO = "https://cnnavas.github.io/joc/promo.mp4";     // si el vídeo no hi és, no surt res
  var JOC_POSTER = "https://cnnavas.github.io/joc/promo.jpg";    // portada del vídeo (si no hi és, es veu el primer fotograma)
  var JOC_LLANC_FINS = "2027-01-10";
  // v122 · Les nostres xarxes (☰) i avís del canal de Telegram a Avui (del 20/12 fins al 17/1 o fins que toquin «Entesos»)
  var XARXES = [
    { ic: "📸", nom: "Instagram", sub: "xxIg", url: "https://www.instagram.com/clubnatacionavas" },
    { ic: "✈️", nom: "Telegram", sub: "xxTg", url: "https://t.me/clubnatacionavas" },
    { ic: "📘", nom: "Facebook", sub: "xxFb", url: "https://www.facebook.com/share/1HBvrHNNmP/" },
    { ic: "💬", nom: "WhatsApp", sub: "xxWa", url: "https://wa.me/34722411723" },
    { ic: "🛍️", nom: "Botiga", sub: "xxBot", url: "https://cnnavas.github.io/botiga/" },
    { ic: "⏱️", nom: "Competicions", sub: "xxRes", url: "https://cnnavas.github.io/competicions/" }];
  var TG_DES_DE = "2026-12-20", TG_FINS = "2027-01-17";
  function pantallaXarxes() {
    pantallaSimple("📲 " + t("xxTit"), [el("p", { class: "gris", text: t("xxTxt") })].concat(XARXES.map(function (x) {
      return el("a", { href: x.url, target: "_blank", rel: "noopener", class: "caixa xx" }, [
        el("div", {}, [el("strong", { text: x.ic + " " + x.nom })]),
        el("div", { class: "gris", text: t(x.sub) })]);
    })));
  }
  function barraXarxes() {
    return el("div", { class: "caixa xx-barra" }, [
      el("div", { class: "xx-cap" }, [el("strong", { text: "📲 " + t("xxTit") }),
        el("button", { type: "button", class: "xx-mes", text: t("xxTotes"), onclick: pantallaXarxes })]),
      el("div", { class: "xx-ics" }, XARXES.slice(0, 5).map(function (x) {
        return el("a", { href: x.url, target: "_blank", rel: "noopener", class: "xx-ic", "aria-label": x.nom, title: x.nom },
          [el("span", { class: "xx-e", "aria-hidden": "true", text: x.ic }), el("span", { class: "xx-n", text: x.nom })]);
      }))]);
  }
  function veuAvisTelegram() {
    var a = new Date(), avui = a.getFullYear() + "-" + ("0" + (a.getMonth() + 1)).slice(-2) + "-" + ("0" + a.getDate()).slice(-2);
    return llegeix("tgVist") !== "1" && avui >= TG_DES_DE && avui <= TG_FINS;
  }
  function targetaTelegram() {
    return el("div", { class: "caixa jd" }, [
      el("div", { class: "jd-nou", text: t("tgNou") }),
      el("h2", { text: "✈️ " + t("tgTit") }),
      el("div", { text: t("tgTxt") }),
      el("a", { href: "https://t.me/clubnatacionavas", target: "_blank", rel: "noopener", class: "btn", text: "✈️ " + t("tgBt") }),
      el("button", { type: "button", class: "btn2", text: "📲 " + t("tgTotes"), onclick: pantallaXarxes }),
      el("button", { type: "button", class: "btn3", text: t("tgAmaga"), onclick: function () { escriu("tgVist", "1"); pantallaApp(); } })]);
  }

  // v126 · Joc complet (amb rànquing del club): l'enllaç amb el codi el dona el servidor només a qui ha entrat (CONFIG › JOC_CODI)
  function jocUrl() { var u = estat.inici && estat.inici.jocUrl; return (u && /^https:\/\/cnnavas\.github\.io\/joc\/app\.html\?c=[A-Za-z0-9_-]+$/.test(u)) ? u : ""; }
  function targetaJocDemo(llanc) {
    var complet = jocUrl();
    return el("div", { class: "caixa jd" }, [
      llanc ? el("div", { class: "jd-nou", text: t("jdNou") }) : null,
      el("h2", { text: "🏊 " + t("jdTit") }),
      el("div", { text: t(complet ? "jdTxt2" : "jdTxt") }),
      el("a", { href: complet || JOC_DEMO, target: "_blank", rel: "noopener", class: "btn", text: "▶ " + t(complet ? "jdBt2" : "jdBt"), onclick: function () { bracSwimPro(); } }),
      (function () { var b = bracDades(); return b && b.veu && b.guanya ? el("div", { class: "gris", style: "text-align:center;margin-top:6px", text: t("jdBrac") }) : null; })(),
      llanc ? el("button", { type: "button", class: "btn3", text: t("jdAmaga"), onclick: function () { escriu("jdVist", "1"); pantallaApp(); } }) : null]);
  }
  // v126 · el tràiler va a sota de tot de la pantalla del joc, plegat
  function trailerJoc() {
    var box = el("details", { class: "caixa jd-tr" }, [el("summary", { text: "🎬 " + t("jdTrailer") })]);
    box.addEventListener("toggle", function () {
      if (!box.open || box.querySelector("video")) return;
      var v = el("video", { controls: "", preload: "metadata", playsinline: "", poster: JOC_POSTER, src: JOC_VIDEO, class: "jd-video" });
      v.addEventListener("error", function () { box.style.display = "none"; });
      box.appendChild(v);
    });
    return box;
  }
  function veuLlancJoc() { var a = new Date(), avui = a.getFullYear() + "-" + ("0" + (a.getMonth() + 1)).slice(-2) + "-" + ("0" + a.getDate()).slice(-2); return llegeix("jdVist") !== "1" && avui <= JOC_LLANC_FINS; }

  function vistaJoc() {
    var cont = el("div", { class: "eq" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var rankTab = "setmana";
    function resultat(q) {
      var f = [el("div", { class: "jc-meva" }, [el("span", { class: "gris", text: t("jcMeva") + " " }), el("strong", { text: q.meva })])];
      if (q.correcta === undefined) f.push(el("div", { class: "gris", text: t("jcPend") }));
      else {
        var tx = q.punts === 10 ? t("jcOk") : (q.tipus === "num" && q.punts === 7 ? t("jcProp") + " " + q.correcta : q.tipus === "num" && q.punts === 4 ? t("jcProp2") + " " + q.correcta : t("jcKo") + " " + q.correcta);
        f.push(el("div", { class: "jc-res" + (q.punts === 10 ? " ok" : "") }, [el("strong", { text: tx }), el("span", { class: "jc-pts", text: " +" + q.punts + " " + t("jcPunts") })]));
        if (q.expl) f.push(el("div", { class: "gris", text: q.expl }));
        f.push(el("div", { class: "gris jc-stat", text: t("jcEncerts").replace("{p}", q.encerts) + " · " + t("jcRespostes").replace("{n}", q.n) }));
      }
      return f;
    }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      var q = r.avui;
      var c = [el("h2", { text: t("jcTit") })];
      if (!q) c.push(el("div", { class: "gris", text: r.nomesNed ? t("jcNomesNed") : t("jcBuit") }));
      else {
        c.push(el("div", { class: "jc-preg", text: q.preg }));
        if (q.meva === undefined) c.push(el("div", { class: "jc-honest", text: t("jcHonest") }));
        if (q.meva !== undefined) c = c.concat(resultat(q));
        else {
          var err = el("div", { class: "err", role: "alert" });
          var envia = function (resp, boto) {
            boto.disabled = true;
            crida("jocRespondre", { token: estat.token, q: q.id, resposta: resp }).then(function (x) {
              if (x.error === "sessio") { oblida(); pantallaEntrar(); return; }
              if (!x.ok) { boto.disabled = false; err.textContent = terr(x.error); return; }
              dibuixa(x);
            });
          };
          if (q.tipus === "num") {
            var inp = el("input", { class: "wtx jc-num", type: "text", inputmode: "decimal", maxlength: "12", placeholder: t("jcNum"), "aria-label": t("jcNum") });
            var bn = el("button", { type: "button", class: "btn", text: t("jcRespondre") });
            bn.addEventListener("click", function () {
              var v = inp.value.replace(",", ".").trim();
              if (v === "" || isNaN(Number(v))) { err.textContent = terr("joc_numero"); return; }
              envia(v, bn);
            });
            c.push(inp, bn);
          } else {
            var ops = el("div", { class: "jc-ops" });
            q.opcions.forEach(function (o) {
              ops.appendChild(el("button", { type: "button", class: "wm-mes pf-chip jc-op", text: o, onclick: function (ev) {
                var b = ev.currentTarget;
                if (!b.getAttribute("data-segur")) {   // primer toc: marcar; segon toc: confirmar
                  Array.prototype.forEach.call(ops.children, function (x) { x.removeAttribute("data-segur"); x.classList.remove("on"); x.textContent = x.getAttribute("data-t"); });
                  b.setAttribute("data-segur", "1"); b.classList.add("on"); b.textContent = "👉 " + o + " · " + t("jcConfirma");
                  return;
                }
                envia(o, b);
              } }));
              ops.lastChild.setAttribute("data-t", o);
            });
            c.push(ops);
          }
          c.push(err);
        }
      }
      c.push(el("div", { class: "gris jc-regles", text: t("jcRegles") }));
      cont.appendChild(el("div", { class: "caixa" }, c));
      if (r.ahir && r.ahir.meva !== undefined) {
        cont.appendChild(el("div", { class: "caixa" }, [el("h2", { text: t("jcAhir") }), el("div", { class: "jc-preg", text: r.ahir.preg })].concat(resultat(r.ahir))));
      }
      var rk = el("div", { class: "caixa" });
      function pintaRank() {
        rk.textContent = "";
        rk.appendChild(el("h2", { text: t("jcRank") }));
        rk.appendChild(el("div", { class: "cal-zoom" }, [["setmana", t("jcSetm")], ["temporada", t("jcTemp")]].map(function (x) {
          return el("button", { type: "button", class: x[0] === rankTab ? "on" : "", "aria-pressed": x[0] === rankTab ? "true" : "false", text: x[1], onclick: function () { rankTab = x[0]; pintaRank(); } });
        })));
        var l = r[rankTab] || [];
        if (!l.length) { rk.appendChild(el("div", { class: "gris", text: t("jcSenseRank") })); return; }
        var med = ["🥇", "🥈", "🥉"];
        rk.appendChild(el("ol", { class: "jc-rank" }, l.map(function (z) {
          return el("li", { class: z.jo ? "jo" : "" }, [el("span", { class: "jc-p", text: med[z.pos - 1] || String(z.pos) }), el("span", { class: "jc-n", text: z.nom }), el("strong", { text: z.punts })]);
        })));
        var eqs = (r.equips && r.equips[rankTab]) || [];
        if (eqs.length > 1) {
          var nomsEq = { ned: "🏊 " + t("jcEqNed"), mas: "🏊‍♂️ " + t("jcEqMas"), fam: "👪 " + t("jcEqFam"), tec: "🧢 " + t("jcEqTec") };
          rk.appendChild(el("div", { class: "jc-eqs" }, [el("div", { class: "gris", text: t("jcEqTit") })].concat(eqs.map(function (q2, i) {
            return el("div", { class: "jc-eq" + (i === 0 ? " primer" : "") }, [el("span", { text: (i === 0 ? "👑 " : "") + nomsEq[q2.k] }), el("strong", { text: String(q2.mitjana).replace(".", ",") })]);
          }))));
        }
        var jo = r.jo && r.jo[rankTab];
        if (jo && !l.some(function (z) { return z.jo; })) rk.appendChild(el("div", { class: "gris", text: t("jcPos").replace("{p}", jo.pos).replace("{n}", jo.punts) }));
      }
      pintaRank();
      cont.appendChild(rk);
    }
    crida("joc", { token: estat.token }).then(function (r) { if (r.error === "sessio") { oblida(); pantallaEntrar(); return; } if (cont.isConnected || true) dibuixa(r); });
    return cont;
  }

  function vistaReptes() {
    var cont = el("div", { class: "eq" }, [el("div", { class: "carrega", text: t("carregant") })]);
    function carrega() { crida("equipReptes", { token: estat.token, sala: salaEq() }).then(function (r) { if (r.error === "sessio") { oblida(); pantallaEntrar(); return; } dibuixa(r); }); }
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      r.reptes = r.reptes || [];
      if (!r.reptes.length) cont.appendChild(el("div", { class: "caixa gris", text: t("rpBuit") }));
      r.reptes.forEach(function (x) {
        var fills = [el("div", { class: "rp-est", text: x.obert ? "🟢 " + t("rpObert") + " " + x.fi : "🏁 " + t("rpTancat") }), el("h2", { text: x.pregunta })];
        if (x.obert && x.pot) {
          var msg = el("div", { class: "ok", role: "status" });
          var llista = el("div", { class: "pf-chips" });
          x.cand.forEach(function (c) {
            llista.appendChild(el("button", { type: "button", class: "wm-mes pf-chip", text: c.nom, onclick: function (ev) {
              var b = ev.currentTarget;
              if (!b.getAttribute("data-segur")) {   // primer toc: confirmar (només 1 vot al dia)
                Array.prototype.forEach.call(llista.children, function (e) { e.removeAttribute("data-segur"); e.className = "wm-mes pf-chip"; e.textContent = e.getAttribute("data-nom"); });
                b.setAttribute("data-segur", "1"); b.className = "wm-mes pf-chip on"; b.textContent = c.nom + " ✓?"; msg.className = "gris"; msg.textContent = t("rpConfirma"); return;
              }
              Array.prototype.forEach.call(llista.children, function (e) { e.disabled = true; });
              crida("equipVotar", { token: estat.token, repte: x.id, vot: c.k }).then(function (v) {
                if (v.ok) { x.avui = c.k; x.avuiNom = c.nom; x.pot = false; x.meusVots++; dibuixa(r); }
                else { Array.prototype.forEach.call(llista.children, function (e) { e.disabled = false; }); msg.className = "err"; msg.textContent = terr(v.error); }
              });
            } }));
            llista.lastChild.setAttribute("data-nom", c.nom);
          });
          fills.push(el("div", { class: "rp-dia", text: "🗳️ " + t("rpVotDe") + " " + nomDia(x.dia).toLowerCase() + " " + Number(x.dia.slice(8, 10)) + "/" + Number(x.dia.slice(5, 7)) }));
          fills.push(el("div", { class: "gris", text: t("rpTria") + (x.staffVot ? " " + t("rpPesTec") : "") }), llista, msg);
        } else if (x.obert) {
          fills.push(el("div", { class: "ok", text: "✅ " + t("rpAvui") + " " + x.avuiNom + ". " + t("rpDema") }));
        }
        if (x.hist && x.hist.length) {
          var hs = el("div", { class: "rp-hist" }, [el("div", { class: "gris", text: t("rpHist") })]);
          x.hist.forEach(function (h) {
            var esAvui = h.dia === x.dia;
            hs.appendChild(el("div", { class: "rp-h" + (h.nom ? " ok" : "") + (esAvui ? " avui" : "") }, [
              el("span", { text: nomDia(h.dia).slice(0, 3) + " " + Number(h.dia.slice(8, 10)) + "/" + Number(h.dia.slice(5, 7)) + (esAvui ? " · " + t("rpHAvui") : "") }),
              el("strong", { text: h.nom ? "✅ " + h.nom : (esAvui && x.obert ? "⏳ " + t("rpHPend") : "— " + t("rpHNo")) })]));
          });
          if (x.obert) hs.appendChild(el("div", { class: "gris rp-hnota", text: t("rpHNota") }));
          fills.push(hs);
        }
        if (x.res) {
          var max = x.res.length ? x.res[0].n : 1;
          if (!x.res.length) fills.push(el("div", { class: "gris", text: t("rpSenseVots") }));
          x.res.forEach(function (o, i) {
            fills.push(el("div", { class: "rp-res" }, [
              el("span", { class: "rp-nom", text: (i === 0 && !x.obert ? "🏆 " : "") + o.nom }),
              el("span", { class: "rp-barra" }, [el("span", { style: "width:" + Math.round(100 * o.n / max) + "%" })]),
              el("span", { class: "rp-n", text: String(o.n) })]));
          });
          if (x.obert) fills.push(el("div", { class: "gris", text: t("rpNomesTec") }));
        }
        cont.appendChild(el("div", { class: "caixa" + (x.obert ? "" : " gris") }, fills));
      });
      if (r.potProposar) cont.appendChild(formProposta(carrega));
      cont.appendChild(el("p", { class: "gris", text: t("rpRegles") }));
    }
    carrega();
    return cont;
  }

  function formProposta(fet) {
    var obert = false;
    var caixa = el("div", { class: "caixa" });
    function pinta() {
      caixa.textContent = "";
      if (!obert) { caixa.appendChild(el("button", { type: "button", class: "btn2", text: "➕ " + t("rpProposa"), onclick: function () { obert = true; pinta(); } })); return; }
      var preg = el("input", { id: "rp-p", type: "text", maxlength: "140", placeholder: t("rpExemple") });
      var tipus = "Companys";
      var ops = el("input", { id: "rp-o", type: "text", maxlength: "300", placeholder: t("rpOpsEx") });
      var lblOps = el("label", { for: "rp-o", text: t("rpOps") });
      var tria = el("div", { class: "pf-chips" });
      function dibTria() {
        tria.textContent = "";
        [["Companys", t("rpCompanys")], ["Entrenadors", t("rpEntrenadors")], ["Opcions", t("rpOpcions")]].forEach(function (o) {
          tria.appendChild(el("button", { type: "button", class: "wm-mes pf-chip" + (tipus === o[0] ? " on" : ""), text: o[1], onclick: function () { tipus = o[0]; dibTria(); lblOps.style.display = ops.style.display = tipus === "Opcions" ? "" : "none"; } }));
        });
      }
      dibTria(); lblOps.style.display = ops.style.display = "none";
      var err = el("div", { class: "err", role: "alert" });
      var bt = el("button", { type: "button", class: "btn", text: t("rpEnviar") });
      bt.addEventListener("click", function () {
        err.className = "err"; err.textContent = "";
        bt.disabled = true;
        crida("equipProposar", { token: estat.token, sala: salaEq(), pregunta: preg.value, tipus: tipus, opcions: ops.value }).then(function (r) {
          bt.disabled = false;
          if (r.ok) { obert = false; pinta(); caixa.appendChild(el("div", { class: "ok", text: r.aprovat ? t("rpPublicat") : t("rpEnviat") })); if (r.aprovat) fet(); }
          else err.textContent = terr(r.error);
        });
      });
      caixa.appendChild(el("h2", { text: "➕ " + t("rpProposa") }));
      caixa.appendChild(el("div", { class: "gris", text: t("rpPropTxt") }));
      [el("label", { for: "rp-p", text: t("rpPregunta") }), preg, el("label", { text: t("rpQui") }), tria, lblOps, ops, err, bt,
       el("button", { type: "button", class: "btn3", text: t("cancel"), onclick: function () { obert = false; pinta(); } })].forEach(function (e) { caixa.appendChild(e); });
    }
    pinta();
    return caixa;
  }

  function vistaXat() {
    var cont = el("div", { class: "eq" });
    var avis = el("div", { class: "caixa avis xat-avis", text: "🔒 " + t("xatAvis") });
    var llista = el("div", { class: "xat-llista", role: "log", "aria-live": "polite" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var inp = el("textarea", { id: "xat-t", class: "pf-ta xat-in", maxlength: "300", rows: "2", placeholder: t("xatEscriu"), "aria-label": t("xatEscriu") });
    var err = el("div", { class: "err", role: "alert" });
    var bt = el("button", { type: "button", class: "btn", text: t("xatEnviar") });
    var darrer = "";
    var picker = null;
    function iconaRx(c) { return c.img ? el("img", { class: "rx-img", src: c.img, alt: c.nom || c.k }) : el("span", { class: "rx-e", text: c.e }); }
    function tancaPicker() { if (picker && picker.parentNode) picker.parentNode.removeChild(picker); picker = null; }
    function reacciona(k, clau) {
      tancaPicker();
      crida("xatReaccio", { token: estat.token, k: k, r: clau }).then(function (x) { if (!x.ok) { err.textContent = terr(x.error); return; } darrer = ""; carrega(); });
    }
    function obrePicker(bombo, m, cat) {
      var era = picker && picker.parentNode === bombo;
      tancaPicker();
      if (era) return;
      picker = el("div", { class: "rx-picker", role: "group", "aria-label": t("rxTria") }, cat.map(function (c) {
        return el("button", { type: "button", class: "rx-op" + (m.meva === c.k ? " meva" : ""), "aria-label": c.nom || c.k, title: c.nom || "", onclick: function () { reacciona(m.k, c.k); } }, [iconaRx(c)]);
      }));
      bombo.appendChild(picker);
    }
    function premutLlarg(node, fn) {
      var tm = null;
      function para() { if (tm) { clearTimeout(tm); tm = null; } }
      node.addEventListener("pointerdown", function (ev) { if (ev.target.closest && ev.target.closest("button")) return; para(); tm = setTimeout(function () { tm = null; fn(); }, 450); });
      ["pointerup", "pointerleave", "pointercancel", "pointermove"].forEach(function (n) { node.addEventListener(n, function (ev) { if (n === "pointermove" && ev.movementX === 0 && ev.movementY === 0) return; para(); }); });
      node.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
    }
    function hora(ms) { var d = new Date(ms); return nomDia(d.toISOString().slice(0, 10)).split(" ")[0].slice(0, 3) + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
    function carrega(baixa) {
      crida("xat", { token: estat.token, sala: salaEq() }).then(function (r) {
        if (r.error === "sessio") { oblida(); pantallaEntrar(); return; }
        if (!r.ok) { llista.textContent = ""; llista.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
        var sig = r.msgs.length + "|" + (r.msgs.length ? r.msgs[r.msgs.length - 1].k + "|" + r.msgs.filter(function (m) { return m.amagat; }).length : "") + "|" + JSON.stringify(r.msgs.map(function (m) { return [m.rx, m.meva]; }));
        if (sig === darrer) return;
        darrer = sig;
        var abaix = baixa || (llista.scrollHeight - llista.scrollTop - llista.clientHeight < 80);
        llista.textContent = "";
        if (!r.msgs.length) llista.appendChild(el("div", { class: "gris", text: t("xatBuit") }));
        r.msgs.forEach(function (m) {
          var accions = null;
          if (r.staff) accions = el("button", { type: "button", class: "xat-acc", "aria-label": m.amagat ? t("xatMostrar") : t("xatAmagar"), text: m.amagat ? "👁️" : "🗑️", onclick: function () {
            crida("xatAmagar", { token: estat.token, k: m.k, amagar: !m.amagat }).then(function () { darrer = ""; carrega(); }); } });
          else if (!m.jo) accions = el("button", { type: "button", class: "xat-acc", "aria-label": t("xatAvisar"), text: "⚠️", onclick: function (ev) {
            var b = ev.currentTarget;
            if (!b.getAttribute("data-segur")) { b.setAttribute("data-segur", "1"); b.textContent = t("xatSegur"); b.className = "xat-acc segur"; return; }
            b.disabled = true;
            crida("xatAvisar", { token: estat.token, k: m.k }).then(function (x) { b.textContent = x.ok ? "✅" : "⚠️"; }); } });
          var cat = r.cat || [];
          var bombo = el("div", { class: "xat-m" + (m.jo ? " jo" : "") + (m.staff ? " staff" : "") + (m.club ? " club" : "") + (m.amagat ? " amagat" : "") }, [
            el("div", { class: "xat-cap" }, [m.club ? el("img", { class: "xat-escut", src: "escut-192.png", alt: "" }) : null, el("strong", { text: (m.staff ? "🧢 " : "") + (m.jo ? t("eqTu") : m.nom) }), el("span", { class: "gris", text: hora(m.t) + (m.amagat ? " · " + t("xatAmagat") : "") }), accions]),
            el("div", { class: "xat-txt", text: m.text })]);
          if (cat.length && !m.amagat) {
            var fila = el("div", { class: "rx-fila" });
            (m.rx || []).forEach(function (x) {
              var c = cat.filter(function (z) { return z.k === x.k; })[0];
              if (!c) return;
              fila.appendChild(el("button", { type: "button", class: "rx-xip" + (m.meva === x.k ? " meva" : ""), "aria-label": (c.nom || x.k) + " · " + x.n, onclick: function () { reacciona(m.k, x.k); } },
                [iconaRx(c), el("span", { text: String(x.n) })]));
            });
            fila.appendChild(el("button", { type: "button", class: "rx-mes", "aria-label": t("rxAfegir"), text: "☺+", onclick: function () { obrePicker(bombo, m, cat); } }));
            bombo.appendChild(fila);
            premutLlarg(bombo, function () { obrePicker(bombo, m, cat); });
          }
          llista.appendChild(bombo);
        });
        if (abaix) llista.scrollTop = llista.scrollHeight;
      });
    }
    bt.addEventListener("click", function () {
      var v = inp.value.trim();
      err.textContent = "";
      if (!v) return;
      bt.disabled = true;
      crida("xatEnviar", { token: estat.token, sala: salaEq(), text: v }).then(function (r) {
        bt.disabled = false;
        if (r.ok) { inp.value = ""; carrega(true); } else err.textContent = terr(r.error);
      });
    });
    cont.appendChild(avis); cont.appendChild(llista); cont.appendChild(inp); cont.appendChild(err); cont.appendChild(bt);
    carrega(true);
    estat.xatTimer = setInterval(function () { if (document.body.contains(llista)) carrega(); else { clearInterval(estat.xatTimer); estat.xatTimer = null; } }, 20000);
    return cont;
  }

  // 🏆 Comptador de millors marques personals de la temporada
  function targetaMillors() {
    var caixa = el("div", {});
    crida("millors", { token: estat.token, sala: salaEq() }).then(function (r) {
      if (!r.ok || r.amagar) return;
      caixa.textContent = "";
      var c = [el("h2", { text: "🏆 " + t("mmTit") }), el("div", { class: "gris", text: t("mmTxt").replace("{n}", r.total || 0).replace("{t}", r.temporada || "26-27").replace("{d}", r.des ? Number(r.des.slice(8, 10)) + "/" + Number(r.des.slice(5, 7)) : "1/10") })];
      if (!r.rank || !r.rank.length) c.push(el("div", { class: "gris", text: t("mmBuit") }));
      else {
        var med = ["🥇", "🥈", "🥉"];
        c.push(el("div", { class: "gris mm-toca", text: t("mmToca") }));
        c.push(el("ol", { class: "jc-rank mm-rank" }, r.rank.map(function (z, i) {
          var det = el("div", { class: "mm-det", hidden: "" });
          (z.det || []).forEach(function (d) {
            det.appendChild(el("div", { class: "mm-dl" }, [
              el("div", { class: "mm-dp" }, [el("strong", { text: d.p }), el("span", { class: "gris", text: " · " + (d.n > 1 ? t("mmVeg").replace("{n}", d.n) : t("mmVeg1")) })]),
              el("div", { class: "mm-dt" }, [el("span", { class: "gris", text: d.ini }), el("span", { text: " → " }), el("strong", { text: d.fi }), el("span", { class: "mm-dm", text: " −" + d.m + " s" + (d.pc ? " (" + String(d.pc).replace(".", ",") + " %)" : "") })])
            ]));
          });
          var li = el("li", { class: "mm-li" }, [
            el("div", { class: "mm-fila" }, [el("span", { class: "jc-p", text: med[i] || String(i + 1) }), el("span", { class: "jc-n", text: z.nom }), el("strong", { text: z.n + " 🏅" }), el("span", { class: "mm-fl", text: "▾" })]),
            det
          ]);
          li.addEventListener("click", function () {
            var obre = det.hasAttribute("hidden");
            if (obre) det.removeAttribute("hidden"); else det.setAttribute("hidden", "");
            li.classList.toggle("obert", obre);
          });
          return li;
        })));
        if (r.ultimes && r.ultimes.length) {
          c.push(el("div", { class: "gris mm-ult", text: t("mmUlt") }));
          r.ultimes.forEach(function (u) {
            c.push(el("div", { class: "mm-l" }, [el("span", { text: u.nom + " · " + u.prova }), el("strong", { text: u.t })]));
          });
        }
      }
      caixa.appendChild(el("div", { class: "caixa" }, c));
    });
    return caixa;
  }

  function vistaEquip() {
    var cont = el("div", { class: "eq" }, [el("div", { class: "carrega", text: t("carregant") })]);
    var obert = {};
    var PRIV = ["alcada", "pes", "estilFav", "prova", "estilPitjor", "treball", "paraules", "objEsport", "objFora"];
    function dibuixa(r) {
      cont.textContent = "";
      if (!r.ok) { cont.appendChild(el("div", { class: "caixa gris", text: terr(r.error) })); return; }
      cont.appendChild(el("div", { class: "caixa gris", text: r.tecnic ? t("eqTxtTec") : t("eqTxt") }));
      cont.appendChild(targetaMillors());
      if (r.propers && r.propers.length) {
        var pr = el("div", { class: "caixa avis" }, [el("div", { class: "tit", text: "🎂 " + t("anivPropers") })]);
        r.propers.forEach(function (a) {
          pr.appendChild(el("div", { class: "eq-l" }, [el("strong", { text: a.nom }), el("span", { class: "gris", text: a.dies === 0 ? " · " + t("anivAvuiCurt") + " 🎉" : " · " + a.dm + (a.dies === 1 ? " (" + t("dema") + ")" : " (" + t("anivFalten").replace("{n}", a.dies) + ")") })]));
        });
        cont.appendChild(pr);
      }
      if (!r.llista.length) { cont.appendChild(el("div", { class: "caixa gris", text: t("eqBuit") })); return; }
      var capStaff = false;
      r.llista.forEach(function (n, i) {
        if (n.staff && !capStaff) { capStaff = true; cont.appendChild(el("h2", { class: "eq-sec", text: "🧢 " + t("eqStaff") })); }
        var linies = [];
        (r.preguntes || []).forEach(function (q) {
          var v = n.r && n.r[q.clau];
          if (v) linies.push(el("div", { class: "eq-l" }, [el("span", { class: "eq-ic", "aria-hidden": "true", text: q.icona || "•" }), el("span", {}, [el("strong", { text: (estat.idioma === "es" ? q.ees : q.eca) + ": " }), el("span", { text: v })])]));
        });
        var priv = [];
        if (r.tecnic) PRIV.forEach(function (k) {
          if (n[k]) priv.push(el("div", { class: "eq-l" }, [el("span", {}, [el("strong", { text: t("pf_" + k) + " " }), el("span", { text: n[k] })])]));
        });
        var obre = !!obert[i];
        var cap = el("button", { type: "button", class: "eq-cap", "aria-expanded": obre ? "true" : "false", onclick: function () { obert[i] = !obre; dibuixa(r); } }, [
          el("span", { class: "eq-nom", text: n.nom + (n.jo ? " · " + t("eqTu") : "") + (n.aniv ? "  🎂 " + n.aniv : "") }),
          r.tecnic && n.real ? el("span", { class: "gris eq-real", text: n.real }) : null,
          el("span", { class: "tm-sel-f", text: obre ? "▴" : "▾" })
        ]);
        var cos = null;
        if (obre) {
          cos = el("div", { class: "eq-cos" });
          if (!linies.length && !priv.length) cos.appendChild(el("div", { class: "gris", text: n.fet ? t("eqRes") : t("eqSense") }));
          linies.forEach(function (x) { cos.appendChild(x); });
          if (priv.length) {
            cos.appendChild(el("div", { class: "pf-nota", text: t("pfNomesTec") }));
            priv.forEach(function (x) { cos.appendChild(x); });
          }
          if (r.tecnic && n.actualitzat) cos.appendChild(el("div", { class: "gris", text: t("eqAct") + " " + n.actualitzat }));
        }
        cont.appendChild(el("div", { class: "caixa eq-t" + (n.jo ? " jo" : "") }, [cap, cos]));
      });
    }
    crida("equip", { token: estat.token, sala: salaEq(), veureCom: estat.veureCom ? estat.veureCom.id : null }).then(function (r) {
      if (r.error === "sessio") { oblida(); pantallaEntrar(); return; }
      dibuixa(r);
    });
    return cont;
  }

  // ---------- Notificacions push (Firebase) ----------
  var FB = { apiKey: "AIzaSyAv70MQt1issIzoUJFp-oi2kBe21ldpikQ", authDomain: "cnn-app-aab6a.firebaseapp.com", projectId: "cnn-app-aab6a",
    storageBucket: "cnn-app-aab6a.firebasestorage.app", messagingSenderId: "696295294635", appId: "1:696295294635:web:ba2d65f00c6973a62699ee" };
  var FB_VAPID = "BGa9_-a4L9cmxCPMgmd3QgcQDNjOAIJxj1jEfG_hF3P-RIwuBqyA1Zal7Y-dAYkSehkl704Ae1A74dMX9lUb8hE";
  var FB_SDK = "https://www.gstatic.com/firebasejs/13.4.0/";
  function esIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function esInstal() { return window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); }
  function pushEstat() {
    if (!("serviceWorker" in navigator)) return "nosuport";
    if (!("PushManager" in window) || !("Notification" in window)) return (esIOS() && !esInstal()) ? "ios" : "nosuport";
    if (Notification.permission === "denied") return "bloquejat";
    if (Notification.permission === "granted" && llegeix("push")) return "actiu";
    return "inactiu";
  }
  function fbMessaging() {
    return Promise.all([import(FB_SDK + "firebase-app.js"), import(FB_SDK + "firebase-messaging.js")]).then(function (m) {
      var a = m[0].getApps().length ? m[0].getApp() : m[0].initializeApp(FB);
      return { m: m[1], msg: m[1].getMessaging(a) };
    });
  }
  function pushToken() {
    return navigator.serviceWorker.ready.then(function (reg) {
      return fbMessaging().then(function (x) { return x.m.getToken(x.msg, { vapidKey: FB_VAPID, serviceWorkerRegistration: reg }); });
    });
  }
  // v102 · token NOU: s'esborra el vell (Firebase i subscripció del navegador) i se'n demana un de nou.
  // Abans, en tornar a activar, Firebase podia retornar un token caducat: el servidor el desava, el primer avís donava error i quedava FALSE.
  function pushTokenNou() {
    return navigator.serviceWorker.ready.then(function (reg) {
      return fbMessaging().then(function (x) {
        return x.m.deleteToken(x.msg).catch(function () {})
          .then(function () { return reg.pushManager.getSubscription(); })
          .then(function (sub) { return sub ? sub.unsubscribe().catch(function () {}) : null; })
          .then(function () { return x.m.getToken(x.msg, { vapidKey: FB_VAPID, serviceWorkerRegistration: reg }); });
      });
    });
  }
  function nomDispositiu() {
    var ua = navigator.userAgent;
    return esIOS() ? "iPhone/iPad" : (/Android/.test(ua) ? "Android" : (/Windows/.test(ua) ? "Windows" : (/Mac/.test(ua) ? "Mac" : "Altres")));
  }
  // v111 · Si el servidor diu que el token és mort (Firebase el va donar de baixa), se'n demana un de nou UNA vegada.
  // Ja no s'esborren tokens d'entrada: esborrar-lo tallava els avisos dels altres comptes del mateix mòbil (mare i filla, compte de prova…).
  function desaPush(tk, reintent) {
    return crida("pushGuardar", { token: estat.token, push: tk, disp: nomDispositiu() }).then(function (r) {
      if (!r.ok && r.error === "token_mort" && !reintent) return pushTokenNou().then(function (tk2) { return tk2 ? desaPush(tk2, true) : r; });
      if (r.ok) { escriu("push", tk); escriu("pushData", String(Date.now())); escriu("pushOff", null); escriu("pushVist", "1"); if (estat.inici) estat.inici.pushActiu = true; }
      return r;
    });
  }
  function activarPush() {
    return Notification.requestPermission().then(function (perm) {
      if (perm !== "granted") return { ok: false, error: "push_no" };
      return pushToken().then(function (tk) { if (!tk) return { ok: false, error: "push_err" }; return desaPush(tk); });   // v111
    }).catch(function () { return { ok: false, error: "push_err" }; });
  }
  function desactivarPush() {
    var tk = llegeix("push");
    escriu("push", null); escriu("pushData", null); escriu("pushOff", "1");
    if (!tk) return Promise.resolve({ ok: true });
    // v111: no s'esborra el token de Firebase (el comparteixen tots els comptes d'aquest mòbil); només es treu d'aquest compte
    return estat.token ? crida("pushTreure", { token: estat.token, push: tk }) : Promise.resolve({ ok: true });
  }
  // Un cop per setmana es renova el token en silenci
  function refrescaPush() {
    try {
      if (estat.veureCom || llegeix("pushOff") || !("Notification" in window) || Notification.permission !== "granted" || !("PushManager" in window)) return;
      // Permís ja donat però el mòbil no recorda el token (p. ex. després de sortir): es torna a registrar en silenci
      // v102: si el servidor diu que no té cap mòbil actiu (p. ex. token caducat), se'n fa un de nou encara que sigui recent
      var mort = estat.inici && estat.inici.pushActiu === false && !!llegeix("push");
      var vell = !llegeix("push") || Date.now() - Number(llegeix("pushData") || 0) >= 7 * 864e5;
      // v128 · Cada vegada que s'obre l'app es mira (sense gastar res) si el mòbil encara té la subscripció als avisos.
      // Si l'ha perdut (actualització, neteja del navegador…) o el token ha canviat, es torna a registrar en silenci.
      navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (!mort && !vell && sub) return;
        // v128 · si el servidor diu que el mòbil és mort, es demana directament un token NOU (el guardat ja no serveix)
        return (mort ? pushTokenNou() : pushToken()).then(function (tk) {
          if (!tk) return;
          if (!mort && !vell && tk === llegeix("push")) return;
          return desaPush(tk);   // v111: si és mort, desaPush en demana un de nou
        });
      }).catch(function () {});
    } catch (e) {}
  }
  function targetaPush() {
    if (estat.veureCom) return null;
    if (estat.inici && estat.inici.pushActiu) return null;   // ja els té activats en algun dispositiu (es poden activar aquí des de ☰ › Avisos)
    if (llegeix("pushVist")) return null;   // en aquest mòbil ja s'han activat alguna vegada: no es torna a mostrar mai
    try { if ("Notification" in window && Notification.permission === "granted") { escriu("pushVist", "1"); refrescaPush(); return null; } } catch (e0) {}   // permís ja donat: es registra en silenci
    var e = pushEstat();
    if (e === "actiu" || e === "nosuport" || e === "bloquejat") return null;
    if (Date.now() - Number(llegeix("pushNo") || 0) < 14 * 864e5) return null;
    var res = el("div", { class: "err", role: "alert" });
    var fills = [el("h2", { text: "🔔 " + t("pushTit") }), el("span", { class: "gris", text: e === "ios" ? t("pushIOS") : t("pushTxt") })];
    if (e === "inactiu") {
      var bt = el("button", { type: "button", class: "btn", text: t("pushActivar") });
      bt.addEventListener("click", function () {
        bt.disabled = true; res.textContent = "";
        activarPush().then(function (r) { bt.disabled = false; if (r.ok) pantallaApp(); else res.textContent = t(r.error === "push_no" ? "pushNoPerm" : "pushErr"); });
      });
      fills.push(bt);
    }
    fills.push(res, el("button", { type: "button", class: "btn3", text: t("pushAraNo"), onclick: function () { escriu("pushNo", String(Date.now())); pantallaApp(); } }));
    return el("div", { class: "caixa" }, fills);
  }
  function pantallaAvisos() {
    var e = pushEstat();
    var res = el("div", { class: "err", role: "alert" });
    var txt = { actiu: t("pushActiu"), inactiu: t("pushTxt"), ios: t("pushIOS"), bloquejat: t("pushBloq"), nosuport: t("pushNoSup") }[e];
    var fills = [el("div", { class: "caixa" + (e === "actiu" ? "" : " gris"), text: txt })];
    function boto(text, cls, fn) { var b = el("button", { type: "button", class: cls, text: text }); b.addEventListener("click", function () { b.disabled = true; res.className = "err"; res.textContent = ""; fn(b); }); return b; }
    if (e === "inactiu") fills.push(boto(t("pushActivar"), "btn", function (b) { activarPush().then(function (r) { b.disabled = false; if (r.ok) pantallaAvisos(); else res.textContent = t(r.error === "push_no" ? "pushNoPerm" : "pushErr"); }); }));
    if (e === "actiu") {
      fills.push(boto(t("pushProvar"), "btn", function (b) {
        var prova = function (reintent) {
          return crida("pushProva", { token: estat.token }).then(function (r) {
            if (r.ok && r.enviats) { b.disabled = false; res.className = "ok"; res.textContent = t("pushProvat"); return; }
            // v102: no ha arribat a cap mòbil → es renova el token d'aquest mòbil i es torna a provar un cop
            if (!reintent && r.ok) return pushToken().then(function (tk) { return tk ? desaPush(tk) : null; }).then(function () { return prova(true); }).catch(function () { b.disabled = false; res.textContent = t("pushErr"); });
            b.disabled = false; res.textContent = t("pushErr");
          });
        };
        prova(false);
      }));
      fills.push(boto(t("pushDesactivar"), "btn2", function () { desactivarPush().then(function () { pantallaAvisos(); }); }));
    }
    fills.push(res);
    if (e === "actiu" && !estat.veureCom) {
      var pref = el("div", { class: "pf-sec" }, [el("h2", { text: t("pushQuins") }), el("div", { class: "carrega", text: t("carregant") })]);
      fills.push(pref);
      crida("pushPrefs", { token: estat.token }).then(function (r) {
        pref.textContent = "";
        pref.appendChild(el("h2", { text: t("pushQuins") }));
        if (!r.ok || !r.tipus) { pref.appendChild(el("div", { class: "gris", text: terr(r.error) })); return; }
        pref.appendChild(el("div", { class: "gris", text: t("pushQuinsTxt") }));
        var estatT = {};
        r.tipus.forEach(function (x) { if (x.pot !== false) estatT[x.k] = x.on; });
        if (r.admin) pref.appendChild(el("div", { class: "gris", text: t("pushAdmin") }));
        var msg = el("div", { class: "ok", role: "status" });
        function desa() {
          var sil = Object.keys(estatT).filter(function (k) { return !estatT[k]; });
          msg.textContent = "";
          crida("pushPrefsDesar", { token: estat.token, silenciats: sil }).then(function (x) { msg.className = x.ok ? "ok" : "err"; msg.textContent = x.ok ? t("pushDesat") : terr(x.error); });
        }
        r.tipus.forEach(function (x) {
          var txtT = el("span", { class: "pf-tg-t" }, [el("span", { text: x.nom })].concat(x.qui ? [el("small", { class: "pf-tg-q", text: x.pot === false ? x.qui + " · " + t("pushNoTeu") : x.qui })] : []));
          if (x.pot === false) { pref.appendChild(el("div", { class: "pf-tg dis" }, [txtT, el("span", { class: "pf-tg-s", "aria-hidden": "true", text: "👁️" })])); return; }
          var b = el("button", { type: "button", class: "pf-tg" + (x.on ? " on" : ""), role: "switch", "aria-checked": x.on ? "true" : "false" }, [
            txtT, el("span", { class: "pf-tg-s", "aria-hidden": "true", text: x.on ? "🔔" : "🔕" })]);
          b.addEventListener("click", function () {
            estatT[x.k] = !estatT[x.k];
            b.className = "pf-tg" + (estatT[x.k] ? " on" : ""); b.setAttribute("aria-checked", estatT[x.k] ? "true" : "false");
            b.lastChild.textContent = estatT[x.k] ? "🔔" : "🔕";
            desa();
          });
          pref.appendChild(b);
        });
        pref.appendChild(msg);
      });
    }
    fills.push(el("p", { class: "gris", text: t("pushQue") }));
    pantallaSimple("🔔 " + t("pushTit"), fills);
  }

  function pantallaContrasenya(obligat) {
    var a = el("input", { id: "a", type: "password", autocomplete: "current-password", maxlength: "100" });
    var n = el("input", { id: "n", type: "password", autocomplete: "new-password", maxlength: "100" });
    var n2 = el("input", { id: "n2", type: "password", autocomplete: "new-password", maxlength: "100" });
    var err = el("div", { class: "err", role: "alert" });
    var bt = el("button", { type: "button", class: "btn", text: t("desar") });
    bt.addEventListener("click", function () {
      err.textContent = "";
      var minim = (obligat || (estat.inici && estat.inici.rol === "ADMIN")) ? 12 : 8;
      if (n.value.length < minim) { err.textContent = terr(minim === 12 ? "contrasenya_admin" : "contrasenya_curta"); return; }
      if (n.value !== n2.value) { err.textContent = terr("noCoincideixen"); return; }
      bt.disabled = true;
      crida("canviarContrasenya", { token: estat.token, antiga: a.value, nova: n.value }).then(function (r) {
        bt.disabled = false;
        if (r.ok) { a.value = n.value = n2.value = ""; err.className = "ok"; err.textContent = t("desat"); if (obligat) setTimeout(carregaInici, 1200); }
        else if (r.error === "sessio") { oblida(); pantallaEntrar(); }
        else { err.className = "err"; err.textContent = terr(r.error); }
      });
    });
    var blocNom = null;
    if (!obligat) {
      var pc = el("div", { class: "pf" }, [el("div", { class: "carrega", text: t("carregant") })]);
      formPerfil(pc);
      blocNom = [pc, blocConnectat(), el("h2", { class: "pf-h", text: t("canviContra") })];
      if (estat.veureCom) { pantallaSimple(t("elMeuPerfil"), [pc]); return; }
    }
    var fills = [obligat ? el("div", { class: "caixa", text: t("canviObligat") }) : null];
    if (blocNom) fills = fills.concat(blocNom);
    pantallaSimple(obligat ? t("perfil") : t("elMeuPerfil"), fills.concat([
      el("label", { for: "a", text: t("antiga") }), a,
      el("label", { for: "n", text: t("nova") }), n,
      el("label", { for: "n2", text: t("repeteix") }), n2,
      err, bt
    ]));
  }

  function apunta(clau) {
    if (estat.veureCom || clau === "avui" || !estat.token) return;
    crida("vista", { token: estat.token, apartat: clau });
  }

  function pantallaPerfils() {
    var llista = el("div", { class: "llista" }, [el("div", { class: "gris", text: t("carregant") })]);
    pantallaSimple(t("veureCom"), [el("p", { text: t("triaPerfil") }), llista]);
    crida("perfils", { token: estat.token }).then(function (r) {
      llista.textContent = "";
      if (!r.ok) { llista.appendChild(el("div", { class: "err", text: terr(r.error) })); return; }
      r.perfils.forEach(function (p) {
        llista.appendChild(el("button", { type: "button", class: "btn3 perfil", onclick: function () {
          estat.veureCom = { id: p.id, nom: p.nom }; estat.pestanya = "avui"; estat.cacheCal = estat.cacheSetmana = null; carregaInici();
        } }, [el("span", { text: p.nom }), el("span", { class: "et", text: p.rol })]));
      });
    });
  }

  function obreWellness() {
    if (!window.CNN_W) return;
    window.CNN_W.obre({
      el: el, pinta: pinta, crida: crida, t: t, terr: terr,
      idioma: function () { return estat.idioma; },
      token: function () { return estat.token; },
      tornar: function (refresca) { estat.pestanya = "avui"; if (refresca && !estat.veureCom) carregaInici(); else pantallaApp(); }
    });
  }

  function surtVeureCom() { estat.veureCom = null; estat.dadesVC = null; estat.cacheCal = estat.cacheSetmana = null; estat.pestanya = "avui"; pantallaApp(); }

  function surt(totes) {
    var tk = estat.token;
    try { var pk = llegeix("push"); if (pk && tk) crida("pushTreure", { token: tk, push: pk }); escriu("push", null); escriu("pushData", null); } catch (e) {}
    oblida();
    if (tk) crida(totes ? "sortirTot" : "sortir", { token: tk });
    var resta = comptes().filter(function (x) { return x.tk !== tk; });
    desaComptes(resta);
    if (resta.length) { canviaCompte(resta[0]); return; }
    alta = { pas: 1 };
    pantallaEntrar();
  }

  function canviaIdioma(i) {
    estat.idioma = i; escriu("idioma", i);
    document.documentElement.lang = i;
    if (estat.token && estat.inici) pantallaApp(); else pantallaAlta();
  }

  // ---------- Arrencada ----------
  document.documentElement.lang = estat.idioma;
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
    navigator.serviceWorker.addEventListener("message", function (ev) {
      var p = ev.data && ev.data.obre;
      if (p && estat.token && ["avui", "setmana", "calendari", "temps", "equip", "wmeu", "assistencia", "botiga", "polar", "fotos"].indexOf(p) >= 0) { estat.pestanya = p; estat.veureCom = null; estat.dadesVC = null; carregaInici(); }
    });
  }
  // v101 · si l'app torna a primer pla després d'una estona (p. ex. oberta des d'ahir), es refà «Avui»
  // (abans es quedava amb l'estat vell: wellness del dia anterior «fet», sense poder fer el d'avui)
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible" || !estat.token || estat.veureCom) return;
    if (Date.now() - (estat.iniciA || 0) < 10 * 60000) return;
    if (estat.pestanya !== "avui" || !document.querySelector("#app .cap")) return;
    var f = document.activeElement; if (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) return;
    carregaInici();
  });
  if (estat.token) carregaInici(); else pantallaAlta();
})();