# Plenum: das Spiel

**[Jetzt spielen](https://kolkrabeofdoom.github.io/Plenum/)**, direkt im Browser, auch auf dem Handy.

Ein satirisches Wischkartenspiel über die letzte Nacht in einem besetzten Haus. Um 19 Uhr beginnt das Plenum, um 6 Uhr kommt die Räumung. Dazwischen liegen Thorstens kurze Verständnisfrage, ein Schimmel mit Stimmrecht und der Putzplan, der seit 1997 hier hängt.

Poststrukturalismus, Postanarchismus und Kekse. Für das Handy gemacht, läuft auch am Rechner.

![Startbild, Dieter und der Putzplan](bilder/plenum.png)

> **Zu den Grafiken:** Das sind erst mal Platzhalter. Plenum ist ein Urlaubsprojekt, und der Kolkrabe sitzt gerade in einem Häuschen am Meer. Richtige Bilder sind vertagt. Kommen wieder.

## Spielen

Am einfachsten [online](https://kolkrabeofdoom.github.io/Plenum/). Oder `index.html` herunterladen und im Browser öffnen: Das ganze Spiel steckt in dieser einen Datei. Es lädt nichts nach und braucht weder Installation noch Netz.

- **Links oder rechts wischen:** antworten. Knöpfe und Pfeiltasten gehen auch.
- **Nach oben wischen:** vertagen. Kostet Schlaf, und zwar jedes Mal mehr.
- **Konsens, Kekse, Schlaf und Revolution** dürfen nie leer und nie voll sein.
- **Macht** darf leer sein, aber nie voll. Sonst bist du der Staat.

Die ausführlichen Regeln stehen im Spiel. Spielstand und gefundene Enden liegen nur im eigenen Browser.

## Was drinsteckt

- 157 Karten und 17 Enden, fünf davon sind sogar schön
- vier Härtegrade: Lesekreis, Plenum, Kronstadt und Dieters Liste
- ein Haus, das sich an die letzte Nacht erinnert
- ein Protokoll zum Kopieren, je nach Schriftführer im Polizeideutsch

## Tests

Die Tests lesen die Spiellogik direkt aus `index.html`. Nötig ist nur Node.js, keine weiteren Pakete.

```sh
npm test          # Kartendaten prüfen, dann 6000 Zufallspartien mit Prüfregeln
npm run enden     # Wie gut ist jedes Ende erreichbar, wenn man darauf spielt?
npm run balance   # Gewinnquoten je Härtegrad und Spielweise
```

## Schriften

Eingebettet sind [Londrina Solid](https://github.com/marcelommp/Londrina-Typeface) und Atkinson Hyperlegible, beide unter der SIL Open Font License 1.1. Die Lizenztexte liegen in [`lizenzen/`](lizenzen).

## Lizenz

Das Spiel steht unter der [GNU Affero General Public License, Version 3](LICENSE). Du darfst es nutzen, verändern und weitergeben, auch als Angebot im Netz. Wer eine veränderte Fassung weitergibt oder online anbietet, muss deren Quelltext unter derselben Lizenz offenlegen. Eigentum bleibt also möglich, es muss nur alle reinlassen.

Die Schriften behalten ihre eigene Lizenz, siehe oben.

## Figuren

Alle Figuren sind erfunden. Falls dir jemand bekannt vorkommt, warst du vermutlich selbst mal in einem Plenum.
