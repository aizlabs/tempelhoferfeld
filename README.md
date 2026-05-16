# zuhause-am-tempelhoferfeld.de

Eine einfache statische Landingpage mit reinem HTML, CSS und JavaScript für Netlify.

## Dateien

- `index.html` - Startseite
- `success.html` - Dankeseite nach erfolgreicher Anmeldung
- `styles.css` - Gestaltung
- `script.js` - Hintergrundwechsel und Dialogsteuerung
- `images/` - die verwendeten lokalen Bilder

## Einrichtung

1. Passe den Text in `index.html` bei Bedarf an.
2. Ersetze die vorhandenen Bilder in `/images`, wenn du andere Fotos verwenden möchtest:
   - `photo-1.jpg`
   - `photo-2.jpg`
   - `photo-3.jpg`
3. Aktualisiere die Bildbeschreibungen in `index.html`, falls du die Fotos austauschst.
4. Push das Repository zu GitHub.
5. Erstelle in Netlify eine neue Site aus dem GitHub-Repository.
6. Verwende keinen Build Command.
7. Nutze je nach Netlify-Oberfläche das Repository-Root oder das veröffentlichte Verzeichnis als Deploy-Verzeichnis.
8. Öffne nach dem Deploy `Netlify dashboard -> Forms` und prüfe, ob das Formular `subscribe` erscheint.
9. Teste das Formular auf der veröffentlichten Netlify-URL, nicht nur lokal.
10. Richte bei Bedarf Formularbenachrichtigungen in Netlify ein.

## Netlify Forms

Das Newsletter-Formular bleibt als statisches HTML in der Seite, damit Netlify es beim Deploy erkennen kann. Es sendet an `/success.html` und benoetigt kein Backend.

## Fehlerbehebung

Falls das Formular nicht in Netlify Forms erscheint:

- Prüfe, ob das veröffentlichte HTML Folgendes enthält:
  - `name="subscribe"`
  - `method="POST"`
  - `data-netlify="true"`
  - ein verstecktes `form-name`-Feld mit `value="subscribe"`
- Prüfe, ob die Formularerkennung in Netlify aktiviert ist.
- Deploye erneut, nachdem du das Formular-Markup geändert hast.
- Teste auf der veröffentlichten Site, nicht nur lokal.
- Falls du später JavaScript-Submission nutzt, behalte trotzdem eine statische HTML-Version des Formulars, damit Netlify es erkennen kann.
