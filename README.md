# FEARPONG – Version 3

Alle Dateien aus dem ZIP ins Hauptverzeichnis des GitHub-Pages-Repositories kopieren. In Settings → Pages gegebenenfalls main / (root) aktivieren.

## Fragenkatalog

Ausschließlich `questions.txt` im Repository wird geladen (UTF-8, eine Frage pro Zeile). Nach Veröffentlichung und Neuladen gilt der neue Katalog. Doppelte Texte und leere Zeilen werden entfernt. Der mitgelieferte Katalog wurde nicht geändert. Es gibt keine Dateiauswahl, keinen Drag-and-drop-Import und keine lokal gespeicherten Kataloge. Bei fehlender oder ungültiger Datei wird eine Fehlermeldung im Bierdeckel angezeigt und Skip bleibt deaktiviert.

Die Spieloberfläche besteht nur aus dem Bierdeckel und Skip. Antippen, Skip oder Leertaste ziehen eine zufällige Frage. Jede Frage erscheint einmal pro Runde. Danach beginnt automatisch eine neue Runde. Die Nummer ist die Position im Katalog.

Lokal: `python -m http.server 8000` im Ordner starten und http://localhost:8000 öffnen. Direktes Öffnen der HTML-Datei kann das Laden des Katalogs durch den Browser verhindern.
