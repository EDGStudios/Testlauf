# Umbra

Zehn Partyspiele fürs iPhone: **Werwolf** (eigener Bereich im Ordner `werwolf`), **Imposter**, **Pikala** (Trinkspiel, auch ohne Alkohol), **Tabu-Mix**, **Garlic Phone** (Stille Post mit Bildern), **Gedankenleser**, **Lügenbaron**, **Kauderwelsch** (Lautsalat vorlesen und erraten), **Wortspione** (geheime Wörter über Hinweise finden) und **Clueda** (Krimi im Schloss).

## Mehrere Handys

Im Hauptmenü „Handys verbinden“ antippen, einmal per QR-Code beitreten, dann laufen Werwolf, Tabu-Mix, Gedankenleser, Lügenbaron, Garlic Phone, Kauderwelsch, Wortspione und Clueda mit derselben Gruppe. Die Handys sind direkt miteinander verbunden (WebRTC über den kostenlosen PeerJS-Dienst). Klappt das im Netz nicht, laufen die Nachrichten verschlüsselt über einen öffentlichen MQTT-Vermittler. Ein eigener Server ist nicht nötig.

## Online stellen

1. Auf GitHub ein neues Repository anlegen, zum Beispiel `buehne-frei`, Sichtbarkeit **Public**.
2. **Add file > Upload files** und den **Inhalt** dieses Ordners hineinziehen (die `index.html` muss ganz oben liegen, die Ordner `a`, `f` und `i` mitnehmen). Dann **Commit changes**.
3. **Settings > Pages**: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)**, **Save**.
4. Nach ein bis zwei Minuten läuft die App unter `https://DEINNAME.github.io/buehne-frei/`.

## Aufs iPhone

Link in Safari öffnen, **Teilen > Zum Home-Bildschirm**. Nach dem ersten Öffnen läuft die App auch ohne Internet.

## Aktualisieren

Neue Fassung einfach über die alten Dateien hochladen. Beim nächsten Öffnen mit Internet holt sich die App den neuen Stand.

## Technik

Reines HTML, CSS und JavaScript, kein Build nötig. Namen und Spielstände bleiben nur auf dem jeweiligen Gerät.
Schriften: Cinzel (SIL Open Font License).

| Datei | Inhalt |
|---|---|
| `app.js` | Spiele, Übergänge, Ton |
| `data.js` | Begriffe, Fragen, Karten, Missionen (hier könnt ihr eigene ergänzen) |
| `icons.js` | Symbole, Karten und Spielbrett von Clueda |
| `scene.js` | Titelbild |
| `v/` | Fremdcode: PeerJS und qrcode-generator (beide MIT) |
| `sw.js` | Offline-Speicher |

Lokal testen: `python3 -m http.server` im Ordner starten und `http://localhost:8000` öffnen.
