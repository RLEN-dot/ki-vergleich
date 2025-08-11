# KI-Modelle vergleichen – GitHub Pages

Eine React-Single-Page-App (Vite + Tailwind), bereit für GitHub Pages. Beinhaltet Cookie-Consent + AdSense (nur nach Opt-in).

## Schnellstart lokal
```bash
npm install
npm run dev
```

## AdSense einrichten
1. Ersetze in `src/App.jsx`:
   - `AD_CLIENT = 'ca-pub-XXXXXXXXXXXX'` mit deinem AdSense Client.
   - `SLOTS.HOME_TOP` und `SLOTS.GRID_MID` mit deinen Slot-IDs.
2. Optional: `public/ads.txt` mit deiner Publisher-ID pflegen.

## Deploy auf GitHub Pages
1. Neues Public-Repo auf GitHub anlegen (z.B. `ki-vergleich`).
2. **WICHTIG:** In `vite.config.js` die `base`-Option setzen:
   - Nutzer- bzw. Organisationsseite (`DEINNAME.github.io`): `base: '/'`
   - Projektseite (`DEINNAME.github.io/ki-vergleich`): `base: '/ki-vergleich/'`
3. Commit & Push auf `main`.
4. GitHub → Settings → Pages → Source: **GitHub Actions**.
5. GitHub Actions Workflow (`.github/workflows/deploy.yml`) baut & veröffentlicht automatisch.

## Impressum & Datenschutz
- Lege eine Seite/Link an (z.B. `impressum.html`, `datenschutz.html`) und verlinke sie im Footer.
- Der Consent speichert die Auswahl in `localStorage`. Ads werden nur bei Zustimmung geladen.

## Development-Notizen
- UI-Primitives sind minimal implementiert (keine externen UI-Bibliotheken). Anpassbar in `src/components/ui/primitives.jsx`.
- Für bessere SEO/Analytics kannst du später Meta-Tags, Sitemap und Analytics ergänzen.
