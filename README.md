# Meine Sportbücher

Private Bibliothek für Sportbücher: ISBN eintippen oder scannen, Bücher als „Hab ich“ markieren, nach Liga und Verein sortieren.

- `index.html`: die ganze Seite. Bücher werden nur im Browser des jeweiligen Geräts gespeichert, nicht hier.
- `sw.js`: hält die Seite für die Nutzung ohne Internet bereit. Nach Änderungen an Symbolen oder Scanner die Nummer in `sportbuecher-1` erhöhen.
- `scanner.js`, `scanner.wasm`: Strichcode-Leser [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9, siehe `scanner-lizenz.txt`.

Buchdaten: Deutsche Nationalbibliothek, Google Books, Open Library. Hintergrundfoto: Sönke Biehl, CC BY-SA 2.0 (zugeschnitten und abgedunkelt). Vereins- und Liga-Logos gehören ihren Inhabern.
