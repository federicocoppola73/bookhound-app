# LitMyst — App

Quiz a indizi su **autori**, **libri** e **personaggi** della letteratura. Schermate: login, profilo, sfide del giorno, missioni, duelli, tornei, classifiche, figurine.

Dati: repository `bookhound-data` (Wikidata, CC0). L'app ne tiene una copia inclusa (`assets/data/`) e si aggiorna da sola da `https://raw.githubusercontent.com/federicocoppola73/bookhound-data/main/generated/`.

## Come funzionano i quiz
- `src/utils/bookFormat.ts`: indizi (dal più difficile al più facile), risposte sbagliate, giri di 10 domande.
- `src/services/bookData.ts`: scarica e prepara i dati (autori, libri, personaggi, nomi in 5 lingue).
- `src/screens/BookQuizScreen.tsx`: la schermata del quiz.
- Livelli (facile/medio/difficile) già nei dati, dalle pagine Wikipedia di ogni voce.

## Prima di provarla
1. Creare il progetto Firebase di LitMyst (Authentication con email, Google e Apple; Firestore; Functions) e compilare `.env` (vedi `.env.example`).
2. Aggiungere `google-services.json` del nuovo progetto e sostituire `iosUrlScheme` in `app.json` (`DA-SOSTITUIRE`).
3. Pubblicare `firestore.rules` e le funzioni in `functions/` sul nuovo progetto; aggiornare `tools/prova-regole.js` (`PROJECT`).
4. Progetto EAS (`eas init`).

## Ancora da fare
- Testi residui di calcio in `src/i18n/kkCopy.ts`.
- Gioco degli incipit (rimandato): i dati sono già in `libri.json` (campo `inc`).
- Quarta raccolta "Oggetti dello scrittore" (serve un nuovo album nelle regole Firestore).

## Segnalazioni
L'app invia le segnalazioni all'indirizzo `EXPO_PUBLIC_REPORTS_URL` con la chiave `EXPO_PUBLIC_REPORTS_SHARED_KEY` (vedi `.env.example`); ogni segnalazione porta `app: "LitMyst"`.

## Dati inclusi
```
python tools/dati/incorpora_dati.py ../bookhound-data/generated
```
Da rifare prima di ogni build di rilascio.
