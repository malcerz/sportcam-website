# SportCam — gotowa strona WWW (PL / EN)

Wersja: 1.0, 24 października 2026 r.

Responsywna, statyczna strona projektów SportCamHUD, SportCamComparator i SportCamEvaluator. Całość działa bez instalowania Node.js, npm, React, frameworków, baz danych ani usług zewnętrznych. Nie zawiera reklam, analityki, fontów z CDN ani trackerów. Można ją hostować na Cloudflare Pages, GitHub Pages czy zwykłym serwerze WWW.

## 1. Jak zobaczyć stronę na komputerze

Rozpakuj ZIP i otwórz plik `index.html` w Chrome lub Edge. Kliknij `PL / EN`, aby przełączać wersję językową. Strona `privacy.html` zawiera ogólne informacje o prywatności.

Podgląd najlepiej przetestować też z serwera lokalnego (Python):

```powershell
cd "C:\ścieżka\do\SportCam-Website"
py -m http.server 8000
```

Otwórz `http://localhost:8000`. Nie trzeba kompilować żadnych plików.

## 2. Publikacja na Cloudflare Pages — darmowy hosting

1. Załóż konto i przejdź do https://dash.cloudflare.com/ .
2. Otwórz **Workers & Pages** i utwórz nową aplikację Pages (opcja **Direct Upload / Drag and drop**; nazwy przycisków mogą się zmieniać).
3. Podaj nazwę projektu, np. `sportcam-video` — ostateczna dostępna nazwa zależy od Cloudflare.
4. Przeciągnij **ZIP z witryną** albo rozpakowany folder, w którym `index.html` znajduje się bezpośrednio na najwyższym poziomie.
5. Wybierz **Deploy / Deploy site**. Otrzymasz adres w domenie `*.pages.dev`.
6. Jeżeli masz własną domenę, w projekcie znajdź **Custom domains** → **Set up a domain** i wykonaj instrukcje dotyczące DNS. Sama domena zwykle wymaga osobnego zakupu, natomiast hosting Pages może pozostać darmowy.

**Uwaga:** Cloudflare zaznacza, że projektu utworzonego jako Direct Upload nie można później przełączyć na Git integration. Jeśli chcesz automatycznie publikować każdą zmianę z GitHuba, utwórz projekt od razu przez Git integration. Dokumentacja: https://developers.cloudflare.com/pages/get-started/direct-upload/ .

## 3. Co i gdzie można zmienić

| Cel | Plik |
|---|---|
| Opisy, tłumaczenia PL i EN | `script.js` — obiekt `translations` |
| Układ strony, przyciski, linki do repozytoriów i Facebooka | `index.html` |
| Kolory, typografia, wygląd na urządzeniach mobilnych | `styles.css` |
| Grafika główna i ilustracje produktów | katalog `assets/` |
| Treść strony prywatności | `privacy.html` i tłumaczenia w `script.js` |
| Ikona przeglądarki | `assets/favicon.svg` |
| Nagłówki bezpieczeństwa Cloudflare | `_headers` |

Repozytoria powiązane z kartami:
- SportCamComparator: https://github.com/malcerz/SportCamComparator
- SportCamEvaluator: https://github.com/malcerz/SportCamEvaluator
- Projekt GitHub autora: https://github.com/malcerz
- Facebook: https://www.facebook.com/profile.php?id=61595353379768

W sekcji SportCamHUD podlinkowano wydanie Windows 11 (64-bit) oraz stronę najnowszego wydania na GitHubie.

## 4. Przed szerszą promocją

- Zamień lub uzupełnij koncepcyjne grafiki o rzeczywiste zrzuty ekranów aplikacji. Obecne materiały graficzne zostały przygotowane z dwóch obrazów przekazanych przez właściciela projektu i pełnią funkcję promocyjną.
- Gdy będziesz znać docelowy adres strony, ustaw absolutny adres obrazka `og:image` w `index.html` (np. `https://twojadomena.pl/assets/share.jpg`). W ten sposób serwisy społecznościowe będą mogły prawidłowo pobrać miniaturę.
- Zweryfikuj opisy, linki do wydań i wymagania sprzętowe po kolejnych aktualizacjach programów.
- Sprawdź stronę prywatności i dopasuj ją do faktycznego dostawcy hostingu oraz ewentualnych nowych usług (np. analityki, formularzy). Aktualna strona nie wysyła danych do własnego backendu.

## 5. Zawartość paczki

```text
index.html                strona główna
privacy.html              strona prywatności
styles.css                style i responsywność
script.js                 tłumaczenia i zachowanie menu
site.webmanifest          metadane strony
robots.txt                dyrektywy dla robotów
_headers                  bezpieczne nagłówki hostingu Pages
README_PL.md              niniejsza instrukcja
assets/
  favicon.svg
  sportcam-emblem.webp
  sportcam-emblem-small.webp
  sportcam-ecosystem.webp
  hud-showcase.webp
  comparator-showcase.webp
  evaluator-showcase.webp
  share.jpg
```

Strona nie potrzebuje żadnego procesu budowania i nie wymaga wprowadzania kluczy API.
