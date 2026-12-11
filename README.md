# FEARPONG v4
`index.html` und `questions.txt` ins selbe veröffentlichte Verzeichnis legen. Alte `style.css` und `app.js` können gelöscht werden; sie werden nicht mehr verwendet. Vorhandene CNAME-Datei für eine eigene Domain behalten. `.nojekyll` optional ins Repository übernehmen.

Die Website lädt ausschließlich `questions.txt` über HTTP(S), eine Frage je Zeile, UTF-8. Keine lokalen Importe. Enthalten sind die 50 zuletzt bereitgestellten Fragen. Für eine lokale Vorschau im Ordner `python -m http.server 8000` starten und `http://localhost:8000/` öffnen, nicht die HTML-Datei per Doppelklick.

Der Mond/Sonne-Schalter wechselt zwischen hell und dunkel. Ohne manuelle Wahl gilt der Systemmodus. Die Auswahl wird lokal gespeichert. Nach Veröffentlichung ggf. den Browser mit Strg+F5 neu laden.
