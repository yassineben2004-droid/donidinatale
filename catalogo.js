/* ============================================================
   CATALOGO DONI DI NATALE — unica fonte di verità
   Lo usa il SERVER (api/create-payment-intent.js) per calcolare
   quanto paga davvero il cliente, e il SITO per mostrare i prezzi.
   Prezzi in CENTESIMI (3990 = 39,90 €).
   prezzoPrima (facoltativo) = prezzo di confronto mostrato barrato.

   Per cambiare un prezzo: modifica qui, poi `node strumenti/genera-pagine.js`
   per rigenerare le pagine prodotto. Fine.
   ============================================================ */
(function (root) {

const CATALOGO = {

  // sconto bundle sul totale del carrello, in base a QUANTI pezzi ci sono
  // (qualsiasi combinazione di prodotti). La chiave più alta vale "o più".
  sconti: { 2: 10, 3: 15 },        // 2 pezzi -10%, 3 o più -15%
  maxPezzi: 10,                      // pezzi massimi per ordine

  ordine: ['ribelle', 'copri', 'olo', 'falo', 'stampa'],

  prodotti: {

    ribelle: {
      nome: 'Babbo Natale Ribelle Luminoso',
      breve: 'Babbo Natale ribelle',
      pagina: 'babbo-natale-ribelle.html',
      prezzo: 2990,
      emoji: '🎅',
      accento: '#b3261e',
      unita: ['Babbo Natale', 'Babbi Natale'],
      foto: [1, 2].map(n => 'img/ribelle-' + n + '.jpg'),
      opzioni: []
    },

    copri: {
      nome: 'Copridivano Trapuntato di Babbo Natale',
      breve: 'Copridivano natalizio',
      pagina: 'copridivano-natalizio.html',
      prezzo: 3490,                  // prezzo della misura più piccola (poltrona)
      emoji: '🛋️',
      accento: '#b3122e',
      unita: ['copridivano', 'copridivani'],
      foto: [1, 2, 3, 4, 5, 6].map(n => 'img/copri-' + n + '.jpg'),
      opzioni: [
        // ⚠️ misure PROVVISORIE: da confermare col fornitore
        { id: 'misura', nome: 'Misura', valori: [
          { id: 'poltrona', nome: 'Poltrona', sub: '34,90 €' },
          { id: '2posti',   nome: '2 posti',  sub: '39,90 €', piu: 500 },
          { id: '3posti',   nome: '3 posti',  sub: '44,90 €', piu: 1000 },
          { id: '4posti',   nome: '4 posti',  sub: '49,90 €', piu: 1500 }
        ], predef: '3posti' }
      ]
    },

    olo: {
      nome: 'Proiettore di Ologrammi Natalizi da Giardino',
      breve: 'Proiettore ologrammi',
      pagina: 'proiettore-ologrammi-natale.html',
      nascosto: true,                // 22/11: nascosto in attesa di conferma dal fornitore (togli questa riga per rimetterlo)
      prezzo: 2990,
      emoji: '🎅',
      accento: '#c98a12',
      unita: ['proiettore', 'proiettori'],
      foto: [1, 2, 3, 4].map(n => 'img/olo-' + n + '.jpg'),
      opzioni: []
    },

    falo: {
      nome: 'Diffusore Falò di Natale',
      breve: 'Diffusore falò',
      pagina: 'diffusore-falo-natale.html',
      prezzo: 3990,
      emoji: '🔥',
      accento: '#c2501b',
      unita: ['diffusore', 'diffusori'],
      foto: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => 'img/falo-' + n + '.jpg'),
      opzioni: [
        { id: 'modello', nome: 'Modello', valori: [
          { id: 'zenzero', nome: 'Pan di zenzero' },
          { id: 'babbo',   nome: 'Babbo Natale' }
        ], predef: 'zenzero' }
      ]
    },

    stampa: {
      nome: 'Stampante Fotografica per Smartphone',
      breve: 'Stampante foto',
      pagina: 'stampante-foto-smartphone.html',
      prezzo: 5990,
      emoji: '📸',
      accento: '#d39b00',
      unita: ['stampante', 'stampanti'],
      foto: [1, 2, 3, 4, 5, 6].map(n => 'img/stampa-' + n + '.jpg'),
      opzioni: []
    }
  }
};

/* ---------- funzioni comuni (uguali per sito e server) ---------- */

// prodotti in vendita (esclusi quelli con nascosto: true)
CATALOGO.visibili = CATALOGO.ordine.filter(id => !CATALOGO.prodotti[id].nascosto);

// percentuale di sconto per N pezzi
CATALOGO.scontoPer = function (n) {
  let pct = 0;
  Object.keys(CATALOGO.sconti).map(Number).sort((a, b) => a - b)
    .forEach(k => { if (n >= k) pct = CATALOGO.sconti[k]; });
  return pct;
};

// controlla un articolo {p, colore, taglia, ...} e ne restituisce prezzo e descrizione.
// Restituisce null se qualcosa non torna (prodotto o opzione inesistente).
CATALOGO.valuta = function (art) {
  const prod = art && CATALOGO.prodotti[art.p];
  if (!prod || prod.nascosto) return null;   // prodotto nascosto = non ordinabile
  let prezzo = prod.prezzo;
  const parti = [];
  const scelte = {};
  for (const o of prod.opzioni) {
    const v = o.valori.find(x => x.id === String(art[o.id] == null ? o.predef : art[o.id]));
    if (!v) return null;
    scelte[o.id] = v.id;
    prezzo += v.piu || 0;
    parti.push(o.id === 'taglia' ? 'taglia ' + v.nome : v.nome);
  }
  return { p: art.p, scelte, prezzo, nome: prod.nome, breve: prod.breve, dettagli: parti.join(', ') };
};

// totale di un carrello: [{p, ...opzioni}, ...]
CATALOGO.totale = function (articoli) {
  const righe = articoli.map(CATALOGO.valuta);
  if (righe.some(r => !r)) return null;
  const pieno = righe.reduce((s, r) => s + r.prezzo, 0);
  const pct = CATALOGO.scontoPer(righe.length);
  const importo = Math.round(pieno * (100 - pct) / 100);
  // prezzo di confronto (barrato): somma dei prezzoPrima, se più alti del prezzo
  const confronto = righe.reduce((t, r) => { const pr = CATALOGO.prodotti[r.p]; return t + r.prezzo + (pr.prezzoPrima > pr.prezzo ? pr.prezzoPrima - pr.prezzo : 0); }, 0);
  return { righe, pieno, pct, importo, sconto: pieno - importo, confronto };
};

if (typeof module !== 'undefined' && module.exports) module.exports = CATALOGO;
else root.CATALOGO = CATALOGO;

})(typeof window !== 'undefined' ? window : this);
