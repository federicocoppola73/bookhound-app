# BookHound — App

Quiz a indizi su **autori**, **libri** e **personaggi** della letteratura. Partita dal motore di TerraHound (stesse schermate: login, profilo, sfide del giorno, missioni, duelli, tornei, classifiche).

Dati: repository `bookhound-data` (Wikidata, CC0). L'app ne tiene una copia inclusa (`assets/data/`) e si aggiorna da sola da `https://raw.githubusercontent.com/federicocoppola73/bookhound-data/main/generated/`.

## Come funzionano i quiz
- `src/utils/bookFormat.ts`: indizi (dal più difficile al più facile), risposte sbagliate, giri di 10 domande.
- `src/services/bookData.ts`: scarica e prepara i dati (autori, libri, personaggi, nomi in 5 lingue).
- `src/screens/BookQuizScreen.tsx`: la schermata del quiz.
- Livelli (facile/medio/difficile) già nei dati, dalle pagine Wikipedia di ogni voce.

## Prima di provarla
1. Creare il progetto Firebase di BookHound (Authentication con email, Google e Apple; Firestore; Functions) e compilare `.env` (vedi `.env.example`).
2. Aggiungere `google-services.json` del nuovo progetto e sostituire `iosUrlScheme` in `app.json` (`DA-SOSTITUIRE`).
3. Pubblicare `firestore.rules` e le funzioni in `functions/` sul nuovo progetto; aggiornare `tools/prova-regole.js` (`PROJECT`).
4. Progetto EAS (`eas init`).

## Ancora da rifare (contenuti di TerraHound)
- Figurine e album (`src/data/collections.ts`, `assets/cards/`), "Oggi nel mondo" (`src/data/todayInWorld.ts`) e fatti del giorno (`src/data/dailyFacts.ts`): sono ancora di geografia.
- Grafica: icona, splash, immagini delle modalità (`assets/brand/`, `assets/ui/`) e colori (`src/theme/`).
- Gioco degli incipit (rimandato): i dati sono già in `libri.json` (campo `inc`).

## Dati inclusi
```
python tools/dati/incorpora_dati.py ../bookhound-data/generated
```
Da rifare prima di ogni build di rilascio.
