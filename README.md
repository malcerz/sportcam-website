# SportCam website

Pliki statyczne w `site/` zasilają [stronę SportCam](https://sportcam-2op.pages.dev/). Nie wymagają kompilacji.

GitHub Actions publikuje zmiany w `site/` z gałęzi `main` do projektu Cloudflare Pages `sportcam`. Dodaj `CLOUDFLARE_ACCOUNT_ID` i `CLOUDFLARE_API_TOKEN` w ustawieniach sekretów Actions. Token wymaga uprawnienia **Account → Cloudflare Pages → Edit** dla konta projektu. Pierwsze wdrożenie można uruchomić ręcznie w zakładce Actions.
