# SportCam website

Pliki statyczne w katalogu `site/` zasilają [stronę SportCam](https://sportcam-2op.pages.dev/). Nie wymagają kompilacji.

GitHub Actions publikuje zmiany z gałęzi `main` do projektu Cloudflare Pages `sportcam`. W ustawieniach repozytorium dodaj sekrety Actions `CLOUDFLARE_ACCOUNT_ID` i `CLOUDFLARE_API_TOKEN`. Token powinien mieć uprawnienie **Account → Cloudflare Pages → Edit** ograniczone do konta projektu. Pierwsze wdrożenie można uruchomić ręcznie w zakładce Actions.

Bez obu sekretów zadanie wdrożenia jest pomijane.
