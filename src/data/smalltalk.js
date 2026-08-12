// 雑談 – Small Talk in zwei Spuren.
//
// Jede Phrase hat die HÖFLICHE Alltagsform (das, was du sagen sollst) und
// daneben die CASUAL-Form, die du aus Anime kennst. Das ist Absicht: Anime
// ist zu 90 % lockere, oft betont männliche Rollensprache. Wer sie ungefiltert
// nachspricht, klingt wie ein Anime-Schurke im Konbini.
//
// Felder:
//   jp     – so wie es geschrieben wird
//   kana   – reine Kana-Lesung (zum Mitlesen, sobald der Kana-Dōjō sitzt)
//   ro     – Rōmaji (als Krücke, in den Einstellungen abschaltbar)
//   de     – Bedeutung
//   sit    – Situation (Filter in der App)
//   notiz  – was man falsch machen kann
//   casual – die lockere Form
//   anime  – wo dir das im Anime begegnet

export const SITUATIONEN = [
  'Begrüßen',
  'Vorstellen',
  'Höflichkeit',
  'Verstehen',
  'Reagieren',
  'Essen & Konbini',
  'Fragen',
  'Verabschieden',
  'Anfeuern',
]

export const PHRASEN = [
  // ── Begrüßen ────────────────────────────────────────────────────────────
  { id: 1, jp: 'おはようございます', kana: 'おはようございます', ro: 'ohayō gozaimasu', de: 'Guten Morgen', sit: 'Begrüßen',
    notiz: 'Bis etwa 10 Uhr. In Branchen mit Schichtdienst (Film, Gastro) sagt man es zu jeder Tageszeit beim ersten Treffen.',
    casual: 'おはよう / おっす (ossu)',
    anime: 'おっす ist der raue Kumpel-Gruß in Sport- und Shōnen-Anime. Unter Freunden top, im Büro undenkbar.' },
  { id: 2, jp: 'こんにちは', kana: 'こんにちは', ro: 'konnichiwa', de: 'Hallo / Guten Tag', sit: 'Begrüßen',
    notiz: 'Geschrieben mit は am Ende, gesprochen „wa“. Erster Beweis dafür, dass は als Partikel „wa“ klingt.',
    casual: 'やあ / どうも',
    anime: 'Wird im Anime seltener benutzt, als du denkst – unter engen Freunden grüßt man eher mit einem Namen oder „よう“.' },
  { id: 3, jp: 'こんばんは', kana: 'こんばんは', ro: 'konbanwa', de: 'Guten Abend', sit: 'Begrüßen',
    notiz: 'Wieder は am Ende, wieder „wa“ gesprochen.', casual: '–',
    anime: 'Der Standardgruß, wenn eine Figur abends bei jemandem an der Tür klingelt.' },
  { id: 4, jp: 'お疲れさまです', kana: 'おつかれさまです', ro: 'otsukaresama desu', de: '„Gute Arbeit“ – Gruß unter Kollegen', sit: 'Begrüßen',
    notiz: 'Extrem wichtig. Funktioniert als Hallo, als Tschüss und als Anerkennung. Wenn du nur einen Bürosatz lernst, dann diesen.',
    casual: 'お疲れ (otsukare)',
    anime: 'Fällt am Ende jeder Trainings- oder Missionsszene. In Jujutsu Kaisen und Demon Slayer nach fast jedem Kampf.' },
  { id: 5, jp: 'お久しぶりです', kana: 'おひさしぶりです', ro: 'ohisashiburi desu', de: 'Lange nicht gesehen', sit: 'Begrüßen',
    notiz: '–', casual: '久しぶり (hisashiburi)',
    anime: 'Der Satz beim Wiedersehen nach einem Zeitsprung – also praktisch in jeder zweiten Staffel.' },

  // ── Vorstellen ──────────────────────────────────────────────────────────
  { id: 6, jp: 'はじめまして', kana: 'はじめまして', ro: 'hajimemashite', de: 'Sehr erfreut (beim allerersten Treffen)', sit: 'Vorstellen',
    notiz: 'Nur beim ERSTEN Mal. Danach nie wieder zu derselben Person.', casual: '–',
    anime: 'Standard-Eröffnung, wenn eine neue Figur der Gruppe vorgestellt wird.' },
  { id: 7, jp: '私は…です', kana: 'わたしは…です', ro: 'watashi wa … desu', de: 'Ich bin/heiße …', sit: 'Vorstellen',
    notiz: 'は ist hier der Themen-Partikel: „Was mich angeht – …“. Das Satzmuster trägt dich durch die ersten Monate.',
    casual: '俺は…だ (ore wa … da) / 僕は…だ (boku wa … da)',
    anime: '俺 ist das raue Männer-Ich der Shōnen-Helden (Naruto, Luffy, Ichigo). 僕 ist weicher, höflicher – Deku in My Hero Academia. 私 ist neutral und für dich der sichere Standard.' },
  { id: 8, jp: 'お名前は何ですか', kana: 'おなまえはなんですか', ro: 'onamae wa nan desu ka', de: 'Wie heißen Sie?', sit: 'Vorstellen',
    notiz: 'Das お vorn ist Höflichkeit für DEINEN Namen – nie für den eigenen.', casual: '名前は？ (namae wa?)',
    anime: 'Die Kurzform 名前は？ ist im Anime der Normalfall – kurz angebunden und ohne Verb.' },
  { id: 9, jp: 'ドイツから来ました', kana: 'ドイツからきました', ro: 'doitsu kara kimashita', de: 'Ich komme aus Deutschland', sit: 'Vorstellen',
    notiz: 'から = „von/aus“. Ländernamen stehen in Katakana – ドイツ ist übrigens vom deutschen „deutsch“ abgeleitet, nicht vom englischen „Germany“.',
    casual: 'ドイツから来た', anime: '–' },
  { id: 10, jp: 'よろしくお願いします', kana: 'よろしくおねがいします', ro: 'yoroshiku onegaishimasu', de: 'Bitte behandeln Sie mich wohlwollend / Auf gute Zusammenarbeit', sit: 'Vorstellen',
    notiz: 'Unübersetzbar und unverzichtbar. Nach dem Vorstellen, vor jeder Bitte, am Anfang jeder Zusammenarbeit.',
    casual: 'よろしく (yoroshiku)',
    anime: 'Kommt bei jeder Teambildung – neues Team, neue Mission, erster Schultag. Mit Verbeugung.' },
  { id: 11, jp: '中国語も話せます', kana: 'ちゅうごくごもはなせます', ro: 'chūgokugo mo hanasemasu', de: 'Ich spreche auch Chinesisch', sit: 'Vorstellen',
    notiz: 'も = „auch“ und ersetzt dabei は/が. Dieser Satz öffnet dir in Japan überraschend viele Türen.',
    casual: '中国語も話せる', anime: '–' },
  { id: 12, jp: '大学生です', kana: 'だいがくせいです', ro: 'daigakusei desu', de: 'Ich bin Student', sit: 'Vorstellen',
    notiz: '大学 (Uni) + 生 (Person, die lernt). Alle drei Kanji kennst du schon aus dem Chinesischen.',
    casual: '大学生だ', anime: '–' },

  // ── Höflichkeit ─────────────────────────────────────────────────────────
  { id: 13, jp: 'ありがとうございます', kana: 'ありがとうございます', ro: 'arigatō gozaimasu', de: 'Vielen Dank', sit: 'Höflichkeit',
    notiz: 'Für etwas, das gerade passiert ist. Für etwas Vergangenes: ありがとうございました.',
    casual: 'ありがとう / あんがと / サンキュー',
    anime: 'サンキュー (sankyū, vom englischen „thank you“) ist im Anime unter Jugendlichen sehr verbreitet.' },
  { id: 14, jp: 'すみません', kana: 'すみません', ro: 'sumimasen', de: 'Entschuldigung / Verzeihung / Hallo, hier bitte!', sit: 'Höflichkeit',
    notiz: 'Der nützlichste Satz der japanischen Sprache. Entschuldigung, Aufmerksamkeit erregen UND danke – alles in einem.',
    casual: 'すいません (suimasen, verschliffen)',
    anime: 'Im Restaurant ruft man damit die Bedienung. Genau so wie du es aus Anime kennst.' },
  { id: 15, jp: 'ごめんなさい', kana: 'ごめんなさい', ro: 'gomen nasai', de: 'Es tut mir leid (echte Entschuldigung)', sit: 'Höflichkeit',
    notiz: 'Bei tatsächlicher Schuld. すみません ist leichter, ごめんなさい persönlicher.',
    casual: 'ごめん / ごめんね / 悪い (warui)',
    anime: '悪い („mein Fehler“) ist die knappe männliche Variante – typisch für coole Shōnen-Charaktere.' },
  { id: 16, jp: 'お願いします', kana: 'おねがいします', ro: 'onegaishimasu', de: 'Bitte (wenn du etwas möchtest)', sit: 'Höflichkeit',
    notiz: 'Wichtig: Es gibt zwei „bitte“. お願いします sagst du, wenn du etwas WILLST.',
    casual: '頼む (tanomu)',
    anime: '頼む！ mit ernstem Blick ist die Standard-Bitte unter Kameraden.' },
  { id: 17, jp: 'どうぞ', kana: 'どうぞ', ro: 'dōzo', de: 'Bitte sehr (wenn du etwas gibst)', sit: 'Höflichkeit',
    notiz: 'Das andere „bitte“: beim Geben, Anbieten, Vorlassen.', casual: 'どうぞ',
    anime: 'Wenn jemand Tee hinstellt oder die Tür aufhält.' },
  { id: 18, jp: '失礼します', kana: 'しつれいします', ro: 'shitsurei shimasu', de: '„Verzeihen Sie die Störung“ – beim Betreten/Verlassen', sit: 'Höflichkeit',
    notiz: 'Sagst du, wenn du ein Büro betrittst, ein Gespräch unterbrichst oder auflegst.',
    casual: '–', anime: 'Beim Betreten des Lehrerzimmers – in Schul-Anime in jeder Folge.' },

  // ── Verstehen ───────────────────────────────────────────────────────────
  { id: 19, jp: 'わかりました', kana: 'わかりました', ro: 'wakarimashita', de: 'Verstanden', sit: 'Verstehen',
    notiz: 'Vergangenheitsform, weil das Verstehen gerade eingetreten ist. „わかります“ klingt hier falsch.',
    casual: 'わかった / 了解 (ryōkai) / うっす',
    anime: '了解！ ist militärisch-knapp („Roger!“) – hörst du in Attack on Titan und Jujutsu Kaisen ständig.' },
  { id: 20, jp: 'わかりません', kana: 'わかりません', ro: 'wakarimasen', de: 'Ich verstehe nicht', sit: 'Verstehen',
    notiz: 'Nicht „知りません“ (shirimasen) – das heißt „ich weiß es nicht“ und klingt schnell abweisend.',
    casual: 'わからない / わかんない',
    anime: 'わかんない mit gedehntem Ende ist die genervte Jugendversion.' },
  { id: 21, jp: '日本語が少しわかります', kana: 'にほんごがすこしわかります', ro: 'nihongo ga sukoshi wakarimasu', de: 'Ich verstehe ein bisschen Japanisch', sit: 'Verstehen',
    notiz: 'Bei わかる steht das Verstandene mit が, nicht mit を. Eine der ersten Partikel-Fallen.',
    casual: '日本語ちょっとわかる', anime: '–' },
  { id: 22, jp: 'もう一度お願いします', kana: 'もういちどおねがいします', ro: 'mō ichido onegaishimasu', de: 'Noch einmal bitte', sit: 'Verstehen',
    notiz: 'Dein Rettungsanker in jedem Gespräch.', casual: 'もう一回 (mō ikkai)', anime: '–' },
  { id: 23, jp: 'ゆっくり話してください', kana: 'ゆっくりはなしてください', ro: 'yukkuri hanashite kudasai', de: 'Sprechen Sie bitte langsam', sit: 'Verstehen',
    notiz: '„te-Form + ください“ ist DIE Bitte-Konstruktion des Japanischen. Merk dir das Muster, nicht nur den Satz.',
    casual: 'ゆっくり話して', anime: '–' },
  { id: 24, jp: '英語が話せますか', kana: 'えいごがはなせますか', ro: 'eigo ga hanasemasu ka', de: 'Sprechen Sie Englisch?', sit: 'Verstehen',
    notiz: '話せる = „sprechen können“ (Potentialform von 話す).', casual: '英語話せる？', anime: '–' },

  // ── Reagieren ───────────────────────────────────────────────────────────
  { id: 25, jp: 'そうですね', kana: 'そうですね', ro: 'sō desu ne', de: 'Ja, genau / Stimmt / Naja …', sit: 'Reagieren',
    notiz: 'Das Schweizer Taschenmesser der japanischen Konversation: Zustimmung, Nachdenkpause und Höflichkeitsfüllsel zugleich.',
    casual: 'そうだね / そうそう',
    anime: 'In gefühlt jedem zweiten Dialog. Wenn du nichts zu sagen weißt: そうですね.' },
  { id: 26, jp: '大丈夫です', kana: 'だいじょうぶです', ro: 'daijōbu desu', de: 'Alles in Ordnung / Nein danke', sit: 'Reagieren',
    notiz: 'Achtung, doppeldeutig: auf ein Angebot hin heißt es meist höflich „nein danke“.',
    casual: '大丈夫 / 平気 (heiki)',
    anime: 'Der Satz nach jedem Sturz, jedem Treffer, jeder Explosion. Meistens gelogen.' },
  { id: 27, jp: 'なるほど', kana: 'なるほど', ro: 'naruhodo', de: 'Ach so / Verstehe', sit: 'Reagieren',
    notiz: 'Signalisiert, dass du folgst. Sehr sympathisch im Gespräch.', casual: 'なるほど',
    anime: 'Der Detektiv-Laut schlechthin – in jeder Erklärszene.' },
  { id: 28, jp: 'すごいです', kana: 'すごいです', ro: 'sugoi desu', de: 'Wow, krass!', sit: 'Reagieren',
    notiz: 'Funktioniert für Bewunderung jeder Art.', casual: 'すごい / すげー (sugē)',
    anime: 'すげー ist die männlich-gedehnte Version. Kommt in Shōnen-Kampfszenen im Minutentakt.' },
  { id: 29, jp: 'やばい', kana: 'やばい', ro: 'yabai', de: 'Heftig! (positiv wie negativ)', sit: 'Reagieren',
    notiz: 'Umgangssprache. Ursprünglich „gefährlich“, heute auch „geil“. Wie das deutsche „krass“.',
    casual: 'やばい / やべー',
    anime: 'Das Jugendwort Nummer eins in modernen Anime. Im Büro besser vermeiden.' },
  { id: 30, jp: 'かわいいです', kana: 'かわいいです', ro: 'kawaii desu', de: 'Süß / niedlich', sit: 'Reagieren',
    notiz: 'Nicht mit 怖い (kowai, „gruselig“) verwechseln – die Lautähnlichkeit hat schon viele Gespräche entgleisen lassen.',
    casual: 'かわいい', anime: 'Braucht keine Quelle.' },
  { id: 31, jp: 'うそ！', kana: 'うそ！', ro: 'uso!', de: 'Nicht dein Ernst!', sit: 'Reagieren',
    notiz: 'Wörtlich „Lüge!“, gemeint ist Ungläubigkeit – kein Vorwurf.', casual: 'うそ！/ まじで？ (maji de?)',
    anime: 'まじで？ = „echt jetzt?“. Der Reaktionslaut der modernen Anime-Jugend.' },
  { id: 32, jp: '楽しみです', kana: 'たのしみです', ro: 'tanoshimi desu', de: 'Ich freue mich darauf', sit: 'Reagieren',
    notiz: 'Sehr nützlich am Ende einer Verabredung.', casual: '楽しみ', anime: '–' },

  // ── Essen & Konbini ─────────────────────────────────────────────────────
  { id: 33, jp: 'いただきます', kana: 'いただきます', ro: 'itadakimasu', de: 'Vor dem Essen: „Ich nehme dankend an“', sit: 'Essen & Konbini',
    notiz: 'Kein „Guten Appetit“, sondern Dank an alle, die zum Essen beigetragen haben – bis hin zum Tier und zur Pflanze.',
    casual: 'いただきます (gilt in jeder Situation)',
    anime: 'In jeder Essensszene, mit zusammengelegten Händen. Bei Luffy in One Piece meist ohne.' },
  { id: 34, jp: 'ごちそうさまでした', kana: 'ごちそうさまでした', ro: 'gochisōsama deshita', de: 'Nach dem Essen: „Es war ein Festmahl“', sit: 'Essen & Konbini',
    notiz: 'Sagst du auch im Restaurant beim Rausgehen zum Personal.', casual: 'ごちそうさま',
    anime: 'Zusammen mit いただきます das Klammerpaar jeder Essensszene.' },
  { id: 35, jp: 'おいしいです', kana: 'おいしいです', ro: 'oishii desu', de: 'Das schmeckt gut', sit: 'Essen & Konbini',
    notiz: '–', casual: 'おいしい / うまい (umai)',
    anime: 'うまい！ ist die maskuline Variante – der Standardausruf in Food-Anime und bei jedem Shōnen-Helden am Ramen-Stand.' },
  { id: 36, jp: 'これをください', kana: 'これをください', ro: 'kore o kudasai', de: 'Das hier bitte', sit: 'Essen & Konbini',
    notiz: 'Mit Zeigefinger kombinierbar und damit unschlagbar. を markiert das Objekt.',
    casual: 'これください', anime: '–' },
  { id: 37, jp: 'いくらですか', kana: 'いくらですか', ro: 'ikura desu ka', de: 'Was kostet das?', sit: 'Essen & Konbini',
    notiz: 'いくら heißt „wie viel“ – und ist zufällig auch Lachskaviar. Kontext entscheidet.',
    casual: 'いくら？', anime: '–' },
  { id: 38, jp: 'お会計お願いします', kana: 'おかいけいおねがいします', ro: 'okaikei onegaishimasu', de: 'Die Rechnung bitte', sit: 'Essen & Konbini',
    notiz: 'In Japan zahlt man oft vorne an der Kasse, nicht am Tisch. Trinkgeld gibt es nicht.',
    casual: 'お会計で', anime: '–' },
  { id: 39, jp: '袋はいりません', kana: 'ふくろはいりません', ro: 'fukuro wa irimasen', de: 'Ich brauche keine Tüte', sit: 'Essen & Konbini',
    notiz: 'Tüten kosten seit 2020 überall Geld – die Frage kommt an jeder Konbini-Kasse.',
    casual: '袋いらないです', anime: '–' },
  { id: 40, jp: '温めますか', kana: 'あたためますか', ro: 'atatamemasu ka', de: '„Soll ich es aufwärmen?“ (was DU gefragt wirst)', sit: 'Essen & Konbini',
    notiz: 'Kommt an jeder Konbini-Kasse bei Fertiggerichten. Antwort: はい、お願いします oder 大丈夫です.',
    casual: '–', anime: '–' },
  { id: 41, jp: 'とりあえずビール', kana: 'とりあえずビール', ro: 'toriaezu bīru', de: '„Erst mal ein Bier“', sit: 'Essen & Konbini',
    notiz: 'Der rituelle erste Satz in der Izakaya. とりあえず = „fürs Erste“.',
    casual: 'とりあえず生 (nama) – „erst mal ein Fassbier“',
    anime: 'Der Standard-Einstieg jeder Feierabendszene mit erwachsenen Figuren.' },

  // ── Fragen ──────────────────────────────────────────────────────────────
  { id: 42, jp: 'これは何ですか', kana: 'これはなんですか', ro: 'kore wa nan desu ka', de: 'Was ist das?', sit: 'Fragen',
    notiz: 'これ = das hier (bei mir), それ = das da (bei dir), あれ = das dort (bei keinem von uns).',
    casual: 'これ何？', anime: '–' },
  { id: 43, jp: 'トイレはどこですか', kana: 'トイレはどこですか', ro: 'toire wa doko desu ka', de: 'Wo ist die Toilette?', sit: 'Fragen',
    notiz: 'Der Satz, der jede Reise rettet. どこ = wo.', casual: 'トイレどこ？', anime: '–' },
  { id: 44, jp: '趣味は何ですか', kana: 'しゅみはなんですか', ro: 'shumi wa nan desu ka', de: 'Was sind Ihre Hobbys?', sit: 'Fragen',
    notiz: 'Die japanische Small-Talk-Standardfrage – deutlich häufiger als „Was machst du beruflich?“.',
    casual: '趣味は？', anime: '–' },
  { id: 45, jp: 'アニメが好きです', kana: 'アニメがすきです', ro: 'anime ga suki desu', de: 'Ich mag Anime', sit: 'Fragen',
    notiz: '好き ist grammatisch ein Adjektiv, kein Verb: das Gemochte steht mit が.',
    casual: 'アニメ好き',
    anime: 'Kleiner Hinweis: In Japan ist „Anime mögen“ so unauffällig wie „Filme mögen“. Kein Nerd-Bekenntnis.' },
  { id: 46, jp: '写真を撮るのが好きです', kana: 'しゃしんをとるのがすきです', ro: 'shashin o toru no ga suki desu', de: 'Ich fotografiere gern', sit: 'Fragen',
    notiz: 'Verb + の macht aus der Tätigkeit ein Substantiv („das Fotografieren“). Wichtiges Muster.',
    casual: '写真撮るの好き', anime: '–' },
  { id: 47, jp: '今日は暑いですね', kana: 'きょうはあついですね', ro: 'kyō wa atsui desu ne', de: 'Heute ist es heiß, oder?', sit: 'Fragen',
    notiz: 'Wetter ist auch in Japan der Small-Talk-Einstieg. ね am Ende sucht Zustimmung – wie das deutsche „ne?“.',
    casual: '今日暑いね', anime: '–' },
  { id: 48, jp: 'お元気ですか', kana: 'おげんきですか', ro: 'ogenki desu ka', de: 'Wie geht es Ihnen?', sit: 'Fragen',
    notiz: 'Wichtig: NICHT als tägliche Begrüßung wie das englische „How are you“. Nur nach längerer Zeit ohne Kontakt.',
    casual: '元気？', anime: '元気？ unter Freunden nach einer Trennungsphase – ein emotional aufgeladener Satz im Anime.' },

  // ── Verabschieden ───────────────────────────────────────────────────────
  { id: 49, jp: 'じゃあ、また', kana: 'じゃあ、また', ro: 'jā, mata', de: 'Bis dann', sit: 'Verabschieden',
    notiz: 'Der normale Alltagsabschied.', casual: 'じゃあね / またね / バイバイ',
    anime: 'またね mit Winken ist der Schul-Abschied schlechthin.' },
  { id: 50, jp: 'また明日', kana: 'またあした', ro: 'mata ashita', de: 'Bis morgen', sit: 'Verabschieden',
    notiz: '–', casual: 'また明日ね', anime: 'Der letzte Satz vor dem Abspann in jedem Schul-Anime.' },
  { id: 51, jp: 'さようなら', kana: 'さようなら', ro: 'sayōnara', de: 'Leben Sie wohl', sit: 'Verabschieden',
    notiz: 'Achtung – klingt endgültig, fast nach „wir sehen uns nie wieder“. Im Alltag benutzt man es kaum. Schüler sagen es zu Lehrern.',
    casual: '–',
    anime: 'Wenn im Anime さようなら fällt, ist das meist ein dramatischer Abschied für immer. Genau deshalb im Alltag ungeeignet.' },
  { id: 52, jp: 'お先に失礼します', kana: 'おさきにしつれいします', ro: 'osaki ni shitsurei shimasu', de: '„Ich gehe dann schon mal“ (Büro)', sit: 'Verabschieden',
    notiz: 'Wörtlich: „Verzeihen Sie, dass ich vor Ihnen gehe.“ Antwort der Bleibenden: お疲れさまでした.',
    casual: 'お先に', anime: 'Standard in jedem Büro-Anime.' },
  { id: 53, jp: '気をつけて', kana: 'きをつけて', ro: 'ki o tsukete', de: 'Pass auf dich auf', sit: 'Verabschieden',
    notiz: 'Wörtlich „hefte deinen Geist daran“. Sagst du jemandem, der losgeht.',
    casual: '気をつけてね',
    anime: 'Der Satz, den jemand vor der gefährlichen Mission hinterherruft.' },

  // ── Anfeuern ────────────────────────────────────────────────────────────
  { id: 54, jp: '頑張ってください', kana: 'がんばってください', ro: 'ganbatte kudasai', de: 'Gib dein Bestes!', sit: 'Anfeuern',
    notiz: 'Das wichtigste Motivationswort der Sprache. 頑張る = durchhalten, sich anstrengen.',
    casual: '頑張って / 頑張れ！(ganbare)',
    anime: '頑張れ！ ist der Anfeuerungsruf vom Spielfeldrand – in jedem Sport-Anime hunderte Male.' },
  { id: 55, jp: '行きましょう', kana: 'いきましょう', ro: 'ikimashō', de: 'Lass uns gehen / Auf geht’s', sit: 'Anfeuern',
    notiz: 'Die ましょう-Form ist der höfliche Vorschlag: „lasst uns …“.',
    casual: '行こう (ikō) / 行くぞ！(iku zo)',
    anime: '行くぞ！ ist die Kampfansage vor dem Angriff. Das ぞ am Ende ist betont männlich – schön zum Verstehen, nichts zum Nachsprechen.' },
  { id: 56, jp: 'おめでとうございます', kana: 'おめでとうございます', ro: 'omedetō gozaimasu', de: 'Herzlichen Glückwunsch', sit: 'Anfeuern',
    notiz: 'An Neujahr: 明けましておめでとうございます.', casual: 'おめでとう',
    anime: 'Der Satz am Ende jedes Turniersiegs.' },
  { id: 57, jp: 'ちょっと待ってください', kana: 'ちょっとまってください', ro: 'chotto matte kudasai', de: 'Warten Sie bitte kurz', sit: 'Anfeuern',
    notiz: 'ちょっと („ein bisschen“) ist außerdem die höfliche Absage: „ちょっと…“ mit gedehntem Ende heißt schlicht nein.',
    casual: 'ちょっと待って / 待て！(mate)',
    anime: '待て！ ist die schroffe Befehlsform – Kampfszene, nicht Kaffeeküche.' },
  { id: 58, jp: '危ない！', kana: 'あぶない！', ro: 'abunai!', de: 'Vorsicht! / Pass auf!', sit: 'Anfeuern',
    notiz: 'Warnruf. Kurz und laut.', casual: 'あぶない！',
    anime: 'Der Ruf, kurz bevor jemand weggestoßen wird.' },
]

// Kleine Lernpakete: 6er-Häppchen für den Drill, gruppiert nach Situation.
export function phrasenNachSituation() {
  const map = {}
  for (const p of PHRASEN) {
    if (!map[p.sit]) map[p.sit] = []
    map[p.sit].push(p)
  }
  return map
}
