# FEARPONG – digitale Bierdeckel

Statische Website ohne Backend, Framework oder externe Dienste.

## GitHub Pages

1. Repository erstellen (z. B. `fearpong`).
2. Alle Dateien aus dem ZIP ins Hauptverzeichnis hochladen.
3. Unter Settings → Pages → Build and deployment → Deploy from a branch `main` und `/ (root)` auswählen und speichern.
4. Die dort angezeigte Website öffnen, normalerweise `https://DEINNAME.github.io/fearpong/`.

## Fragenkatalog

Für alle Besucher: `questions.txt` im Repository ersetzen. UTF-8, eine Frage pro Zeile. Leere Zeilen werden ignoriert. Nach Veröffentlichung und Neuladen gilt der neue Katalog, sofern kein lokaler Katalog gespeichert ist.

Nur für das eigene Gerät: In der Website Katalog → Datei auswählen. TXT oder JSON werden unterstützt. Die Datei wird im Browser gelesen und lokal gespeichert, sofern möglich. Kein Upload an einen Server, keine Synchronisierung. Unter Katalog → Website-Katalog laden wieder zur öffentlichen Datei wechseln.

JSON-Beispiel: `["Was ist dein Lieblingssong?", "Imitiere eine Person aus der Runde."]` oder `{ "questions": ["Frage 1", "Frage 2"] }`.

Doppelte Texte werden entfernt. Maximal 5.000 Fragen, 600 Zeichen pro Frage, 1 MB pro lokaler Datei. Beim Start wird sofort eine zufällige Frage angezeigt. Tippen auf den Bierdeckel, Button oder Leertaste zieht die nächste. Ohne Wiederholung (Standard) erscheint jede Frage genau einmal je Runde. Der Katalog wird gespeichert; die Runde beginnt nach Neuladen neu. Die Nummer ist die Position im Katalog, nicht die Zugreihenfolge. Alle Aufgaben sind freiwillig.

## Lokal testen

Im Ordner `python -m http.server 8000` starten und `http://localhost:8000` öffnen. Bei direktem Öffnen der index.html blockieren Browser oft das automatische Laden der TXT-Datei; diese dann manuell über Katalog auswählen.

Mitgeliefert ist ein kurzer, teilweise angepasster Beispielkatalog, nicht die vollständige PDF-Liste.
