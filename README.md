# 和道 · Wadō

Japanisch von null lernen – mit Chinesisch als Startkapital und Anime als Eselsbrücke.
Schwesterprojekt zu [汉路 HànLù](../hanlu); gleiche Wiederholungslogik, andere Sprache.

## Starten

Auf diesem Rechner gibt es kein systemweites Node – die portable Installation liegt unter `~/.local/node`:

```bash
export PATH="$HOME/.local/node/bin:$PATH" && cd "$HOME/Desktop/iba Uni/wado" && npm run dev
```

Produktionsbau nach `dist/` (rein statisch, läuft auf GitHub Pages, Netlify und direkt vom Dateisystem):

```bash
export PATH="$HOME/.local/node/bin:$PATH" && cd "$HOME/Desktop/iba Uni/wado" && npm run build
```

## Was drin ist

**仮名道場 Kana-Dōjō** – Hiragana und Katakana, je 46 Grundzeichen mit deutscher Eselsbrücke,
Strichzahl und Nachfahr-Fläche. Dazu Dakuten- und Yōon-Tabellen, ein Quiz in beide Richtungen
und ein eigenes Training für die Verwechsler (シ/ツ, ソ/ン, ぬ/め, れ/ね/わ).

**漢字ブリッジ Kanji-Brücke** – der Teil, den es nur für Chinesisch-Sprecher gibt:

- sechs Lautregeln, um die On-Lesung aus dem Pinyin abzuleiten (`shān → san`, `guó → koku`, `jīn → kin`)
- ein Quiz, das genau diesen Transfer trainiert
- 49 Kern-Kanji mit On-, Kun-Lesung und Beispielwörtern
- 26 falsche Freunde als Duell: 手紙 ist kein Klopapier, 娘 nicht die Mutter, 愛人 nicht die Ehefrau

**雑談 Small Talk** – 58 Phrasen, jede in zwei Spuren geführt: oben die höfliche Form zum
Selbersagen, unten die Casual-Form aus dem Anime. Anime-Japanisch ist überwiegend lockere,
oft betont männliche Rollensprache – ungefiltert nachgesprochen klingt es im Alltag falsch.
Mit Karten (Wiederholungsplan) und Schnell-Drill.

**文化 Kultur** – 22 Häppchen zu Namenssuffixen, 建前/本音, 我慢, Senpai/Kōhai, Onsen-Regeln,
Sommerfesten und dem Grund, warum in Anime immer August ist. Täglich eines auf der Startseite.

## Aufbau

React 18 + Vite 6 + Tailwind 3, kein Backend. Der Lernstand liegt in `localStorage`
unter `wado-lernstand-v1` und lässt sich in den Einstellungen als JSON sichern und laden.

```
src/
  data/       Inhalte – hier wird erweitert
    kana.js       Hiragana, Katakana, Dakuten, Yōon, Verwechsler
    kanji.js      Lautregeln, Kern-Kanji, falsche Freunde
    smalltalk.js  Phrasen mit Casual- und Anime-Spur
    kultur.js     Kultur-Häppchen
  lib/
    srs.js        Wiederholungsplan (SM-2-artig, aus HànLù übernommen)
    sprache.js    Sprachausgabe über die Web-Speech-API (ja-JP)
    utils.js      Mischen, Ablenker, Tagesindex
  screens/    ein Screen je Bereich
  components/ UI-Bausteine, Nachfahr-Fläche
  store.jsx   Lernstand, Streak, Einstellungen
```

Neue Inhalte kommen ausschließlich in `src/data/` – die Screens lesen die Listen generisch aus.

## Sprachausgabe

Läuft über die Stimmen des Betriebssystems. Ist keine japanische Stimme installiert, bleibt der
Bereich in den Einstellungen leer; unter macOS lässt sich eine (z. B. Kyoko) über
Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte nachinstallieren.

## Der Lernweg

1. **Woche 1–2 Hiragana.** Kompromisslos, alles andere liegen lassen.
2. **Woche 3 Katakana.** Bringt sofort hunderte Lehnwörter aus dem Englischen.
3. **Woche 4–10 Small Talk** plus die ersten Kanji über die Brücke.
4. **Ab Monat 3 Kanji-Lesungen** systematisch – immer im Wort, nie ein Zeichen isoliert.

Rōmaji lassen sich in den Einstellungen abschalten. Das sollte spätestens nach Woche 3 passieren.
