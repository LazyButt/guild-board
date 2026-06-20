# ⚔ Guild Board

Un gestore di progetti a tema fantasy da tavolo. Task, squadre e membri di un
team di lavoro, travestiti da quest, party e avventurieri di una gilda — con
**Vael**, il Consigliere Arcano, a dare consigli.

App interamente statica: nessun server, nessuna installazione. Si apre in un browser.

## ✦ Funzioni

- **Quest Board** — crea e gestisci le quest (task), con stati Aperta / In corso / Completata
- **Party** — forma squadre, assegna capigruppo e membri alle quest
- **Membri** — registro degli avventurieri, con competenze e Sigilli (punti esperienza)
- **Hall of Fame / Archivio / Strategia** — sezioni della sala (in evoluzione)
- **Vael, il Consigliere Arcano** — chat e consigli sulle quest

## ✦ Vael: offline e online

Vael funziona in due modi:

- **Offline (predefinito)** — un motore a regole che risponde usando i dati della
  gilda. Funziona sempre, ovunque, senza configurare nulla.
- **Online (opzionale)** — collegando un'API esterna compatibile con il formato
  OpenAI (consigliato: [OpenRouter](https://openrouter.ai)), Vael diventa una vera IA.

Per collegarlo: clicca l'ingranaggio **⚙** in basso a destra, inserisci endpoint,
chiave API e modello, poi prova la connessione.

> ⚠ **Nota sulla chiave API**: viene salvata solo nel browser di questo dispositivo
> (`localStorage`), in chiaro. Non finisce mai nel codice né su GitHub. Usa una
> chiave con un limite di spesa impostato.

## ✦ Uso in locale

1. Scarica tutti i file nella stessa cartella
2. Apri `index.html` con un doppio click

## ✦ File del progetto

| File | Ruolo |
|------|-------|
| `index.html` | Struttura della pagina e icone |
| `style.css` | Grafica e layout (incluso mobile) |
| `script.js` | Logica dell'app (quest, party, membri) |
| `vael-engine.js` | Motore di Vael (offline + ponte API) |
| `guild_hall_background.png` | Sfondo della sala |

## ✦ Note

I dati della gilda (quest, party, membri) **non vengono salvati** tra una sessione
e l'altra: a ogni apertura si riparte dai dati di esempio. È una scelta voluta.
