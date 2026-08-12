// Die beiden Silbenalphabete.
// Aufbau: Grundzeichen (46 je Schrift) mit Eselsbrücke und Strichzahl,
// dazu abgeleitet die Dakuten-Reihen (゛゜) und die Yōon-Kombinationen (ゃゅょ).
//
// Die Eselsbrücken sind auf Deutsch und – wo es sich anbietet – an Anime
// angelehnt. Wichtig ist nicht die etymologische Wahrheit, sondern dass das
// Bild hängen bleibt.

// gruppe: Lernpakete à 5 Zeichen, in dieser Reihenfolge freigeschaltet.
export const HIRAGANA = [
  // ── あ行 ──────────────────────────────────────────────
  { k: 'あ', r: 'a', reihe: 'a', s: 3, m: 'Ein „A“ mit Schleife. Und „あっ！“ (a’!) ist der Schrecklaut, wenn im Anime jemand etwas fallen lässt.' },
  { k: 'い', r: 'i', reihe: 'a', s: 2, m: 'Zwei Striche nebeneinander – die zwei Punkte vom „i“, nur lang gezogen.' },
  { k: 'う', r: 'u', reihe: 'a', s: 2, m: 'Ein Kopf mit Hut, der Mund formt „uuh“.' },
  { k: 'え', r: 'e', reihe: 'a', s: 2, m: 'Ein Origami-Kranich mit langem Hals: „eee“.' },
  { k: 'お', r: 'o', reihe: 'a', s: 3, m: 'Fast wie あ, aber mit Punkt rechts. Der Punkt ist der offene Mund beim „Oh!“.' },
  // ── か行 ──────────────────────────────────────────────
  { k: 'か', r: 'ka', reihe: 'ka', s: 3, m: 'Ein Katana mit Funke daneben. かたな (katana) fängt selbst mit か an.' },
  { k: 'き', r: 'ki', reihe: 'ka', s: 4, m: 'Ein Schlüssel (engl. key) mit zwei Zacken im Bart.' },
  { k: 'く', r: 'ku', reihe: 'ka', s: 1, m: 'Ein Schnabel, der zuschnappt: „ku!“' },
  { k: 'け', r: 'ke', reihe: 'ka', s: 3, m: 'Ein „k“, dem jemand einen Strich vorangestellt hat.' },
  { k: 'こ', r: 'ko', reihe: 'ka', s: 2, m: 'Zwei Koi-Karpfen, die übereinander schwimmen.' },
  // ── さ行 ──────────────────────────────────────────────
  { k: 'さ', r: 'sa', reihe: 'sa', s: 3, m: 'Ein Sakura-Zweig mit einer Blüte unten dran.' },
  { k: 'し', r: 'shi', reihe: 'sa', s: 1, m: 'Ein Angelhaken. Beim Auswerfen macht es „shhh“. Achtung: shi, nicht si.' },
  { k: 'す', r: 'su', reihe: 'sa', s: 2, m: 'Ein Sushi-Spieß mit Schleife.' },
  { k: 'せ', r: 'se', reihe: 'sa', s: 3, m: 'Ein Mund mit einem herausstehenden Zahn.' },
  { k: 'そ', r: 'so', reihe: 'sa', s: 1, m: 'Ein Zickzack wie ein Blitz. „そうですね“ (sō desu ne) ist Japans meistgesagter Satz.' },
  // ── た行 ──────────────────────────────────────────────
  { k: 'た', r: 'ta', reihe: 'ta', s: 4, m: 'Ein „t“ links, ein „a“ rechts – zusammen: ta.' },
  { k: 'ち', r: 'chi', reihe: 'ta', s: 2, m: 'Wie た gespiegelt: ein Ohr. „Chibi“ = die winzige Comic-Version einer Figur.' },
  { k: 'つ', r: 'tsu', reihe: 'ta', s: 1, m: 'Eine Welle. Tsunami fängt mit つ an.' },
  { k: 'て', r: 'te', reihe: 'ta', s: 1, m: 'Ein Arm mit Hand – und 手 (te) heißt tatsächlich „Hand“.' },
  { k: 'と', r: 'to', reihe: 'ta', s: 2, m: 'Ein Nagel mit einem Tropfen daran.' },
  // ── な行 ──────────────────────────────────────────────
  { k: 'な', r: 'na', reihe: 'na', s: 4, m: 'Ein Kreuz mit Knoten – „nah dran“ zusammengebunden.' },
  { k: 'に', r: 'ni', reihe: 'na', s: 3, m: 'Ein Strich, daneben liegt 二 (ni) = zwei. Geschenkt.' },
  { k: 'ぬ', r: 'nu', reihe: 'na', s: 2, m: 'Nudeln mit einer Schleife am Ende. Vorsicht: sehr ähnlich zu め.' },
  { k: 'ね', r: 'ne', reihe: 'na', s: 2, m: 'Eine Katze mit Ringelschwanz – 猫 (neko) = Katze.' },
  { k: 'の', r: 'no', reihe: 'na', s: 1, m: 'Der berühmte no-Kringel. Steht auf gefühlt jedem Manga-Cover.' },
  // ── は行 ──────────────────────────────────────────────
  { k: 'は', r: 'ha', reihe: 'ha', s: 3, m: 'Ein „H“ mit Hut oben rechts. Als Themen-Partikel wird es „wa“ gesprochen!' },
  { k: 'ひ', r: 'hi', reihe: 'ha', s: 1, m: 'Ein lachender Mund: „hihi“.' },
  { k: 'ふ', r: 'fu', reihe: 'ha', s: 4, m: 'Der Fuji mit je einer Wolke links und rechts. Der Laut liegt zwischen f und h.' },
  { k: 'へ', r: 'he', reihe: 'ha', s: 1, m: 'Ein flacher Hügel, ein einziger Strich. Als Partikel „e“ gesprochen.' },
  { k: 'ほ', r: 'ho', reihe: 'ha', s: 4, m: 'Wie は, nur mit Extra-Balken: ein Haus mit Dach.' },
  // ── ま行 ──────────────────────────────────────────────
  { k: 'ま', r: 'ma', reihe: 'ma', s: 3, m: 'Ein Kreuz mit Schleife: eine zugebundene Schriftrolle.' },
  { k: 'み', r: 'mi', reihe: 'ma', s: 2, m: 'Ein Mund mit heraushängender Zunge: „miii“.' },
  { k: 'む', r: 'mu', reihe: 'ma', s: 3, m: 'Eine Kuh mit Schwanz: „muh“ → mu.' },
  { k: 'め', r: 'me', reihe: 'ma', s: 2, m: 'Ein Auge mit Wimper – 目 (me) heißt „Auge“. Wie ぬ, nur ohne Schleife.' },
  { k: 'も', r: 'mo', reihe: 'ma', s: 3, m: 'Eine Angel mit zwei Ködern – し mit zwei Querstrichen.' },
  // ── や行 ──────────────────────────────────────────────
  { k: 'や', r: 'ya', reihe: 'ya', s: 3, m: 'Ein Bumerang im Flug.' },
  { k: 'ゆ', r: 'yu', reihe: 'ya', s: 2, m: 'Ein Fisch mit Schwanz. Hängt als 湯 (yu) am Vorhang jedes Badehauses.' },
  { k: 'よ', r: 'yo', reihe: 'ya', s: 2, m: 'Ein Angelhaken mit Querbalken – „Yo!“' },
  // ── ら行 ──────────────────────────────────────────────
  { k: 'ら', r: 'ra', reihe: 'ra', s: 2, m: 'Ein Hase, der sich duckt. Das r liegt zwischen r, l und d.' },
  { k: 'り', r: 'ri', reihe: 'ra', s: 2, m: 'Zwei Striche – ein schlankes kleines „ri“.' },
  { k: 'る', r: 'ru', reihe: 'ra', s: 1, m: 'Eine Schlinge mit Schleife am Ende.' },
  { k: 'れ', r: 're', reihe: 'ra', s: 2, m: 'Wie る, nur offen – die Schlinge ist gerissen.' },
  { k: 'ろ', r: 'ro', reihe: 'ra', s: 1, m: 'Wie る ganz ohne Schleife.' },
  // ── わ行 + ん ─────────────────────────────────────────
  { k: 'わ', r: 'wa', reihe: 'wa', s: 2, m: 'Wie れ, aber mit rundem Bauch: ein Wal.' },
  { k: 'を', r: 'wo', reihe: 'wa', s: 3, m: 'Nur als Objekt-Partikel im Einsatz, gesprochen meist einfach „o“.' },
  { k: 'ん', r: 'n', reihe: 'wa', s: 1, m: 'Der einzige Einzelkonsonant. Ein „n“ in Schreibschrift – zählt als eigene Silbe.' },
]

export const KATAKANA = [
  { k: 'ア', r: 'a', reihe: 'a', s: 2, m: 'Ein „A“ ohne Querbalken, mit Fahne links.' },
  { k: 'イ', r: 'i', reihe: 'a', s: 2, m: 'Ein Pfeil nach oben – „i“ wie in die Höhe.' },
  { k: 'ウ', r: 'u', reihe: 'a', s: 3, m: 'Ein Dach mit Tropfen – die eckige う.' },
  { k: 'エ', r: 'e', reihe: 'a', s: 3, m: 'Genau das Zeichen 工 – ein Aufzugsschacht, „E“ wie Elevator.' },
  { k: 'オ', r: 'o', reihe: 'a', s: 3, m: 'Ein Kreuz mit Haken – wie ein Rugbytor.' },
  { k: 'カ', r: 'ka', reihe: 'ka', s: 2, m: 'Wie か, nur ohne den kleinen Strich. Kommt vom Kanji 加.' },
  { k: 'キ', r: 'ki', reihe: 'ka', s: 3, m: 'Der Schlüssel von der Seite – き in eckig.' },
  { k: 'ク', r: 'ku', reihe: 'ka', s: 2, m: 'Der zuschnappende Schnabel, eckige Version von く.' },
  { k: 'ケ', r: 'ke', reihe: 'ka', s: 3, m: 'Ein Ken-Schwert (剣, ken) mit Griff.' },
  { k: 'コ', r: 'ko', reihe: 'ka', s: 2, m: 'Eine offene Ecke aus zwei Strichen – こ in eckig.' },
  { k: 'サ', r: 'sa', reihe: 'sa', s: 3, m: 'Ein Sakura-Gitter – さ in eckig.' },
  { k: 'シ', r: 'shi', reihe: 'sa', s: 3, m: 'Drei Striche, die von LINKS kommen und flach liegen. „shhh“ spritzt zur Seite.' },
  { k: 'ス', r: 'su', reihe: 'sa', s: 2, m: 'Ein Schlittschuh von der Seite.' },
  { k: 'セ', r: 'se', reihe: 'sa', s: 2, m: 'Der Mund mit Zahn – せ in eckig.' },
  { k: 'ソ', r: 'so', reihe: 'sa', s: 2, m: 'Zwei Striche, die von OBEN fallen. Der Unterschied zu シ ist nur die Richtung!' },
  { k: 'タ', r: 'ta', reihe: 'ta', s: 3, m: 'Wie ク mit einem Extra-Strich – das Tanabata-Sternenfest.' },
  { k: 'チ', r: 'chi', reihe: 'ta', s: 3, m: 'Das Zeichen 千 (tausend) – das auf Japanisch „chi/sen“ gelesen wird.' },
  { k: 'ツ', r: 'tsu', reihe: 'ta', s: 3, m: 'Drei Striche, die von OBEN fallen – Tsunami-Tropfen. Gegenstück zu シ.' },
  { k: 'テ', r: 'te', reihe: 'ta', s: 3, m: 'Fast das Zeichen 天 (ten) – eine Antenne.' },
  { k: 'ト', r: 'to', reihe: 'ta', s: 2, m: 'Ein T mit Punkt. Einfacher geht’s nicht.' },
  { k: 'ナ', r: 'na', reihe: 'na', s: 2, m: 'Ein schräges Kreuz – ナイフ (naifu) = Messer.' },
  { k: 'ニ', r: 'ni', reihe: 'na', s: 2, m: 'Zwei Striche = 二 = ni = zwei. Geschenkt.' },
  { k: 'ヌ', r: 'nu', reihe: 'na', s: 2, m: 'Wie ス mit Extra-Strich: eine Gabel voll Nudeln.' },
  { k: 'ネ', r: 'ne', reihe: 'na', s: 4, m: 'Der linke Teil von 神 – und ネコ (neko) ist die Katze.' },
  { k: 'ノ', r: 'no', reihe: 'na', s: 1, m: 'Ein einziger Schrägstrich.' },
  { k: 'ハ', r: 'ha', reihe: 'ha', s: 2, m: 'Zwei Striche = 八 (hachi, acht) – und acht fängt mit „ha“ an.' },
  { k: 'ヒ', r: 'hi', reihe: 'ha', s: 2, m: 'Ein Klappmesser – ひ in eckig.' },
  { k: 'フ', r: 'fu', reihe: 'ha', s: 1, m: 'Ein einziger Knick: der Fuji ganz reduziert.' },
  { k: 'ヘ', r: 'he', reihe: 'ha', s: 1, m: 'Identisch mit へ. Einmal lernen, doppelt kassieren.' },
  { k: 'ホ', r: 'ho', reihe: 'ha', s: 4, m: 'Wie 木 (Baum) mit Kreuz – ein Holzpfahl.' },
  { k: 'マ', r: 'ma', reihe: 'ma', s: 2, m: 'Ein Pfeil nach unten links – マンガ (manga) fängt damit an.' },
  { k: 'ミ', r: 'mi', reihe: 'ma', s: 3, m: 'Drei Striche = 三 – und „mi“ ist die japanische Drei.' },
  { k: 'ム', r: 'mu', reihe: 'ma', s: 2, m: 'Die Kuh von der Seite – む in eckig.' },
  { k: 'メ', r: 'me', reihe: 'ma', s: 2, m: 'Ein Kreuz wie ein zugekniffenes Auge.' },
  { k: 'モ', r: 'mo', reihe: 'ma', s: 3, m: 'も in eckig, ohne den Schwung.' },
  { k: 'ヤ', r: 'ya', reihe: 'ya', s: 2, m: 'Der Bumerang in eckig.' },
  { k: 'ユ', r: 'yu', reihe: 'ya', s: 2, m: 'Ein „U“, um 90° gedreht in eine Ecke gepresst.' },
  { k: 'ヨ', r: 'yo', reihe: 'ya', s: 3, m: 'Ein „E“ ohne Rücken – drei Striche.' },
  { k: 'ラ', r: 'ra', reihe: 'ra', s: 2, m: 'Wie フ, nur mit Hut obendrauf.' },
  { k: 'リ', r: 'ri', reihe: 'ra', s: 2, m: 'Zwei senkrechte Striche – fast identisch zu り.' },
  { k: 'ル', r: 'ru', reihe: 'ra', s: 2, m: 'Zwei Beine, die auseinandergehen.' },
  { k: 'レ', r: 're', reihe: 'ra', s: 1, m: 'Ein einziger Haken.' },
  { k: 'ロ', r: 'ro', reihe: 'ra', s: 3, m: 'Ein Quadrat = 口 (Mund). ロボット (robotto) = Roboter.' },
  { k: 'ワ', r: 'wa', reihe: 'wa', s: 2, m: 'Wie ク, aber oben rund. Vorsicht: sehr ähnlich zu ウ und ヲ.' },
  { k: 'ヲ', r: 'wo', reihe: 'wa', s: 3, m: 'Kommt in modernem Japanisch praktisch nie vor. Einmal ansehen reicht.' },
  { k: 'ン', r: 'n', reihe: 'wa', s: 2, m: 'Zwei Striche von LINKS, steil – der Gegenspieler von ソ.' },
]

// Dakuten (゛) und Handakuten (゜): abgeleitete Reihen, kein neues Zeichen zu lernen.
export const DAKUTEN_HIRA = [
  { k: 'が', r: 'ga' }, { k: 'ぎ', r: 'gi' }, { k: 'ぐ', r: 'gu' }, { k: 'げ', r: 'ge' }, { k: 'ご', r: 'go' },
  { k: 'ざ', r: 'za' }, { k: 'じ', r: 'ji' }, { k: 'ず', r: 'zu' }, { k: 'ぜ', r: 'ze' }, { k: 'ぞ', r: 'zo' },
  { k: 'だ', r: 'da' }, { k: 'ぢ', r: 'ji' }, { k: 'づ', r: 'zu' }, { k: 'で', r: 'de' }, { k: 'ど', r: 'do' },
  { k: 'ば', r: 'ba' }, { k: 'び', r: 'bi' }, { k: 'ぶ', r: 'bu' }, { k: 'べ', r: 'be' }, { k: 'ぼ', r: 'bo' },
  { k: 'ぱ', r: 'pa' }, { k: 'ぴ', r: 'pi' }, { k: 'ぷ', r: 'pu' }, { k: 'ぺ', r: 'pe' }, { k: 'ぽ', r: 'po' },
]

export const DAKUTEN_KATA = [
  { k: 'ガ', r: 'ga' }, { k: 'ギ', r: 'gi' }, { k: 'グ', r: 'gu' }, { k: 'ゲ', r: 'ge' }, { k: 'ゴ', r: 'go' },
  { k: 'ザ', r: 'za' }, { k: 'ジ', r: 'ji' }, { k: 'ズ', r: 'zu' }, { k: 'ゼ', r: 'ze' }, { k: 'ゾ', r: 'zo' },
  { k: 'ダ', r: 'da' }, { k: 'ヂ', r: 'ji' }, { k: 'ヅ', r: 'zu' }, { k: 'デ', r: 'de' }, { k: 'ド', r: 'do' },
  { k: 'バ', r: 'ba' }, { k: 'ビ', r: 'bi' }, { k: 'ブ', r: 'bu' }, { k: 'ベ', r: 'be' }, { k: 'ボ', r: 'bo' },
  { k: 'パ', r: 'pa' }, { k: 'ピ', r: 'pi' }, { k: 'プ', r: 'pu' }, { k: 'ペ', r: 'pe' }, { k: 'ポ', r: 'po' },
]

// Yōon: kleines ゃ/ゅ/ょ hinter einem i-Zeichen. Zählt als EINE Silbe.
export const YOON_HIRA = [
  { k: 'きゃ', r: 'kya' }, { k: 'きゅ', r: 'kyu' }, { k: 'きょ', r: 'kyo' },
  { k: 'しゃ', r: 'sha' }, { k: 'しゅ', r: 'shu' }, { k: 'しょ', r: 'sho' },
  { k: 'ちゃ', r: 'cha' }, { k: 'ちゅ', r: 'chu' }, { k: 'ちょ', r: 'cho' },
  { k: 'にゃ', r: 'nya' }, { k: 'にゅ', r: 'nyu' }, { k: 'にょ', r: 'nyo' },
  { k: 'ひゃ', r: 'hya' }, { k: 'ひゅ', r: 'hyu' }, { k: 'ひょ', r: 'hyo' },
  { k: 'みゃ', r: 'mya' }, { k: 'みゅ', r: 'myu' }, { k: 'みょ', r: 'myo' },
  { k: 'りゃ', r: 'rya' }, { k: 'りゅ', r: 'ryu' }, { k: 'りょ', r: 'ryo' },
  { k: 'ぎゃ', r: 'gya' }, { k: 'ぎゅ', r: 'gyu' }, { k: 'ぎょ', r: 'gyo' },
  { k: 'じゃ', r: 'ja' }, { k: 'じゅ', r: 'ju' }, { k: 'じょ', r: 'jo' },
  { k: 'びゃ', r: 'bya' }, { k: 'びゅ', r: 'byu' }, { k: 'びょ', r: 'byo' },
  { k: 'ぴゃ', r: 'pya' }, { k: 'ぴゅ', r: 'pyu' }, { k: 'ぴょ', r: 'pyo' },
]

export const YOON_KATA = YOON_HIRA.map(({ k, r }) => ({
  k: k
    .replace('き', 'キ').replace('し', 'シ').replace('ち', 'チ').replace('に', 'ニ')
    .replace('ひ', 'ヒ').replace('み', 'ミ').replace('り', 'リ').replace('ぎ', 'ギ')
    .replace('じ', 'ジ').replace('び', 'ビ').replace('ぴ', 'ピ')
    .replace('ゃ', 'ャ').replace('ゅ', 'ュ').replace('ょ', 'ョ'),
  r,
}))

// Die vier Zeichen, an denen ausnahmslos jeder Lerner scheitert.
export const VERWECHSLER = [
  {
    paar: ['シ', 'ツ'],
    titel: 'シ (shi) vs. ツ (tsu)',
    trick:
      'Blick auf die Striche: bei シ liegen sie FLACH und kommen von links unten – wie bei ひらがな し, das auch von unten kommt. Bei ツ fallen sie STEIL von oben – wie つ, das oben anfängt.',
  },
  {
    paar: ['ソ', 'ン'],
    titel: 'ソ (so) vs. ン (n)',
    trick:
      'Gleiche Regel: ン ist flach von links (wie シ), ソ fällt steil von oben (wie ツ). Merke die Vierergruppe シ・ン flach, ツ・ソ steil.',
  },
  {
    paar: ['ぬ', 'め'],
    titel: 'ぬ (nu) vs. め (me)',
    trick: 'ぬ hat die Schleife am Ende (Nudel, die sich einringelt), め ist ohne Schleife – ein glattes Auge.',
  },
  {
    paar: ['れ', 'ね', 'わ'],
    titel: 'れ (re) · ね (ne) · わ (wa)',
    trick: 'Alle drei haben denselben linken Strich. Rechts entscheidet: ね hat den Ringelschwanz (Katze), わ hat den runden Bauch (Wal), れ hat gar nichts.',
  },
  {
    paar: ['ま', 'も'],
    titel: 'ま (ma) vs. も (mo)',
    trick: 'ま hat ZWEI Querbalken oben, も hat sie nur an der Angel und ist unten ein Haken.',
  },
  {
    paar: ['ウ', 'ワ', 'ク'],
    titel: 'ウ (u) · ワ (wa) · ク (ku)',
    trick: 'ウ hat den Tropfen oben drauf (Dach). ワ ist oben rund und offen. ク ist oben spitz – der Schnabel.',
  },
]

// Lernpakete: 5er-Häppchen in Lernreihenfolge. So wird der Dōjō portionierbar.
export function pakete(schrift) {
  const liste = schrift === 'katakana' ? KATAKANA : HIRAGANA
  const gruppen = []
  for (let i = 0; i < liste.length; i += 5) {
    const teil = liste.slice(i, i + 5)
    gruppen.push({
      id: `${schrift}-${i / 5}`,
      titel: teil.map((z) => z.k).join(' '),
      zeichen: teil,
    })
  }
  return gruppen
}

export function alleZeichen(schrift, mitZusatz = false) {
  const basis = schrift === 'katakana' ? KATAKANA : HIRAGANA
  if (!mitZusatz) return basis
  const dak = schrift === 'katakana' ? DAKUTEN_KATA : DAKUTEN_HIRA
  const yo = schrift === 'katakana' ? YOON_KATA : YOON_HIRA
  return [...basis, ...dak, ...yo]
}
