/* Spielinhalte. Neue Einträge einfach in die passende Liste schreiben. */

/* Imposter: Kategorie -> "Wort|Hinweis für den Imposter" */
const WORDS = {
  "Essen & Trinken": `Döner|Hand;Raclette|Winter;Spargel|Saison;Sushi|Reis;Currywurst|Imbiss;Avocado|Kern;Lasagne|Schichten;Brezel|Salz;Popcorn|Hitze;Espresso|klein;Glühwein|kalt;Fondue|Topf;Pommes|Gabel;Ananas|Schale;Knoblauch|Geruch;Nutella|Glas;Mozzarella|weiß;Bubble Tea|Strohhalm;Spätzle|Süden;Tiramisu|Löffel;Wassermelone|Sommer;Schnitzel|flach;Zuckerwatte|klebrig;Honig|Tier;Aperol Spritz|orange;Käsespätzle|Röstzwiebeln;Bratwurst|Grill;Smoothie|Mixer;Croissant|Krümel;Chili|Tränen;Ramen|schlürfen;Pfannkuchen|wenden;Radler|halb;Gurke|grün;Lakritz|Geschmackssache;Müsli|Schüssel;Kaugummi|kauen;Toast Hawaii|Dose;Spiegelei|Pfanne;Mettigel|Oma;Energydrink|Flügel;Marmelade|Frühstück;Falafel|Kugel;Eiswürfel|kalt;Austern|schlucken;Kartoffelsalat|Streit;Zimtschnecke|gerollt;Tequila|Zitrone;Rosinen|umstritten;`.split(';'),
  "Orte": `Flughafen|warten;Sauna|Wärme;Friseur|Spiegel;Fitnessstudio|Vorsätze;Baumarkt|Wochenende;Zahnarzt|Angst;Kino|dunkel;Zoo|Zaun;Autobahnraststätte|Pause;Bibliothek|leise;Berghütte|Aussicht;Escape Room|Rätsel;Freibad|Handtuch;Festivalgelände|Matsch;U-Bahn|Tunnel;Casino|Glück;Campingplatz|Nachbarn;Leuchtturm|Küste;Möbelhaus|Pfeile;Museum|nicht anfassen;Tankstelle|nachts;Kreuzfahrtschiff|Buffet;Standesamt|Unterschrift;Achterbahn|Schlange;Fahrstuhl|Knopf;Dönerladen|nachts;Wartezimmer|Zeitschriften;Dachboden|Staub;Freizeitpark|anstehen;Schrebergarten|Regeln;Waschsalon|Münzen;Schulhof|Pause;Aufzug|Schweigen;Bahnhof|Durchsage;Weinberg|Hang;Parkhaus|Ebene;Krankenhaus|Flur;Kletterhalle|Hände;Spukhaus|knarren;Skihütte|Stiefel;Flohmarkt|handeln;Wüste|Sand;Tropfsteinhöhle|feucht;Eisdiele|Schlange;Tierheim|Augen;Raumstation|eng;Theater|Pause;Aussichtsturm|Treppen;Rastplatz|Autobahn`.split(';'),
  "Dinge": `Regenschirm|vergessen;Fernbedienung|Sofa;Zahnbürste|täglich;Wecker|Morgen;Ladekabel|kurz;Kühlschrank|Licht;Sonnenbrille|Gesicht;Luftmatratze|Luft;Staubsauger|laut;Drohne|oben;Kopfhörer|Ohren;Toaster|springen;Kerze|Stimmung;Koffer|Rollen;Klebeband|Rolle;Föhn|Bad;Schlüssel|Tasche;Bügeleisen|heiß;Hängematte|Bäume;Taschenlampe|dunkel;Rollator|langsam;Gießkanne|Wasser;Waage|Zahl;Diskokugel|glitzern;Schneekugel|schütteln;Wasserwaage|gerade;Lichterkette|Knoten;Schneeschaufel|Einfahrt;Handtuch|reservieren;Korkenzieher|drehen;Teppich|Flecken;Rucksack|Rücken;Rauchmelder|Batterie;Socke|einzeln;Pfanne|Griff;Stempel|Behörde;Magnet|anziehend;Laubbläser|nervt;Türmatte|Eingang;Ohrstöpsel|Schnarchen;Mausefalle|zuschnappen;Fahrradschloss|Code;Spieluhr|Melodie;Zollstock|knicken;Thermoskanne|heiß;Kuckucksuhr|Schwarzwald;Boxsack|Wut;Luftpolsterfolie|Knall;Feuerzeug|verschwinden;Fernglas|weit;Bügelbrett|heiß;Sanduhr|Zeit`.split(';'),
  "Tiere": `Pinguin|Kälte;Giraffe|hoch;Faultier|Zeit;Igel|Garten;Wespe|Sommer;Flamingo|Farbe;Hamster|Rad;Oktopus|Arme;Känguru|springen;Dackel|kurz;Chamäleon|Farbe;Biber|Holz;Fledermaus|Nacht;Qualle|Strand;Papagei|reden;Waschbär|Müll;Eule|Augen;Krokodil|Zähne;Lama|spucken;Mücke|Sommernacht;Maulwurf|unten;Pfau|angeben;Schildkröte|alt;Hai|Film;Ameise|viele;Schnabeltier|seltsam;Goldfisch|Glas;Specht|Kopfschmerzen;Hummel|rund;Esel|stur;Erdmännchen|Wache;Seepferdchen|Papa;Strauß|rennen;Gorilla|Brust;Taube|Stadt;Hirsch|Wand;Koala|schlafen;Zecke|Wiese;Truthahn|Fest;Skorpion|Schuh;Delfin|schlau;Hahn|früh;Nilpferd|unterschätzt;Alpaka|Wolle;Regenwurm|Boden;Wildschwein|Vorgarten;Ziege|Bart;Glühwürmchen|leuchten;Seestern|fünf;Stachelschwein|spitz;Tukan|Schnabel`.split(';'),
  "Leute & Berufe": `Türsteher|Nein;Influencer|Licht;Hausmeister|Schlüssel;Pilot|oben;Fahrlehrer|Bremse;Weihnachtsmann|Jahr;Clown|Farbe;Barkeeper|zuhören;Schiedsrichter|unbeliebt;Schwiegermutter|Besuch;DJ|Knöpfe;Zauberer|Trick;Bestatter|schwarz;Tätowierer|für immer;Pirat|Meer;Trauzeuge|Rede;Paketbote|klingeln;Vermieter|Monat;Astronaut|schweben;Babysitter|Abend;Kontrolleur|Schein;Friseurin|Gespräche;Bademeister|pfeifen;Imker|Anzug;Mitbewohner|Küche;Lokführer|vorne;Steuerberater|Belege;Yogalehrer|atmen;Butler|Tablett;Spion|Tarnung;Kellner|merken;Gärtner|Verdacht;Wahrsagerin|Zukunft;Model|laufen;Archäologe|graben;Bauchredner|Lippen;Förster|Hund;Hebamme|Anfang;Kapitän|Schiff;Stuntman|Ersatz;Müllmann|früh;Richter|Hammer;Nachbar|Paket;Praktikant|Kaffee;Komiker|Publikum;Straßenmusiker|Hut;Schornsteinfeger|Glück;Notar|Unterschrift`.split(';'),
  "Party & Freizeit": `Karaoke|Mut;Kater|Morgen;Bierpong|Tisch;Junggesellenabschied|Gruppe;Silvester|laut;Tanzfläche|Füße;Garderobe|Nummer;Afterhour|spät;Flaschendrehen|Kreis;Tinder|wischen;Polonaise|hintereinander;Fotobox|eng;Kostümparty|verkleidet;Lagerfeuer|Gitarre;Speeddating|Uhr;Wohnzimmerkonzert|nah;Bowling|Schuhe;WG-Party|Küche;Festivalbändchen|Arm;Taxi nach Hause|Ende;Selfie|Arm;Grillabend|Rauch;Minigolf|Bahn;Paintball|blaue Flecken;Spieleabend|Streit;Cocktail|Schirmchen;Limbo|tief;Playlist|Streit;Mottoparty|Kostüm;Festivaldusche|kalt;Dosenwerfen|Pyramide;Geburtstagskuchen|pusten;Bungee-Jumping|Seil;Grillparty|Rauch;Taxifahrt|heim;Whirlpool|Blasen;Tischkicker|drehen;Schnitzeljagd|Hinweis;Karneval|Umzug;Pubcrawl|weiter;Open-Air-Kino|Decke;Trinkspiel|Regeln;Tanzkurs|Partner;Skiurlaub|Muskelkater;Weinprobe|spucken;Nachtclub|Stempel;Escape Room|Rätsel;Flunkyball|Wiese;Silent Disco|Kopfhörer;Pubquiz|Fragen`.split(';'),
  "Länder & Städte": `Italien|Hände;Paris|Liebe;Island|Vulkan;Las Vegas|Lichter;Schweiz|teuer;Japan|höflich;Venedig|Wasser;Mallorca|Eimer;Australien|unten;Ägypten|Dreieck;Berlin|spät;Norwegen|Küste;Rom|alt;Brasilien|tanzen;Amsterdam|Fahrrad;London|Regen;Türkei|Bazar;New York|gelb;Mexiko|scharf;Wien|Kaffee;Hamburg|Hafen;Kanada|Ahorn;Griechenland|Inseln;Indien|Gewürze;Dubai|hoch;Spanien|spät essen;Prag|Brücke;Köln|jeck;Kuba|Zigarre;Thailand|Tempel;Irland|grün;Finnland|schwitzen;München|Bier;Marokko|Tee;Barcelona|bunt;Südkorea|Pop;Kroatien|Küste;Budapest|Bäder;Portugal|Kacheln;Schottland|Rock;Los Angeles|Schild;Neuseeland|Schafe;Dänemark|Steine;Lissabon|steil;Peru|hoch oben;Marrakesch|Markt`.split(';'),
  "Schule & Arbeit": `Klassenfahrt|Bus;Spickzettel|klein;Betriebsfeier|peinlich;Kopierer|Stau;Kantine|Tablett;Homeoffice|Jogginghose;Meeting|E-Mail;Sportunterricht|Umkleide;Zeugnis|Eltern;Gehaltserhöhung|fragen;Referat|Karteikarten;Praktikum|kurz;Kündigung|Brief;Tafel|quietschen;Hausaufgaben|Hund;Mathearbeit|schwitzen;Bürostuhl|Rollen;Feierabend|Uhr;Schulranzen|schwer;Videokonferenz|stumm;Abiball|Kleid;Krankmeldung|Montag;Nachsitzen|Strafe;Drucker|Hass;Pausenbrot|tauschen;Elternabend|kleine Stühle;Bewerbungsgespräch|Hemd;Überstunden|dunkel;Pausenhof|Lärm;Kaffeeküche|Klatsch;Vertretungslehrer|Film;Gehaltsabrechnung|Zahlen;Schließfach|Zahlen;Klassensprecher|Wahl;Praktikant|Kaffee;Passwort|vergessen;Teamevent|gezwungen;Geodreieck|zerbrochen;Firmenwagen|Schlüssel;Probezeit|Monate;Vokabeltest|gestern Abend;Schulkiosk|Schlange;Visitenkarte|Tasche;Gruppenarbeit|einer;Urlaubsantrag|Unterschrift;`.split(';'),
  "Winter & Weihnachten": `Schneemann|Karotte;Weihnachtsmarkt|Gedränge;Schlitten|Hügel;Plätzchen|Dose;Tannenbaum|Nadeln;Schneeballschlacht|nass;Weihnachtsgans|Ofen;Eiskratzer|morgens;Christkind|Fenster;Lebkuchen|Haus;Krippenspiel|Rolle;Handschuhe|verlieren;Eisblume|Scheibe;Wunschzettel|schreiben;Schlittschuhe|wackelig;Adventskranz|vier;Rentier|Nase;Bleigießen|deuten;Kaminfeuer|knistern;Weihnachtspullover|hässlich;Lawine|Berg;Punsch|dampfen;Eiszapfen|spitz;Wichtelgeschenk|unbrauchbar;Mütze|Frisur;Nikolaus|Stiefel;Schneepflug|früh;Wärmflasche|Bett;Weihnachtsmann|Bart;Skilift|Bügel;Heizung|teuer;Kartoffelsalat|Streit;Geschenkpapier|Klebeband;Mistelzweig|Kuss;Iglu|rund;Glatteis|Gips;Schal|Oma;Kerze|Feuerwehr;Rodelbahn|Kurve;Winterreifen|Termin;Heiße Schokolade|Haube;Raclettepfännchen|warten;Schneesturm|blind;Lichterkette|verheddert;Umtausch|Januar;Christstollen|Puderzucker;Handwärmer|Tasche`.split(';'),
  "Gefühle & Alltag": `Lampenfieber|Bühne;Déjà-vu|nochmal;Heimweh|weg;Langeweile|Decke;Schadenfreude|Sturz;Liebeskummer|Eis;Vorfreude|Tage;Höhenangst|Knie;Ausrede|Bahn;Niesen|dreimal;Schnarchen|Stoß;Mittagsschlaf|zu lang;Diät|Montag;Montagmorgen|Wecker;Funkloch|Dorf;Regenschauer|unpassend;Stromausfall|Kerzen;Frühjahrsputz|Fenster;Gänsehaut|Arme;Kitzeln|Füße;Eifersucht|Handy;Peinliche Stille|räuspern;Glücksbringer|Tasche;Albtraum|fallen;Gähnen|ansteckend;Muskelkater|Treppe;Nervosität|Hände;Einkaufszettel|zu Hause;Ohrwurm|Endlosschleife;Fernweh|Karte;Verschlafen|Panik;Neid|Nachbar;Zahnschmerzen|Backe;Wäscheberg|Stuhl;Erleichterung|ausatmen;Paketbote|Klingel;Müllabfuhr|Dienstag;Stau|Radio;Überraschung|Tür;Reue|nächster Tag;Trotz|Fuß;Parkplatzsuche|Kreis;Aufschieben|morgen;Schlüssel verloren|Tasche;Lachanfall|Bauch;Heißhunger|nachts;Tagträumen|Fenster`.split(';')
};

/* Imposter mit Fragen: "Frage der Gruppe|Frage des Imposters" */
const PAARE = `Wie viele Stunden schläfst du an einem freien Tag?|Wie viele Stunden am Tag bist du am Handy?
Was würdest du auf eine einsame Insel mitnehmen?|Was hast du immer im Rucksack oder in der Tasche?
Welches Tier wärst du gern?|Welches Tier findest du am ekligsten?
Wohin würdest du morgen in den Urlaub fliegen?|In welchem Land würdest du auf keinen Fall wohnen wollen?
Was isst du, wenn du verkatert bist?|Was isst du beim ersten Date?
Welcher Promi soll dich im Film spielen?|Mit welchem Promi würdest du nie im Fahrstuhl feststecken wollen?
Wie viel gibst du höchstens für ein Paar Schuhe aus?|Wie viel gibst du an einem guten Partyabend aus?
Was machst du als Erstes nach dem Aufstehen?|Was machst du als Letztes vor dem Schlafen?
Welches Lied läuft bei deiner Hochzeit?|Welches Lied kannst du nicht mehr hören?
In welchem Alter sollte man spätestens ausziehen?|In welchem Alter ist man offiziell alt?
Wer aus der Runde überlebt eine Zombie-Apokalypse?|Wer aus der Runde würde sich im Supermarkt verlaufen?
Wer aus der Runde wird zuerst heiraten?|Wer aus der Runde wird zuerst Ärger mit der Polizei haben?
Was ist der perfekte Snack fürs Kino?|Was isst du heimlich nachts?
Welche Superkraft hättest du gern?|Was kannst du besser als alle anderen hier?
Was nervt dich am meisten in der Bahn?|Was nervt dich am meisten im Büro oder in der Schule?
Wie lange duschst du in Minuten?|Wie lange brauchst du morgens im Bad in Minuten?
Was wäre dein Name als Superheld?|Was wäre dein Name als Schlagerstar?
Was würdest du mit einer Million kaufen?|Was würdest du mit 100 Euro kaufen?
Was sagst du, wenn du zu spät kommst?|Was sagst du, wenn du ein Geschenk nicht magst?
Welchen Beruf hättest du als Kind gern gehabt?|Welchen Beruf würdest du nicht mal für viel Geld machen?
Was darf auf keiner Party fehlen?|Was darf in keinem Kühlschrank fehlen?
Wie viele Biere verträgst du?|Wie viele Tassen Kaffee trinkst du in der Woche?
Welche App löschst du nie?|Welche App ist dir peinlich?
Was machst du bei Stromausfall?|Was machst du an einem verregneten Sonntag?
Welche Farbe hätte dein Traumauto?|Welche Farbe hat dein Lieblingspullover?
Was ist ein gutes Geschenk für deine Mutter?|Was ist ein gutes Geschenk für deinen Chef?
Wovor hattest du als Kind Angst?|Wovor hast du heute noch Angst?
Welche drei Dinge rettest du aus der brennenden Wohnung?|Welche drei Dinge packst du zuerst in den Koffer?
Wie viele Kissen liegen auf deinem Bett?|Wie viele Jacken besitzt du?
Was ist die schlechteste Pizza-Zutat?|Was ist die beste Pizza-Zutat?
Was war dein schlechtestes Schulfach?|Was war dein liebstes Schulfach?
Wen rufst du nachts um drei an?|Wen würdest du nie nach Hilfe fragen?
Was tust du, wenn dich niemand sieht?|Was tust du, wenn dir langweilig ist?
Wie viel Trinkgeld gibst du bei 50 Euro?|Wie viel Geld hast du gerade bar dabei?
Was macht jemanden sofort sympathisch?|Was macht jemanden sofort attraktiv?
Was ist ein Trennungsgrund?|Was nervt dich an Mitbewohnern?
Wie viele Kinder sind perfekt?|Wie viele Haustiere sind perfekt?
Welche Serie könntest du immer wieder sehen?|Welche Serie wird völlig überschätzt?
Welches Essen könntest du jeden Tag essen?|Welches Essen kannst du am besten kochen?
Um wie viel Uhr sollte eine Party anfangen?|Um wie viel Uhr gehst du am Wochenende ins Bett?
Was ist die beste Ausrede, um abzusagen?|Was ist die beste Ausrede fürs Zuspätkommen?
Welche Eigenschaft magst du an dir?|Welche Eigenschaft suchst du bei anderen?
Was hast du zuletzt gegoogelt?|Was hast du zuletzt gekauft?
Womit kann man dich bestechen?|Womit kann man dich auf die Palme bringen?
Was würdest du als Bundeskanzler zuerst ändern?|Was würdest du an deiner Stadt ändern?
Welcher Geruch macht dich glücklich?|Welcher Geruch ist unerträglich?
Wie viele Kilometer läufst du ohne Pause?|Wie viele Liegestütze schaffst du?
Welche Sportart würdest du bei Olympia gewinnen?|Welche Sportart ist die langweiligste?
Was wäre der Titel deiner Autobiografie?|Was wäre dein Motto für dieses Jahr?
Was ist dein größter Fehlkauf?|Was ist dein liebster Besitz?
In welchem Jahrzehnt hättest du gern gelebt?|In welchem Jahrzehnt gab es die schlimmste Mode?
Was machst du beim Warten?|Was machst du auf der Toilette?
Was gehört auf eine perfekte Grillparty?|Was gehört zu einem perfekten Picknick?
Welches Wort benutzt du zu oft?|Welches Wort hasst du?
Wie viele Nachrichten sind bei dir ungelesen?|Wie viele Fotos sind auf deinem Handy?
Mit wem hier würdest du ein Unternehmen gründen?|Mit wem hier würdest du eine Bank ausrauben?
Wer hier kocht am besten?|Wer hier würde sogar Nudeln anbrennen lassen?
Was würdest du nie teilen?|Was würdest du nie verleihen?
Was ist typisch deutsch?|Was ist typisch für deine Familie?
Was ist der beste Teil von Weihnachten?|Was ist der beste Teil vom Sommer?
Was ist das Erste, das du in einer fremden Wohnung anschaust?|Was räumst du als Erstes weg, wenn Besuch kommt?
Wie viele Wecker stellst du dir?|Wie viele Tabs sind bei dir offen?
Welchen Film hast du am häufigsten gesehen?|Bei welchem Film musstest du weinen?
Was würdest du auf einem Flohmarkt verkaufen?|Was würdest du auf einem Flohmarkt sofort kaufen?
Welche Regel würdest du in jeder WG einführen?|Welche Regel würdest du im Flugzeug einführen?
Was hast du als Kind gesammelt?|Was hast du als Kind kaputt gemacht?
Wie lange hältst du es ohne Handy aus?|Wie lange hältst du es ohne Süßes aus?
Welches Essen schmeckt am nächsten Morgen besser?|Welches Essen bestellst du immer?
Was machst du im Fahrstuhl mit Fremden?|Was machst du im Wartezimmer?
Welches Geräusch macht dich wahnsinnig?|Welches Geräusch beruhigt dich?
Was wäre dein Fach als Lehrer?|Was wäre deine Aufgabe auf einem Piratenschiff?
Was steht auf deinem Grabstein?|Was steht in deinem Dating-Profil?
Womit würdest du berühmt werden?|Womit würdest du in den Nachrichten landen?
Was ist der beste Grund, früh aufzustehen?|Was ist der beste Grund, im Bett zu bleiben?
Welches Möbelstück ist dir am wichtigsten?|Welches Möbelstück würdest du nie gebraucht kaufen?
Wie viel darf ein Haarschnitt kosten?|Wie viel darf ein Abendessen zu zweit kosten?
Welche Jahreszeit ist die beste?|In welcher Jahreszeit würdest du heiraten?
Was kaufst du immer zu viel ein?|Was vergisst du immer beim Einkaufen?
Welchen Trend verstehst du nicht?|Welchen Trend hast du selbst mitgemacht?
Welcher Ort in der Stadt ist dein liebster?|Wo triffst du dich zum ersten Date?
Was würdest du einen Tag lang als Unsichtbarer tun?|Was würdest du am letzten Tag der Welt tun?
Welches Wort beschreibt deine Woche?|Welches Wort beschreibt deinen Kleidungsstil?
Was bringst du zu einer Einweihungsparty mit?|Was bringst du aus jedem Urlaub mit?
Bei welchem Spiel bist du ein schlechter Verlierer?|In welchem Spiel bist du unschlagbar?
Was machst du, wenn du nicht schlafen kannst?|Was machst du auf einer langen Autofahrt?
Welche Schlagzeile würdest du gern lesen?|Welche Schlagzeile würde über dich geschrieben?
Welches Tier wäre ein guter Chef?|Welches Tier wäre ein guter Mitbewohner?
Was trinkst du morgens?|Was trinkst du auf einer Hochzeit?
Was kannst du auswendig?|Was kannst du dir nie merken?
Welchen Laden vermisst du?|In welchem Laden gibst du zu viel Geld aus?
Wie oft putzt du deine Wohnung im Monat?|Wie oft gehst du im Monat feiern?
Was bestellst du immer beim Döner?|Was bestellst du immer im Restaurant?
Was ist dein liebstes Partyspiel?|Was ist dein liebstes Brettspiel?
Welches Tier wäre der schlechteste Mitbewohner?|Welches Tier wäre der beste Türsteher?
Welcher Geruch erinnert dich an deine Kindheit?|Welcher Geruch macht dir Hunger?
Was nimmst du immer in den Urlaub mit?|Was nimmst du immer auf ein Festival mit?
Was wäre dein Beruf im Mittelalter?|Was wäre dein Beruf in einem Zirkus?
Welcher Gegenstand liegt neben deinem Bett?|Welcher Gegenstand liegt in deinem Auto oder Rucksack?
Wie viel Geld hast du gerade bar dabei?|Wie viel gibst du an einem guten Abend aus?
Was ist die schlechteste Farbe für ein Auto?|Was ist die schlechteste Farbe für ein Sofa?
Welches Essen ist völlig überbewertet?|Welches Essen magst du überhaupt nicht?
Was wäre ein schlechter Name für ein Kind?|Was wäre ein schlechter Name für einen Hund?
Welcher Ort ist perfekt für ein erstes Date?|Welcher Ort ist perfekt, um Schluss zu machen?
Was ist dein schlechtestes Talent?|Was ist dein heimliches Talent?
Wie viele Minuten zu spät ist noch okay?|Wie viele Minuten wartest du auf jemanden, bevor du gehst?
Was gehört auf jedes Sandwich?|Was gehört auf jede Pizza?
Was sagst du, wenn du den Namen von jemandem vergessen hast?|Was sagst du, wenn du jemanden nicht verstanden hast?
Welches Geräusch hasst du am meisten?|Welches Geräusch weckt dich sofort auf?
Was würdest du als Erstes verbieten?|Was würdest du als Erstes kostenlos machen?
Welche Sprache würdest du gern sofort können?|In welchem Land würdest du gern ein Jahr leben?
Welcher Wochentag ist der schlimmste?|Welcher Wochentag ist der beste zum Feiern?
Was würdest du nie online bestellen?|Was hast du zuletzt online bestellt?
Wie viele Stunden dauert die perfekte Wanderung?|Wie viele Stunden dauert der perfekte Filmabend?
Welches Küchengerät brauchst du wirklich?|Welches Küchengerät ist völlig unnötig?
Was ist das beste Katerfrühstück?|Was ist das beste Sonntagsfrühstück?
Wofür bist du zu alt?|Wofür bist du zu jung?
Was ist die beste Jahreszeit?|In welchem Monat würdest du heiraten?`.split('\n');

/* Tabu: "Begriff|verboten,verboten,…"  (5 verbotene Wörter) */
const TABU = `Muskelkater|Sport,weh,Training,Schmerz,Tag danach
Fahrschule|Auto,Führerschein,Lehrer,Prüfung,lernen
Heimweh|zu Hause,vermissen,weg,traurig,Urlaub
Schwiegereltern|Partner,Eltern,heiraten,Familie,Besuch
Netflix|Serie,Film,streamen,gucken,Abo
Handyvertrag|Telefon,Monat,kündigen,Anbieter,Internet
Trinkgeld|Restaurant,Kellner,zahlen,geben,Prozent
Sonnenbrand|rot,Haut,Creme,Strand,heiß
Steuererklärung|Finanzamt,Geld,zurück,Jahr,Formular
Umzugskarton|Wohnung,packen,Pappe,Kiste,tragen
Fremdschämen|peinlich,andere,Situation,rot,unangenehm
Kaffeemaschine|trinken,Bohnen,morgens,Knopf,Koffein
Blind Date|treffen,kennen,Liebe,Unbekannter,sehen
Ohrwurm|Lied,Kopf,Musik,hören,singen
Feierabend|Arbeit,Schluss,nach Hause,Bier,fertig
Parkplatz|Auto,suchen,stehen,Lücke,Stadt
Eifersucht|Beziehung,fremd,Freundin,Freund,Gefühl
WG-Zimmer|wohnen,Mitbewohner,Küche,Miete,Studenten
Bahnstreik|Zug,Lokführer,fahren,Verspätung,Gewerkschaft
Schnäppchen|billig,günstig,kaufen,Angebot,Rabatt
Midlife-Crisis|Alter,Mann,vierzig,Motorrad,Mitte
Augenringe|müde,schlafen,dunkel,Gesicht,Nacht
Gruppenchat|WhatsApp,Nachricht,schreiben,Handy,Leute
Achselschweiß|nass,Arm,Deo,riechen,Sport
Lampenfieber|Bühne,nervös,Auftritt,Angst,aufgeregt
Schnapsidee|Alkohol,blöd,Einfall,betrunken,Plan
Zebrastreifen|Straße,Fußgänger,schwarz,weiß,Auto
Fettnäpfchen|treten,peinlich,sagen,falsch,Fuß
Kassenbon|einkaufen,Supermarkt,Zettel,zahlen,Papier
Warteschleife|Telefon,Musik,Hotline,anrufen,Mitarbeiter
Vorstellungsgespräch|Job,Bewerbung,Firma,Fragen,Anzug
Sprachnachricht|WhatsApp,reden,aufnehmen,anhören,lang
Hochzeitstorte|Braut,essen,Kuchen,anschneiden,Etagen
Mittagsschlaf|müde,Bett,Pause,Kinder,hinlegen
Kopfkissen|Bett,schlafen,weich,Decke,Nacht
Katzenvideo|Tier,Internet,YouTube,süß,lustig
Sixpack|Bauch,Muskeln,Bier,trainieren,sechs
Autopanne|kaputt,liegen bleiben,ADAC,Werkstatt,Reifen
Spoiler|Film,Ende,verraten,Serie,Auto
Pfandflasche|Automat,Geld,zurück,leer,Supermarkt
Frühjahrsputz|sauber,Wohnung,Fenster,Jahreszeit,aufräumen
Schwarzfahren|Ticket,Bus,Bahn,Kontrolleur,Strafe
Montag|Woche,Tag,Anfang,Wochenende,Arbeit
Stau|Autobahn,Auto,stehen,Ferien,Verkehr
Vollmond|Himmel,Nacht,rund,Werwolf,hell
Adventskalender|Dezember,Türchen,Schokolade,Weihnachten,24
Wichteln|Geschenk,Weihnachten,ziehen,Zettel,Kollegen
Tatort|Sonntag,Krimi,Kommissar,Fernsehen,Mord
Brettspiel|Würfel,Monopoly,Figuren,Tisch,gewinnen
Smalltalk|reden,Wetter,Gespräch,fremd,kurz
Fernbeziehung|weit,Liebe,Stadt,sehen,Partner
Elternabend|Schule,Lehrer,Kinder,Mütter,Klasse
Hausschuhe|Füße,warm,anziehen,Boden,Pantoffeln
Bauchgefühl|spüren,Entscheidung,Intuition,Magen,Kopf
Nachtbus|spät,fahren,Party,Haltestelle,heim
Einkaufswagen|Supermarkt,schieben,Euro,Chip,Rollen
Lebensmittelvergiftung|essen,krank,schlecht,Magen,verdorben
Heißluftballon|fliegen,Korb,Himmel,Feuer,oben
Klassentreffen|Schule,früher,wiedersehen,Jahre,Mitschüler
Schwimmflügel|Kind,Wasser,Arme,aufblasen,Bad
Zaubertrick|Magier,Karten,Hase,verschwinden,Hut
Kneipenquiz|Fragen,Bier,raten,Team,Bar
Dachterrasse|oben,Haus,draußen,Balkon,Aussicht
Mückenstich|jucken,Insekt,Sommer,Haut,kratzen
Glückskeks|China,Spruch,Zettel,Zukunft,essen
Weisheitszahn|Zahnarzt,ziehen,Mund,Backe,hinten
Fußballstadion|Tor,Fans,Bundesliga,Rasen,Spiel
Bademantel|Handtuch,anziehen,Dusche,Sauna,Gürtel
Führerscheinfoto|Bild,Ausweis,Auto,alt,peinlich
Horoskop|Sterne,Zeichen,Zeitung,Zukunft,Löwe
Kettenbrief|weiterleiten,Nachricht,Unglück,WhatsApp,schicken
Koffeinschock|Kaffee,Energy,wach,zittern,viel
Dating-App|Tinder,wischen,Match,kennenlernen,Handy
Klimaanlage|kalt,Sommer,Luft,Büro,kühlen
Schadenfreude|lachen,andere,Pech,Unglück,gemein
Zahnseide|Mund,Faden,putzen,dazwischen,Karies
Pyjamaparty|schlafen,Mädchen,Nacht,Übernachtung,Kissen
Passwort|geheim,einloggen,vergessen,Zeichen,Computer
Hotelfrühstück|Buffet,Morgen,Urlaub,Brötchen,essen
Rückwärtsgang|Auto,hinten,fahren,einparken,schalten
Überstunden|Arbeit,länger,Chef,bezahlt,Büro
Karaokebar|singen,Mikrofon,Lied,Text,Bühne
Wackelpudding|grün,essen,Götterspeise,süß,zittern
Bandscheibe|Rücken,Schmerz,Vorfall,Wirbel,heben
Freundschaftsarmband|knüpfen,beste,Handgelenk,bunt,schenken
Türklinke|öffnen,Hand,Griff,runterdrücken,Eingang
Kirmes|Karussell,Lose,Zuckerwatte,Autoscooter,Dorf
Seekrank|Schiff,Wellen,übel,Meer,Boot
Neujahrsvorsatz|Januar,aufhören,Silvester,abnehmen,vornehmen
Reißverschluss|Jacke,Hose,zu,Zähne,offen
Einweihungsparty|Wohnung,neu,Umzug,feiern,Brot
Sandburg|Strand,bauen,Schaufel,Kinder,Meer
Bungee-Jumping|springen,Seil,Brücke,Mut,Gummi
Schluckauf|hicks,Luft anhalten,erschrecken,Glas,Zwerchfell
Kassenschlange|warten,Supermarkt,anstellen,zahlen,Menschen
Tupperdose|Plastik,Essen,Deckel,Reste,aufbewahren
Wärmflasche|Bett,Bauch,Wasser,Gummi,kalt
Poetry Slam|Gedicht,Bühne,vortragen,Text,reimen
Druckerpatrone|Farbe,Tinte,Papier,leer,teuer
Gänsehaut|frieren,Arm,Musik,Haare,Gefühl
WLAN-Router|Internet,Kabel,Blinken,Passwort,Verbindung
Systemneustart|Computer,an,aus,hilft,hochfahren
Couchpotato|faul,Sofa,Fernseher,liegen,Kartoffel
Dosenbier|Alkohol,trinken,Blech,öffnen,Festival
Lieferdienst|Pizza,bestellen,bringen,Essen,App
Photobomb|Bild,Hintergrund,Kamera,rein,Selfie
Aufzugmusik|Fahrstuhl,Lied,hoch,leise,Hintergrund
Resteessen|übrig,Kühlschrank,gestern,aufwärmen,kochen
Schlüsseldienst|Tür,ausgesperrt,öffnen,teuer,Schloss
Kühlschrankmagnet|Tür,Urlaub,haften,Zettel,Küche
Sommerloch|Hitze,Nachrichten,Juli,leer,Jahreszeit
Waschmaschine|Kleidung,sauber,schleudern,Trommel,Socken
Schulabschluss|Zeugnis,Abitur,fertig,Prüfung,Ball
Parkschein|Automat,Auto,zahlen,Knöllchen,Zettel
Ladendieb|klauen,Kaufhaus,Detektiv,stehlen,Tasche
Bettdecke|schlafen,warm,Kissen,zudecken,Bezug
Straßenbahn|Schienen,fahren,Haltestelle,Stadt,Ticket
Zahnpasta|Tube,Bürste,Minze,weiß,Mund
Lottogewinn|Zahlen,Million,reich,Glück,sechs
Flugangst|Flugzeug,oben,abstürzen,Turbulenzen,fürchten
Nachbarschaftsstreit|Garten,Zaun,laut,Hecke,nebenan
Geburtstagslied|singen,Torte,Kerzen,Happy,gratulieren
Sonnenuntergang|Abend,Himmel,rot,Meer,romantisch
Rolltreppe|hoch,Kaufhaus,stehen,Stufen,fahren
Einschlafhilfe|Schäfchen,zählen,Bett,müde,Nacht
Spülmaschine|Geschirr,Teller,ausräumen,Tab,Küche
Schneeballschlacht|Winter,werfen,kalt,weiß,Kugel
Urlaubsfoto|Strand,Kamera,Selfie,verreisen,zeigen
Fahrkartenkontrolle|Zug,Ticket,schwarz,Schaffner,zeigen
Haarausfall|Glatze,Kopf,Mann,Alter,Bürste
Stammkneipe|Bier,immer,Wirt,Theke,gehen
Pokerface|Karten,Gesicht,bluffen,Gefühle,Lady Gaga
Schlafanzug|Bett,Nacht,anziehen,Hose,Pyjama
Führerschein|fahren,Auto,Prüfung,Karte,Schule
Hausmittel|krank,Oma,Tee,Erkältung,Zwiebel
Kofferband|Flughafen,Gepäck,warten,drehen,Reise
Eiskaffee|Sommer,kalt,Sahne,Vanille,trinken
Tapetenwechsel|Wand,Urlaub,neu,kleben,raus
Feuerlöscher|brennen,rot,Schaum,Notfall,Wand
Regenbogen|Farben,Himmel,Sonne,Gold,bunt
Gummistiefel|Regen,Füße,Matsch,Pfütze,Schuhe
Nagellack|Finger,Farbe,rot,trocknen,malen
Kaffeefleck|Hemd,braun,verschütten,Tasse,raus
Sommerreifen|Auto,Winter,wechseln,Oktober,Gummi
Kurzschluss|Strom,Sicherung,Kabel,dunkel,Funken
Rucksackreise|Hostel,Asien,Backpacker,billig,wandern
Zeitumstellung|Uhr,Stunde,Sommer,Winter,vor
Selbstgespräch|reden,allein,laut,Kopf,verrückt
Bügelfalte|Hose,heiß,Hemd,glatt,Eisen
Lagerfeuer|Holz,Gitarre,Stockbrot,draußen,brennen
Marktschreier|laut,Fisch,Hamburg,verkaufen,Obst
Rabattcode|Internet,Prozent,sparen,eingeben,Influencer
Zahnlücke|Mund,fehlen,Kind,lachen,vorne
Schminktisch|Spiegel,Lippenstift,Frau,Pinsel,Gesicht
Nachtschicht|arbeiten,dunkel,müde,Krankenhaus,schlafen
Klopapier|Rolle,Toilette,Corona,abwischen,Lagen
Aprilscherz|Monat,erster,reinlegen,Witz,lustig
Barfuß|Schuhe,Füße,Strand,ohne,laufen
Seifenblase|platzen,pusten,Luft,rund,Kinder
Schaukelstuhl|Oma,sitzen,vor,zurück,Veranda
Sternschnuppe|Himmel,wünschen,Nacht,fallen,August
Verlobungsring|Finger,heiraten,Knie,Diamant,fragen
Tiefkühlpizza|Ofen,Käse,gefroren,Supermarkt,Backblech
Fensterputzer|Glas,sauber,Leiter,Wischer,Hochhaus
Schwarzes Schaf|Familie,Tier,anders,Wolle,Farbe
Brückentag|frei,Feiertag,Freitag,Urlaub,lang
Bankräuber|Geld,Maske,Polizei,überfallen,Tresor
Leseratte|Buch,Tier,Bibliothek,viel,Seiten
Blaue Flecken|stoßen,Haut,Schmerz,fallen,Farbe
Angsthase|Tier,fürchten,feige,Ohren,mutig
Kopfkino|Film,vorstellen,Bilder,denken,Fantasie
Baustelle|Straße,Stau,bohren,Helm,Kran
Schnürsenkel|Schuh,binden,Schleife,offen,Knoten
Zugabteil|Bahn,sitzen,sechs,reisen,Tür
Wochenmarkt|Obst,Gemüse,Stand,Samstag,einkaufen
Muttermilch|Baby,Brust,stillen,trinken,Mama
Gewitter|Blitz,Donner,Regen,laut,Wolken
Flaschenpost|Meer,Brief,werfen,Glas,Nachricht
Strohhalm|trinken,Plastik,Cocktail,saugen,Glas
Tanzfläche|Disko,Musik,bewegen,Club,Füße
Ersatzrad|Auto,Platten,Kofferraum,wechseln,Reifen
Zweitwohnung|Haus,Miete,pendeln,Steuer,eins
Schneckenpost|langsam,Brief,Tier,Haus,schicken
Rampensau|Bühne,Tier,auffallen,Publikum,laut
Trostpreis|gewinnen,letzter,verlieren,Schokolade,Platz
Wasserkocher|heiß,Tee,Nudeln,Strom,Küche
Geisterbahn|Kirmes,erschrecken,dunkel,Wagen,Skelett
Handyakku|leer,laden,Kabel,Prozent,Strom
Rauchpause|Zigarette,Arbeit,draußen,Kollegen,Feuer
Fliegengitter|Fenster,Insekten,Mücke,Sommer,Netz
Krabbeltisch|Kaufhaus,billig,wühlen,Angebot,Sachen
Augenbraue|zupfen,Gesicht,Haare,hochziehen,Stirn
Milchzahn|Kind,ausfallen,Zahnfee,Mund,wackeln
Kreditkarte|bezahlen,Plastik,Geld,Bank,Nummer
Eisbrecher|Schiff,kalt,Gespräch,kennenlernen,Arktis
Frühstücksei|Morgen,kochen,Huhn,weich,Salz
Notbremse|Zug,ziehen,anhalten,rot,Gefahr
Pechvogel|Unglück,Tier,immer,schwarz,Donald
Gartenparty|grillen,draußen,Sommer,Lampions,feiern
Bewerbungsfoto|Anzug,lächeln,Job,Kamera,Lebenslauf
Fitnessarmband|Schritte,zählen,Uhr,Sport,Handgelenk
Hundeleine|Gassi,Tier,festhalten,Spaziergang,Halsband
Regentanz|Wetter,Wasser,Bewegung,Ritual,nass
Mitfahrgelegenheit|Auto,Leute,billig,BlaBlaCar,Strecke
Datenvolumen|Internet,Handy,verbraucht,Gigabyte,WLAN
Bildschirmzeit|Handy,Stunden,viel,Tablet,Limit
Update|Handy,neu,installieren,Version,Software
Cloud|Wolke,speichern,Internet,Daten,Fotos
Druckerstau|Papier,Büro,klemmt,Tinte,kaputt
Videocall|Kamera,Zoom,Bildschirm,reden,stumm
Hotelpool|schwimmen,Liege,Handtuch,Urlaub,Wasser
Zuckerschock|süß,Schokolade,viel,aufgedreht,Kinder
Freibadpommes|Sommer,schwimmen,Ketchup,Schranke,Kartoffeln
Festivalzelt|schlafen,Matsch,Camping,Musik,aufbauen
Kontaktlinse|Auge,Brille,sehen,einsetzen,klein
Beichtstuhl|Kirche,Sünde,Pfarrer,sagen,knien
Mondlandung|1969,Rakete,Amerika,Schritt,Astronaut
Zeitreise|Vergangenheit,Zukunft,Maschine,zurück,Film
Vogelperspektive|oben,Tier,sehen,Flugzeug,Blick
Luxusproblem|reich,schlimm,jammern,Geld,Kleinigkeit
Kinderwagen|Baby,schieben,Räder,Eltern,liegen
Schweigeminute|still,Trauer,sechzig,stehen,reden
Hintertür|Haus,raus,vorne,heimlich,offen
Schlafwandler|Nacht,laufen,unbewusst,Bett,Mond
Gefrierbrand|Tiefkühler,Eis,Essen,weiß,alt
Weinkeller|Flasche,trinken,unten,Haus,lagern
Fensterplatz|Flugzeug,rausschauen,Gang,sitzen,Bahn
Ringelpiez|tanzen,anfassen,Kreis,feiern,früher
Kinnhaken|schlagen,Boxen,Faust,Gesicht,K. o.
Sackgasse|Straße,Ende,Schild,wenden,weiter
Ziegenkäse|Tier,Milch,Honig,Salat,riechen
Nachspielzeit|Fußball,Minuten,Schiedsrichter,Ende,neunzig
Schwalbe|Fußball,Vogel,fallen,Elfmeter,Foul
Fanmeile|Fußball,Leinwand,Berlin,WM,Straße
Schlagermove|Musik,Hamburg,bunt,feiern,singen
Bauernhof|Kuh,Tiere,Land,Stall,Traktor
Discofox|tanzen,Schritt,Paar,Schlager,Hochzeit
Kissenschlacht|Bett,Federn,hauen,schlafen,Kinder
Lebenslauf|Bewerbung,Schule,Job,tabellarisch,schreiben
Schmierzettel|Papier,schreiben,Notiz,Mathe,unordentlich
Kellerassel|Tier,krabbeln,feucht,Beine,klein
Schokobrunnen|flüssig,Buffet,Obst,süß,tunken
Zimmerpflanze|gießen,grün,Topf,Wohnung,Blätter
Laufmasche|Strumpfhose,Loch,Bein,reißen,Nylon
Hochstapler|lügen,betrügen,tun als ob,Titel,Kisten
Christbaumkugel|Weihnachten,Tanne,Schmuck,rund,hängen
Bierdeckel|Glas,Kneipe,Pappe,Untersetzer,Wirt
Gipsbein|gebrochen,Krankenhaus,Unterschrift,Krücken,laufen
Tinnitus|Ohr,Piepen,laut,Konzert,hören
Fluchttür|Notausgang,Feuer,grün,raus,Alarm
Spätkauf|Berlin,Laden,nachts,offen,Bier
Bauarbeiterdekolleté|Hose,Po,rutschen,bücken,sehen
Strafzettel|parken,Polizei,Auto,bezahlen,Scheibe
Selfiestick|Foto,Handy,Stange,Tourist,Arm
Hängematte|liegen,Baum,schaukeln,Strand,schlafen
Drehtür|Hotel,Eingang,Kreis,gehen,Glas
Sprungschanze|Ski,Winter,fliegen,Tournee,weit
Luftgitarre|spielen,Rock,Musik,unsichtbar,Hände
Fernbedienung|Fernseher,Sofa,Knopf,umschalten,Batterie
Rührei|Ei,Pfanne,Frühstück,Huhn,braten
Notlüge|Wahrheit,schwindeln,Ausrede,ehrlich,klein
Schaufensterpuppe|Laden,Kleidung,Figur,anziehen,Mode
Backofen|heiß,Küche,Kuchen,Pizza,Grad
Hexenschuss|Rücken,Schmerz,bücken,Arzt,plötzlich
Muttersöhnchen|Mama,Sohn,verwöhnt,zu Hause,Mann
Tretboot|See,Schwan,Füße,Wasser,fahren
Gästeklo|Toilette,Besuch,Wohnung,klein,Bad
Traumdeutung|schlafen,Freud,Nacht,Bedeutung,Psychologe
Ameisenhaufen|Wald,Insekt,krabbeln,klein,Hügel
Schrebergarten|Zaun,Zwerg,Laube,Verein,Gemüse
Kaugummi|kauen,Blase,Mund,Schuh,Atem
Blitzer|Auto,schnell,Foto,Polizei,Tempo
Bauchredner|Puppe,Mund,sprechen,Stimme,Bühne
Nadelstreifen|Anzug,Muster,Banker,Mafia,Linien
Wendeltreppe|Turm,Stufen,rund,hoch,drehen
Butterbrot|Schmiere,essen,Pause,Scheibe,Belag
Fensterbank|Katze,Pflanze,sitzen,Brett,rausschauen
Doppelgänger|ähnlich,Zwilling,gleich,aussehen,Person
Bademeister|Schwimmbad,Pfeife,Becken,retten,Rand
Zeitlupe|langsam,Film,Tor,Wiederholung,schnell
Riesenrad|Kirmes,hoch,Gondel,drehen,Aussicht
Sockenpaar|Füße,zwei,Waschmaschine,verschwinden,anziehen
Hochstuhl|Kind,Baby,sitzen,essen,Restaurant
Maulwurf|blind,Garten,Hügel,graben,Tier
Kassettenrekorder|Musik,Band,alt,spulen,Kindheit
Schnitzeljagd|suchen,Hinweis,Kindergeburtstag,Schatz,Spiel
Fußmatte|Tür,Schuhe,abtreten,Eingang,sauber
Trommelwirbel|Spannung,Schlagzeug,Zirkus,Stöcke,Ankündigung
Kuckucksuhr|Schwarzwald,Vogel,Zeit,Wand,Stunde
Sparschwein|Geld,Münzen,Schlitz,rosa,schlachten
Taschendieb|klauen,Portemonnaie,Hose,Tourist,Bahnhof
Zimmerservice|Hotel,Essen,bringen,klopfen,Bett
Schlummertaste|Wecker,Morgen,schlafen,Minuten,aufstehen
Nachtisch|süß,Essen,Pudding,danach,Eis
Schatzkarte|Pirat,Insel,Kreuz,Gold,suchen
Bluetooth-Box|Musik,laut,Lautsprecher,Handy,kabellos
Pfandautomat|Flasche,Dose,Bon,Supermarkt,Geld
Balkonkraftwerk|Strom,Sonne,Solar,Wohnung,sparen
Flunkyball|Bier,werfen,Flasche,trinken,Wiese
Airfryer|Pommes,heiß,Luft,Fett,Küche
Spieleabend|Brett,Freunde,Würfel,Monopoly,gewinnen
Junggesellenabschied|Hochzeit,Freunde,trinken,T-Shirt,feiern
E-Scooter|Roller,fahren,Strom,leihen,Bürgersteig
Kaffeevollautomat|Bohne,Maschine,Milch,Büro,Tasse
Homeoffice|Arbeit,zu Hause,Laptop,Büro,Jogginghose
Influencer|Instagram,Follower,Werbung,berühmt,Video
Sauerteig|Brot,backen,Mehl,Hefe,Bäcker
Ladekabel|Handy,Akku,Strom,Steckdose,leer
Schlafsack|Zelt,Camping,warm,liegen,Nacht
Umkleidekabine|Kleidung,anziehen,Laden,Sport,Spiegel
Flohmarkt|gebraucht,verkaufen,billig,Stand,Trödel
Mitbewohner|WG,Wohnung,Zimmer,teilen,Küche
Hafermilch|Kaffee,vegan,Kuh,trinken,Getreide
Escape Room|Rätsel,Raum,Schlüssel,Zeit,raus
Grillzange|Fleisch,Feuer,Wurst,Sommer,wenden
Badeente|Wanne,gelb,Wasser,Gummi,quietschen
Nachbarskatze|Tier,nebenan,Haus,miau,füttern
Kopfhörer|Musik,Ohr,hören,Kabel,laut
Treppenlift|Oma,Stufe,fahren,sitzen,alt
Sprungbrett|Schwimmbad,Wasser,hoch,hüpfen,Meter
Kreuzfahrt|Schiff,Meer,Urlaub,Büfett,Kapitän
Mikrowelle|warm,Essen,Küche,Minute,Teller
Schnitzel|Fleisch,Pommes,paniert,Wien,Pfanne
Krawatte|Hals,Anzug,binden,Büro,Hemd
Wasserbombe|Ballon,werfen,nass,Sommer,Kinder
Fahrradschloss|Rad,klauen,Schlüssel,Kette,abschließen
Geheimrezept|kochen,Zutat,Oma,verraten,Soße
Zimmerlautstärke|laut,leise,Nachbar,Musik,Ruhe
Gummibärchen|süß,Haribo,Tüte,kauen,bunt
Sonnenbrille|Augen,Sommer,hell,dunkel,Nase
Lebkuchenhaus|Weihnachten,Hexe,süß,backen,Hänsel
Kratzbaum|Katze,Kralle,Möbel,klettern,Tier
Handtuchkrieg|Hotel,Pool,Liege,reservieren,Urlaub
Stadtführung|Tourist,Gruppe,laufen,erklären,Sehenswürdigkeit
Achselhaare|rasieren,Arm,Schweiß,Deo,Körper
Dosenöffner|Büchse,Küche,aufmachen,Metall,drehen
Vogelhaus|Futter,Garten,Holz,Winter,Meise
Rauchmelder|Feuer,piepen,Decke,Alarm,Batterie
Schlüsselanhänger|Tasche,Tür,Ring,Bund,Deko
Biergarten|trinken,Sommer,Bank,draußen,Bayern
Zugverspätung|Bahn,warten,Bahnhof,spät,Minuten
Bingo|Zahl,Reihe,rufen,Oma,gewinnen
Lieblingspulli|anziehen,warm,kuscheln,Kleidung,tragen
Eiswürfel|kalt,Glas,Gefrierfach,Wasser,Getränk
Schatzsuche|Karte,Pirat,Gold,finden,Kinder
Weltkarte|Land,Kontinent,Wand,Erde,reisen
Türsteher|Club,Einlass,stark,Ausweis,rein
Zuckerwatte|Kirmes,süß,Stiel,rosa,kleben
Fußpilz|Schwimmbad,Zeh,jucken,Creme,Haut
Schulhof|Pause,Kinder,Lehrer,spielen,Klingel
Kniffel|Würfel,fünf,Block,Pasch,Straße
Tandem|Rad,zwei,fahren,treten,hinten`;
const TABU18 = `One-Night-Stand|Sex,Nacht,einmal,Bett,fremd
Knutschfleck|Hals,Mund,saugen,blau,Schal
Walk of Shame|Morgen,nach Hause,Nacht,laufen,peinlich
Kondom|Gummi,Verhütung,Sex,schwanger,überziehen
Dessous|Unterwäsche,sexy,Spitze,BH,anziehen
Strip-Poker|Karten,ausziehen,nackt,Spiel,Kleidung
FKK-Strand|nackt,Meer,Badehose,Osten,Leute
Dirty Talk|reden,Sex,Bett,schmutzig,flüstern
Filmriss|Alkohol,erinnern,Abend,vergessen,betrunken
Kamasutra|Sex,Stellung,Buch,Indien,Position
Sexting|Handy,Nachricht,Bild,nackt,schreiben
Freundschaft Plus|Sex,Beziehung,Freunde,Bett,locker
Stripclub|tanzen,Stange,ausziehen,Geld,nackt
Netflix and Chill|Film,Sex,gucken,Sofa,Date
Handschellen|Polizei,Bett,fesseln,Schlüssel,Hände
Seitensprung|fremdgehen,Affäre,betrügen,Partner,Beziehung
Vorspiel|Sex,anfangen,küssen,Bett,davor
Morgenlatte|Mann,Aufwachen,Hose,steif,Bett
Friendzone|Freunde,verliebt,abgewiesen,nur,Beziehung
Tantra|Massage,Indien,Sex,langsam,Energie
Lapdance|Schoß,tanzen,Stange,Stuhl,sexy
Swingerclub|Paare,tauschen,Sex,nackt,fremd
Ex-Freund|Beziehung,Schluss,früher,Trennung,vorbei
Massageöl|Haut,Rücken,glitschig,Hände,Kerzen
Playboy|Heft,Hase,nackt,Hugh Hefner,Frauen
Strapse|Strumpf,Unterwäsche,Bein,sexy,Gürtel
Orgasmus|Sex,kommen,Höhepunkt,vortäuschen,stöhnen
Situationship|Beziehung,Dating,unklar,fest,was sind wir
Rotlichtviertel|Hamburg,Amsterdam,Fenster,Reeperbahn,Prostituierte
Quickie|schnell,Sex,kurz,Minuten,zwischendurch
Augenbinde|sehen,Tuch,dunkel,Bett,fesseln
Booty Call|Nacht,anrufen,Sex,Handy,spät
Sugar Daddy|alt,Geld,jung,reich,Geschenke
Nacktbild|Handy,schicken,Foto,Snapchat,ausziehen
Liebeskugeln|Sex,rund,Spielzeug,Beckenboden,einführen
Dreier|Sex,zu dritt,Paar,Bett,Fantasie
Ganzkörperkostüm|Fetisch,Latex,Karneval,anziehen,Haut
Pille danach|Verhütung,schwanger,Apotheke,vergessen,Sex
Wingman|flirten,helfen,Freund,Bar,ansprechen
Paartherapie|Beziehung,reden,Couch,streiten,retten`;

const MIME = `Angeln;Zahnarzt;Pinguin;Yoga;Zombie;Boxen;Friseur;Tango;Roboter;Affe;Marionette;Dirigent;Torwart;Mumie;Skifahren;Golf;Schwimmen;Fallschirm;Kellner;Türsteher;Polizist;Ballett;Zauberer;Cowboy;Ritter;Vampir;Werwolf;Gespenst;Hexe;König;Baby;Oma;Koch;Pizza;Spaghetti;Zwiebel;Banane;Eis;Kaffee;Popcorn;Kaugummi;Suppe;Sushi;Sekt;Kater;Schluckauf;Niesen;Schnarchen;Gähnen;Kitzeln;Frieren;Schwitzen;Weinen;Lachen;Eifersucht;Angst;Langeweile;Verliebt;Müde;Betrunken;Seekrank;Muskelkater;Sonnenbrand;Mückenstich;Hund;Katze;Känguru;Schlange;Krokodil;Elefant;Giraffe;Hai;Krabbe;Spinne;Huhn;Frosch;Gorilla;Faultier;Biene;Pferd;Kamel;Schildkröte;Flamingo;Hase;Adler;Tennis;Fußball;Basketball;Bowling;Surfen;Klettern;Reiten;Bogenschießen;Gewichtheben;Fechten;Judo;Marathon;Trampolin;Seilspringen;Schlittschuhlaufen;Limbo;Breakdance;Gitarre;Schlagzeug;Klavier;Geige;Trompete;Karaoke;DJ;Opernsänger;Rapper;Selfie;Handy;Computer;Staubsauger;Bügeln;Fahrstuhl;Rolltreppe;Drehtür;Regenschirm;Spiegel;Schlüssel;Leiter;Hängematte;Dusche;Toilette;Zähneputzen;Rasieren;Schminken;Fahrrad;Motorrad;Busfahrer;Pilot;Astronaut;U-Boot;Achterbahn;Karussell;Stau;Einparken;Heiratsantrag;Hochzeit;Silvester;Schneemann;Weihnachtsmann;Osterhase;Geburtstag;Massage;Tätowierer;Bodybuilder;Detektiv;Einbrecher;Spion;Pirat;Clown;Jongleur;Hypnose;Statue;Zeitlupe;Schlafwandler;Lagerfeuer;Gewitter;Sturm;Erdbeben;Kettensäge;Hammer;Maler;Gärtner;Holzfäller;Windeln;Umarmung;Kuss;Flirten;Paparazzi;Fahrlehrer;Schnorcheln;Hula-Hoop;Schlagsahne;Bungee;Barkeeper;Kopfschmerzen;Zeitung;Marienkäfer;Pfau;Skorpion;Koala;Waschbär;Delfin;Wal;Dudelsack;Harfe;Triangel;Billard;Darts;Curling;Rodeo;Rudern;Sumoringer;Freiheitsstatue;Vogelscheuche;Fensterputzer;Zugbegleiter;Bauarbeiter;Schneeschippen;Melken;Fliegenklatsche;Zwinkern;Heimweh;Gänsehaut;Verstecken;Stolpern;Applaus;Hypochonder`.split(';');

const DRAW = `Diskokugel;Kater;Leuchtturm;Handyvertrag;Wolkenkratzer;Döner;Faultier;Zahnfee;Achterbahn;Stau;Heiratsantrag;WLAN;Schneekugel;Regenbogen;Vulkan;Ohrwurm;Bierpong;Fahrschule;Spiegelei;Kaktus;Flugzeugtoilette;Meerjungfrau;Schubkarre;Gartenzwerg;U-Boot;Toilettenpapier;Dinosaurier;Pizzabote;Schatzkarte;Riesenrad;Mückenstich;Tischkicker;Zahnspange;Wasserrutsche;Glühwein;Einhorn;Hängematte;Sonnenbrand;Kopfstand;Campingplatz;Schlüsselbund;Ampel;Wasserpistole;Vogelscheuche;Zeitreise;Raclette;Wackelkontakt;Marionette;Eiffelturm;Fledermaus;Waschbär;Brieftaube;Hamsterrad;Luftschloss;Bauchnabel;Schweinehund;Nachtisch;Hexenschuss;Handschuhfach;Zebrastreifen;Eselsbrücke;Löwenzahn;Fingerhut;Schildkröte;Hochstapler;Kuhglocke;Glühbirne;Geisterfahrer;Wasserhahn;Donauwelle;Pinguin;Schlagzeug;Kaffeefahrt;Ananas;Katzenklo;Bohrmaschine;Geisterbahn;Wurstbrot;Fahrstuhl;Krokodil;Zahnbürste;Festivalzelt;Skilift;Glatze;Heißluftballon;Taucher;Müllabfuhr;Banküberfall;Brautpaar;Kühlschrank;Kuckucksuhr;Gießkanne;Bademeister;Windmühle;Hochzeitstorte;Schlafmütze;Osterhase;Boxring;Popcorn;Rucksack;Schatten;Dönerspieß;Fischstäbchen;Himmelbett;Handstand;Maulwurf;Fahrradtour;Schlange;Wäscheleine;Froschkönig;Eishockey;Kirschkuchen;Regenwurm;Blumentopf;Tintenfisch;Spinnennetz;Hai;Pyramide;Bierkrug;Raupe;Kompass;Lagerfeuer;Drachenboot;Ohrring;Schornsteinfeger;Tresor;Leiter;Kopfhörer;Meerschweinchen;Hotdog;Schaukel;Sandburg;Rollschuhe;Brücke;Sternschnuppe;Ritterburg;Schnurrbart;Toaster;Giraffe;Ventilator;Luftballon;Trampolin;Bumerang;Seiltänzer;Quietscheente;Wachhund;Doppelbett;Pechsträhne;Wolkenbruch;Bücherwurm;Schwarzfahrer;Tomatensaft;Mondlandung;Blitzableiter;Flaschenpost;Apfelstrudel;Kettenkarussell;Lampenfieber;Affenhitze;Stubenhocker;Elefantenrüssel;Schnapsglas;Kartenhaus;Sauna;Gewitter;Ohrfeige;Nachtwächter;Zeitungsente;Partyhut;Trojanisches Pferd;Knoblauch;Seepferdchen;Wasserfall;Baumhaus;Fahrradhelm;Zeltplatz;Ufo;Feuerwehrauto;Eisbecher;Fernglas;Ritterhelm;Flamingo;Gipsbein;Teekanne;Skateboard;Igel;Qualle;Geschenk;Hexenbesen;Zauberwürfel;Mausefalle;Fußballtor;Wecker;Angler;Mülltonne;Hubschrauber;Vogelnest;Sparschwein;Lippenstift;Kronleuchter;Gefängnis;Nilpferd;Piratenflagge;Kinderwagen;Staubsauger;Katapult;Zitrone;Spielautomat;Iglu;Schaukelpferd;Seifenblasen;Fingerabdruck;Maske;Schneemann;Wasserwaage;Sushi;Paketbote;Käsefondue;Stinktier;Wendeltreppe`.split(';');

/* „Nur ein Wort“: gut in einem Wort zu umschreiben */
const EINS = `Honig;Schnee;Vampir;Wecker;Kaffee;Hochzeit;Pirat;Zahnarzt;Wüste;Orchester;Spinne;Gefängnis;Brille;Regenschirm;Pinguin;Kater;Geist;Friseur;Fallschirm;Schokolade;Sauna;Bibliothek;Vulkan;Koffer;Zirkus;Pommes;Leiter;Krone;Detektiv;Kissen;Aquarium;Rakete;Ampel;Gitarre;Käse;Schatten;Tattoo;Oktoberfest;Schere;Briefkasten;Diät;Feuerwehr;Sanduhr;Zebra;Strand;Pizza;Hexe;Lotto;Anker;Igel;Banane;Spiegel;Drache;Parfüm;Marathon;Taxi;Nikolaus;Schach;Trommel;Wolke;Zwilling;Lagerfeuer;Kompass;Popcorn;Staubsauger;Roboter;Eiffelturm;Bienen;Trauzeuge;Kopfhörer;Schwert;Sushi;Ritter;Luftballon;Golf;Nebel;Kaktus;Mikrofon;Magnet;Champagner;Zucker;Pfeffer;Kühlschrank;Mond;Sonne;Flughafen;Schildkröte;Papagei;Königin;Ehering;Tresor;Zitrone;Schaf;Biene;Regen;Donner;Bauernhof;Polizist;Lehrer;Vegetarier;Kino;Theater;Klavier;Geige;Opa;Baby;Schnuller;Windel;Fußball;Torwart;Tennis;Boxer;Ski;Schlitten;Eiszapfen;Igluzelt;Kamel;Oase;Palme;Kokosnuss;Hai;Taucher;U-Boot;Leuchtturm;Kapitän;Schatz;Papierflieger;Passwort;Tastatur;Bildschirm;Drucker;Batterie;Steckdose;Kerze;Streichholz;Vollmond;Werwolf;Zauberer;Hase;Karotte;Ostern;Silvester;Feuerwerk;Champion;Medaille;Führerschein;Tankstelle;Fahrrad;Helm;Motorrad;Stau;Tunnel;Brücke;Insel;Italien;Paris;Ägypten;China;Oper;Ballett;Museum;Statue;Dinosaurier;Skelett;Friedhof;Blut;Knoblauch;Zwiebel;Träne;Clown;Witz;Geburtstag;Kuchen;Kellner;Trinkgeld;Hotel;Rezeption;Wolle;Socken;Teppich;Gardine;Balkon;Garten;Frosch;Prinz;Schneewittchen;Apfel;Schlange;Paradies;Känguru;Lakritz;Butter;Fernseher;Astronaut;Zwerg;Riese;Bart;Zopf;Lippenstift;Handschuh;Schal;Bikini;Rucksack;Zelt;Kamin;Asche;Teufel;Engel;Kirche;Pyramide;Safari;Dschungel;Schnecke;Eule;Bär;Fuchs;Schmetterling;Spargel;Erdbeere;Nudeln;Suppe;Senf;Salz;Whisky;Rotwein;Kreuzfahrt;Rolltreppe;Tornado;Erdbeben`.split(';');

/* Nur mit Geräuschen darstellen */
const LAUT = `Zahnarztbohrer;Kaffeemaschine;Hahn am Morgen;Rasenmäher;Motorrad startet;Babygeschrei;Schnarchen;Regen auf dem Dach;Feuerwehrsirene;Kettensäge;Popcorn in der Mikrowelle;Laserschwertkampf;Pferd im Galopp;Handy vibriert;Tür knarrt;Eule bei Nacht;Dampflok;Staubsauger;Katzenkampf;Tennismatch;Sektkorken;Schreibmaschine;Mücke am Ohr;Ziege;Hubschrauber;Klospülung;Toaster springt raus;Fußballstadion beim Tor;Geist im Schloss;Weinende Möwe;Formel-1-Rennen;Wasserkocher;Schluckauf;Hund träumt;Kuhherde;Alter Computer fährt hoch;Fahrradklingel;Frosch im Teich;Dudelsack;Gewitter;Wolf bei Vollmond;Kasse im Supermarkt;Jemand isst Suppe;Reißverschluss;Truthahn;Bowlingkugel;Zug fährt ein;Schlagzeugsolo;Dose öffnen;Rückwärts fahrender Lkw;Affe;Gummiente;Niesanfall;Flugzeugstart;Hexe lacht;Wackelnder Zahn beim Zahnarzt;Kreissäge;Bienenstock;Türklingel;Telefon mit Besetztzeichen;Elefant;Seifenblase platzt;Sprinkleranlage;Pfeifender Teekessel;Bauchgrummeln;Drache speit Feuer;Skateboard;Luftballon verliert Luft;Kirchenglocken;Feueralarm;Kreide quietscht;Wasserhahn tropft;Eiswürfel im Glas;Kaugummiblase platzt;Rolltor geht hoch;Hahn mit Heiserkeit;Tür im Horrorfilm;Raketenstart;Papagei;Schlange;Alte Standuhr;Delfin;Sandpapier;Marschkapelle;Schneeschritte;Navi verrechnet sich;Uhu mit Schluckauf;Wellen am Strand;Trillerpfeife;Fritteuse;Pinguin auf Eis;Specht;Föhn;Geldautomat;Drucker mit Papierstau;Zahnbürste;Rollkoffer auf Pflaster;Angelrute;Presslufthammer;Lachanfall;Wasserbombe;Alarmanlage am Auto;Meerschweinchen;Schlittschuhe;Fahrradreifen platzt;Weinflasche entkorken;Heiserer Rabe;Zirkusmusik;Wolfsrudel;Rakete an Silvester;Rasierapparat;Chipstüte;Sägender Holzfäller;Computerspiel aus den Achtzigern;Klapperschlange`.split(';');

/* Quiz: "Frage|Antwort" */
const QUIZ = `Wie viele Herzen hat ein Oktopus?|Drei
Welches ist das größte Organ des Menschen?|Die Haut
Wie heißt die Hauptstadt von Australien?|Canberra
Wie viele Tasten hat ein normales Klavier?|88
Welcher Planet ist der größte im Sonnensystem?|Jupiter
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber
In welchem Jahr fiel die Berliner Mauer?|1989
Wie viele Spieler hat ein Fußballteam auf dem Platz?|Elf
Welche Farbe hat die Zunge einer Giraffe überwiegend?|Dunkel, blauschwarz
Welches Land hat die meisten Einwohner?|Indien
Wie nennt man eine Gruppe von Wölfen?|Rudel
Welcher Fluss fließt durch Paris?|Die Seine
Wer malte die Mona Lisa?|Leonardo da Vinci
Wie viele Minuten hat ein Tag?|1.440
Welches chemische Zeichen hat Gold?|Au
Aus welchem Land kommt der Sushi-Klassiker Nigiri?|Japan
Wie heißt der höchste Berg Deutschlands?|Zugspitze
Wie heißt der längste Knochen im Körper?|Oberschenkelknochen
Wie viele Bundesländer hat Deutschland?|16
Welches Tier kann den Kopf etwa 270 Grad drehen?|Die Eule
Wie viele Ringe hat das olympische Logo?|Fünf
Wie heißt die Hauptstadt von Kanada?|Ottawa
Welche Frucht macht Guacamole grün?|Avocado
Wer schrieb „Faust“?|Johann Wolfgang von Goethe
Welches Tier ist das schnellste an Land?|Der Gepard
Wie viele Beine hat eine Spinne?|Acht
Wie viele Zähne hat ein Erwachsener mit Weisheitszähnen?|32
Was ist die Hauptzutat von Hummus?|Kichererbsen
Welcher Ozean ist der größte?|Der Pazifik
In welcher Stadt steht das Kolosseum?|Rom
Wie heißt das kleinste Land der Welt?|Vatikanstadt
Wie viele Karten hat ein Skatblatt?|32
Was misst man mit einem Barometer?|Den Luftdruck
Welche Blutgruppe gilt als Universalspender?|0 negativ
Wofür steht die Abkürzung WWW?|World Wide Web
Welches Land hat die Form eines Stiefels?|Italien
Wie viele Saiten hat eine normale Geige?|Vier
Welcher Vogel legt die größten Eier?|Der Strauß
Wie heißt der Gott des Donners in der nordischen Sage?|Thor
Welche Farbe entsteht aus Blau und Gelb?|Grün
Welches Gas atmen wir hauptsächlich ein?|Stickstoff
Wie heißt die Währung in Japan?|Yen
Wie heißt die Währung in Polen?|Złoty
Was ist die Hauptstadt der Türkei?|Ankara
Was ist die Hauptstadt der Schweiz, genauer die Bundesstadt?|Bern
Wer komponierte „Die Zauberflöte“?|Wolfgang Amadeus Mozart
Wie viele Tage hat ein Schaltjahr?|366
Welcher Planet ist der Sonne am nächsten?|Merkur
Wie heißt das Tier, das einen Kobel baut?|Eichhörnchen
Woraus wird Tequila gemacht?|Blaue Agave
Woraus wird Sake gemacht?|Reis
Welches Obst steckt in klassischem Cidre?|Apfel
In welchem Land liegt Machu Picchu?|Peru
In welchem Land liegt Petra, die Felsenstadt?|Jordanien
Wie viele Zentimeter hat ein Zoll ungefähr?|2,54
Welches Instrument spielt man mit Rohrblatt: Oboe oder Trompete?|Oboe
Was ist die häufigste Augenfarbe weltweit?|Braun
Wie viele Weltmeistertitel holte Deutschlands Männer-Elf bis 2022?|Vier
In welcher Stadt wird das Oktoberfest gefeiert?|München
Wie nennt man ein männliches Schwein?|Eber
Wie nennt man ein weibliches Pferd?|Stute
Wie nennt man das Junge vom Känguru auf Englisch?|Joey
Was schmilzt bei null Grad?|Eis
Was bedeutet das „km“ in km/h?|Kilometer
Welche Sprache spricht man in Brasilien?|Portugiesisch
Welches Land schenkte den USA die Freiheitsstatue?|Frankreich
Wie viele Kontinente gibt es nach dem Sieben-Kontinente-Modell?|Sieben
Wer war der erste Mensch auf dem Mond?|Neil Armstrong
In welchem Jahr landeten Menschen zum ersten Mal auf dem Mond?|1969
Wie heißt der größte Binnensee Deutschlands?|Bodensee
An welchem Fluss liegt Köln?|Am Rhein
An welchem Fluss liegt Dresden?|An der Elbe
Was ist die Hauptstadt von Hessen?|Wiesbaden
Was ist die Hauptstadt von Brandenburg?|Potsdam
Welches Tier steht bei den Bremer Stadtmusikanten ganz unten?|Der Esel
Wie viele Ecken hat ein Stoppschild?|Acht
Wie heißt die Angst vor Spinnen?|Arachnophobie
Wie heißt die Angst vor engen Räumen?|Klaustrophobie
Welches Organ produziert Insulin?|Die Bauchspeicheldrüse
Wie viele Kammern hat das menschliche Herz, Vorhöfe mitgezählt?|Vier
Welches Vitamin bildet die Haut bei Sonnenlicht?|Vitamin D
Welches Tier ist das größte der Welt?|Der Blauwal
Wie viele Nullen hat eine Million?|Sechs
Wie viele Nullen hat eine Milliarde?|Neun
Was ist die Wurzel aus 144?|Zwölf
Wie viele Seiten hat ein Sechseck?|Sechs
Wie viel ist ein Dutzend?|Zwölf
Welches Gewürz ist das teuerste der Welt?|Safran
Wie heißt italienisch „guten Tag“?|Buongiorno
Was heißt „Danke“ auf Spanisch?|Gracias
Was heißt „Prost“ auf Englisch?|Cheers
In welchem Land wurde IKEA gegründet?|Schweden
Aus welchem Land stammt LEGO?|Dänemark
Wie heißt der Fluss, der durch London fließt?|Themse
Wie heißt der längste Fluss Europas?|Wolga
Wie heißt die größte Insel der Welt?|Grönland
Wie heißt die größte heiße Wüste der Welt?|Sahara
Welche Stadt heißt „die Ewige“?|Rom
Welches Land hat die Cheopspyramide?|Ägypten
Wer schrieb „Romeo und Julia“?|William Shakespeare
Wer malte die „Sternennacht“?|Vincent van Gogh
Welches Ohr hat van Gogh sich verletzt: links oder rechts?|Das linke
Wie viele Felder hat ein Schachbrett?|64
Welche Schachfigur darf springen?|Der Springer
Wie viele Augen hat ein Würfel zusammen?|21
Wie viel ergeben gegenüberliegende Seiten eines Würfels?|Sieben
Wie viele Kegel stehen beim Bowling?|Zehn
Wie viele Kegel stehen beim klassischen Kegeln?|Neun
Wie viele Löcher hat eine normale Golfrunde?|18
Wie lang ist ein Marathon ungefähr in Kilometern?|42,195
Welche Farbe trägt der Gesamtführende der Tour de France?|Gelb
Was ist die höchste Punktzahl mit einem Dart?|60
Wie viele Sekunden hat eine Stunde?|3.600
Welches Element hat das Zeichen O?|Sauerstoff
Woraus besteht ein Diamant?|Kohlenstoff
Bei wie viel Grad kocht Wasser auf Meereshöhe?|100 Grad Celsius
Wie heißt unsere Galaxie?|Milchstraße
Welcher Planet ist für seine Ringe berühmt?|Saturn
Wie lange braucht die Erde einmal um die Sonne?|Ein Jahr
Wie heißt das Fachwort für Weinkenner im Restaurant?|Sommelier
Welcher Käse gehört klassisch auf griechischen Salat?|Feta
Welche Nudel ist schmetterlingsförmig?|Farfalle
Was ist in einem klassischen Mojito für ein Alkohol?|Rum
Welche Spirituose gehört in einen Gin Tonic?|Gin
Was ist Tofu?|Geronnene Sojamilch
Welche Nuss ist eigentlich eine Hülsenfrucht?|Die Erdnuss
Ist die Banane botanisch eine Beere?|Ja
Ist die Tomate botanisch Obst oder Gemüse?|Obst, genauer eine Beere
Welches Tier schläft oft im Stehen: Pferd oder Schwein?|Pferd
Wie viele Höcker hat ein Dromedar?|Einen
Welches Säugetier kann aktiv fliegen?|Die Fledermaus
Wer bringt bei Seepferdchen die Jungen zur Welt?|Die Männchen
Wie schnell ist Schall in Luft ungefähr?|Rund 340 Meter pro Sekunde
Welcher Monat hat manchmal 29 Tage?|Februar
Wie viele Monate haben 28 Tage?|Alle zwölf
Welches Datum hat Heiligabend?|24. Dezember
Wie viele Türchen hat ein Adventskalender normalerweise?|24
Wie heißt die Hauptstadt von Portugal?|Lissabon
Wie heißt die Hauptstadt von Neuseeland?|Wellington
Wie heißt die Hauptstadt von Bayern?|München
Welches Bundesland ist flächenmäßig das größte?|Bayern
Welches Bundesland hat die meisten Einwohner?|Nordrhein-Westfalen
Welche Stadt liegt auf zwei Kontinenten?|Istanbul
Welches ist das größte Land der Erde nach Fläche?|Russland
Wie heißt die Währung in Großbritannien?|Pfund Sterling
Welches Tier hat schwarze und weiße Streifen?|Das Zebra
Wie nennt man das Junge vom Hirsch?|Kalb
Welche Vögel können rückwärts fliegen?|Kolibris
Welches Metall zieht ein Magnet an: Eisen oder Kupfer?|Eisen
Welcher Planet heißt auch der Rote Planet?|Mars
Wie heißt die flüssige Gesteinsmasse im Erdinneren?|Magma
Wie viele Milchzähne hat ein Kind normalerweise?|20
Welche Säure steckt in Zitronen?|Zitronensäure
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo
Wer komponierte „Für Elise“?|Ludwig van Beethoven
Wer schrieb „Die Verwandlung“?|Franz Kafka
Wie heißt der Detektiv aus der Baker Street?|Sherlock Holmes
Welches Tier wird bei Moby Dick gejagt?|Ein weißer Wal
Aus welchem Land kommt Pizza Margherita?|Italien
Woraus wird Marzipan gemacht?|Mandeln und Zucker
Welche Zutat macht Hefeteig locker?|Hefe
Welche Pasta ist wie kleine Ohren geformt?|Orecchiette
Woraus besteht Aioli hauptsächlich?|Knoblauch und Öl
Welches Getreide steckt in klassischem Popcorn?|Mais
Wie viele Spieler hat ein Volleyballteam auf dem Feld?|Sechs
In welcher Sportart gibt es einen Birdie?|Golf
In welcher Sportart gibt es Aufschlag, Einstand und Vorteil?|Tennis
Wie oft finden Olympische Sommerspiele normalerweise statt?|Alle vier Jahre
Wie viele Punkte bringt ein Freiwurf im Basketball?|Einen
Was bedeutet „Carpe diem“?|Nutze den Tag
Was heißt „Guten Morgen“ auf Französisch?|Bonjour
Wie viele Buchstaben hat das Alphabet ohne Umlaute und ß?|26
Wie viele Grad hat ein rechter Winkel?|90
Wie viele Grad haben die Winkel eines Dreiecks zusammen?|180
Welche römische Zahl steht für fünfzig?|L
Welche römische Zahl steht für hundert?|C
Wie heißt der Fluss durch Rom?|Tiber
Wie heißt die Hauptstadt von Island?|Reykjavik
Wie heißt die Hauptstadt von Marokko?|Rabat
Wie heißt die Hauptstadt von Brasilien?|Brasília
Wie heißt die Hauptstadt von Norwegen?|Oslo
Wie heißt die Hauptstadt von Ungarn?|Budapest
Wie heißt die Hauptstadt von Südkorea?|Seoul
Wie heißt die Hauptstadt von Kuba?|Havanna
Wie heißt die Hauptstadt von Sachsen-Anhalt?|Magdeburg
Wie heißt die Hauptstadt von Schleswig-Holstein?|Kiel
Welches chemische Zeichen hat Eisen?|Fe
Welches chemische Zeichen hat Silber?|Ag
Welches ist das leichteste Element?|Wasserstoff
Wie viele Planeten hat unser Sonnensystem?|Acht
Welcher ist der größte Kontinent?|Asien
Welcher ist der kleinste Kontinent?|Australien
Wie heißt der höchste Berg Afrikas?|Kilimandscharo
Wie heißt der höchste Berg der Alpen?|Mont Blanc
An welchem Fluss liegt Hamburg?|Elbe
An welchem Fluss liegt Frankfurt in Hessen?|Main
An welchem Fluss liegt Wien?|Donau
Wer schrieb „Die Räuber“?|Friedrich Schiller
Wer schrieb „1984“?|George Orwell
Wer schrieb „Der Herr der Ringe“?|J. R. R. Tolkien
Wer schuf die Skulptur „David“ in Florenz?|Michelangelo
Welcher Komponist wurde im Alter taub?|Beethoven
Wie viele weiße Tasten hat ein normales Klavier?|52
Wie viele Saiten hat ein normaler E-Bass?|Vier
Wie viele Spieler hat ein Handballteam auf dem Feld?|Sieben
Wie viele Spieler hat ein Basketballteam auf dem Feld?|Fünf
In welcher Sportart gewinnt man den Stanley Cup?|Eishockey
Auf welchem Belag wird in Wimbledon gespielt?|Rasen
Wie hoch ist die Zugspitze, in Metern?|2962
Wie viele Flügel hat eine Biene?|Vier
Wie viele Arme hat ein Oktopus?|Acht
Wie nennt man das Junge vom Schwein?|Ferkel
Wie nennt man das Junge vom Fuchs?|Welpe
Wie heißt das männliche Huhn?|Hahn
Welches Tier baut Dämme aus Ästen?|Biber
Aus welcher Pflanze wird Schokolade gemacht?|Kakao
Aus welchen Bohnen macht man Sojasoße?|Sojabohnen
Welcher Käse gehört klassisch auf Tiramisu?|Mascarpone
Welches Getreide steckt in klassischem Sushi?|Reis
Was bedeutet „al dente“?|Bissfest
Wie viele Tage hat der November?|30
Wie viele Stunden hat eine Woche?|168
Was ist sieben mal acht?|56
Was ist die Wurzel aus 225?|15
Wie viele Ecken hat ein Würfel?|Acht
Wie viele Kanten hat ein Würfel?|Zwölf
Welche römische Zahl steht für tausend?|M
In welchem Jahr sank die Titanic?|1912
In welchem Jahr endete der Zweite Weltkrieg?|1945
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer
Welche Farbe hat ein Smaragd?|Grün
Welche Farbe hat ein Rubin?|Rot`.split('\n');

/* Schätzfragen: "Frage|Antwort" */
const SCHAETZ = `Wie hoch ist der Eiffelturm mit Antennen, in Metern?|330 Meter
Wie viele Knochen hat ein erwachsener Mensch?|206
Wie hoch ist die Zugspitze, in Metern?|2.962 Meter
Wie weit ist der Mond im Schnitt entfernt, in Kilometern?|Rund 384.400 Kilometer
Wie viele Stunden am Tag schläft ein Koala ungefähr?|Etwa 20 Stunden
Wie hoch ist der Mount Everest, in Metern?|Rund 8.849 Meter
Wie viele Stufen hat der Kölner Dom bis zur Aussichtsplattform?|533 Stufen
Wie viele Mitgliedsstaaten hat die UNO?|193
In welchem Jahr kam das erste iPhone auf den Markt?|2007
In welchem Jahr sank die Titanic?|1912
Wie viele Kilometer lang ist der Äquator ungefähr?|Rund 40.075 Kilometer
Wie schwer ist ein Tennisball, in Gramm?|Rund 58 Gramm
Wie viele Knochen hat eine Hand mit Handgelenk?|27
Wie tief ist der Marianengraben ungefähr, in Metern?|Rund 11.000 Meter
Wie viele Kalorien hat eine Banane ungefähr?|Etwa 100
In welchem Jahr wurde YouTube gegründet?|2005
In welchem Jahr wurde Wikipedia gestartet?|2001
Wie hoch ist der Berliner Fernsehturm, in Metern?|368 Meter
Wie viele Tage braucht der Mond von Vollmond zu Vollmond?|Rund 29,5 Tage
Wie viele Tage ist ein Elefant ungefähr trächtig?|Rund 640, also etwa 22 Monate
Wie viele Sekunden braucht Sonnenlicht bis zur Erde?|Rund 500, gut acht Minuten
Wie heiß ist die Oberfläche der Sonne, in Grad Celsius?|Rund 5.500 Grad
Wie alt wurde Johann Wolfgang von Goethe?|82 Jahre
Wie alt wurde Mozart?|35 Jahre
Wie lang ist die Donau, in Kilometern?|Rund 2.850 Kilometer
Wie viel Prozent der Erdoberfläche sind Wasser?|Rund 71 Prozent
In welchem Jahr fuhr das erste Auto von Carl Benz mit Patent?|1886
Wie lang ist ein Fußballtor innen, in Metern?|7,32 Meter
Wie viele Sterne sind auf der Flagge der USA?|50
Wie viele Streifen sind auf der Flagge der USA?|13
Wie schnell läuft ein Gepard auf kurzer Strecke, in km/h?|Rund 100 km/h
In welchem Jahr wurde der Euro als Bargeld eingeführt?|2002
Wie viele Liter Blut hat ein Erwachsener ungefähr?|Etwa fünf bis sechs
Wie viele Meter hoch ist die Freiheitsstatue mit Sockel?|93 Meter
Wie viele Sekunden brauchte Usain Bolt beim 100-Meter-Weltrekord?|9,58 Sekunden
In welchem Jahr erschien der erste „Harry Potter“-Band auf Englisch?|1997
In welchem Jahr begann der Bau der Berliner Mauer?|1961
In welchem Jahr wurde Deutschland zum vierten Mal Fußballweltmeister der Männer?|2014
Wie viele Stockwerke hat das Empire State Building?|102
Wie hoch ist der Burj Khalifa, in Metern?|828 Meter
Wie lang ist der Rhein, in Kilometern?|Rund 1.230 Kilometer
Wie viele Tage braucht der Merkur um die Sonne?|88 Tage
Wie viele Minuten dauert ein Eishockeyspiel ohne Pausen?|60 Minuten
Wie viele Steine hat ein Dominospiel mit bis zu sechs Augen?|28
Wie viele Buchstabensteine hat ein klassisches deutsches Scrabble?|102
In welchem Jahr wurde Twitter gestartet?|2006
In welchem Jahr begann der Zweite Weltkrieg?|1939
Wie viele Milliliter hat ein kleines US-Pint ungefähr?|473 Milliliter
Wie viele Schritte sind ein Kilometer ungefähr?|Etwa 1.300 bis 1.500
Wie viele Grad Celsius hat der absolute Nullpunkt?|Minus 273,15 Grad
Wie hoch hängt ein Basketballkorb, in Zentimetern?|305 Zentimeter
Wie viele Karten hat ein komplettes Pokerblatt ohne Joker?|52
Wie viele Wirbel hat die Wirbelsäule eines Erwachsenen ungefähr?|Rund 24 bewegliche, mit Kreuz- und Steißbein über 30
In welchem Jahr begann der Bau von Schloss Neuschwanstein?|1869
In welchem Jahr landete Kolumbus in Amerika?|1492
Wie viele Stunden hat eine Woche?|168
Wie viele Sekunden hat ein Tag?|86.400
Wie hoch ist der Kölner Dom, in Metern?|Rund 157 Meter
Wie weit steht der Elfmeterpunkt vom Tor entfernt, in Metern?|Elf Meter`.split('\n');

/* Pikala: Art -> "Stufe|Text" (1 locker, 2 wild, 3 ab 18)
   {a} {b} Mitspieler, {i2} trink 2, {t2} trinkt 2, {T2} trinken 2, {vi2} verteil 2, {v2} verteilt 2, {V2} verteilen 2, {pt2} bekommt 2, {n2} 2 Schlucke */
const RUNDE = {
  los: `1|{a}, nenn in fünf Sekunden drei Dinge, die in jede Handtasche gehören. Klappt es nicht, {i2}.
1|{a}, mach ein Tiergeräusch. Wer es zuerst errät, {v2}.
1|{a}, schließ die Augen. Welche Farbe trägt {b}? Falsch heißt: {i2}.
1|{a}, sag einen Zungenbrecher dreimal fehlerfrei auf. Klappt es, {vi3}, sonst {i2}.
1|{a}, verrate das peinlichste Lied in deiner Playlist oder {i2}.
1|{a}, sprich bis zu deinem nächsten Zug in Reimen oder {i3}.
1|{a}, zeig dein letztes Foto oder {i2}.
1|{a}, halte eine Lobrede auf {b}. Applaudiert die Runde, {vi2}.
1|{a}, ahme jemanden aus der Runde nach. Errät es niemand, {i2}.
1|{a}, balanciere etwas zehn Sekunden auf dem Kopf. Fällt es, {i2}.
1|{a}, gib {b} einen neuen Spitznamen. Er gilt bis zum Schluss.
1|{a}, erzähl einen Witz. Lacht niemand, {i2}. Lacht jemand, {pt1} diese Person.
1|{a}, behaupte drei Dinge über dich, eines ist gelogen. Wer falsch tippt, {t1}.
1|{a}, sag das Alphabet rückwärts bis M. Bei jedem Fehler {i1}.
1|{a}, erklär in zwanzig Sekunden deinen Job, als wärst du im Mittelalter. Klappt es, {vi2}.
1|{a}, verkauf der Runde einen Gegenstand vom Tisch. Kauft ihn jemand, {vi2}, sonst {i1}.
1|{a}, wähl jemanden aus, der mit dir gemeinsam {n2} übernimmt.
1|{a}, nenn die Vornamen aller Eltern, die du aus dieser Runde kennst. Keinen einzigen? Dann {i2}.
1|{a}, sing den nächsten Satz, den du sagst, oder {i2}.
1|{a}, schätz das Alter der ältesten Jeans im Raum. Wer sie trägt, entscheidet, ob du {n2} bekommst.
1|{a}, zähl laut von 20 rückwärts, aber lass jede Zahl mit einer 7 oder 3 weg. Fehler? Dann {i2}.
1|{a}, wer war gestern Abend früher im Bett: du oder {b}? Wer früher schlief, {t2}.
2|{a}, lies die letzte Nachricht vor, die du verschickt hast, oder {i3}.
2|{a}, zeig deine Bildschirmzeit von heute. Pro volle Stunde {i1}, höchstens 3.
2|{a}, lass {b} ein Emoji an deinen letzten Chat schicken oder {i3}.
2|{a}, verrate, wen du in dieser Runde zuerst um Geld bitten würdest, oder {i2}.
2|{a}, tanz zehn Sekunden ohne Musik oder {i3}.
2|{a}, was war deine schlechteste Ausrede in diesem Jahr? Glaubt sie die Runde nicht, {i2}.
2|{a}, ruf jemanden an und sag nur „Es ist so weit“. Oder {i3}.
2|{a}, tausch mit {b} bis zum Ende der nächsten Regel ein Kleidungsstück oder {i3}.
2|{a}, beschreib {b} mit drei Tieren. Ist {b} beleidigt, {i2}.
2|{a}, gib ein Geheimnis preis, das hier niemand kennt, und {vi3}. Oder {i2}.
2|{a}, erzähl von deinem teuersten Fehlkauf. War er unter 100 Euro, {i1}.
2|{a}, mach zehn Kniebeugen, während alle mitzählen, und {vi3}. Oder {i2}.
2|{a}, was würdest du an {b} sofort ändern? Zu diplomatisch? Dann {i2}.
2|{a}, welche Person hier würdest du als Letzte einstellen? Antworten oder {i3}.
2|{a}, führ deinen besten Partymove vor. Macht ihn jemand nach, {vi3}.
1|{a}, erzähl einen schlechten Witz. Lacht niemand, {i2}.
1|{a}, mach das Geräusch deines Weckers nach. Erkennt es niemand, {i1}.
1|{a}, nenn drei Hauptstädte mit B in zehn Sekunden oder {i2}.
1|{a}, zeig der Runde dein Hintergrundbild oder {i2}.
1|{a}, sprich bis zu deiner nächsten Karte wie ein Nachrichtensprecher oder {i2}.
1|{a}, balancier dein Handy fünf Sekunden auf dem Kopf. Fällt es, {i2}.
2|{a}, zeig das peinlichste Foto auf deinem Handy oder {i3}.
2|{a}, verrat deine Bildschirmzeit von gestern oder {i3}.
2|{a}, lass {b} fünf Sekunden durch deine Galerie scrollen oder {i3}.`.split('\n'),
  duell: `1|Schere, Stein, Papier: {a} gegen {b}. Zwei Siege entscheiden.
1|Starrduell: {a} und {b} schauen sich in die Augen. Wer zuerst blinzelt oder lacht, verliert.
1|{a} und {b} nennen abwechselnd Biermarken. Wer hängt, verliert.
1|{a} und {b} nennen abwechselnd Hauptstädte. Wer hängt, verliert.
1|Daumenringen: {a} gegen {b}. Eine Runde.
1|{a} und {b} halten den Arm waagerecht. Wer ihn zuerst senkt, verliert.
1|{a} und {b} schätzen gleichzeitig die Uhrzeit. Wer näher dran ist, gewinnt.
1|{a} und {b} summen je ein Lied. Welches zuerst erraten wird, gewinnt.
1|{a} und {b} stehen auf einem Bein. Wer zuerst wackelt, verliert.
1|{a} und {b} sagen gleichzeitig eine Zahl von 1 bis 5. Gleich gewinnt {a}, verschieden gewinnt {b}.
1|{a} und {b} bauen in 30 Sekunden den höheren Turm aus Dingen vom Tisch.
1|{a} und {b} zählen im Kopf 30 Sekunden ab und rufen „Stopp“. Wer näher dran ist, gewinnt.
1|{a} und {b} schnipsen einen Kronkorken oder eine Münze auf den Tischrand zu. Näher am Rand gewinnt.
1|{a} und {b} nennen abwechselnd Automarken. Wer hängt, verliert.
1|{a} und {b} machen das traurigste Gesicht. Die Runde entscheidet.
1|{a} und {b} ziehen je einen Gegenstand aus der Tasche. Der nützlichere gewinnt.
1|{a} und {b} nennen abwechselnd Tiere mit S. Wer hängt, verliert.
1|{a} und {b} machen den besten Beatbox-Einsatz. Die Runde entscheidet.
1|{a} und {b} dürfen nicht lachen, während die Runde alles versucht. Wer zuerst lacht, verliert.
2|Armdrücken: {a} gegen {b}. Danach wird sich umarmt.
2|Komplimente-Schlacht: {a} und {b} machen sich abwechselnd Komplimente. Wer lacht oder hängt, verliert.
2|{a} und {b} halten je ein Plädoyer, warum die andere Person mehr spült. Die Runde entscheidet.
2|Tanzbattle: {a} gegen {b}, je zehn Sekunden. Die Runde entscheidet.
2|{a} und {b} erzählen je eine kurze Geschichte. Die glaubwürdigere Lüge gewinnt.
2|{a} und {b} liefern sich ein Rap-Duell mit je zwei Zeilen. Die Runde entscheidet.
2|{a} und {b} tippen blind „Wir brauchen dringend mehr Snacks“. Weniger Fehler gewinnen.
2|{a} und {b} halten sich gegenseitig den kleinen Finger und sagen, was sie aneinander nervt. Wer lacht, verliert.
2|{a} und {b} machen die beste Pose für ein Albumcover. Die Runde entscheidet.
2|{a} und {b} zeigen das älteste Foto in ihrer Galerie. Das ältere gewinnt.
1|{a} und {b} sagen abwechselnd die Monate rückwärts. Der erste Fehler verliert.
1|{a} und {b} zeichnen mit geschlossenen Augen ein Haus. Die Runde wählt das schönere.
1|{a} und {b} halten die Luft an. Wer zuerst atmet, verliert. Hört auf, sobald es unangenehm wird.
1|{a} und {b} reden nur in Fragen miteinander. Wer aussagt oder zögert, verliert.
1|{a} und {b} balancieren einen Gegenstand auf dem Handrücken. Wer ihn zuerst verliert, verliert.
1|{a} und {b} erzählen je einen Flachwitz. Der größere Lacher gewinnt.
1|{a} und {b} schätzen, wie viele Fotos auf dem Handy liegen, mit dem ihr gerade spielt. Wer weiter weg ist, verliert.
1|{a} und {b} nennen abwechselnd Dinge aus dem Kühlschrank. Wer hängt, verliert.
1|{a} und {b} summen je ein Lied. Wessen Lied zuerst erraten wird, gewinnt.
1|{a} und {b} nennen abwechselnd Pizzabeläge. Wer hängt, verliert.
1|{a} und {b} halten die Luft an. Wer zuerst atmet, verliert.
1|{a} und {b} erzählen je eine Lüge über sich. Die überzeugendere gewinnt.
2|{a} und {b} machen sich abwechselnd Komplimente. Wer zuerst lacht, verliert.
2|{a} und {b} schreiben gleichzeitig eine Bewerbung als Klomann in einem Satz. Die Runde entscheidet.`.split('\n'),
  alle: `1|Alle, die heute schon Kaffee getrunken haben, {T1}.
1|Alle mit weniger als 50 Prozent Akku {T2}.
1|Alle, die gerade Socken mit Muster tragen, {V2}.
1|Alle, die schon mal ihren eigenen Namen gegoogelt haben, {T1}.
1|Alle, die heute zu spät gekommen sind, {T2}.
1|Alle mit einem Haustier {V1}.
1|Alle, die schon mal im Kino eingeschlafen sind, {T1}.
1|Alle, die eine Brille oder Kontaktlinsen tragen, {T1}.
1|Alle, die keinen Führerschein haben, {T2}.
1|Alle, die ihr Bett heute gemacht haben, {V2}.
1|Alle, die schon mal ein IKEA-Möbel falsch aufgebaut haben, {T1}.
1|Alle, die älter sind als {a}, {T1}.
1|Alle, die jünger sind als {a}, {T1}.
1|Alle, die schon mal schwarzgefahren sind, {T1}.
1|Alle, die noch nie einen Knochen gebrochen hatten, {T1}.
1|Alle, die mehr als zwei Geschwister haben, {V2}.
1|Alle, die Ananas auf Pizza mögen, {T1}. Alle anderen auch, wegen der Diskussion.
1|Alle, die schon mal jemandem falsch gewunken haben, {T1}.
1|Alle, die heute mehr als 10.000 Schritte gelaufen sind, {V3}.
1|Alle, die schon mal ein Festival mit Zelt überlebt haben, {V1}.
1|Alle, die gerade etwas Schwarzes tragen, {T1}.
1|Alle, die ihren Wecker mehr als dreimal verschieben, {T2}.
1|Alle, die ihr Passwort irgendwo auf einem Zettel haben, {T2}.
1|Alle, die schon mal so getan haben, als würden sie telefonieren, {T1}.
1|Alle, die ein Pflanzenleben auf dem Gewissen haben, {T1}.
1|Alle, die noch bei den Eltern waschen lassen, {T3}.
1|Alle, die ein Instrument spielen, {V2}.
1|Letzte Person, die einen Finger an die Nase hält, {t2}.
1|Letzte Person, die aufsteht, {t2}.
1|Letzte Person, die etwas Rotes berührt, {t2}.
1|Letzte Person, die beide Hände auf dem Kopf hat, {t2}.
2|Alle, die schon mal ihrem Ex geschrieben und es bereut haben, {T2}.
2|Alle, die schon mal krankgemacht haben, {T2}.
2|Alle, die schon mal aus einem Club geflogen sind, {T2}.
2|Alle, die in der letzten Woche gelogen haben, {T1}. Wer sitzen bleibt, lügt.
2|Alle, die schon mal in der Bahn die Endstation gesehen haben, ohne es zu wollen, {T2}.
2|Alle, die schon mal ein Geschenk weiterverschenkt haben, {T1}.
2|Alle, die mehr als 1.000 ungelesene Mails haben, {T2}.
2|Alle, die schon mal bei Freunden heimlich ins Bad geschaut haben, was da so steht, {T1}.
2|Alle, die schon mal über jemanden aus dieser Runde gelästert haben, {T2}.
2|Alle, die ihr Konto gerade lieber nicht anschauen, {T1}.
2|Alle, die schon mal betrunken online bestellt haben, {T2}.
2|Alle, die schon mal eine Nachricht an die falsche Person geschickt haben, {T2}.
2|Alle, die schon mal ein Tattoo wollten und es zum Glück gelassen haben, {T1}.
1|Alle, die gerade Socken mit Loch tragen, {T2}.
1|Alle, die schon mal in der Bahn eingeschlafen sind, {T1}.
1|Alle, die heute noch kein Wasser getrunken haben, {T1}. Danach bitte ein Glas Wasser.
1|Alle, deren Handyakku unter 30 Prozent ist, {T2}.
1|Alle, die ein Instrument angefangen und aufgegeben haben, {T1}.
2|Alle, die schon mal so getan haben, als würden sie telefonieren, {T1}.
2|Alle, die noch Fotos vom Ex auf dem Handy haben, {T2}.
2|Alle, die eine Serie heimlich ohne Partner weitergeschaut haben, {T1}.`.split('\n'),
  regel: `1|{a} ist König oder Königin der Daumen. Legt {a} den Daumen auf den Tisch, müssen alle nachziehen. Wer Letzter ist, {t1}.
1|Vornamen sind verboten. Wer einen sagt, {t1}.
1|Getrunken wird nur mit der schwachen Hand. Wer es vergisst, {t1}.
1|{a} und {b} sind Trinkpartner. Bekommt eine Person etwas ab, die andere auch.
1|„Ja“ und „Nein“ sind verboten. Wer es sagt, {t1}.
1|Vor jedem Schluck wird ein imaginärer Gartenzwerg vom Glas gehoben. Wer es vergisst, {t1}.
1|{a} ist Fragenmeister. Wer {a} eine Frage beantwortet, {t1}.
1|Alle siezen sich. Wer duzt, {t1}.
1|Das Handy ist tabu. Wer das eigene anfasst, {t2}. Dieses hier zählt nicht.
1|Mit dem Finger zeigen ist verboten. Wer es tut, {t1}.
1|{a} spricht nur noch von sich in der dritten Person. Sonst {pt1} {a}.
1|Jeder Satz von {a} endet mit „Euer Gnaden“. Sonst {pt1} {a}.
1|Wer flucht, {t1}.
1|{a} ist unsichtbar. Wer mit {a} spricht, {t1}.
1|Nach jeder Karte stoßen alle an. Wer nicht mitmacht, {t1}.
2|{a} ist Dolmetscher von {b}. {b} flüstert, {a} spricht. Sonst {B1}.
2|{a} und {b} halten Händchen. Lassen sie los, {B2}.
2|{a} sitzt auf dem Boden. Oder {t2} und die Regel ist vorbei.
2|{b} ist der persönliche Butler von {a}. Bei Beschwerden {pt1} {b}.
2|Lachen ist verboten. Wer Zähne zeigt, {t1}.
2|{a} darf nur noch flüstern. Sonst {pt1} {a}.
2|{a} muss jede Aussage von {b} ausdrücklich loben. Sonst {pt1} {a}.
2|Wer aufs Klo geht, bringt für alle ein Kompliment mit. Sonst {t2}.`.split('\n'),
  wahl: `1|Wer würde als Erstes bei einer Quizshow rausfliegen?
1|Wer hat das größte Herz?
1|Wer würde einen Horrorfilm nicht überleben?
1|Wer verliert als Nächstes sein Handy?
1|Wer wird irgendwann berühmt?
1|Wer ist der größte Morgenmuffel?
1|Wer redet am meisten?
1|Wer kann am schlechtesten lügen?
1|Wer hat die besten Ausreden?
1|Wer würde auf einer Insel am längsten durchhalten?
1|Wer kommt immer zu spät?
1|Wer gibt die besten Ratschläge und hört selbst nie darauf?
1|Wer würde einen Marathon aus Trotz laufen?
1|Wer würde sein letztes Hemd geben?
1|Wer hat die chaotischste Wohnung?
1|Wer weint bei Filmen zuerst?
1|Wer wird im Alter zum Nachbarschaftswächter?
1|Wer lacht am ansteckendsten?
1|Wer würde einem Betrüger am Telefon noch eine schöne Woche wünschen?
1|Wer schläft heute zuerst ein?
2|Wer würde für eine Million alle hier verraten?
2|Wer hat die meisten Geheimnisse?
2|Wer wäre der schlechteste Mitbewohner?
2|Wer hat am häufigsten recht und nervt damit?
2|Wer würde einen Sektenführer am überzeugendsten spielen?
2|Wer hat heimlich am meisten Geld?
2|Wer landet am ehesten im Fernsehen, und zwar aus den falschen Gründen?
2|Wer würde seinen Ex zur Hochzeit einladen?
2|Wer checkt am häufigsten das Handy?
2|Wer wäre der schlimmste Chef?
2|Wer hat den fragwürdigsten Musikgeschmack?
2|Wer bestellt nichts und isst dann bei allen mit?
2|Wer würde im Streit die Zugangsdaten zum Streaming ändern?
1|Wer würde bei einer Schnitzeljagd die Karte falsch herum halten?
1|Wer hätte den besten eigenen Podcast?
1|Wer würde als Erstes mit einem Roboter Freundschaft schließen?
1|Wer kann am schlechtesten verlieren?
1|Wer hat die meisten ungelesenen Nachrichten?
1|Wer würde im Zirkus arbeiten?
2|Wer hat das schlimmste Passwort?
2|Wer würde für eine Million seinen Namen ändern?
2|Wer schreibt nachts die schlimmsten Nachrichten?
2|Wer hat schon mal im Meeting geschlafen?`.split('\n'),
  reihum: `1|Cocktails
1|Dinge im Badezimmer
1|Pizzabeläge
1|Schimpfwörter, die Oma benutzen dürfte
1|Superhelden
1|Städte mit B
1|Dinge, die man verleiht und nie wiedersieht
1|Ausreden fürs Zuspätkommen
1|Fußballvereine
1|Dinge, die rund sind
1|Sportarten mit Ball
1|Tiere mit Fell
1|Länder in Europa
1|Dinge, die nach Sommer riechen
1|Sachen, die man im Dunkeln verliert
1|Käsesorten
1|Musikinstrumente
1|Dinge im Handschuhfach
1|Märchenfiguren
1|Berufe mit Uniform
1|Süßigkeiten
1|Apps auf dem Handy
1|Dinge, die man auf ein Festival mitnimmt
1|Weihnachtslieder, nur der Titel
1|Dinge, die kleben
1|Wörter, die sich auf „Haus“ reimen
1|Nudelsorten
1|Dinge, die man nicht googeln sollte
2|Gründe, eine Party zu verlassen
2|Sachen, die man dem Chef nie sagen sollte
2|Dinge, die in der Küche einer WG verschwinden
2|Lügen, die jeder erzählt
2|Sachen, die man betrunken für eine gute Idee hält
2|Peinliche Orte zum Einschlafen
2|Dinge, die man im Fahrstuhl nicht tut
2|Red Flags in einer WG-Anzeige
1|Kartoffelgerichte
1|Zeichentrickfiguren
1|Automarken
1|Dinge, die man verliert
1|Tiere mit vier Buchstaben
2|Schlechte Ausreden fürs Zuspätkommen
2|Dinge, die man nicht zur Schwiegermutter sagt
2|Schlechte Anmachsprüche`.split('\n'),
  oder: `1|Berge|Meer
1|Pizza|Döner
1|Früh aufstehen|Lang wach bleiben
1|Hund|Katze
1|Bier|Wein
1|Sommer|Winter
1|Nie wieder Kaffee|Nie wieder Schokolade
1|Fliegen können|Unsichtbar sein
1|Immer zu früh|Immer zu spät
1|Süß|Salzig
1|Anrufen|Schreiben
1|In die Vergangenheit reisen|In die Zukunft reisen
1|Eine Woche ohne Handy|Eine Woche ohne Dusche
1|Zelten|Hotel
1|Serie|Film
1|Immer flüstern|Immer schreien
1|Pommes mit Ketchup|Pommes mit Mayo
1|Karaoke|Tanzen
1|Stadt|Land
1|Nie wieder Musik|Nie wieder Filme
1|Kopfkissen kalt|Kopfkissen warm
2|Ein Jahr kein Alkohol|Ein Jahr kein Zucker
2|Alle lesen deine Chats|Alle sehen deinen Suchverlauf
2|Reich und unbeliebt|Arm und geliebt
2|Immer die Wahrheit sagen|Immer lügen müssen
2|Zu viel feiern|Zu wenig schlafen
2|Mit dem Chef in den Urlaub|Mit dem Ex in den Urlaub
2|Nie wieder feiern|Nie wieder verreisen
2|Wissen, wann du stirbst|Wissen, wie du stirbst
2|Peinliches Tattoo im Gesicht|Peinlicher Name für immer
1|Zeitreise in die Vergangenheit|Zeitreise in die Zukunft
1|Nie wieder Käse|Nie wieder Schokolade
1|Campingplatz|Hotel
1|Immer Winter|Immer Sommer
1|Mit Tieren reden|Alle Sprachen sprechen
2|Gedanken lesen|Eigene Gedanken geheim halten
2|Ein Jahr kein Sex|Ein Jahr kein Internet
2|Vor allen singen|Vor allen strippen`.split('\n'),
  fluch: `1|Der Wirt gibt eine Runde aus. Alle {T1}.
1|Der Schattenwirt hat {a} vergessen. {a} darf {n3} verteilen.
1|Kerzenwechsel: Alle rücken einen Platz nach links. Wer sitzen bleibt, {t2}.
1|Spiegelbild: {a} und {b} machen bis zur nächsten Karte jede Bewegung gemeinsam. Fehler: beide {T1}.
1|Gnadenstunde: Diese Karte ist ein Freibrief. {a} darf ihn einmal einlösen und eine Strafe streichen.
1|Der Rabe zeigt nach rechts. Wer rechts von {a} sitzt, {t2}.
1|Der Rabe zeigt nach links. Wer links von {a} sitzt, {t2}.
1|Stille im Schankraum: Niemand spricht. Wer zuerst redet, {t2}.
1|Wasserfall ohne Alkohol: Alle trinken gemeinsam einen Schluck Wasser. {a} fängt an und hört zuerst auf.
2|Verrat: {a} darf {b} eine Strafe andrehen: {n3}.
2|Pakt: {a} sucht sich jemanden aus. Beide {V2}, aber nicht aneinander.
2|Das Orakel: Alle zeigen auf drei nach oben oder unten. Die Minderheit {t2}.
2|Der Wirt will Musik. {a} wählt das nächste Lied. Beschwert sich jemand, {t2}.
2|Zeche geprellt: Wer zuletzt am Handy war, {t2}.
1|Zeitsprung: Alle nennen reihum rückwärts von zehn eine Zahl. Reden zwei gleichzeitig, müssen beide ran: beide {T1}.
1|Nebelbank: {a} schließt bis zur nächsten Karte die Augen. Wer {a} dabei zum Lachen bringt, {v2}.
1|Der Spiegel lügt: Bis zur nächsten Karte bedeutet Ja Nein und Nein Ja. Wer sich irrt, {t1}.
1|Schatzfund: {a} {v2}, {b} {v2}, und danach stoßen beide an.
1|Der Turmwächter zählt: Alle strecken auf drei Finger aus. Wer die meisten zeigt, {t2}.
2|Der Wirt würfelt: {a} zeigt blind auf jemanden. Diese Person {t2}.
2|Doppelter Boden: Die nächste Strafe zählt doppelt, egal wen sie trifft.
2|Blutmond: Alle, die heute etwas Rotes tragen, {T1}. Trägt niemand Rot, passiert nichts.`.split('\n')
};

/* Clueda: jeder Fall bekommt eine kleine Geschichte */
const FALL = {
  wer: ['Graf Rabenhorst', 'Fürstin Dunkelfels', 'Der alte Schlossherr', 'Kommerzienrat Wolfsgrund', 'Tante Eulalia von Nebelstein', 'Ritter Kunibert der Letzte', 'Der Hofastronom', 'Die Hüterin der Schatzkammer'],
  wann: ['um Mitternacht', 'kurz nach dem Festmahl', 'beim letzten Glockenschlag', 'im Morgengrauen', 'mitten im Gewitter', 'während des Maskenballs'],
  schluss: {
    erbe: ['{w} stand im Testament erst auf Platz zwei und wollte nicht länger warten.', '{w} hatte das Familiensilber schon vor dem Begräbnis gezählt.', 'Im letzten Testament stand plötzlich eine Katze. {w} fand das nicht komisch.', '{w} hatte die neuen Vorhänge für den Westflügel längst bestellt.'],
    rache: ['{w} hatte eine alte Rechnung offen, und zwar seit genau dreizehn Jahren.', 'Das Opfer hatte über {w} gelacht. Nur einmal, aber laut.', '{w} hat das Schachspiel von damals nie vergessen. Und auch nicht, wer geschummelt hatte.', 'Vor Jahren wurde {w} beim Sommerball in den Burggraben geschubst. Heute war Zahltag.'],
    eifer: ['{w} hatte die Liebesbriefe gefunden. Alle zweiundvierzig.', '{w} konnte nicht ertragen, dass jemand anderes den ersten Tanz bekam.', '{w} sah zwei Schatten auf dem Balkon und zählte eins und eins zusammen.', 'Der Ring passte nicht an den Finger von {w}. Er war für jemand anderen bestimmt.'],
    druck: ['Das Opfer kannte das Geheimnis von {w} und wurde mit jedem Monat teurer.', '{w} wollte endlich keine Umschläge mehr unter der Zugbrücke verstecken.', 'Ein einziger Brief hätte {w} ruiniert. Er lag immer auf dem Nachttisch des Opfers.', '{w} zahlte jeden Vollmond. Bei diesem war die Kasse leer.'],
    macht: ['{w} hatte den Thron schon einmal heimlich ausprobiert. Er passte perfekt.', 'Zwischen {w} und der Krone stand am Ende nur noch eine einzige Person.', '{w} wollte nur einmal am Kopfende der Tafel sitzen. Der Platz musste erst frei werden.', 'Das Siegel des Schlosses steckte schon seit Wochen in der Tasche von {w}.'],
    schuld: ['{w} hatte beim Kartenspiel zuletzt sogar die eigenen Stiefel verloren.', '{w} brauchte den Nachtstern dringend, um bis Vollmond zu bezahlen.', '{w} hatte das halbe Schloss verpfändet, und morgen kamen die Gläubiger.', 'Beim Pferderennen hatte {w} auf das falsche Pferd gesetzt. Dreimal.']
  }
};

/* Pikala: versteckte Stufe. Ablehnen kostet hier nie etwas. */
const SCHARF = {
  los: `{a}, zeig mit den Händen, wie groß dein Schwanz ist, oder der größte, den du je hattest.
{a}, wie tief kannst du deepthroaten? Zeig es an einer Flasche an, ohne sie in den Mund zu nehmen.
{a}, Arsch oder Titten? Mit Begründung.
{a}, was ist deine Lieblingsstellung, und was macht sie so gut?
{a}, welche Stellung ist völlig überschätzt?
{a}, schluckst du, spuckst du, oder lässt du schlucken?
{a}, wo kommst du am liebsten hin, oder wo soll man bei dir hinkommen?
{a}, hart und schnell oder langsam und tief?
{a}, wann hast du es dir zuletzt selbst gemacht?
{a}, wie oft pro Woche machst du es dir selbst? Ehrlich oder {i2}.
{a}, linke Hand, rechte Hand oder Spielzeug?
{a}, woran denkst du, wenn du es dir selbst machst? Bitte keine Namen aus der Runde.
{a}, mit wie vielen Leuten hast du geschlafen? Zahl nennen oder {i3}.
{a}, wann hattest du zuletzt Sex, und wie viele Punkte von zehn gibst du ihm?
{a}, wie lange hältst du durch, wenn du dir Mühe gibst?
{a}, was war deine schnellste Nummer? In Minuten oder Sekunden.
{a}, was war dein bestes Mal, und was hat es so gut gemacht?
{a}, was war dein schlechtestes Mal? Fang mit dem ersten Warnsignal an.
{a}, wie war dein erstes Mal in drei Wörtern?
{a}, was ist der verrückteste Ort, an dem du Sex hattest?
{a}, Analsex: schon gemacht, neugierig oder niemals?
{a}, hattest du schon mal einen Dreier? Wenn nein: Willst du einen?
{a}, rasiert, getrimmt oder Natur? Was trägst du gerade?
{a}, welcher Suchbegriff beschreibt deinen Pornogeschmack?
{a}, wie lang ist dein durchschnittlicher Porno, bevor du fertig bist?
{a}, was ist das Versauteste, das du je im Bett gesagt hast? Im Originalton.
{a}, was ist das Versauteste, das jemand zu dir gesagt hat?
{a}, wie laut bist du beim Kommen? Skala von eins bis Nachbarn klingeln.
{a}, mach das Geräusch, das du kurz vor dem Orgasmus machst, oder {i3}.
{a}, hast du schon mal einen Orgasmus vorgetäuscht? Wie oft?
{a}, wie viele Orgasmen hattest du höchstens an einem Tag?
{a}, was muss jemand mit der Zunge können?
{a}, wie magst du es, wenn jemand dir einen bläst oder dich leckt?
{a}, wie lange dauert ein guter Blowjob?
{a}, was machst du mit deiner Zunge, das sonst keiner macht? Nur erklären.
{a}, wie viele Finger sind perfekt?
{a}, dominant oder unterwürfig? Und wann wechselst du?
{a}, Fesseln, Augenbinde oder Peitsche: Was davon hattest du schon im Einsatz?
{a}, Hand an den Hals, Klaps auf den Arsch oder an den Haaren ziehen?
{a}, welcher Fetisch reizt dich, und welcher geht gar nicht?
{a}, welches Sexspielzeug besitzt du? Und welches steht auf der Liste?
{a}, was ist dein peinlichstes Erlebnis beim Sex?
{a}, wurdest du schon mal beim Sex oder beim Selbermachen erwischt? Von wem?
{a}, hast du dich schon mal beim Sex gefilmt? Und gibt es das Video noch?
{a}, hast du schon mal ein Nacktbild verschickt? Welcher Winkel ist deiner?
{a}, Licht an oder aus, und warum?
{a}, Musik beim Sex: ja oder nein? Welcher Titel ist tabu?
{a}, was turnt dich an, obwohl es dir peinlich ist?
{a}, was turnt dich mittendrin sofort ab?
{a}, was ist deine empfindlichste Stelle?
{a}, welche Fantasie hast du noch niemandem erzählt?
{a}, welche Stellung musstest du schon mal wegen eines Krampfs abbrechen?
{a}, was ist der schlimmste Satz, den man beim Sex sagen kann?
{a}, was denkst du wirklich über Schwanzgröße: egal oder entscheidend?
{a}, wie viele Zentimeter sind für dich perfekt?
{a}, dick oder lang?
{a}, große oder kleine Brüste?
{a}, was schaust du dir bei jemandem zuerst an: Arsch, Brust, Schritt oder Gesicht?
{a}, beschreib deinen letzten Orgasmus wie eine Wettervorhersage.
{a}, stell deine Lieblingsstellung mit einem Kissen nach. Fünf Sekunden reichen.
{a}, mach vor, wie du mit einem Stuhl tanzen würdest, wenn du dafür Geld bekämst.
{a}, gib deinem besten Stück oder deiner Oberweite einen Namen. Er gilt bis zum Schluss.
{a}, Kondom, Pille oder Beten? Wie war es beim letzten Mal?
{a}, wie viele One-Night-Stands hattest du?
{a}, was war dein kürzester Abstand zwischen zwei verschiedenen Leuten?
{a}, hattest du schon mal Sex mit jemandem, dessen Namen du nicht wusstest?
{a}, hattest du schon mal Sex im Auto? Was tat danach weh?
{a}, Sex während der Periode: ja, nein oder Handtuch drunter?
{a}, was machst du in der ersten Minute danach?
{a}, Morgensex mit Mundgeruch: ja oder nein?
{a}, wie oft pro Woche wäre perfekt?
{a}, was würdest du für 10.000 Euro vor der Kamera machen, und was auf keinen Fall?`.split('\n'),
  duell: `{a} und {b} täuschen nacheinander einen Orgasmus vor. Der überzeugendere gewinnt, die Runde entscheidet.
{a} und {b} ziehen je ein Kondom über eine Banane oder Flasche. Schneller gewinnt. Keins da? Dann pantomimisch.
{a} und {b} nennen abwechselnd Wörter für Schwanz. Wer hängt, verliert.
{a} und {b} nennen abwechselnd Wörter für Muschi. Wer hängt, verliert.
{a} und {b} nennen abwechselnd Wörter für Titten. Wer hängt, verliert.
{a} und {b} nennen abwechselnd Stellungen, echt oder erfunden. Wer hängt, verliert.
{a} und {b} machen je zehn Sekunden Dirty Talk mit einem Stuhl. Die Runde entscheidet.
{a} und {b} nennen gleichzeitig die Zahl ihrer Bettgeschichten. Die höhere gewinnt.
{a} und {b} lesen je eine Zutatenliste vor, als wäre es ein Porno. Die Runde entscheidet.
{a} und {b} erfinden je einen Pornotitel über ihren Beruf. Der bessere gewinnt.`.split('\n'),
  alle: `Alle, die diese Woche einen Porno geschaut haben, {T1}.
Alle, die es sich heute schon selbst gemacht haben, {V3}.
Alle, die diese Woche Sex hatten, {V2}.
Alle, die länger als ein halbes Jahr keinen Sex hatten, {V3}. Ihr habt es euch verdient.
Alle, die schon mal Analsex hatten, {T2}.
Alle, die schon mal einen Dreier hatten, {T3}.
Alle, die schon mal einen Orgasmus vorgetäuscht haben, {T2}.
Alle, die schon mal beim Sex erwischt wurden, {T2}.
Alle, die schon mal Sex im Freien hatten, {T2}.
Alle, die schon mal Sex im Auto hatten, {T1}.
Alle, die schon mal beim Blasen oder Lecken lachen mussten, {T2}.
Alle, die schon mal beim Deepthroaten würgen mussten, {T2}.
Alle, die ihren Schwanz schon mal gemessen haben, {T2}. Wer aufgerundet hat, {t1} extra.
Alle, die gerade keine Unterwäsche tragen, {V3}.
Alle, die im Intimbereich gerade rasiert sind, {T1}.
Alle, die ein Sexspielzeug besitzen, {V2}.
Alle, die schon mal gefesselt haben oder gefesselt wurden, {V2}.
Alle, die schon mal ein Nacktbild verschickt haben, {T1}.
Alle, die schon mal ein Nacktbild an die falsche Person geschickt haben, {T3}.
Alle, die sich schon mal beim Sex gefilmt haben, {T3}.
Alle, die beim Sex schon mal den falschen Namen gesagt haben, {T3}.
Alle, die beim Sex schon mal vom Bett gefallen sind, {T2}.
Alle, die mittendrin schon mal eingeschlafen sind, {T3}.
Alle, die mehr auf Arsch als auf Titten stehen, {T1}. Der Rest danach auch.
Alle, die schon mal geschluckt haben, {T2}.
Alle, die schon mal gekommen sind, bevor es richtig losging, {T2}.
Alle, die schon mal am Arbeitsplatz etwas hatten, {T3}.
Alle, die mehr als zehn Bettgeschichten haben, {T2}.
Alle, die schon mal wegen Krach vom Nachbarn ermahnt wurden, {V3}.
Alle, die schon mal Sex mit dem Ex hatten, als es längst vorbei war, {T2}.`.split('\n'),
  regel: `{a} beendet jeden Satz mit „im Bett“. Sonst {pt1} {a}.
{a} sagt statt „Glas“ nur noch „Schwanz“. Sonst {pt1} {a}.
Wer trinkt, stöhnt danach. Wer es vergisst, {t1}.
Das Wort „Sex“ ist verboten. Wer es sagt, {t1}. Findet andere Wörter.
{a} kommentiert jede Karte mit „So mag ich das“. Sonst {pt1} {a}.
{a} spricht mit Pornostimme. Sonst {pt1} {a}.`.split('\n'),
  reihum: `Wörter für Sex, ohne das Wort zu benutzen
Wörter für Selbstbefriedigung
Wörter für Titten
Dinge, die ungefähr so groß sind wie ein Schwanz
Dinge, die man beim Blowjob nicht sagen sollte
Sachen, die man beim Sex stöhnen kann
Porno-Titel, frei erfunden
Sexspielzeuge
Stellungen, echt oder erfunden
Orte für einen Quickie
Dinge, die man nicht als Gleitmittel nehmen sollte
Sätze, die beim Sex sofort alles ruinieren
Ausreden, wenn plötzlich jemand reinkommt
Fetische, echt oder erfunden`.split('\n'),
  oder: `Arsch|Titten
Schlucken|Spucken
Groß und ahnungslos|Klein und genial
Dick|Lang
Blasen und Lecken geben|Blasen und Lecken bekommen
Von hinten|Von vorn
Oben|Unten
Hart|Zärtlich
Dominant|Unterwürfig
Rasiert|Natur
Licht an|Licht aus
Dirty Talk|Absolute Stille
Quickie auf dem Klo|Drei Stunden im Bett
Porno schauen|Porno drehen
Nur noch Oralsex|Nie wieder Oralsex
Nie wieder Sex|Nie wieder Masturbieren
Zu früh kommen|Gar nicht kommen
Dreier mit zwei Männern|Dreier mit zwei Frauen
Fesseln|Gefesselt werden
Dessous|Komplett nackt
Morgens|Nachts
Dusche|Küchentisch
Sex mit Socken|Sex mit laufendem Fernseher
Eltern erwischen dich|Du erwischst deine Eltern
Deepthroat|Handjob
Auf die Titten|Auf den Arsch`.split('\n'),
  fluch: `Handmaß: Alle zeigen auf drei mit den Händen ihre Lieblingsgröße. Wer am weitesten vom Rest weg ist, {t2}.
Chor der Lust: Alle stöhnen gleichzeitig, von leise bis laut. Wer lacht, {t2}.
Zahlenbeichte: Alle nennen reihum ihre Zahl an Bettgeschichten. Wer schweigt, {t1}, und niemand fragt nach.
Abkühlung: Alle trinken ein Glas Wasser. Ihr habt es nötig.
Arsch oder Titten: Alle rufen auf drei ihre Wahl. Die Minderheit {t2}.`.split('\n')
};
for (const k in SCHARF) RUNDE[k].push(...SCHARF[k].map(x => '4|' + x));

/* Gedankenleser: Gegensätze, links|rechts */
const SKALEN = {
  locker: `Kalt|Heiß
Leise|Laut
Alltäglich|Magisch
Weich|Hart
Langsam|Schnell
Billig|Teuer
Leicht|Schwer
Klein|Riesig
Alt|Modern
Hässlich|Wunderschön
Langweilig|Spannend
Ungesund|Gesund
Mild|Höllisch scharf
Süß|Herzhaft
Snack|Ganze Mahlzeit
Schmeckt kalt|Schmeckt warm
Frühstück|Mitternachtssnack
Leicht zu kochen|Schwer zu kochen
Trocken|Nass
Rund|Eckig
Harmlos|Gefährlich
Traurig|Lustig
Kindisch|Erwachsen
Unwichtig|Überlebenswichtig
Selten|Überall
Kurz|Ewig lang
Morgens|Nachts
Winter|Sommer
Stadt|Land
Drinnen|Draußen
Einfach zu lernen|Schwer zu lernen
Einfach auszusprechen|Schwer auszusprechen
Einfach zu tragen|Schwer zu tragen
Passt in die Hosentasche|Passt in keine Garage
Stinkt|Duftet
Unbequem|Gemütlich
Zerbrechlich|Unzerstörbar
Glatt|Flauschig
Unterschätzt|Überbewertet
Unbekannt|Weltberühmt
Schlechtes Geschenk|Perfektes Geschenk
Schlechtes Haustier|Bestes Haustier
Süßes Tier|Gruseliges Tier
Schwaches Tier|Starkes Tier
Dummes Tier|Schlaues Tier
Schlechter Film|Meisterwerk
Kinderfilm|Horrorfilm
Popcornkino|Kunstfilm
Einschlafmusik|Partymusik
Peinliche Musik|Zeitlose Musik
Schlechtes Hobby|Bestes Hobby
Glück|Können
Entspannend|Stressig
Unnötige Erfindung|Geniale Erfindung
Hält eine Minute|Hält ein Leben lang
Natürlich|Künstlich
Altmodisch|Im Trend
Schurke|Held
Fantasie|Wirklichkeit
Nutzlos im Notfall|Rettet dir das Leben
Würde ich leihen|Muss ich besitzen
Nur mit Freunden|Am besten allein
Lieber selber machen|Lieber machen lassen
Verzichtbar|Unverzichtbar
Schlechte Superkraft|Beste Superkraft
Entspannter Job|Harter Job
Schlecht bezahlter Job|Gut bezahlter Job
Langweiliges Schulfach|Bestes Schulfach
Brettspiel|Extremsport
Kein Sport|Richtiger Sport
Urlaub am Pool|Abenteuerurlaub
Unromantisch|Romantisch
Vorspeise|Nachtisch
Fingerfood|Nur mit Besteck
Passt nicht auf Pizza|Gehört auf Pizza
Kein Sandwich|Eindeutig ein Sandwich
Keine Suppe|Eindeutig eine Suppe
Wasserscheu|Wasserratte
Macht wach|Macht müde
Macht leise Geräusche|Macht Lärm
Merkt sich jeder|Vergisst jeder
Schwer zu finden|Findet man sofort
Gut für Kinder|Nur für Erwachsene
Sauber|Schmutzig
Ruhiger Ort|Lauter Ort
Kurze Wartezeit|Endlose Wartezeit
Früher besser|Heute besser
Kein Problem|Riesenproblem
Ordentlich|Chaotisch
Geheim|Weiß doch jeder
Schlechter Rat|Weiser Rat
Schlechter Name für einen Hund|Bester Name für einen Hund
Will niemand sammeln|Muss man sammeln
Reicht einmal im Leben|Jeden Tag
Klingt lecker|Klingt eklig
Stehplatz|Königsloge
Lagerfeuer|Kronleuchter
Klingt klug|Klingt dumm
Gut zum Frühstück|Schlecht zum Frühstück
Alleine lustig|In der Gruppe lustig
Riecht nach Kindheit|Riecht nach Büro
Schlechtes Thema beim Smalltalk|Bestes Thema beim Smalltalk
Kann jeder|Kann fast niemand
Braucht Geduld|Geht sofort
Ruhiges Tier|Nerviges Tier
Unwahrscheinlich|Garantiert
Für Anfänger|Für Profis
Altes Handwerk|Zukunftstechnik
Schlechte Eissorte|Beste Eissorte
Schlechter Gruppenname|Bester Gruppenname
Traurige Farbe|Fröhliche Farbe
Leicht zu verlieren|Verliert man nie
Schlecht gealtert|Zeitlos
Sonntag|Samstagnacht
Schwer zu verpacken|Leicht zu verpacken
Schlechter Name für eine Band|Bester Name für eine Band
Wird sofort weggeworfen|Wird ewig aufgehoben
Tut gar nicht weh|Tut höllisch weh
Mag jeder|Mag niemand
Braucht keinen Strom|Frisst Strom
Schlechte Verkleidung|Beste Verkleidung
Passt zu Käse|Passt niemals zu Käse
Kurzer Weg|Weltreise
Klebt nicht|Klebt für immer
Schnell gelangweilt davon|Kann man ewig machen
Schlechtes Versteck|Perfektes Versteck
Etwas für den Keller|Etwas fürs Wohnzimmer
Unsportlich|Olympiareif
Kinderleicht zu zeichnen|Unmöglich zu zeichnen
Macht keinen Dreck|Macht riesige Sauerei
Schlechter Klingelton|Bester Klingelton
Schmilzt nie|Schmilzt sofort
Schlecht fürs Handgepäck|Perfekt fürs Handgepäck
Kein Dessert|Eindeutig ein Dessert
Unnützes Wissen|Lebenswichtiges Wissen
Leise lachen|Tränen lachen
Schlechter Urlaubsort|Traumziel
Verschläft man|Verpasst man nie
Gehört ins Museum|Gehört in die Zukunft
Schwimmt oben|Geht sofort unter
Schlechtes Werkzeug|Löst jedes Problem
Harmloses Wetter|Weltuntergang
Kann man allein tragen|Braucht einen Kran
Schlechtes Maskottchen|Perfektes Maskottchen
Kennt Oma nicht|Kennt nur Oma`.split('\n'),
  frech: `Red Flag|Green Flag
Ungeil|Geil
Peinlich|Legendär
Schlechtes erstes Date|Perfektes erstes Date
Schlechter Anmachspruch|Funktioniert immer
Abturner|Anturner
Trennungsgrund|Heiratsgrund
Unsexy Beruf|Sexy Beruf
Unsexy Hobby|Sexy Hobby
Unsexy Kleidung|Sexy Kleidung
Unsexy Akzent|Sexy Akzent
Freundschaft|Mehr als Freundschaft
Verzeihlich|Unverzeihlich
Kleine Notlüge|Riesenlüge
Schlechte Ausrede|Perfekte Ausrede
Harmloser Abend|Drei Tage Kater
Schlechtes Partygetränk|Bestes Partygetränk
Trinkt man langsam|Trinkt man auf ex
Schmeckt nüchtern|Schmeckt nur betrunken
Erzähle ich Mama|Erzähle ich niemandem
Sagt man nüchtern|Sagt man nur betrunken
Okay im Büro|Fristlose Kündigung
Okay auf einer Hochzeit|Skandal auf einer Hochzeit
Okay in der Öffentlichkeit|Nur zu Hause
Macht jeder|Gibt niemand zu
Normal|Komplett verrückt
Spießig|Wild
Geizig|Großzügig
Billig, sieht teuer aus|Teuer, sieht billig aus
Nerviges Geräusch|Schönes Geräusch
Nervige Angewohnheit|Liebenswerte Angewohnheit
Schlechtes Tattoo|Geniales Tattoo
Schlechter Partygast|Bester Partygast
Schlechter Mitbewohner|Bester Mitbewohner
Partykiller|Partyretter
Schlechter Promi-Crush|Offensichtlicher Promi-Crush
Schlechtes Profilbild|Perfektes Profilbild
Nachricht nach zwei Minuten|Nachricht nach zwei Wochen
Langweiliger Kink|Wilder Kink
Schlechter Ort für einen Kuss|Bester Ort für einen Kuss
Schlechter Kosename|Süßer Kosename
Mieser Trennungsort|Stilvoller Trennungsort
Kavaliersdelikt|Schweres Verbrechen
Gutes Vorbild|Schlechtes Vorbild
Schlechtes Alibi|Perfektes Alibi
Moralisch richtig|Moralisch falsch
Guter Mensch|Schlechter Mensch
Unnötiger Luxus|Verdienter Luxus
Verschwendetes Geld|Jeden Cent wert
Schwaches Schimpfwort|Hartes Schimpfwort
Jugendsünde|Bis heute stolz darauf
Kleiner Fauxpas|Auswandern nötig
Niemals im Leben|Sofort
Würde ich nie googeln|Habe ich heute gegoogelt
Schlechter letzter Satz|Epischer letzter Satz
Overdressed|Underdressed
Besser zu zweit|Besser allein
Zu früh für Beziehung|Zeit zum Zusammenziehen
Bringt Unglück|Bringt Glück
Unnötiges Drama|Berechtigtes Drama
Bereue ich nie|Bereue ich am nächsten Morgen
Schlechter Grund zu weinen|Guter Grund zu weinen
Schlechtes Versöhnungsgeschenk|Perfektes Versöhnungsgeschenk
Stört beim ersten Date|Egal beim ersten Date
Kleine Macke|Therapie nötig
Kluge Idee|Dumme, aber lustige Idee
Blockieren|Heiraten
Sofort ablehnen|Sofort zusagen
Billiger Trick|Echtes Charisma
Schlechter Grund, die Party zu verlassen|Guter Grund, die Party zu verlassen
Schlechter Grund für einen Streit|Guter Grund für einen Streit
Sofort löschen|Als Hintergrundbild
Schlechtes Pyjama-Outfit|Heißes Pyjama-Outfit
Verrät man dem Date sofort|Verrät man dem Date nie
Schlechter Moment für einen Lachanfall|Bester Moment für einen Lachanfall
Harmlose Suchanfrage|Verlauf sofort löschen
Schlechter Abschleppsong|Bester Abschleppsong
Peinlich vor den Eltern|Völlig egal vor den Eltern
Kater wert|Nicht den Kater wert
Mieser Flirtort|Perfekter Flirtort
Kleine Schwäche|Totale Obsession
Geht mit 20|Geht auch noch mit 60
Unschuldige Nachricht|Muss man erklären
Schlechtes Party-Outfit|Bestes Party-Outfit
Verzeiht man Freunden|Beendet die Freundschaft`.split('\n')
};

/* Lügenbaron: Frage|Antwort oder Frage|Zahl|Einheit */
const LUEGE = `Wie hoch ist das höchste Gebäude der Welt?|828|Meter
Wie viele Stufen hat der Eiffelturm bis zur Spitze?|1665|Stufen
Wie viele Zimmer hat der Buckingham Palace?|775|Zimmer
Wie viele Inseln gehören zu Schweden?|267570|Inseln
Wie viele Fenster hat das Empire State Building?|6514|Fenster
Welche höchste Herzfrequenz wurde bei einem Kolibri gemessen?|1260|Schläge pro Minute
Wie viele Tage dauerte laut Hersteller die längste Partie Monopoly?|70|Tage
Wie lang ist die Chinesische Mauer laut offizieller Messung?|21196|Kilometer
Wie viele Minuten dauerte der kürzeste Krieg der Geschichte ungefähr?|38|Minuten
Wie viele Knochen hat ein Hai?|0|Knochen
Wie viele Jahre dauerte der Hundertjährige Krieg?|116|Jahre
Wie viele Jahre vergingen vom Baubeginn bis zur Fertigstellung des Kölner Doms?|632|Jahre
Wie tief ist der tiefste See der Welt?|1642|Meter
Wie hoch ist der höchste Wasserfall der Welt?|979|Meter
Wie hoch ist der höchste bekannte Baum der Welt ungefähr?|116|Meter
Wie alt wurde der älteste Mensch der Geschichte?|122|Jahre
Wie groß war der größte Mensch der Geschichte?|272|Zentimeter
Wie viele Oscars gewann der Film „Titanic“?|11|Oscars
Wie viele Zeitzonen hat Frankreich mit allen Überseegebieten?|12|Zeitzonen
Wie viele Sprachen werden in Papua-Neuguinea ungefähr gesprochen?|840|Sprachen
Wie viele Menschen haben bisher den Mond betreten?|12|Menschen
Wie viele Minuten braucht die Raumstation ISS ungefähr für eine Runde um die Erde?|90|Minuten
Wie lang ist der längste Eisenbahntunnel der Welt?|57|Kilometer
Wie viele Tage braucht die Venus für eine Drehung um sich selbst?|243|Tage
Aus wie vielen Teilen besteht die große „Titanic“ von LEGO?|9090|Teilen
In welchem Jahr wurde die erste SMS verschickt?|1992|Jahr
In welchem Jahr durften Frauen in der Schweiz zum ersten Mal landesweit wählen?|1971|Jahr
In welchem Jahr wurde Nintendo gegründet?|1889|Jahr
In welchem Jahr eröffnete das erste McDonald’s in Deutschland?|1971|Jahr
In welchem Jahr fand das erste Oktoberfest statt?|1810|Jahr
In welchem Jahr wurde in Frankreich zuletzt ein Mensch mit der Guillotine hingerichtet?|1977|Jahr
In welchem Jahr ging das erste YouTube-Video online?|2005|Jahr
In welchem Jahr wurde Haribo gegründet?|1920|Jahr
Welche Hautfarbe haben Eisbären unter dem Fell?|Schwarz
Was ist das Nationaltier von Schottland?|Das Einhorn
Welche Form hat der Kot von Wombats?|Würfel
Womit wuschen die alten Römer ihre Wäsche?|Mit Urin
Als was wurde Ketchup in den 1830er-Jahren in den USA verkauft?|Als Medizin
Welches Tier wurde in Norwegen zum Ritter geschlagen?|Ein Pinguin
Wer war fast zwanzig Jahre lang Ehrenbürgermeister von Talkeetna in Alaska?|Ein Kater
Welche Frucht ist in vielen Hotels und Bahnen Südostasiens verboten?|Die Durian
Was darf man in Singapur seit 1992 nicht mehr einfach verkaufen?|Kaugummi
Womit radierte man vor der Erfindung des Radiergummis?|Mit Brot
Welche Farbe hat das Blut eines Oktopus?|Blau
Welche Farbe hat die „Black Box“ im Flugzeug?|Orange
Welches Gemüse war früher meistens lila?|Die Karotte
Nach wem ist Bluetooth benannt?|Nach einem Wikingerkönig
Womit handelte Samsung am Anfang?|Mit getrocknetem Fisch
Was baute Lamborghini vor den Sportwagen?|Traktoren
Was stellte Nokia ganz am Anfang her?|Papier
Was stellte Nintendo ganz am Anfang her?|Spielkarten
Welches Produkt wurde als Erstes mit Strichcode an einer Supermarktkasse gescannt?|Kaugummi
Welche Tiere halten beim Schlafen manchmal Pfötchen?|Seeotter
Womit schmecken Schmetterlinge?|Mit den Füßen
Welches Tier hat Fingerabdrücke, die unseren zum Verwechseln ähnlich sehen?|Der Koala
Welches Haustier darf man in der Schweiz nicht allein halten?|Das Meerschweinchen
Welches Land hat mehr Pyramiden als Ägypten?|Der Sudan
Welches Land hat als einziges keine viereckige Flagge?|Nepal
Welcher Sport war bis 1920 olympisch?|Tauziehen
Gegen welche Tiere schickte Australien 1932 Soldaten los und verlor?|Gegen Emus
Wofür gab es bis 1948 bei Olympia ebenfalls Medaillen?|Für Kunst
Was stahlen Diebe in Kanada 2011 und 2012 tonnenweise aus einem Lager?|Ahornsirup
Was fiel 1876 in Kentucky angeblich vom Himmel?|Fleisch
Was überflutete 1919 einen Teil von Boston?|Melasse
Was überflutete 1814 einen Teil von London?|Bier
Was taten Hunderte Menschen 1518 in Straßburg tagelang ohne Pause?|Tanzen
Womit füllten Pestärzte den Schnabel ihrer Maske?|Mit Kräutern
Womit waren Golfbälle früher gefüllt?|Mit Federn
Was heißt „Karaoke“ wörtlich?|Leeres Orchester
Was heißt „Tiramisu“ wörtlich?|Zieh mich hoch
Was heißt „Spaghetti“ wörtlich?|Kleine Schnüre
Nach wem ist der Teddybär benannt?|Nach einem US-Präsidenten
Was spielte Alan Shepard 1971 auf dem Mond?|Golf
Was schmuggelte ein Astronaut 1965 heimlich ins All?|Ein Sandwich
Welches Tier flog 1783 mit einer Ente und einem Hahn im Heißluftballon?|Ein Schaf
Welche Tiere werden zum Aufspüren von Landminen eingesetzt?|Ratten
Welches Tier überlebt tagelang ohne Kopf?|Die Kakerlake
Wie hieß Google ganz am Anfang?|BackRub
Womit wollte der Erfinder Alexander Graham Bell Anrufe begrüßen lassen?|Ahoi
Aus wessen Kot wird der teure Kaffee Kopi Luwak gewonnen?|Aus dem der Schleichkatze
Auf welchem Planeten geht die Sonne im Westen auf?|Auf der Venus
Wie hieß New York früher?|Neu-Amsterdam
Wie nennt man eine Gruppe Flamingos auf Englisch?|Flamboyance
Wie viele Stockwerke hat der Burj Khalifa?|163|Stockwerke
Wie viele Jahre saß Nelson Mandela im Gefängnis?|27|Jahre
Wie viele Stufen führen im Kölner Dom auf den Südturm?|533|Stufen
Wie lang ist der Äquator?|40075|Kilometer
Wie weit ist der Mond im Durchschnitt entfernt?|384400|Kilometer
Wie viele Monate ist ein Elefant ungefähr trächtig?|22|Monate
Wie viele Zähne hat ein ausgewachsener Hund?|42|Zähne
Wie viele Halswirbel hat eine Giraffe?|7|Halswirbel
Wie viele Punkte bringt das perfekte Break im Snooker?|147|Punkte
In welchem Jahr wurde Coca-Cola erfunden?|1886|Jahr
In welchem Jahr erschien der erste Duden?|1880|Jahr
In welchem Jahr kam das erste iPhone in den Handel?|2007|Jahr
In welchem Jahr bekam Deutschland fünfstellige Postleitzahlen?|1993|Jahr
In welchem Jahr durften Frauen in Deutschland zum ersten Mal landesweit wählen?|1919|Jahr
Wie heißt Barbie mit vollem Namen?|Barbara Millicent Roberts
Wie hieß der Vogel im alten Twitter-Logo?|Larry
Was verkaufte der IKEA-Gründer schon als Kind?|Streichhölzer
Was war das erste verkaufte Stück auf eBay?|Ein kaputter Laserpointer
Was verkaufte Amazon ganz am Anfang?|Bücher
Was heißt „Volvo“ auf Latein?|Ich rolle
Was bedeutet „Fjällräven“ auf Schwedisch?|Polarfuchs
Was bedeutet „Orang-Utan“?|Waldmensch
Was heißt „Vermicelli“ wörtlich?|Würmchen
Was heißt „Emoji“ wörtlich?|Bildschriftzeichen
Wofür war Luftpolsterfolie ursprünglich gedacht?|Als Tapete
Wofür wurde die Knete Play-Doh ursprünglich benutzt?|Zum Reinigen von Tapeten
Welchen Nebenjob hatte Papst Franziskus in jungen Jahren?|Türsteher
Was wurde 1911 aus dem Louvre gestohlen?|Die Mona Lisa
Wen wollte Kaiser Caligula der Legende nach zum Konsul machen?|Sein Pferd
Was gab die NASA 1977 den Voyager-Sonden mit ins All?|Goldene Schallplatten
Woraus waren die Oscars während des Zweiten Weltkriegs?|Aus bemaltem Gips
Welches Instrument spielte Albert Einstein?|Geige
Was steckt absichtlich im sardischen Käse Casu Marzu?|Lebende Maden
Was ist „Surströmming“ aus Schweden?|Vergorener Hering
Welche Tiere gibt es auf den Falklandinseln viel häufiger als Menschen?|Schafe
Welches Fabelwesen ziert die Flagge von Wales?|Ein roter Drache
Welche Waffe ist auf der Flagge von Mosambik zu sehen?|Ein Sturmgewehr
Wovor hat man bei Triskaidekaphobie Angst?|Vor der Zahl 13`.split('\n');

/* Garlic Phone: Ideen für den ersten Satz */
const GARIDEE = `Ein Pinguin im Fitnessstudio
Oma auf dem Technofestival
Ein Hai beim Zahnarzt
Der Papst fährt Achterbahn
Ein Döner auf der Flucht
Zwei Schnecken beim Wettrennen
Ein Vampir im Solarium
Giraffe im Kleinwagen
Der Weihnachtsmann im Burnout
Ein Einhorn beim TÜV
Meerjungfrau im Freibad
Ein Skelett auf Diät
Katze hält eine Bewerbungsrede
Ein Roboter verliebt sich in einen Toaster
Zombies stehen beim Bäcker an
Ein Bär bestellt Sushi
Dinosaurier beim Yoga
Ein Geist hat Angst vor Menschen
Kuh springt vom Zehner
Eine Kartoffel gewinnt den Marathon
Ein Pirat mit Seekrankheit
Schneemann im Hochsommer
Ein Elefant im Aufzug
Polizist verhaftet eine Banane
Ein Ritter an der Selbstbedienungskasse
Ente fährt Motorrad
Ein Wikinger beim Friseur
Marsmensch isst seine erste Currywurst
Ein Faultier als Lieferfahrer
Hamster stemmt Gewichte
Drache pustet Geburtstagskerzen aus
Ein Clown auf der Beerdigung
Oktopus spielt Schlagzeug
Ein Cowboy reitet auf einem Schwein
Der Sensenmann macht Urlaub
Ein Igel im Bällebad
Frosch küsst den Prinzen
Ein Yeti beim Skikurs
Hund geht mit Herrchen Gassi
Ein Zauberer zersägt aus Versehen den Tisch
Wal im Planschbecken
Ein Ninja stolpert
Spinne strickt einen Pullover
Ein Kater hat einen Kater
Känguru klaut Handys
Ein Ufo steht im Halteverbot
Waschbär plündert den Kühlschrank
Ein Astronaut hat den Schlüssel vergessen
Pizza bestellt einen Menschen
Ein König auf dem Klo
Schaf kann nicht einschlafen
Ein Baum umarmt einen Menschen
Mumie verliert ihr Klopapier
Ein Kaktus sucht Kuschelpartner
Feuerwehr rettet einen Fisch vom Baum
Ein Affe repariert den Drucker
Alle im Zug schlafen außer dem Hund
Ein Gorilla im Ballettkleid
Schildkröte wird geblitzt
Ein Krokodil trägt Crocs
Brautpaar im Schlammbad
Ein Flamingo auf Rollschuhen
Der Osterhase versteckt eine Leiche
Ein Superheld mit Höhenangst
Wecker wird aus dem Fenster geworfen
Ein Taucher in der Badewanne
Möwe klaut Pommes
Ein Opa auf dem Skateboard
Sumoringer auf der Wippe
Ein Alien im Bürgeramt
Eichhörnchen vergisst, wo die Nüsse sind
Ein Dieb klaut ein Klavier
Mücke spendet Blut
Ein Chef schläft im Meeting
Lama spuckt in die Suppe
Ein Surfer auf dem Bügelbrett
Wolf in der Selbsthilfegruppe
Ein Koch rennt vor einem Hummer weg
Biene mit Heuschnupfen
Ein Gespenst in der Waschmaschine
Camping im Wohnzimmer
Ein Maulwurf mit Sonnenbrille
Der Mond schnarcht
Ein Trojanisches Pferd vor dem Club
Hexe mit leerem Akku im Besen
Ein Papagei verrät ein Geheimnis
Regenwurm beim Limbo
Ein Hulahoop-Wettbewerb unter Kühen
Kellner jongliert mit Tellern
Ein Löwe beim Föhnen
Tauben übernehmen die Weltherrschaft
Ein Baby fährt Taxi
Nilpferd auf der Luftmatratze
Ein Detektiv verfolgt sich selbst
Karaoke im Kloster
Ein Fisch mit Regenschirm
Erdbeere und Spargel heiraten
Ein Vogel verpasst den Flug
Käse flieht vor Mäusen
Ein Muskelprotz weint beim Zwiebelschneiden`;
/* Kauderwelsch: Lautsalat|Lösung|Tipp|Spruch */
const KAUD = `gahdof felsa lahd|Kartoffelsalat|Fehlt auf keiner Grillparty|Omas ist trotzdem besser.
schwi germ uddar|Schwiegermutter|Gibt es zur Hochzeit dazu|Umtausch ausgeschlossen.
wai nachds mah gd|Weihnachtsmarkt|Kalt draußen, warm in der Tasse|Nur einen. Pro Bude.
schdau bsau gah|Staubsauger|Der Feind jeder Katze|Hat schon drei Socken auf dem Gewissen.
gühl schrang dühr|Kühlschranktür|Geht nachts von allein auf|Vielleicht liegt jetzt was Neues drin.
dobbl deh gah|Doppeldecker|Eine Etage mehr|Oben sitzen die Coolen.
ahn ruhf behand wohrda|Anrufbeantworter|Spricht nach dem Piep|Hinterlassen hat da seit 2009 keiner was.
fuhs balwelt mais dah schafd|Fußballweltmeisterschaft|Alle vier Jahre|Plötzlich 80 Millionen Trainer.
kran kenwah gen|Krankenwagen|Macht laut Platz|Tatütata.
schog goh lah denn kuh chehn|Schokoladenkuchen|Braun und süß|Ein kleines Stück. Noch eins.
gumm ihb ärchn|Gummibärchen|Die Weißen bleiben übrig|Kopf zuerst.
schbih gehl ai|Spiegelei|Frühstück aus der Pfanne|Sieht sich selbst gar nicht.
prahd wuhrs dbuh deh|Bratwurstbude|Riecht man drei Straßen weiter|Mit Senf, bitte.
foi ahw ehr audoh|Feuerwehrauto|Rot und eilig|Der Kindheitstraum auf Rädern.
ged rängge audo mahd|Getränkeautomat|Schluckt Münzen|Und behält die Cola.
mohn dahk moh gehn|Montagmorgen|Kommt jede Woche und keiner hat ihn eingeladen|Schon wieder?
schdeu ahr klehr ungg|Steuererklärung|Einmal im Jahr|Mach ich morgen.
rohld rebb eh|Rolltreppe|Rechts stehen, links gehen|Sport für Faule.
zah nahr dsdeh mihn|Zahnarzttermin|Mund auf|Ich putze immer. Wirklich.
füh rah schain brüh fungg|Führerscheinprüfung|Erst mal Spiegel einstellen|Rechts vor links gilt auch für dich.
schlahf mü zeh|Schlafmütze|Trägt man auf dem Kopf oder ist man selbst|Nur noch fünf Minuten.
gloh bah bier roh leh|Klopapierrolle|Merkt man erst, wenn sie leer ist|Wer hat die letzte genommen?
ailehg en dewoll milchsau|Eierlegende Wollmilchsau|Kann einfach alles|Steht in jeder Stellenanzeige.
ig glaub mainsch wain faifd|Ich glaub, mein Schwein pfeift|Tierisch verwundert|Musikalisch, das Vieh.
doh mahd nau fdeh nau gehn|Tomaten auf den Augen|Rotes Gemüse am falschen Platz|Steht doch direkt vor dir.
dahl ihg dehr hunn dbeg rahbn|Da liegt der Hund begraben|Tierischer Kern der Sache|Armer Bello.
ahl ess hahd ainen deh|Alles hat ein Ende|Nur die Wurst hat zwei|Tiefer wird es heute nicht mehr.
ähn dlih chfai ah bähnd|Endlich Feierabend|Stift fallen lassen|Handy aus, Chef weg.
gai nehah nungg|Keine Ahnung|Schulterzucken|Frag wen anders.
guhd ehn rudsch|Guten Rutsch|Einmal im Jahr, ganz am Ende|Aber bitte nicht wörtlich.
froh esn eue sjah|Frohes neues Jahr|Mitternacht, alle umarmen sich|Bis März darf man das sagen.
prohsd neu jah|Prost Neujahr|Anstoßen um zwölf|Gute Vorsätze ab morgen.
dsumm woh lsain|Zum Wohlsein|Gläser hoch|In die Augen schauen!
geh schihr schbü lah|Geschirrspüler|Zwei räumen ein, einer räumt um|Das passt noch rein.
wah schmah schih neh|Waschmaschine|Dreht sich im Keller|Aus zwei Socken wird eine.
sogg ehn schuh blahdeh|Sockenschublade|Lauter Singles|Irgendwo ist der zweite.
reh gehn schirrm|Regenschirm|Lässt man immer in der Bahn liegen|Scheint, sobald man ihn dabeihat.
sohn enk rehm eh|Sonnencreme|Der Rücken fehlt immer|Riecht nach Urlaub.
uhr lauhb sfoh doh|Urlaubsfoto|Füße, Strand, Meer|Hier sind noch 400 davon.
hahn duch auf dehr lieh geh|Handtuch auf der Liege|Sechs Uhr morgens am Pool|Besetzt ist besetzt.
bomm ess schrahn geh|Pommesschranke|Rot-weiß|Macht mal Mittag.
gäh seh fohn düh|Käsefondue|Brot am Spieß|Wer es verliert, muss abwaschen.
schbah gedi ais|Spaghettieis|Sieht herzhaft aus, ist es aber nicht|Mit Parmesan aus Schokolade.
bih ahg ahrt en|Biergarten|Kastanien und Bänke|Noch eine Maß und dann heim.
krill dsan geh|Grillzange|Zweimal klicken, dann greifen|Wer sie hält, hat das Sagen.
zwih behl kuh chehn|Zwiebelkuchen|Schmeckt im Herbst|Danach bitte lüften.
abb fehl schdru dehl|Apfelstrudel|Mit Vanillesoße|Österreich lässt grüßen.
rüh rahai|Rührei|Misslungenes anderes Gericht aus der Pfanne|Sollte eigentlich ein Omelett werden.
oh sdah hah seh|Osterhase|Versteckt Sachen und findet sie selbst nicht mehr|Seit wann legt der Eier?
geh burz dahks kind|Geburtstagskind|Darf heute alles|Und muss trotzdem aufräumen.
hohch zaiz dohr deh|Hochzeitstorte|Wer die Hand oben hat, gewinnt|Schmeckt nach Marzipan und Streit.
tahn zschuh leh|Tanzschule|Eins, zwei, Wiegeschritt|Aua, mein Fuß.
lah gah foi ah|Lagerfeuer|Knistert und riecht zwei Tage nach|Einer hat immer eine Gitarre dabei.
schlah fsagg|Schlafsack|Reißverschluss klemmt|Mensch im Burrito.
wahn dah schuh eh|Wanderschuhe|Machen Blasen|Der Weg war als leicht markiert.
sel bah schulld|Selber schuld|Kein Mitleid|Hab ich doch gleich gesagt.
achdu krüh neh noi neh|Ach du grüne Neune|Farbe und Zahl|Sagt keiner unter 60.
hahl süh bah kobbf|Hals über Kopf|Verliebt oder gestolpert|Oder beides.
gahd zehn gloh|Katzenklo|Macht jemanden froh|Du bist dran mit Saubermachen.
wih soh ihm ahig|Wieso immer ich|Bringt ständig den Müll raus|Weil du gefragt hast.
woh sinn dmain eschlü sehl|Wo sind meine Schlüssel|Kurz vor dem Losgehen|In der anderen Jacke.
ihch binn fär dig|Ich bin fertig|Müde oder am Ziel|Sagt man auf der Couch.
nohch fümf mih nuhdn|Noch fünf Minuten|Der Wecker hat schon geklingelt|Anderthalb Stunden später.
achd ungg hoh gschban nungg|Achtung Hochspannung|Gelbes Schild mit Blitz|Nicht anfassen. Auch nicht kurz.
bahn schdaig gahn deh|Bahnsteigkante|Bitte zurücktreten|Vorsicht bei der Einfahrt.
fehr schbäh dungg|Verspätung|Danke für Ihr Verständnis|Heute nur 45 Minuten.
audoh bahn auff ahrt|Autobahnauffahrt|Jetzt aber Gas geben|Blinker setzen nicht vergessen.
pahrg schain audo mahd|Parkscheinautomat|Nimmt keine Scheine und keine Karte|Bin gleich zurück, ehrlich.
schdrahs sehn bahnhal deh schdäl leh|Straßenbahnhaltestelle|Hier wartet man auf Schienen|Sie fährt gerade weg.
gugehl schrai bah|Kugelschreiber|Leiht sich jeder, gibt keiner zurück|Klick, klick, klick.
bü roh glah mah|Büroklammer|Kleiner gebogener Draht|Öffnet jedes SIM-Fach.
gaff eh pau seh|Kaffeepause|Länger als erlaubt|Ohne läuft hier gar nichts.
mih dahk schlahf|Mittagsschlaf|Kinder hassen ihn, Erwachsene träumen davon|Nur kurz die Augen zu.
pahs wohrd fah gehsn|Passwort vergessen|Der Link kommt per Mail|Das neue darf nicht das alte sein.
weh lahn pahs wohrd|WLAN-Passwort|Erste Frage beim Besuch|Alles klein, ohne Leerzeichen.
aggu lehr|Akku leer|Ein Prozent|Hat jemand ein Ladekabel?
nahch tisch lamm peh|Nachttischlampe|Den Schalter findet man im Dunkeln nie|Mach mal aus jetzt.
bahd ewann ehn rahnd|Badewannenrand|Da steht das Shampoo|Rutschgefahr.
oh rwuhrm|Ohrwurm|Geht nicht mehr raus|Bitte sehr, bis morgen Abend.
luhfd gih dahr eh|Luftgitarre|Instrument ohne Gewicht|Du spielst fantastisch.
dih sgoh guh gehl|Diskokugel|Hängt und glitzert|Die Siebziger haben angerufen.
gah rah oh geh ahbehnd|Karaokeabend|Text steht auf dem Bildschirm|Noch zwei Bier, dann singe ich.
wehrw ollf|Werwolf|Nachts wach|Ich war es nicht. Ich schwöre.
gehsch bähn stahsch loss|Gespensterschloss|Uralt und es spukt|Die Miete ist erstaunlich günstig.
rih tah rühs dungg|Ritterrüstung|Mode aus Blech|Und wie geht man damit aufs Klo?
schahds gahr deh|Schatzkarte|Ein X markiert die Stelle|Maßstab: ungefähr.
schneh balsch lahchd|Schneeballschlacht|Kalt, rund und in den Nacken|Der Gelbe zählt nicht.
schlih denn fahrd|Schlittenfahrt|Runter geht es schneller als rauf|Bremsen? Welche Bremsen?
fahr radk eh deh|Fahrradkette|Springt im falschen Moment ab|Danach sind die Finger schwarz.
schuhb gah reh|Schubkarre|Ein Rad, zwei Griffe|Transportiert Erde und Betrunkene.
gahrd ehnz werg|Gartenzwerg|Rote Mütze, kein Gehalt|Er beobachtet dich.
rah sehn mä ah|Rasenmäher|Samstag um acht|Der Nachbar grüßt.
hänk ehm adde|Hängematte|Zwischen zwei Bäumen|Rein ist leicht, raus ist lustig.
maul wuhrfs hüh gehl|Maulwurfshügel|Überraschung im Rasen|Papa ist außer sich.
mehr schwain chehn|Meerschweinchen|Kann weder schwimmen noch grunzen|Quiekt, sobald die Tüte raschelt.
schill dkröh deh|Schildkröte|Hat ihr Haus dabei|Zahlt keine Miete.
gahn ihn chehn schdall|Kaninchenstall|Holz, Draht, Karotten|Gestern waren es noch zwei.
flaisch frehs ehn deh pflahn seh|Fleischfressende Pflanze|Bitte nicht den Finger reinstecken|Vegetarier mag sie auch.
ehle fahnd imm bohr zell ahn lahdn|Elefant im Porzellanladen|Sehr groß, sehr ungeschickt|Wer es umwirft, bezahlt es.
hah dschih gehs undhaid|Hatschi Gesundheit|Frage und Antwort|Ab dreimal sagt keiner mehr was.
gnoh blau chbrohd|Knoblauchbrot|Danach küsst dich keiner|Außer, alle haben es gegessen.
döh nahmi dahl ehm|Döner mit allem|Und scharf|Drei Uhr nachts, beste Entscheidung.
gahl deh bih zah|Kalte Pizza|Frühstück am Tag danach|Besser als warm. Fakt.
wah sah meh lohn eh|Wassermelone|Grün, rot und voller Kerne|Niemand trägt sie gern heim.
nuh sknah gah|Nussknacker|Beißt für dich|Steht elf Monate im Keller.
ahd fähnz gahl ändah|Adventskalender|24 Türen|Am dritten schon leer.
klüh wain schdahnd|Glühweinstand|Heiß, rot und klebrig|Die Tasse nehme ich mit.
fai ah wehrg|Feuerwerk|Ooooh! Aaaah!|Zehn Minuten Spaß, drei Tage Papier.
plai gihsn|Bleigießen|Orakel aus dem Löffel|Das ist eindeutig ein Klumpen.
sähgt kohrg en|Sektkorken|Knallt|Vorsicht, die Lampe!
rahgl ett|Raclette|Kleine Pfännchen|Nach drei Stunden immer noch hungrig.`.split('\n'), KAUD18 = `wonn neid schdend|One-Night-Stand|Bleibt selten zum Frühstück|Wie hieß er noch gleich?
hahn dschäl ehn imm bedd|Handschellen im Bett|Klick|Und wo ist jetzt der Schlüssel?
säggs schbiehl zoig|Sexspielzeug|Batterien nicht enthalten|Summt es hier irgendwo?
kohn dohm audo mahd|Kondomautomat|Hängt in der Kneipe auf dem Klo|Mit Erdbeergeschmack. Warum auch immer.
nahgd bah deh schdrahnd|Nacktbadestrand|Keine Taschen|Sonnencreme wirklich überall.
unn dah hohs eh fah gehsn|Unterhose vergessen|Heute etwas luftiger|Merkt doch keiner.
schdrih bohgah|Strip-Poker|Wer verliert, dem wird kalt|Zum Glück trage ich vier Socken.
gnuh dschf legg|Knutschfleck|Schal im Sommer|Ich bin gegen die Tür gelaufen.
tsungn guhs|Zungenkuss|Kein Kuss für die Oma|Weniger ist mehr, Dieter.
moh gehn lahdeh|Morgenlatte|Vor dir wach|Guten Morgen, ihr zwei.
pedd geh schih chdeh|Bettgeschichte|Keine zum Einschlafen|Wir sind nur Freunde.
drai ah midd dehm nahch bahn|Dreier mit dem Nachbarn|Nicht nur Eier ausleihen|Seitdem grüßt er freundlicher.
inn dihm rah suhr|Intimrasur|Ruhige Hand nötig|Aua.
främmd gäng ah|Fremdgänger|Hat zwei Handys|Es ist nicht das, wonach es aussieht.
kwi gih imm auf zuhk|Quickie im Aufzug|Bis in den dritten Stock|Stockwerk verpasst.
säggs aufd ehm küh chen disch|Sex auf dem Küchentisch|Bitte danach abwischen|Und hier essen wir morgen.
poh rnoh samm lungg|Pornosammlung|Der Ordner heißt „Steuer 2014“|Nur wegen der Handlung.
swing ahgl uhb|Swingerclub|Handtuch mitbringen|Ach, hallo Chef.
rohd lichd vier tehl|Rotlichtviertel|Hier ist die Ampel immer auf eine Farbe|Ich hab mich nur verlaufen.
beh hah fär schluhs|BH-Verschluss|Mit einer Hand? Niemals.|Vorne! Der ist vorne!
schdring dahn gah|Stringtanga|Sehr wenig Stoff|Zahnseide in groß.
raids wäsch eh|Reizwäsche|Trägt man, um sie nicht lange zu tragen|Vom Wühltisch, aber heiß.
klahb sauf dehn poh|Klaps auf den Po|Klatsch|Noch mal!
fähs ehl schbieh leh|Fesselspiele|Pfadfinder sind im Vorteil|Den Knoten kriege ich nicht mehr auf.
ferr bunn deh nau gehn|Verbundene Augen|Nichts sehen, viel spüren|Bist du das überhaupt?
lieh behs guh gehln|Liebeskugeln|Rund und keine Schokolade|Das Klackern kommt nicht von mir.
klaid gehl|Gleitgel|Flutscht|Bitte nicht mit Haargel verwechseln.
wieh brah dohr|Vibrator|Liegt in der Nachttischschublade|Nur ein Massagegerät. Für den Nacken.
blü schand schäl ehn|Plüschhandschellen|Meistens rosa|Weich verhaftet.
nahgg dsäl fih|Nacktselfie|Bitte ohne Gesicht|Und jetzt in der Familiengruppe.
schmuh dsih geh gehd anng gehn|Schmutzige Gedanken|Passiert alles im Kopf|Deine sehe ich dir gerade an.
haim lih chah fäh reh|Heimliche Affäre|Überstunden, schon klar|Alle wissen es.
säggs midd ehm ähgs|Sex mit dem Ex|Wieder von vorn|Das war das letzte Mal. Wie letztes Mal.
foh geh doi schdah oh gahs muhs|Vorgetäuschter Orgasmus|Oscarreif|Ja. Oh ja. Bist du fertig?
lahn gehs foh schbiehl|Langes Vorspiel|Eile mit Weile|Bin kurz eingeschlafen.
mihsi onahrs schdell ungg|Missionarsstellung|Der Klassiker|Kennt sogar der Pfarrer.
gah mah suh drah|Kamasutra|Buch mit vielen Bildern|Seite 47 und ein Hexenschuss.
teh leh fohn säggs|Telefonsex|Was hast du gerade an?|Jogginghose und Wollsocken.
hai seh nahchd|Heiße Nacht|Nicht wegen der Heizung|Fenster auf!
zuh mihr ohdah zuh dihr|Zu mir oder zu dir|Die Frage um drei Uhr nachts|Zu dir. Bei mir ist nicht aufgeräumt.
dsih dihg auhs|Zieh dich aus|Sagt der Arzt auch|Socken bitte zuerst.
fäh füh rah rih schah blihg|Verführerischer Blick|Von unten nach oben|Hast du was im Auge?
main ähgs schraib dwieh dah|Mein Ex schreibt wieder|„Na, noch wach?“|Nicht antworten. Handy her!
dih pill eh fah gehsn|Die Pille vergessen|Kleine Tablette, großer Schreck|Wie findest du den Namen Kevin?
hohch zaids nahchd|Hochzeitsnacht|Nach der Torte|Erst mal Umschläge zählen.
nahgd inn deh sau nah|Nackt in der Sauna|Heiß, und alle schauen an die Decke|Oh, hallo Frau Müller.
fähr gahd ahd ah moh gehn|Verkaterter Morgen|Nie wieder Alkohol|Bis Samstag.
filmm rihs|Filmriss|Der Teil des Abends fehlt|Wessen Schuhe sind das?
lah däggs ahn dsuhk|Latexanzug|Geht nur mit Puder an|Quietscht beim Hinsetzen.
lehd ah unnd bai dscheh|Leder und Peitsche|Kein Reitverein|Das Codewort ist Ananas.
doh mih nah schduh dioh|Domina-Studio|Hier hat die Chefin wirklich das Sagen|Ja, Herrin.
hai seh öhl mah sah scheh|Heiße Ölmassage|Danach sind die Laken hin|Der Rücken war es gar nicht.
froind schahfd bluhs|Freundschaft Plus|Kompliziert mit Extras|Einer verliebt sich immer.
döh dih dohg|Dirty Talk|Schmutzig, aber nur in Worten|Sag das noch mal, aber ohne Lachen.
nahgd foh doh ahn dehn schäf|Nacktfoto an den Chef|Falscher Chat|Kündigung oder Beförderung?
dih wän deh sinn dzuh dünn|Die Wände sind zu dünn|Klopf, klopf|Die Nachbarn klatschen schon.
fahs mih chahn|Fass mich an|Aufforderung mit Körperkontakt|Kalte Hände!
dih nahch bahn höh rehn ahl ehs|Die Nachbarn hören alles|Morgen im Treppenhaus wird es peinlich|Note: eins minus.
umm glai deh gah bi neh|Umkleidekabine|Eng, Spiegel, dünner Vorhang|Brauchen Sie da drin noch lange?`.split('\n');
/* Wortspione: Wort|Hinweis, den ein Bot als Chef dafür gibt */
const CODW = `Wald|Baum
Bank|Geld
Schloss|König
Strand|Sand
Birne|Obst
Maus|Käse
Läufer|Marathon
Ball|Rund
Krone|Prinzessin
Schlange|Gift
Kamm|Haare
Mutter|Kind
Kiefer|Zahn
Feder|Vogel
Blatt|Papier
Bär|Honig
Mond|Nacht
Stern|Himmel
Drache|Feuer
Ritter|Rüstung
Pirat|Schiff
Hexe|Besen
Geist|Spuk
Vampir|Blut
Zauberer|Magie
Brücke|Fluss
Turm|Rapunzel
Hafen|Boot
Insel|Palme
Wüste|Kamel
Vulkan|Lava
Gletscher|Eis
Höhle|Fledermaus
Berg|Gipfel
Sturm|Wind
Blitz|Donner
Regen|Schirm
Schnee|Winter
Nebel|Trüb
Sonne|Sommer
Tisch|Stuhl
Lampe|Licht
Spiegel|Gesicht
Teppich|Boden
Fenster|Glas
Tür|Klinke
Treppe|Stufe
Keller|Wein
Dach|Ziegel
Ofen|Pizza
Messer|Schneiden
Gabel|Essen
Löffel|Suppe
Tasse|Kaffee
Flasche|Korken
Teller|Geschirr
Pfanne|Spiegelei
Kuchen|Geburtstag
Brot|Bäcker
Butter|Margarine
Zucker|Süß
Salz|Meer
Pfeffer|Scharf
Zitrone|Sauer
Banane|Affe
Tomate|Ketchup
Kartoffel|Pommes
Zwiebel|Weinen
Pilz|Fliegen
Nuss|Eichhorn
Hund|Leine
Katze|Miau
Pferd|Reiten
Kuh|Milch
Schwein|Schinken
Schaf|Wolle
Hahn|Kikeriki
Ente|Teich
Schwan|Hals
Adler|Schwingen
Eule|Weise
Biene|Stachel
Spinne|Netz
Fisch|Angel
Hai|Flosse
Wal|Riesig
Krebs|Schere
Frosch|Quaken
Löwe|Mähne
Tiger|Streifen
Elefant|Rüssel
Igel|Stacheln
Fuchs|Schlau
Wolf|Heulen
Hase|Ostern
Auto|Reifen
Zug|Bahnhof
Flugzeug|Pilot
Fahrrad|Klingel
Rakete|Weltall
Traktor|Bauer
Taxi|Gelb
Ampel|Kreuzung
Tunnel|Dunkel
Anker|Matrose
Segel|Mast
Kompass|Norden
Karte|Landschaft
Koffer|Reise
Zelt|Camping
Pass|Grenze
Ring|Verlobung
Kette|Schmuck
Uhr|Zeit
Brille|Sehen
Hut|Kopf
Schuh|Fuß
Socke|Stinken
Mantel|Kälte
Kleid|Tanzen
Krawatte|Anzug
Knopf|Nähen
Nadel|Faden
Hammer|Nagel
Säge|Holz
Leiter|Klettern
Schraube|Bohren
Schlüssel|Aufsperren
Seil|Knoten
Kerze|Wachs
Bombe|Explosion
Schwert|Duell
Pfeil|Bogen
Schild|Abwehr
Kanone|Kugel
Arzt|Spritze
Koch|Schürze
Lehrer|Schule
Richter|Urteil
Dieb|Beute
Polizei|Blaulicht
Soldat|Uniform
Clown|Zirkus
König|Thron
Engel|Flügel
Teufel|Hölle
Mumie|Pyramide
Zwerg|Schneewittchen
Riese|Groß
Roboter|Maschine
Alien|Ufo
Bild|Rahmen
Farbe|Pinsel
Buch|Lesen
Brief|Post
Stift|Schreiben
Zeitung|Nachricht
Film|Kino
Kamera|Foto
Radio|Sender
Handy|Akku
Computer|Tastatur
Gitarre|Saite
Klavier|Taste
Trommel|Rhythmus
Geige|Orchester
Flöte|Blasen
Oper|Arie
Tanz|Walzer
Tor|Stürmer
Boxer|Handschuh
Würfel|Sechs
Schach|Matt
Joker|Lachen
Puppe|Barbie
Ballon|Helium
Schaukel|Spielplatz
Rutsche|Schwimmbad
Garten|Beet
Rose|Dorn
Kaktus|Trocken
Gras|Wiese
Wurzel|Karotte
Ast|Säge
Apfel|Wilhelm
Kern|Atom
Honig|Biene
Bier|Oktoberfest
Wein|Traube
Sekt|Silvester
Wasser|Durst
Eis|Kugel
Feuer|Heiß
Rauch|Zigarette
Asche|Phönix
Gold|Medaille
Silber|Zweiter
Diamant|Karat
Eisen|Rost
Stein|Kiesel
Kreuz|Kirche
Glocke|Läuten
Grab|Friedhof
Knochen|Skelett
Herz|Liebe
Hand|Finger
Nase|Riechen
Auge|Wimper
Zunge|Schlecken
Bart|Rasieren
Rücken|Massage
Knie|Beugen
Bauch|Hunger
Traum|Schlaf
Kissen|Bett
Decke|Kuscheln
Dusche|Seife
Schwamm|Putzen
Müll|Tonne
Markt|Stand
Kasse|Bezahlen
Steuer|Finanzamt
Börse|Aktie
Büro|Chef
Pause|Gong
Party|Feiern
Kater|Verschlafen
Urlaub|Flughafen
Paris|Eiffelturm
Rom|Kolosseum
London|Big Ben
Ägypten|Pharao
China|Mauer
Mexiko|Sombrero
Linse|Eintopf
Strom|Steckdose
Batterie|Laden
Magnet|Anziehen
Welle|Surfen
Virus|Ansteckend
Pflaster|Wunde
Note|Zeugnis
Zeile|Gedicht
Absatz|Stöckel
Schuppen|Shampoo
Golf|Loch
Mast|Fahne
Star|Berühmt
Bulle|Rodeo
Hering|Rollmops
Agent|Bond
Akte|Ordner
Alarm|Sirene
Album|Sticker
Altar|Hochzeit
Ameise|Haufen
Angel|Köder
Anwalt|Klage
Arena|Gladiator
Atlas|Weltkarte
Atom|Spaltung
Axt|Holzfäller
Bagger|Baustelle
Bahn|Verspätung
Balken|Biegen
Balkon|Blumen
Band|Konzert
Bar|Cocktail
Baron|Adel
Basis|Station
Becken|Schwimmen
Becher|Joghurt
Beil|Henker
Berlin|Hauptstadt
Besen|Kehren
Bett|Schlafen
Beutel|Känguru
Birke|Weiß
Block|Beton
Boden|Unten
Bogen|Robin Hood
Bohne|Eintopf
Boje|Schwimmt
Boot|Rudern
Boss|Endgegner
Box|Lautsprecher
Brand|Löschen
Brause|Prickeln
Brett|Surfen
Brunnen|Eimer
Bruch|Mathe
Bügel|Kleiderschrank
Bühne|Theater
Bürste|Zähne
Bus|Haltestelle
Busch|Hecke
Camping|Zelten
Chip|Paprika
Chor|Singen
Dame|Brettspiel
Dampf|Lokomotive
Daumen|Hoch
Deich|Nordsee
Delfin|Flipper
Dose|Thunfisch
Drama|Tränen
Dschungel|Tarzan
Ecke|Eckball
Ehe|Trauung
Eimer|Putzmittel
Eiche|Eichel
Einhorn|Regenbogen
Erbse|Prinzessin
Erde|Planet
Esel|Stur
Fackel|Olympia
Fahne|Alkohol
Falle|Mäuse
Fass|Rollen
Faust|Goethe
Feile|Fingernagel
Fels|Klippe
Fieber|Thermometer
Finger|Zehn
Fliege|Smoking
Floh|Zirkus
Flügel|Konzert
Folie|Alu
Forscher|Labor
Funke|Zünden
Galgen|Hängen
Gans|Weihnachten
Gehirn|Denken
Gericht|Speise
Geschenk|Schleife
Gift|Apfel
Gipfel|Bergsteiger
Gips|Bein
Gitter|Gefängnis
Glas|Zerbrechlich
Gleis|Bahnsteig
Globus|Drehen
Glück|Klee
Graben|Burg
Graf|Dracula
Grille|Zirpen
Gurke|Salat
Gürtel|Hose
Hafer|Müsli
Haken|Käpten
Hamster|Laufrad
Harfe|Engel
Haut|Creme
Hebel|Drücken
Heft|Hausaufgabe
Held|Mutig
Helm|Motorrad
Herbst|Laub
Heu|Nadel
Hose|Jeans
Hotel|Rezeption
Hupe|Stau
Husten|Saft
Indien|Taj Mahal
Italien|Spaghetti
Jäger|Gewehr
Japan|Sushi
Käfig|Vogel
Kaiser|Sissi
Kamel|Höcker
Kamin|Santa
Kanal|Venedig
Kanzler|Regierung
Kapsel|Espresso
Karton|Umzug
Käse|Löcher
Katapult|Schleudern
Keks|Krümel
Keule|Steinzeit
Kiste|Bierkasten
Klammer|Wäsche
Klee|Vierblättrig
Klinge|Rasierer
Klippe|Abgrund
Koala|Eukalyptus
Kohle|Grillen
Komet|Schweif
Korken|Flasche
Korb|Basketball
Kran|Baustelle
Kranz|Advent
Kreide|Tafel
Kreis|Rund
Kugel|Bowling
Kuss|Lippen
Lager|Regal
Land|Bauernhof
Laser|Strahl
Laterne|Martin
Leine|Gassi
Lied|Strophe
Linie|Lineal
Lippe|Rot
Loch|Donut
Locke|Friseur
Los|Tombola
Lotto|Sechser
Luft|Atmen
Lunge|Rauchen
Mais|Popcorn
Maler|Leinwand
Marke|Briefe
Maske|Fasching
Mauer|Berlin
Meer|Salzig
Mikrofon|Ansage
Minze|Kaugummi
Möwe|Klauen
Mörder|Krimi
Motor|Brummen
Mücke|Jucken
Mühle|Mehl
Mund|Zähne
Münze|Kopf
Museum|Dino
Muschel|Perle
Muskel|Hantel
Nagel|Lack
Nest|Eier
Netz|Tennis
Niete|Pech
Ninja|Leise
Nudel|Italien
Oase|Datteln
Ohr|Hören
Öl|Tanker
Orden|Ehre
Orgel|Pfarrer
Palast|Sultan
Panda|Bambus
Panzer|Schildkröte
Papagei|Nachplappern
Papst|Vatikan
Park|Spazieren
Patrone|Füller
Perle|Taucher
Pfote|Tatze
Pinguin|Frack
Pinsel|Malen
Pistole|Wilder Westen
Planet|Saturn
Plätzchen|Backen
Pokal|Sieger
Post|Paket
Prinz|Froschkönig
Prüfung|Spicken
Pudding|Vanille
Puls|Herzschlag
Pumpe|Luftmatratze
Punkt|Satzende
Quelle|Ursprung
Qualle|Glibber
Rad|Speiche
Rahmen|Tür
Rasen|Mähen
Rätsel|Sudoku
Ratte|Kanal
Regal|Ikea
Reis|Asien
Rentier|Rudolf
Rezept|Apotheke
Robbe|Baby
Rock|Mini
Rohr|Klempner
Rolle|Schauspieler
Rost|Alt
Sack|Kartoffeln
Safari|Jeep
Saft|Orange
Salat|Kopf
Sand|Eieruhr
Sarg|Leiche
Sattel|Cowboy
Sauna|Schwitzen
Schatten|Sonnenschirm
Schatz|Truhe
Scheich|Öl
Schere|Papier
Schiene|Straßenbahn
Schinken|Räuchern
Schmied|Amboss
Schnecke|Schleim
Schnur|Wäscheleine
Schrank|Kleider
Schrei|Laut
Schule|Pausenbrot
Seife|Blase
Sessel|Fernsehen
Siegel|Stempel
Sieb|Nudelwasser
Skelett|Halloween
Ski|Piste
Sofa|Gemütlich
Spion|Türloch
Spritze|Impfen
Spur|Detektiv
Stadion|Fankurve
Stall|Mist
Stau|Autobahn
Stempel|Behörde
Stier|Torero
Stiefel|Nikolaus
Stock|Wandern
Storch|Baby
Streich|Max
Strudel|Sog
Strumpf|Hosen
Stuhl|Sitzen
Sumpf|Moor
Suppe|Haar
Tafel|Schokolade
Tank|Benzin
Tasche|Henkel
Taube|Frieden
Taucher|Sauerstoff
Taufe|Pate
Tee|Beutel
Teich|Seerose
Tempel|Buddha
Tinte|Krake
Titel|Meister
Toast|Trinkspruch
Tonne|Schwer
Topf|Deckel
Torte|Sahne
Tornado|Oklahoma
Tresor|Bankraub
Turnier|Lanze
Ufo|Außerirdisch
Vase|Tulpen
Vater|Papa
Verband|Mullbinde
Vogel|Zwitschern
Vorhang|Gardine
Waage|Kilo
Wache|Palast
Waffel|Kirsche
Wagen|Einkauf
Walnuss|Knacken
Wand|Tapete
Wanne|Schaum
Wecker|Aufstehen
Weide|Trauer
Wespe|Pflaumenkuchen
Wette|Einsatz
Windel|Baby
Wolke|Himmel
Wolle|Stricken
Wurm|Apfel
Wurst|Senf
Zahn|Fee
Zange|Kneifen
Zaun|Nachbar
Zebra|Zoo
Zeh|Stoßen
Zeiger|Stunde
Ziege|Meckern
Zirkus|Manege
Zoo|Gehege
Zopf|Flechten
Zucchini|Grün
Zunder|Lagerfeuer`.split('\n');
