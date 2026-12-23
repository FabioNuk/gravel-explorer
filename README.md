# Gravel Explorer
Web app statica, mobile-first, in italiano. 42 giri Komoot, di cui 15 da Torino città; catalogo aggiornato al 21 dicembre 2026.
## Pubblicazione su GitHub Pages
Caricare i file in un nuovo repository, ramo main. Settings > Pages > Deploy from a branch > main / (root) > Save. Attendere il deploy.
## Utilizzo
Il service worker rende consultabile il catalogo offline dopo il primo caricamento. Link Komoot e trasferimenti richiedono connettività o mappe scaricate.
Le aggiunte e i completamenti usano localStorage e rimangono nel browser del singolo dispositivo. Non c'è sincronizzazione automatica con Google Sheets. I tempi comprendono la pedalata Komoot più il margine scelto, ma non il treno.

La vista Calendario permette di programmare e spostare i giri, assegnare date ai completamenti e consultare il riepilogo mensile. Le date sono salvate localmente.

Il calendario evidenzia le festività nazionali italiane del 2027 e le festività patronali di Torino (24 giugno) e Milano (7 dicembre).
