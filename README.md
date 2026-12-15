# Prenotazione laboratori

Registro delle prenotazioni dei laboratori, tenuto da **una sola persona** (per esempio l'assistente
tecnico) sul proprio dispositivo. Niente account, niente condivisione: i dati restano nel browser.
Si installa come app (PWA) e funziona anche offline.

**Versione:** 3.2 · **© 2026 Papa Gianpaolo** · Tutti i diritti riservati

## Cosa fa

- **Legge i registri mensili Excel** dei laboratori ("REGISTRO PRENOTAZIONI - LABORATORIO …"): ricava
  laboratori, ore di lezione con orari, anno scolastico e **lezioni fisse** dalle celle "OCCUPATO",
  ripulendo i nomi (maiuscole, "?", punti nelle classi, nomi troncati quando il nome completo è noto).
  Il responsabile viene preso dal nome del file (es. `Prenotazione_Laboratori_Rossi.xlsx` → Rossi).
- **Lezioni fisse** in grigio, non prenotabili; si possono liberare per un solo giorno, modificare o eliminare.
- **Nomi dei docenti**: pannello per correggere un nome ovunque, con correzione automatica.
- **Registro mensile da stampare**, nello stesso formato dei registri cartacei (Prof., Classe, Firma).
- **Laboratori da file**: Excel (.xlsx, .xls, .ods), CSV, testo (.txt) o PDF con testo selezionabile.
  Riconosce le colonne *Laboratorio/Nome*, *Sede*, *Posti*, *Attrezzature*; le righe con un orario come
  `08:00-09:00` diventano fasce orarie. Anteprima modificabile prima di salvare.
- **Ore numerate** (1ª, 2ª …) con le fasce orarie reali.
- **Griglia**: tutti i laboratori in un giorno, oppure un laboratorio per tutta la settimana.
  Cella libera → nuova prenotazione (docente, classe, attività); cella occupata → modifica o elimina.
- **Ripetizione settimanale**: una prenotazione si ripete ogni settimana fino a una data; le date già
  occupate vengono saltate e segnalate.
- **Agenda**: elenco per giorno con ricerca per docente, classe o attività, filtro per laboratorio e periodo.
  **Esporta in Excel** e **Stampa**.
- **Backup**: scarica un file `.json` e ripristinalo su un altro dispositivo o browser.
- **Annulla** dopo ogni eliminazione o prenotazione.

## Installare

Apri `https://gipa73.github.io/Prenotazione-Laboratori/` (GitHub Pages attivo su `main`, cartella `/`).

- **Android/Chrome:** menu ⋮ → *Installa app*.
- **iPhone/Safari:** Condividi → *Aggiungi alla schermata Home*.
- **Computer:** icona di installazione nella barra degli indirizzi.

## I dati

Stanno solo nel browser del dispositivo (localStorage). Se cancelli i dati del browser li perdi:
**scarica un backup ogni tanto** (scheda *Laboratori e dati*). L'app mostra la data dell'ultimo backup.

## Aggiornamenti

Per una nuova versione cambia `APP_VERSION` in `index.html`, `VERSION` e `NOTES` in `sw.js` e
`version` in `manifest.json` (es. `3.3`). Chi ha già l'app riceve l'avviso **Nuova versione disponibile**
alla prima apertura (o entro 30 minuti se è aperta) e aggiorna con un tocco.

## Novità

- **3.2** — Avviso automatico quando è disponibile una nuova versione, con il pulsante *Aggiorna ora*.
- **3.1** — Lettura dei registri Excel, lezioni fisse, responsabile per laboratorio, ore numerate, correzione nomi docenti, stampa del registro mensile.
- **3.0** — App per un solo operatore, senza condivisione: griglia giorno/settimana, modifica,
  ripetizione settimanale, agenda con ricerca, esportazione Excel, stampa, backup e ripristino.
- **2.0** — Versioni con prenotazioni condivise online (dismesse).
- **1.0** — Prima versione.

## Struttura

```
index.html      app completa
manifest.json   manifest PWA
sw.js           service worker (offline)
icons/          icone dell'app
lib/            SheetJS 0.18.5 (Excel) e pdf.js 3.11.174 (PDF)
```

## Ti è utile?

Offrimi un caffè ☕ [2 €](https://paypal.me/gipa73/2EUR) o una pizza 🍕 [8 €](https://paypal.me/gipa73/8EUR) ·
[PayPal](https://paypal.me/gipa73) · [Revolut](https://revolut.me/gianpaolo_p73)
