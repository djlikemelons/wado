// 文化 – Kultur-Häppchen.
// Jeden Tag eines auf der Startseite; komplett durchblätterbar im Kultur-Bereich.
// Wo es passt, mit Anime-Bezug – damit du Szenen wiedererkennst statt sie nur zu sehen.

export const KULTUR = [
  {
    id: 'anrede',
    titel: 'さん, くん, ちゃん – die Namenssuffixe',
    kern: 'Namen stehen in Japan fast nie nackt da. Das Suffix zeigt die Beziehung.',
    text:
      '〜さん (san) ist der neutrale Standard für alle – Herr, Frau, Kollege. 〜くん (kun) für jüngere oder gleichrangige Männer, oft unter Schülern. 〜ちゃん (chan) ist verniedlichend: Kinder, enge Freundinnen, Haustiere. 〜さま (sama) ist hoch förmlich – so redet man Kunden an und im Anime Adlige und Götter. 〜先輩 (senpai) für alle, die länger dabei sind.\n\nDen eigenen Namen nennt man NIE mit Suffix. Und: Wenn eine Anime-Figur plötzlich das Suffix weglässt (呼び捨て, yobisute), ist das ein dramatischer Moment – entweder große Nähe oder große Respektlosigkeit.',
    anime: 'Achte mal drauf, wann Figuren vom Nachnamen zum Vornamen wechseln. Das ist im Japanischen ein größerer Schritt als im Deutschen das Du.',
  },
  {
    id: 'itadakimasu',
    titel: 'いただきます ist kein „Guten Appetit“',
    kern: 'Der Satz vor dem Essen dankt nicht dem Koch, sondern allem.',
    text:
      'いただく ist die demütige Form von „bekommen“. Gemeint sind alle, die zum Essen beigetragen haben – Bauer, Koch, und ausdrücklich auch Tier und Pflanze, die dafür gestorben sind. Deshalb sagt man es auch allein, ohne Publikum. Am Ende schließt ごちそうさまでした den Bogen: „Es war ein Festessen.“',
    anime: 'Wenn im Anime jemand das いただきます überspringt und sofort losfuttert, charakterisiert das die Figur – bei Luffy in One Piece ist das Programm.',
  },
  {
    id: 'honne',
    titel: '本音 und 建前 – gedacht und gesagt',
    kern: 'Der Unterschied zwischen dem, was jemand denkt, und dem, was er sagt, ist in Japan kein Makel, sondern Höflichkeit.',
    text:
      '建前 (tatemae) ist die Fassade: die Antwort, die die Harmonie wahrt. 本音 (honne) ist die eigentliche Meinung. Ein direktes „Nein“ gilt als grob – stattdessen kommt ちょっと難しいですね („das ist ein bisschen schwierig“), und das heißt: nein.\n\nFür dich praktisch: Ein „ちょっと…“ mit gedehntem Ende und Luftziehen zwischen den Zähnen ist eine Absage. Nicht nachbohren.',
    anime: 'Ein Großteil des Konfliktstoffs in Slice-of-Life-Anime entsteht genau aus diesem Spalt zwischen honne und tatemae.',
  },
  {
    id: 'gaman',
    titel: '我慢 – aushalten, ohne zu klagen',
    kern: 'Stilles Durchhalten gilt als Tugend, nicht als Verdrängung.',
    text:
      '我慢 (gaman) heißt: Schmerz, Unbequemlichkeit oder Frust ertragen, ohne die anderen damit zu belasten. Das erklärt sehr viel japanisches Verhalten – vom Arbeiten mit Fieber bis zum Schweigen im vollen Zug. Die Kehrseite: 迷惑をかける (meiwaku o kakeru), jemandem zur Last fallen, ist die eigentliche Sünde.',
    anime: 'Der komplette Erzählmotor jedes Sport- und Shōnen-Anime: Der Held hält durch, obwohl er nicht mehr kann. Das ist gaman als Dramaturgie.',
  },
  {
    id: 'senpai',
    titel: '先輩 / 後輩 – wer länger da ist, hat recht',
    kern: 'Die Rangordnung nach Eintrittsdatum strukturiert Schule, Uni, Verein und Firma.',
    text:
      '先輩 (senpai) ist, wer vor dir da war; 後輩 (kōhai), wer nach dir kam. Das gilt schon bei einem Jahr Unterschied und bestimmt die Sprachebene: Der kōhai spricht höflich nach oben, der senpai lockerer nach unten. Es kommt nicht auf Alter oder Können an, nur auf die Reihenfolge.',
    anime: 'Deshalb reden Figuren im selben Alter unterschiedlich miteinander. Wenn dir das im Anime auffällt, hast du das System verstanden.',
  },
  {
    id: 'schuhe',
    titel: 'Schuhe aus – und zwar an genau der Kante',
    kern: 'Der 玄関 (genkan) trennt draußen von drinnen. Diese Linie überschreitet kein Schuh.',
    text:
      'Im Eingangsbereich zieht man die Schuhe aus und dreht sie zur Tür. Der genkan liegt tiefer als der Rest der Wohnung – das ist die Grenze. Es gibt eigene Toilettenpantoffeln, und sie mit in den Wohnraum zu nehmen, ist ein klassischer Touristen-Patzer. Auf Tatami-Matten geht man auch nicht mit Pantoffeln, sondern nur in Socken.',
    anime: 'Das ただいま („ich bin zurück“) fällt immer genau an dieser Stelle. Antwort von drinnen: おかえり.',
  },
  {
    id: 'schluerfen',
    titel: 'Schlürfen ist erlaubt – reinstechen nicht',
    kern: 'Bei Nudeln gilt lautes Schlürfen als normal. Bei Stäbchen gibt es dagegen echte Tabus.',
    text:
      'Ramen und Soba schlürft man; das kühlt und gilt als Zeichen, dass es schmeckt. Verboten ist dagegen: Stäbchen senkrecht in den Reis stecken (das macht man nur bei Totenopfern) und Essen von Stäbchen zu Stäbchen weiterreichen (das passiert bei der Beisetzung mit den Knochen). Beides sorgt für ehrliches Entsetzen am Tisch.',
    anime: 'Food-Anime zelebrieren das Schlürfen mit voller Tonspur. Das ist keine Übertreibung, das ist Realismus.',
  },
  {
    id: 'trinkgeld',
    titel: 'Kein Trinkgeld. Wirklich keins.',
    kern: 'Trinkgeld gilt als Beleidigung – guter Service ist selbstverständlich.',
    text:
      'Im Restaurant zahlst du oft vorn an der Kasse, das Geld legst du auf ein kleines Tablett statt in die Hand. Wer Trinkgeld liegen lässt, bekommt es hinterhergetragen. Dafür gibt es Leitungswasser und Handtuch (おしぼり) gratis und ungefragt.',
    anime: '–',
  },
  {
    id: 'konbini',
    titel: 'Der コンビニ ist eine eigene Zivilisation',
    kern: 'Der 24-Stunden-Laden erledigt Post, Bankgeschäfte, Konzertkarten und Abendessen.',
    text:
      'Im Konbini (von „convenience store“) zahlst du Rechnungen, druckst Dokumente, holst Pakete ab und bekommst erstaunlich gutes Essen. Die Standardfrage an der Kasse ist 温めますか (atatamemasu ka) – „aufwärmen?“. Antwort: はい、お願いします oder 大丈夫です.',
    anime: 'Die nächtliche Konbini-Szene mit Neonlicht ist ein eigenes Genre-Bild geworden.',
  },
  {
    id: 'zug',
    titel: 'Im Zug wird nicht telefoniert',
    kern: 'Öffentliche Verkehrsmittel sind Schweigezonen.',
    text:
      'Telefonieren gilt als 迷惑 (Belästigung), Handys stehen auf マナーモード (Lautlos). Gesprochen wird leise oder gar nicht. Priority-Sitze sind ernst gemeint. Und der Zug fährt auf die Sekunde – bei mehr als fünf Minuten Verspätung gibt es Verspätungsbescheinigungen für den Arbeitgeber.',
    anime: 'Die stille, volle Bahn am Morgen ist ein Standardbild für Erschöpfung und Anonymität.',
  },
  {
    id: 'ojigi',
    titel: 'お辞儀 – die Verbeugung hat Winkelgrade',
    kern: 'Wie tief du dich verbeugst, ist eine Aussage.',
    text:
      'Etwa 15° für den Alltagsgruß, 30° für Dank und Bitten, 45° für ernste Entschuldigungen. Der Rücken bleibt gerade, der Blick geht nach unten – nicht dem Gegenüber ins Gesicht. Als Ausländer wird von dir kein perfekter Winkel erwartet; ein angedeutetes Nicken ist besser als ein Handschlag.',
    anime: 'Die 90°-Verbeugung mit „申し訳ありません“ ist die maximale Entschuldigung. Wenn eine Figur auf die Knie geht (土下座, dogeza), ist es richtig ernst.',
  },
  {
    id: 'kuki',
    titel: '空気を読む – „die Luft lesen“',
    kern: 'Die Fähigkeit, ungesagte Stimmungen zu erfassen, ist eine soziale Kernkompetenz.',
    text:
      'Wer 空気が読めない ist (abgekürzt KY), merkt nicht, was gerade angebracht wäre – das ist einer der härteren Vorwürfe im japanischen Alltag. Deshalb sind Pausen im Gespräch nicht unangenehm, sondern informativ.',
    anime: 'Comedy-Figuren sind fast immer bewusst KY gebaut. Der ganze Humor entsteht daraus, dass sie die Luft nicht lesen.',
  },
  {
    id: 'hanami',
    titel: '花見 – unter den Kirschblüten sitzen',
    kern: 'Ende März bis Anfang April hält das Land für zwei Wochen inne.',
    text:
      'Beim hanami sitzt man mit Plane, Bier und Bentō unter blühenden Kirschbäumen. Der Reiz liegt in der Vergänglichkeit: Die Blüte hält nur wenige Tage. Genau das meint 物の哀れ (mono no aware) – die wehmütige Schönheit des Vergänglichen, das ästhetische Grundgefühl der japanischen Kultur.',
    anime: 'Die Kirschblütenblätter im Wind sind kein Deko-Element, sondern ein Vergänglichkeitszeichen. Sie fallen fast immer bei Abschieden.',
  },
  {
    id: 'natsu',
    titel: 'Warum in Anime immer Sommer ist',
    kern: 'Sommerfest, Feuerwerk, Zikaden, Yukata – das ist kein Zufall, sondern ein Set.',
    text:
      'Die Sommerferien (夏休み) sind die einzige lange freie Zeit im japanischen Schuljahr, deshalb spielen Erinnerungen und Wendepunkte dort. Dazu kommt お盆 (Obon) im August: Die Ahnen kehren für ein paar Tage zurück – daher die Familienbesuche, Laternen und Geisterthemen. Das 夏祭り mit Feuerwerk (花火大会) und Yukata ist der emotionale Höhepunkt.',
    anime: 'Wenn Zikaden zirpen und jemand im Yukata über einen Festplatz läuft, weißt du jetzt, welcher Monat das ist und warum.',
  },
  {
    id: 'oshogatsu',
    titel: 'お正月 – Neujahr ist wichtiger als Weihnachten',
    kern: 'Der Jahreswechsel ist das eigentliche Familienfest.',
    text:
      'Am 1. Januar geht man zum ersten Schreinbesuch (初詣, hatsumōde), isst おせち aus Lackkästen und bekommt als Kind Geld in Umschlägen (お年玉). Der Neujahrsgruß lautet 明けましておめでとうございます. Weihnachten dagegen ist ein Paar-Abend mit Kuchen und – aus einer sehr erfolgreichen Werbekampagne der 70er – Hähnchen von KFC.',
    anime: 'Die Schreinbesuch-Folge mit Omikuji-Losen ist ein festes Winter-Motiv.',
  },
  {
    id: 'omiyage',
    titel: 'お土産 – von jeder Reise bringt man etwas mit',
    kern: 'Mitbringsel sind keine Geste, sondern Pflicht.',
    text:
      'Wer verreist, bringt Kollegen und Familie etwas mit – meist regionale Süßigkeiten, einzeln verpackt zum Verteilen im Büro. Deshalb hat jeder Bahnhof eine riesige omiyage-Abteilung. Es geht nicht um den Wert, sondern darum, dass du an die anderen gedacht hast.',
    anime: '–',
  },
  {
    id: 'onsen',
    titel: '温泉 – erst waschen, dann baden',
    kern: 'Ins heiße Becken steigt man ausschließlich sauber.',
    text:
      'Man duscht und schrubbt sich sitzend vor dem Becken vollständig ab, erst dann geht man hinein. Badekleidung gibt es nicht, das kleine Handtuch kommt nicht ins Wasser, sondern auf den Kopf. Lange Haare werden hochgebunden. Tätowierungen sind in vielen Anlagen noch immer ein Ausschlussgrund.',
    anime: 'Die Onsen-Folge gehört zum Standardrepertoire fast jeder Serie – jetzt weißt du, warum alle vorher auf diesen kleinen Hockern sitzen.',
  },
  {
    id: 'karaoke',
    titel: 'カラオケ – im eigenen Raum, nicht auf der Bühne',
    kern: 'Karaoke heißt in Japan: kleiner Privatraum mit Freunden, abgerechnet nach Stunde.',
    text:
      'Niemand singt vor Fremden. Man mietet eine Box, bestellt per Telefon Getränke und singt untereinander. Deshalb ist die Hemmschwelle niedrig – und deshalb ist Karaoke ein normaler Firmen-Abend, kein Mutbeweis.',
    anime: 'Die Karaoke-Box-Szene ist der Ort für ehrliche Gespräche zwischen zwei Songs.',
  },
  {
    id: 'nomikai',
    titel: '飲み会 – wo Hierarchie für ein paar Stunden pausiert',
    kern: 'Beim Trinken mit Kollegen gelten gelockerte Regeln.',
    text:
      'Beim 飲み会 darf man offener reden – 無礼講 (bureikō) nennt sich diese vorübergehende Aufhebung der Rangordnung. Man schenkt sich gegenseitig ein, nie sich selbst, und wartet mit dem ersten Schluck auf das gemeinsame 乾杯 (kanpai). Am nächsten Morgen gilt im Büro wieder die normale Ordnung.',
    anime: 'Die betrunkene Vorgesetzte, die plötzlich die Wahrheit sagt, ist genau dieses Prinzip als Comedy.',
  },
  {
    id: 'hanko',
    titel: '判子 – der Stempel statt der Unterschrift',
    kern: 'Unterschrieben wird in Japan mit einem persönlichen Namenssiegel.',
    text:
      'Verträge, Pakete, Behördenformulare: Alles wird mit dem 判子 (hanko) bzw. 印鑑 (inkan) gestempelt, einem kleinen Rundstempel mit dem eigenen Nachnamen. Für offizielle Dinge ist er registriert. Auch wenn seit einigen Jahren digitalisiert wird – das Ding gehört noch immer in jede Schublade.',
    anime: '–',
  },
  {
    id: 'kanji-schrift',
    titel: 'Warum Japanisch drei Schriften gleichzeitig benutzt',
    kern: 'Kanji, Hiragana und Katakana haben jeweils einen eigenen Job.',
    text:
      'Kanji tragen die Bedeutung (Wortstämme, Substantive). Hiragana übernimmt die Grammatik: Endungen, Partikel, Hilfswörter. Katakana markiert Fremdwörter, Lautmalerei, Firmennamen und – wie Kursivschrift – Betonung. Deshalb kannst du an der Schriftart oft schon ablesen, welche Funktion ein Wort im Satz hat. Das ist ein Vorteil gegenüber dem Chinesischen, wo alles gleich aussieht.',
    anime: 'Wenn im Manga ein Wort plötzlich in Katakana steht, ist es entweder ein Fremdwort, ein Geräusch oder betont ausgesprochen.',
  },
  {
    id: 'ganbaru',
    titel: '頑張る – die Arbeitsmoral als Vokabel',
    kern: 'Ein Wort, das Anstrengung, Durchhalten und Nicht-Aufgeben in einem trägt.',
    text:
      '頑張って！ ruft man vor Prüfungen, Wettkämpfen und Vorstellungsgesprächen. Es enthält keine Erfolgsgarantie, sondern die Aufforderung zur Anstrengung selbst – der Weg zählt. Kritiker sagen, genau dieses Wort halte auch die Überstundenkultur am Laufen.',
    anime: 'Wenn du ein einziges Wort aus dem Anime ins echte Leben mitnimmst, dann dieses. Es ist immer richtig.',
  },
]
