# Klinika. · Basisausbildung & Allgemeinmedizin (Österreich)

Kinnu-inspirierte, mobile-first Spaced-Repetition-App (FSRS-4.5) als offline-fähige PWA ohne Cloud-Zwang.

## Schnellstart am PC
```powershell
cd Klinika
python -m http.server 8765
```
Danach im Browser `http://localhost:8765` öffnen (ideal in der mobilen Ansicht oder direkt am Handy).

## Am Handy nutzen & als Offline-App installieren
1. **Im Heim-WLAN:** Am PC `python -m http.server 8765 --bind 0.0.0.0` starten und am Handy `http://<PC-IP>:8765` öffnen.
2. **Dauerhaft unterwegs (empfohlen):** Den Ordner `Klinika/` (ohne Build-Schritt!) einfach auf **GitHub Pages** oder **Netlify Drop** legen, am Handy öffnen und im Browser **"Zum Startbildschirm hinzufügen"** wählen. Danach läuft die App inklusive aller Befundbilder komplett offline.

## Inhalte & Funktionen direkt am Handy ergänzen
- **Im Quiz:** Unten rechts auf **Bearbeiten** tippen, um jede Karte, Dosierung oder Erklärung live anzupassen.
- **Über `+` (Studio & Klinik-Tools):**
  - **🩺 Rechner:** Eingebaute österreichische Scores & Formeln (CURB-65, Wells LAE, McIsaac, CHA₂DS₂-VA, korr. Ca²⁺, Anionenlücke/Winter, korr. Na⁺) sowie Formular zum Anlegen neuer eigener Scores.
  - **➕ Karte:** Neue Lückentext-, MCQ-, Binary-Swipe- oder Zahlen-Slider-Karten inklusive komprimiertem Foto aus der Handy-Galerie/Kamera anlegen.
  - **🗺 Modul:** Neue Kacheln oder komplette Module anlegen (werden automatisch auf der Hex-Karte platziert).
  - **📦 Packs:** JSON-Content-Packs (z. B. aus Phase 2) per Einfügen oder Datei zusammenführen, ohne bestehenden FSRS-Lernstand zu verlieren, plus Voll-Backup Export/Import.
