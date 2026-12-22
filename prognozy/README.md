# Dziennik prognoz — portfele modelowe „Mózgu do inwestycji”

Co miesiąc aplikacja zapisuje skład każdego portfela modelowego: spółki, wagi, ceny z dnia zapisu i krótkie uzasadnienie.
Każdy wpis ma skrót SHA-256 i skrót poprzedniego wpisu tej samej strategii (łańcuch). Dzięki temu składu nie da się
„poprawić” po fakcie — zmiana choćby jednej liczby psuje skrót, a historia zmian pliku jest widoczna w Git.

- `RRRR-MM.json` — wpisy z danego miesiąca (pole `d` = dzień zapisu, `pxd` = data cen, `picks` = [symbol, waga, cena, data ceny]).
- `sprawdz.js` — sprawdzenie podpisów: `node prognozy/sprawdz.js`.

W plikach są wyłącznie składy portfeli modelowych i parametry strategii (`set`: oczekiwany zwrot, stopa wolna od ryzyka,
horyzont, marże bezpieczeństwa). Nie ma tu żadnych danych osobistych, kwot ani transakcji użytkownika.

To nie jest rekomendacja inwestycyjna — to publiczny zapis, który pozwala uczciwie rozliczyć strategie po latach.
