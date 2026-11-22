# Doni di Natale — negozio su Vercel

Stesso motore di PijamaMania (catalogo unico, carrello con sconto pacco regalo,
checkout Stripe sul tuo sito, email di conferma dalla Gmail, ordini al fornitore),
con un design tutto natalizio: verde abete, rosso bacca, oro e carta crema.

## Prodotti e prezzi (novembre 2026)

| Prodotto | Pagina | Prezzo |
|---|---|---|
| Copridivano trapuntato Babbo e Mamma Natale | `copridivano-natalizio.html` | Poltrona 34,90 · 2 posti 39,90 · 3 posti 44,90 · 4 posti 49,90 € |
| Proiettore di ologrammi da giardino | `proiettore-ologrammi-natale.html` | 29,90 € |
| Diffusore falò (pan di zenzero / Babbo Natale) | `diffusore-falo-natale.html` | 39,90 € |
| Stampante fotografica per smartphone | `stampante-foto-smartphone.html` | 59,90 € |

Sconto pacco regalo su tutto il carrello: 2 pezzi -10%, 3 o più -15%. Spedizione gratuita.

## Come è fatto

| File | Cosa fa |
|---|---|
| `catalogo.js` | **unica fonte di verità**: prodotti, prezzi, misure/modelli, sconti. Lo usano sia il sito sia il server |
| `strumenti/genera-pagine.js` | testi delle pagine + genera `index.html`, le pagine prodotto e `vercel.json` |
| `stile.css`, `font.css`, `fonts/` | grafica e caratteri (Fraunces, DM Sans, Great Vibes — ospitati sul sito, niente Google Fonts) |
| `carrello.js`, `pagina-prodotto.js`, `checkout.html`, `grazie.html` | carrello, pagina prodotto, pagamento, conferma |
| `api/` + `lib/ordini.js` | Stripe, email di conferma, webhook, CSV ordini per il fornitore |

**Per cambiare prezzi o misure:** modifica `catalogo.js`, poi `node strumenti/genera-pagine.js`, poi push.
**Per cambiare i testi:** modifica `strumenti/genera-pagine.js` e rilancialo. Non toccare a mano le pagine generate.

Le foto in `img/` sono fotogrammi delle clip Higgsfield dei reel + le reference prodotto
(stesse immagini che girano sulla pagina Instagram).

## ⚠️ Dati da confermare col fornitore (poi aggiungili nelle FAQ)

- Copridivano: misure in cm di ogni taglia, materiale, lavaggio
- Proiettore: alimentazione (batteria / solare / presa), quali figure proietta, resistenza alla pioggia
- Diffusore falò: alimentazione (USB?), capienza serbatoio, timer
- Stampante: compatibilità iPhone/Android, formato foto, carta/cartuccia inclusa, ricariche

Finché non li hai, il sito non dichiara nessuna di queste caratteristiche.

## Pubblicazione su Vercel

1. Crea il repo GitHub **`yassineben2004-droid/donidinatale`** e caricaci tutti i file (nella root).
2. Su vercel.com → Add New → Project → importa il repo (nessuna impostazione di build).
3. Settings → Environment Variables (le stesse di PijamaMania):

```
STRIPE_SECRET_KEY      = sk_live_...   (stesso account Stripe di PijamaMania)
GMAIL_USER             = la Gmail che manda le email (anche quella di PijamaMania)
EMAIL_MITTENTE         = facoltativo: alias mostrato ai clienti (es. info@donidinatale.it), da aggiungere in Gmail come "Invia messaggi come"
GMAIL_APP_PASSWORD     = password per le app della Gmail
STRIPE_WEBHOOK_SECRET  = whsec_...     (vedi punto 4)
FORNITORE_EMAIL        = email del fornitore (facoltativo: se c'è, gli ordini partono da soli)
ORDINI_CHIAVE          = una parola lunga a piacere (per scaricare il CSV ordini)
CODICE_TEST            = un codice a piacere (per l'ordine di prova)
```

4. Stripe → Sviluppatori → Webhook → aggiungi endpoint
   `https://donidinatale.vercel.app/api/stripe-webhook`, evento `payment_intent.succeeded`.
   Ogni negozio ha il suo webhook: questo considera solo i pagamenti con descrizione "Doni di Natale…",
   quindi non tocca gli ordini di PijamaMania (e viceversa).
5. La chiave pubblica `pk_live_` in `checkout.html` e `grazie.html` è già quella dell'account di PijamaMania.
   Se usi un altro account Stripe, cambiala in entrambi i file.
6. Dominio: quando colleghi un dominio (es. donidinatale.it), cambia `SITO` in
   `strumenti/genera-pagine.js` e in `lib/ordini.js`, rilancia il generatore e fai push.

Ordini in CSV: `https://donidinatale.vercel.app/api/ordini-csv?chiave=ORDINI_CHIAVE&giorni=30`
Numero ordine: inizia con **DN-**. Sull'estratto conto il cliente vede `<prefisso account>* DONIDINATALE`.
