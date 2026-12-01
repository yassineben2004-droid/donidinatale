#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto a partire da
   catalogo.js (prezzi, opzioni, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js
   Le pagine generate sono HTML statico vero: titolo, descrizione e
   anteprima social giuste per ogni prodotto (WhatsApp, Instagram…). */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://www.donidinatale.it';   // ← cambialo quando colleghi il dominio
const EMAIL = 'info@donidinatale.it';
const INSTAGRAM = 'https://www.instagram.com/donidinatale.it/';
const fmt = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const S2 = C.sconti[2], S3 = C.sconti[3];

// "da 34,90 €" se il prezzo cambia con le opzioni (es. misura del copridivano)
const variabile = p => p.opzioni.some(o => o.valori.some(v => v.piu));
const prezzoCard = p => barr(p) + (variabile(p) ? 'da ' : '') + fmt(p.prezzo);

/* ============================================================
   TESTI DELLE PAGINE (tono Doni di Natale: caldo, magico, concreto)
   ⚠️ Niente caratteristiche tecniche non confermate dal fornitore:
   vedi LEGGIMI.md → "Dati da confermare".
   ============================================================ */
const T = {

  ribelle: {
    titolo: 'Babbo Natale Ribelle Luminoso da parete — Doni di Natale',
    meta: "Il Babbo Natale da parete con le mani luminose che saluta i vicini… a modo suo. Luce calda, si appende in un attimo su porta, balcone o in casa. Spedizione gratuita.",
    badge: 'IL PIÙ IRRIVERENTE DEL NATALE 😂',
    sub: "Barba bianca, guance rosse e due mani luminose che fanno il gesto più famoso del mondo. Il Babbo Natale per chi ha un vicino un po' antipatico, o un senso dell'umorismo un po' cattivo.",
    chips: ['💡 Mani luminose', '🏠 Da appendere', '😂 Regalo che fa ridere'],
    blocchi: [
      ['img/ribelle-1.jpg', '', 'Saluta i vicini a modo suo', "Di giorno è un Babbo Natale come tanti. Quando si accende, le due mani si illuminano di giallo caldo e il messaggio arriva forte e chiaro a chiunque passi davanti a casa."],
      ['img/ribelle-2.jpg', '', 'Luce calda, effetto assicurato', "Le mani diffondono una luce calda che si vede benissimo di sera: accanto alla porta, sul balcone o sulla mensola del salotto."],
      ['img/ribelle-1.jpg', '', 'Si appende in un attimo', "Dietro ha il gancio per appenderlo alla parete: basta un chiodo o un gancetto e in un minuto è al suo posto."],
      ['img/ribelle-2.jpg', '', "Il regalo che fa ridere tutta la tavolata", "Secret Santa, amico con l'umorismo nero, collega da prendere in giro: lo scarta, guarda le mani e scoppia a ridere. Garantito."]
    ],
    faq: [
      ['Si può mettere all\'esterno?', 'È pensato per porta, portico, balcone o interni. All\'aperto meglio metterlo al riparo da pioggia diretta.'],
      ['Come si appende?', 'Ha il foro per il gancio sul retro: basta un chiodo o un gancetto adesivo.'],
      ['Posso prenderne più di uno?', `Sì: 2 pezzi -${S2}%, 3 o più -${S3}%, anche mischiando prodotti diversi.`]
    ]
  },

  copri: {
    titolo: 'Copridivano Natalizio Trapuntato con Babbo e Mamma Natale — Doni di Natale',
    meta: "Il copridivano trapuntato di Natale con Babbo Natale e Mamma Natale, stelle, agrifoglio e tartan rosso. Dalla poltrona al 4 posti. Spedizione gratuita in Italia.",
    badge: "LA DECORAZIONE DI NATALE DELL'ANNO 🎄",
    sub: "Babbo Natale e Mamma Natale sullo schienale, stelle, corone e tartan rosso sulla seduta. Lo stendi in un minuto e il divano diventa l'angolo più natalizio della casa.",
    chips: ['🎅 Babbo e Mamma Natale', '🧵 Trapuntato patchwork', '🛋️ Dalla poltrona al 4 posti'],
    blocchi: [
      ['img/copri-2.jpg', '', 'Il divano diventa la decorazione', "Non serve riempire il salotto di addobbi: basta il copridivano. Il patchwork con Babbo e Mamma Natale, le corone, le stelle e il tartan rosso trasformano il divano nel centro della stanza — quello davanti a cui tutti vogliono fare la foto."],
      ['img/copri-5.jpg', '', 'Si mette in un minuto', "Lo appoggi sullo schienale, lo stendi sulla seduta e lo sistemi sui braccioli. Niente attrezzi e niente cuciture: a gennaio lo togli, lo pieghi e lo rimetti nell'armadio fino al prossimo Natale."],
      ['img/copri-4.jpg', '', 'Il posto preferito dei nonni', "Coperta sulle gambe, cioccolata calda in mano e il divano vestito a festa: quando arriva la famiglia per le feste, il posto più conteso è sempre quello. E sotto, il tuo divano resta coperto."],
      ['img/copri-3.jpg', '', 'Abbina anche la poltrona', "C'è la misura poltrona per vestire tutto il salotto con lo stesso stile. Prendi divano e poltrona insieme: con 2 pezzi risparmi il " + S2 + "% su tutto."]
    ],
    tabella: { titolo: 'Come scegliere la misura', col: ['MISURA', 'VA BENE PER', 'PREZZO'], righe: [
      ['Poltrona', 'Poltrone e sedute singole', '34,90 €'], ['2 posti', 'Divani piccoli', '39,90 €'],
      ['3 posti', 'Divani standard', '44,90 €'], ['4 posti', 'Divani grandi', '49,90 €']] },
    notaTaglie: "Conta i posti a sedere del tuo divano. Se sei a metà fra due misure, prendi la più grande: il copridivano si sistema meglio quando avanza un po' di tessuto.",
    faq: [
      ['Come scelgo la misura?', "Conta i posti a sedere: poltrona, 2, 3 o 4 posti. Se il divano è a metà fra due misure, scegli la più grande."],
      ['Posso prendere misure diverse nel pacco?', "Sì: con 2 o 3 copridivani scegli la misura di ognuno. Per esempio un 3 posti per il divano e uno poltrona per abbinare."],
      ['Come si mette?', "Si appoggia: schienale, seduta e braccioli. Non servono attrezzi e si toglie in un attimo quando finiscono le feste."]
    ]
  },

  olo: {
    titolo: 'Proiettore di Ologrammi Natalizi da Giardino con Telecomando — Doni di Natale',
    meta: "Il proiettore da giardino che fa comparire Babbo Natale fatto di luce davanti a casa. Si pianta nel prato, si accende col telecomando. Spedizione gratuita.",
    badge: 'LA MAGIA DI NATALE IN GIARDINO ✨',
    sub: "Lo pianti nel prato come un paletto, lo accendi con il telecomando e davanti a casa compare Babbo Natale fatto di luce. Al buio sembra davvero lì.",
    chips: ['🎅 Ologrammi natalizi', '📡 Con telecomando', '🌲 Si pianta nel prato'],
    blocchi: [
      ['img/olo-1.jpg', '', 'Babbo Natale arriva in giardino', "Quando fa buio, sopra il paletto si accende una figura dorata di Babbo Natale con il sacco dei regali. I bambini gli corrono incontro, i vicini rallentano per guardare."],
      ['img/olo-3.jpg', '', 'Lo pianti e lo accendi', "Il paletto si infila nel terreno, nel prato o in un vaso grande e il proiettore resta in piedi da solo. Lo accendi e lo spegni con il telecomando."],
      ['img/olo-2.jpg', '', 'Mettine più di uno', "Uno vicino alla porta, uno lungo il vialetto, uno accanto all'albero: una fila di figure luminose e il giardino diventa il più fotografato della via. Con 3 proiettori risparmi il " + S3 + "%."],
      ['img/olo-4.jpg', '', 'Il regalo per chi ama il Natale', "Per chi fa sempre le luci più belle del quartiere, per chi ha un giardino, un cortile o un terrazzo. Si scarta, si pianta e la sera stessa è già acceso."]
    ],
    faq: [
      ['Come si accende?', 'Con il telecomando incluso: accendi e spegni senza toccare il proiettore.'],
      ['Si vede anche di giorno?', "Dà il meglio al buio: come tutte le luci di Natale, l'effetto si vede dal tramonto in poi."],
      ['Ne posso prendere più di uno?', `Sì, ed è il modo migliore per usarlo: 2 proiettori -${S2}%, 3 o più -${S3}% su tutto il carrello.`]
    ]
  },

  falo: {
    titolo: 'Diffusore Falò di Natale — Pan di zenzero o Babbo Natale — Doni di Natale',
    meta: "Il diffusore a forma di falò natalizio: luce calda effetto fiamma e vapore profumato che sale come fumo. Modello pan di zenzero o Babbo Natale. Spedizione gratuita.",
    badge: "L'ATMOSFERA DEL CAMINO, SENZA CAMINO 🔥",
    sub: "Un piccolo falò di tronchetti che si accende di luce calda e fa salire vapore profumato come fumo. Scegli il pan di zenzero o Babbo Natale che arrostisce il marshmallow.",
    chips: ['🔥 Effetto fiamma', '💨 Vapore profumato', '🎅 2 modelli'],
    blocchi: [
      ['img/falo-4.jpg', '', 'Sembra un falò acceso', "Tra i tronchetti si accende una luce arancione calda e il vapore sale come il fumo di un fuoco vero. Sul bordo, l'omino di pan di zenzero con il marshmallow sullo stecco."],
      ['img/falo-8.jpg', '', 'Acqua, qualche goccia, acceso', "Sollevi i tronchetti, versi l'acqua nel serbatoio, aggiungi qualche goccia del tuo olio essenziale preferito — cannella, arancia, pino — e premi il tasto. La stanza profuma di Natale."],
      ['img/falo-5.jpg', '', 'Oppure la versione Babbo Natale', "Rossa con la cintura nera di Babbo Natale tutto intorno, il bordo bianco come la pelliccia e Babbo seduto sul bordo che arrostisce il suo marshmallow."],
      ['img/falo-6.jpg', '', 'Sul comodino, sulla mensola, in salotto', "A luci spente è una lampada d'atmosfera, con il vapore acceso è un diffusore di profumo. Ed è uno di quei regali che piacciono anche a chi dice di avere già tutto."]
    ],
    faq: [
      ['Che differenza c\'è tra i due modelli?', 'Solo lo stile: il pan di zenzero è color biscotto con decorazioni di glassa, il Babbo Natale è rosso con cintura nera e bordo bianco. Puoi prenderne uno per tipo nel pacco.'],
      ['Posso usarlo solo con acqua?', "Sì: l'effetto falò funziona anche con sola acqua. L'olio essenziale serve solo se vuoi profumare la stanza."],
      ['Posso scegliere modelli diversi nel pacco?', `Sì: con 2 o 3 diffusori scegli il modello di ognuno. 2 pezzi -${S2}%, 3 o più -${S3}%.`]
    ]
  },

  stampa: {
    titolo: 'Stampante Fotografica per Smartphone — Doni di Natale',
    meta: "La stampante fotografica su cui agganci lo smartphone: scegli la foto e la stampa esce dal cassetto. Le foto di famiglia da tenere in mano. Spedizione gratuita.",
    badge: 'IL REGALO CHE FA EMOZIONARE 📸',
    sub: "Agganci il telefono sopra, scegli la foto e la stampa esce dal cassetto davanti. Le foto più belle dell'anno, finalmente da tenere in mano.",
    chips: ['📱 Si aggancia lo smartphone', '🖼️ Foto stampate a casa', '🎁 Perfetta da regalare'],
    blocchi: [
      ['img/stampa-3.jpg', '', 'Le foto escono dal telefono', "Le foto più belle restano sempre nel rullino. Con questa stampante diventano foto vere: da mettere in cornice, sul frigo o nell'album di famiglia."],
      ['img/stampa-5.jpg', '', 'Agganci, scegli, stampi', "Appoggi il telefono nell'alloggio sopra la stampante, scegli la foto e la stampa scorre fuori dal cassetto davanti. Non serve il computer."],
      ['img/stampa-6.jpg', '', 'Il cassetto per la carta', "La carta fotografica si carica nel cassetto frontale, che si sfila e si rimette in un attimo."],
      ['img/stampa-4.jpg', '', 'La sera di Natale, in diretta', "Foto alla tavolata, sotto l'albero, con i nonni: le stampi subito e ognuno torna a casa con la sua. È il regalo che fa emozionare tutta la famiglia."]
    ],
    faq: [
      ['Serve un computer?', 'No: si usa direttamente dallo smartphone, che si aggancia sopra la stampante.'],
      ['È un buon regalo per i nonni?', "Sì, è uno dei regali più apprezzati: la stampi a Natale con le foto di famiglia e da quel momento le foto dei nipoti finiscono in cornice invece che nel telefono."],
      ['Posso prenderne più di una?', `Sì: 2 pezzi -${S2}%, 3 o più -${S3}%, anche mischiando prodotti diversi.`]
    ]
  }
};

/* domande uguali per tutti i prodotti */
const FAQ_COMUNI = [
  ['Arriva in tempo per Natale?', 'Preparazione dell\'ordine in 1-2 giorni lavorativi, poi 7-12 giorni lavorativi per la consegna in Italia. Per riceverlo prima di Natale ordina <b>entro il 2 dicembre</b>. Ricevi il codice di tracciamento via email appena il pacco parte.'],
  ['Come funziona lo sconto pacco regalo?', `Più pezzi metti nel carrello, più risparmi su tutto: 2 pezzi -${S2}%, 3 o più -${S3}%. Vale anche mischiando prodotti diversi, per esempio un copridivano e un diffusore falò.`],
  ['Resi e rimborsi', 'Il diritto di recesso si esercita entro 14 giorni dalla consegna. Le spese di restituzione sono a carico del cliente e il rimborso avviene dopo che abbiamo ricevuto e controllato il prodotto. Condizioni complete in <a href="spedizioni.html#recesso">Spedizioni e resi</a>.']
];

/* ============================================================
   PEZZI DI PAGINA
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.innerHTML='<b>📷</b>'+(i.getAttribute('src')||'');i.parentNode.appendChild(d);}</script>`;

const ICONA = e => `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${e}</text></svg>`;

function chiaro(hex) {   // versione molto chiara del colore accento, per i badge
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = x => Math.round(x + (255 - x) * 0.87);
  return '#' + [m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const TOPBAR = `<div class="topbar">🎄 SPEDIZIONE GRATIS · 2 PEZZI -${S2}% · 3+ -${S3}%</div>`;
const ORNAMENTO = '<div class="ornamento">✦</div>';

const FOOTER = `<footer>
  <div class="wrap">
    <div class="firma">Buon Natale</div>
    <a href="index.html">Tutti i regali</a>
    <a href="${INSTAGRAM}" rel="noopener">Instagram</a>
    <a href="termini.html">Termini e condizioni</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="spedizioni.html">Spedizioni e resi</a>
    <a href="contatti.html">Contatti</a>
    <div class="ragione">
      Doni di Natale · Email: ${EMAIL}<br>
      Prezzi IVA inclusa. I colori possono variare leggermente rispetto alle foto a causa delle impostazioni dello schermo.
    </div>
  </div>
</footer>`;

const ANALYTICS = `<!-- Vercel Web Analytics: visite e acquisti, senza cookie -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>`;

function card(id, etichetta) {
  const p = C.prodotti[id];
  return `<a class="card" href="${p.pagina}">
      <div class="shot">${etichetta ? `<span class="etq">${etichetta}</span>` : ''}<img src="${p.foto[0]}" alt="${esc(p.nome)}" loading="lazy" onerror="pmManca(this)"></div>
      <div class="info"><span class="nm">${esc(p.nome)}</span><span class="pr">${prezzoCard(p)} <small>· 2 pezzi -${S2}%</small></span><span class="vai">Scopri →</span></div>
    </a>`;
}

function head({ titolo, meta, url, og, emoji, accento, tipo, prezzo }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#143d2c">
<link rel="canonical" href="${url}">
<link rel="icon" href="${ICONA(emoji)}">
<link rel="preload" href="fonts/fraunces-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<!-- anteprima del link su WhatsApp, Instagram, Facebook, Telegram -->
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Doni di Natale">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${og}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="stile.css">
${accento ? `<style>:root{--accento:${accento};--accento-chiaro:${chiaro(accento)}}</style>\n` : ''}${PM_MANCA}
</head>`;
}

/* ---------- pagina prodotto ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const url = `${SITO}/${p.pagina}`;
  const faq = [...t.faq, ...FAQ_COMUNI];
  const opz = p.opzioni;
  const etichettaOpz = opz.length
    ? `<div class="etichetta">SCEGLI ${opz.length > 1 ? 'LE OPZIONI' : opz[0].nome.toUpperCase()}${t.tabella ? ' <a href="#misure">Come scegliere</a>' : ''}</div>\n      `
    : '';
  const tabella = t.tabella ? `
<!-- ---------- misure ---------- -->
<section class="wrap" id="misure">
  <h2>${t.tabella.titolo}</h2>
  ${ORNAMENTO}
  <table class="tabella">
    <thead><tr>${t.tabella.col.map(c => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>
${t.tabella.righe.map(r => `      <tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
    </tbody>
  </table>
  <p class="nota-taglie">${t.notaTaglie}</p>
</section>
` : '';

  return `${head({ titolo: t.titolo, meta: t.meta, url, og: t.og || p.foto[0], emoji: p.emoji, accento: p.accento, tipo: 'product', prezzo: p.prezzo })}
<body data-prodotto="${id}">

${TOPBAR}

<header><a class="nav-home" href="index.html">← Regali</a><a href="index.html"><img src="img/logo.png" alt="Doni di Natale"></a></header>

<div class="wrap">
  <section class="hero">

    <div class="gallery">
      <div class="shot principale" id="principale">
        <img id="fotoMain" src="${p.foto[0]}" alt="${esc(p.nome)}" onerror="pmManca(this)">
      </div>
      <div class="dots" id="dots"></div>
      <div class="thumbs" id="thumbs"></div>
    </div>

    <div class="info">
      <span class="badge">${t.badge}</span>
      <h1>${esc(p.nome)}</h1>
      <div class="prezzo-top">${prezzoCard(p)}<small>spedizione gratuita</small></div>
      <p class="sub">${t.sub}</p>

      <div class="chips">
        ${t.chips.map(c => `<div class="chip">${c}</div>`).join('\n        ')}
      </div>

      <div class="etichetta">SCEGLI L'OFFERTA</div>
      <div class="offerte" id="offerte"></div>

      ${etichettaOpz}<div id="pezzi"></div>

      <div class="natale" id="natale" hidden>🎄 <span>Ordina entro <b id="natale-data"></b> per riceverlo prima di Natale</span></div>

      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>

      <div class="fiducia">
        <div><b>🚚</b>Spedizione gratuita</div>
        <div><b>💬</b>Assistenza in italiano</div>
        <div><b>🔒</b>Pagamento sicuro</div>
      </div>
      <div class="pagamenti"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>
    </div>

  </section>
</div>

<!-- ---------- descrizione ---------- -->
<section class="desc">
  <div class="wrap">
${t.blocchi.map(([img, pos, h, testo], i) => `    <div class="blocco${i % 2 ? ' inv' : ''}">
      <div class="media"><img src="${img}"${pos ? ` style="object-position:${pos}"` : ''} alt="${esc(h)}" loading="lazy" onerror="pmManca(this)"></div>
      <div>
        <h3>${h}</h3>
        <p>${testo}</p>
      </div>
    </div>`).join('\n')}
  </div>
</section>
${tabella}
<!-- ---------- altri regali: spinge il pacco ---------- -->
<section class="altri">
  <div class="wrap">
    <h2>Fai il pacco regalo: 2 pezzi -${S2}%, 3 o più -${S3}%</h2>
    ${ORNAMENTO}
    <div class="griglia">
      ${C.visibili.filter(x => x !== id).map(x => card(x)).join('\n      ')}
    </div>
  </div>
</section>

<!-- ---------- faq ---------- -->
<section class="wrap faq">
  <h2>Domande frequenti</h2>
  ${ORNAMENTO}
${faq.map(([q, a], i) => `  <details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>

${FOOTER}

<div class="sticky" id="sticky">
  <div class="p" id="prezzoSticky">${barr(p)}${fmt(p.prezzo)}<small>1 ${p.unita[0]}</small></div>
  <button class="cta" id="compra2" type="button">Aggiungi al carrello</button>
</div>

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="pagina-prodotto.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="donidinatale"></script>
</body>
</html>
`;
}

/* ---------- homepage / catalogo ---------- */
function homepage() {
  const min = Math.min(...C.visibili.map(id => C.prodotti[id].prezzo));
  const etichette = { ribelle: '😂 NOVITÀ', copri: '🎄 SALOTTO', olo: '✨ GIARDINO', falo: '🔥 ATMOSFERA', stampa: '🎁 DA REGALARE' };
  return `${head({ titolo: 'Doni di Natale — Decorazioni e idee regalo che fanno la magia del Natale', meta: `${C.visibili.map((id, i) => i ? C.prodotti[id].breve.toLowerCase() : C.prodotti[id].breve).join(', ')}: decorazioni e idee regalo di Natale. Spedizione gratuita in Italia, 2 pezzi -${S2}% e 3 o più -${S3}%.`, url: SITO + '/', og: 'img/anteprima.jpg', emoji: '🎄', tipo: 'website' })}
<body>

${TOPBAR}

<header><a href="index.html"><img src="img/logo.png" alt="Doni di Natale"></a></header>

<section class="home-hero">
  <div class="neve"></div>
  <div class="wrap">
    <span class="sopra">✦ COLLEZIONE NATALE 2026 ✦</span>
    <h1>I regali che fanno la <em>magia</em> del Natale</h1>
    <p>Decorazioni, luci e idee regalo scelte una per una: quelle che fanno dire «ma dove l'hai trovato?». Spedizione gratuita in tutta Italia.</p>
    <a class="cta" href="#regali">Scopri i regali</a>
    <div><div class="countdown" id="countdown" hidden>🎅 <span><b id="giorni"></b> giorni a Natale</span></div></div>
    <div class="bundle-box">
      <div><b>${fmt(min).replace(' €', '€')}</b>a partire da</div>
      <div><b>-${S2}%</b>con 2 pezzi</div>
      <div><b>-${S3}%</b>con 3 o più</div>
    </div>
  </div>
</section>
<div class="ghirlanda" aria-hidden="true"></div>

<section class="wrap" id="regali">
  <h2>I regali di quest'anno</h2>
  ${ORNAMENTO}
  <div class="griglia">
    ${C.visibili.map(id => card(id, etichette[id])).join('\n    ')}
  </div>
</section>

<section class="altri">
  <div class="wrap">
    <h2>Come funziona il pacco regalo</h2>
    ${ORNAMENTO}
    <div class="vantaggi">
      <div><span class="em">🛒</span><b>Mischia come vuoi</b>Il copridivano per casa tua, il falò per la mamma, la stampante per i nonni: lo sconto vale su tutto il carrello.</div>
      <div><span class="em">🎁</span><b>2 pezzi -${S2}%, 3+ -${S3}%</b>Lo sconto si applica da solo nel carrello, senza codici.</div>
      <div><span class="em">🚚</span><b>Spedizione gratuita</b>In tutta Italia, con codice di tracciamento via email.</div>
      <div><span class="em">🎄</span><b>In tempo per Natale</b>Ordina entro il 2 dicembre per riceverlo prima del 25.</div>
    </div>
  </div>
</section>

<section class="ig">
  <div class="wrap">
    <h2>Ci hai visto su Instagram?</h2>
    <p>Segui @donidinatale.it: ogni giorno i video dei prodotti in azione e le nuove idee regalo prima di Natale.</p>
    <a class="bottone" href="${INSTAGRAM}" rel="noopener">Seguici su Instagram</a>
  </div>
</section>

<section class="wrap faq">
  <h2>Domande frequenti</h2>
  ${ORNAMENTO}
${FAQ_COMUNI.map(([q, a], i) => `  <details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  <details><summary>Posso scriverti prima di ordinare?</summary><p>Certo: scrivici a <a href="mailto:${EMAIL}">${EMAIL}</a> o in DM su Instagram, ti risponde una persona vera.</p></details>
</section>

${FOOTER}

<script>
// conto alla rovescia per Natale (sparisce dal 25 dicembre)
(function () {
  var oggi = new Date(), natale = new Date(oggi.getFullYear(), 11, 25);
  var g = Math.ceil((natale - oggi) / 864e5);
  if (g > 0 && g < 60) { document.getElementById('giorni').textContent = g; document.getElementById('countdown').hidden = false; }
})();
</script>
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="donidinatale"></script>
</body>
</html>
`;
}

/* ---------- scrittura file ---------- */
const scritti = [];
for (const id of C.visibili) {
  const f = C.prodotti[id].pagina;
  fs.writeFileSync(path.join(RADICE, f), paginaProdotto(id));
  scritti.push(f);
}
fs.writeFileSync(path.join(RADICE, 'index.html'), homepage());
scritti.push('index.html');

// vercel.json: indirizzi senza ".html" per ogni pagina prodotto
const vj = { rewrites: C.visibili.map(id => C.prodotti[id].pagina).map(f => ({ source: '/' + f.replace('.html', ''), destination: '/' + f })) };
// le pagine dei prodotti nascosti rimandano alla home (il file resta, pronto da riattivare)
const nascosti = C.ordine.filter(id => C.prodotti[id].nascosto).map(id => C.prodotti[id].pagina);
if (nascosti.length) vj.redirects = nascosti.flatMap(f => ['/' + f, '/' + f.replace('.html', '')].map(source => ({ source, destination: '/', permanent: false })));
fs.writeFileSync(path.join(RADICE, 'vercel.json'), JSON.stringify(vj, null, 2) + '\n');

console.log('Pagine generate:\n  ' + scritti.join('\n  '));
