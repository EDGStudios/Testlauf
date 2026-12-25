/* Spielinhalte. Neue Einträge einfach in die passende Liste schreiben. */

/* Imposter: Kategorie -> "Wort|Hinweis für den Imposter" */
const WORDS = {
  "Essen & Trinken": `Döner|Hand;Raclette|Winter;Spargel|Saison;Sushi|Reis;Currywurst|Imbiss;Avocado|Kern;Lasagne|Schichten;Brezel|Salz;Popcorn|Hitze;Espresso|klein;Glühwein|kalt;Fondue|Topf;Pommes|Gabel;Ananas|Schale;Knoblauch|Geruch;Nutella|Glas;Mozzarella|weiß;Bubble Tea|Strohhalm;Spätzle|Süden;Tiramisu|Löffel;Wassermelone|Sommer;Schnitzel|flach;Zuckerwatte|klebrig;Honig|Tier;Aperol Spritz|orange;Käsespätzle|Röstzwiebeln;Bratwurst|Grill;Smoothie|Mixer;Croissant|Krümel;Chili|Tränen;Ramen|schlürfen;Pfannkuchen|wenden;Radler|halb;Gurke|grün;Lakritz|Geschmackssache;Müsli|Schüssel;Kaugummi|kauen;Toast Hawaii|Dose;Spiegelei|Pfanne;Mettigel|Oma;Energydrink|Flügel;Marmelade|Frühstück;Falafel|Kugel;Eiswürfel|kalt;Austern|schlucken;Kartoffelsalat|Streit;Zimtschnecke|gerollt;Tequila|Zitrone;Rosinen|umstritten`.split(';'),
  "Orte": `Flughafen|warten;Sauna|Wärme;Friseur|Spiegel;Fitnessstudio|Vorsätze;Baumarkt|Wochenende;Zahnarzt|Angst;Kino|dunkel;Zoo|Zaun;Autobahnraststätte|Pause;Bibliothek|leise;Berghütte|Aussicht;Escape Room|Rätsel;Freibad|Handtuch;Festivalgelände|Matsch;U-Bahn|Tunnel;Casino|Glück;Campingplatz|Nachbarn;Leuchtturm|Küste;Möbelhaus|Pfeile;Museum|nicht anfassen;Tankstelle|nachts;Kreuzfahrtschiff|Buffet;Standesamt|Unterschrift;Achterbahn|Schlange;Fahrstuhl|Knopf;Dönerladen|nachts;Wartezimmer|Zeitschriften;Dachboden|Staub;Freizeitpark|anstehen;Schrebergarten|Regeln;Waschsalon|Münzen;Schulhof|Pause;Aufzug|Schweigen;Bahnhof|Durchsage;Weinberg|Hang;Parkhaus|Ebene;Krankenhaus|Flur;Kletterhalle|Hände;Spukhaus|knarren;Skihütte|Stiefel;Flohmarkt|handeln;Wüste|Sand;Tropfsteinhöhle|feucht;Eisdiele|Schlange;Tierheim|Augen;Raumstation|eng;Theater|Pause`.split(';'),
  "Dinge": `Regenschirm|vergessen;Fernbedienung|Sofa;Zahnbürste|täglich;Wecker|Morgen;Ladekabel|kurz;Kühlschrank|Licht;Sonnenbrille|Gesicht;Luftmatratze|Luft;Staubsauger|laut;Drohne|oben;Kopfhörer|Ohren;Toaster|springen;Kerze|Stimmung;Koffer|Rollen;Klebeband|Rolle;Föhn|Bad;Schlüssel|Tasche;Bügeleisen|heiß;Hängematte|Bäume;Taschenlampe|dunkel;Rollator|langsam;Gießkanne|Wasser;Waage|Zahl;Diskokugel|glitzern;Schneekugel|schütteln;Wasserwaage|gerade;Lichterkette|Knoten;Schneeschaufel|Einfahrt;Handtuch|reservieren;Korkenzieher|drehen;Teppich|Flecken;Rucksack|Rücken;Rauchmelder|Batterie;Socke|einzeln;Pfanne|Griff;Stempel|Behörde;Magnet|anziehend;Laubbläser|nervt;Türmatte|Eingang;Ohrstöpsel|Schnarchen;Mausefalle|zuschnappen;Fahrradschloss|Code;Spieluhr|Melodie;Zollstock|knicken;Thermoskanne|heiß;Kuckucksuhr|Schwarzwald;Boxsack|Wut;Luftpolsterfolie|Knall;Feuerzeug|verschwinden`.split(';'),
  "Tiere": `Pinguin|Kälte;Giraffe|hoch;Faultier|Zeit;Igel|Garten;Wespe|Sommer;Flamingo|Farbe;Hamster|Rad;Oktopus|Arme;Känguru|springen;Dackel|kurz;Chamäleon|Farbe;Biber|Holz;Fledermaus|Nacht;Qualle|Strand;Papagei|reden;Waschbär|Müll;Eule|Augen;Krokodil|Zähne;Lama|spucken;Mücke|Sommernacht;Maulwurf|unten;Pfau|angeben;Schildkröte|alt;Hai|Film;Ameise|viele;Schnabeltier|seltsam;Goldfisch|Glas;Specht|Kopfschmerzen;Hummel|rund;Esel|stur;Erdmännchen|Wache;Seepferdchen|Papa;Strauß|rennen;Gorilla|Brust;Taube|Stadt;Hirsch|Wand;Koala|schlafen;Zecke|Wiese;Truthahn|Fest;Skorpion|Schuh;Delfin|schlau;Hahn|früh;Nilpferd|unterschätzt;Alpaka|Wolle;Regenwurm|Boden;Wildschwein|Vorgarten;Ziege|Bart;Glühwürmchen|leuchten;Seestern|fünf`.split(';'),
  "Leute & Berufe": `Türsteher|Nein;Influencer|Licht;Hausmeister|Schlüssel;Pilot|oben;Fahrlehrer|Bremse;Weihnachtsmann|Jahr;Clown|Farbe;Barkeeper|zuhören;Schiedsrichter|unbeliebt;Schwiegermutter|Besuch;DJ|Knöpfe;Zauberer|Trick;Bestatter|schwarz;Tätowierer|für immer;Pirat|Meer;Trauzeuge|Rede;Paketbote|klingeln;Vermieter|Monat;Astronaut|schweben;Babysitter|Abend;Kontrolleur|Schein;Friseurin|Gespräche;Bademeister|pfeifen;Imker|Anzug;Mitbewohner|Küche;Lokführer|vorne;Steuerberater|Belege;Yogalehrer|atmen;Butler|Tablett;Spion|Tarnung;Kellner|merken;Gärtner|Verdacht;Wahrsagerin|Zukunft;Model|laufen;Archäologe|graben;Bauchredner|Lippen;Förster|Hund;Hebamme|Anfang;Kapitän|Schiff;Stuntman|Ersatz;Müllmann|früh;Richter|Hammer;Nachbar|Paket;Praktikant|Kaffee;Komiker|Publikum;Straßenmusiker|Hut`.split(';'),
  "Party & Freizeit": `Karaoke|Mut;Kater|Morgen;Bierpong|Tisch;Junggesellenabschied|Gruppe;Silvester|laut;Tanzfläche|Füße;Garderobe|Nummer;Afterhour|spät;Flaschendrehen|Kreis;Tinder|wischen;Polonaise|hintereinander;Fotobox|eng;Kostümparty|verkleidet;Lagerfeuer|Gitarre;Speeddating|Uhr;Wohnzimmerkonzert|nah;Bowling|Schuhe;WG-Party|Küche;Festivalbändchen|Arm;Taxi nach Hause|Ende;Selfie|Arm;Grillabend|Rauch;Minigolf|Bahn;Paintball|blaue Flecken;Spieleabend|Streit;Cocktail|Schirmchen;Limbo|tief;Playlist|Streit;Mottoparty|Kostüm;Festivaldusche|kalt;Dosenwerfen|Pyramide;Geburtstagskuchen|pusten;Bungee-Jumping|Seil;Grillparty|Rauch;Taxifahrt|heim;Whirlpool|Blasen;Tischkicker|drehen;Schnitzeljagd|Hinweis;Karneval|Umzug;Pubcrawl|weiter;Open-Air-Kino|Decke;Trinkspiel|Regeln;Tanzkurs|Partner;Skiurlaub|Muskelkater;Weinprobe|spucken;Nachtclub|Stempel`.split(';'),
  "Länder & Städte": `Italien|Hände;Paris|Liebe;Island|Vulkan;Las Vegas|Lichter;Schweiz|teuer;Japan|höflich;Venedig|Wasser;Mallorca|Eimer;Australien|unten;Ägypten|Dreieck;Berlin|spät;Norwegen|Küste;Rom|alt;Brasilien|tanzen;Amsterdam|Fahrrad;London|Regen;Türkei|Bazar;New York|gelb;Mexiko|scharf;Wien|Kaffee;Hamburg|Hafen;Kanada|Ahorn;Griechenland|Inseln;Indien|Gewürze;Dubai|hoch;Spanien|spät essen;Prag|Brücke;Köln|jeck;Kuba|Zigarre;Thailand|Tempel;Irland|grün;Finnland|schwitzen;München|Bier;Marokko|Tee;Barcelona|bunt;Südkorea|Pop;Kroatien|Küste;Budapest|Bäder;Portugal|Kacheln;Schottland|Rock;Los Angeles|Schild;Neuseeland|Schafe;Dänemark|Steine;Lissabon|steil;Peru|hoch oben`.split(';'),
  "Schule & Arbeit": `Klassenfahrt|Bus;Spickzettel|klein;Betriebsfeier|peinlich;Kopierer|Stau;Kantine|Tablett;Homeoffice|Jogginghose;Meeting|E-Mail;Sportunterricht|Umkleide;Zeugnis|Eltern;Gehaltserhöhung|fragen;Referat|Karteikarten;Praktikum|kurz;Kündigung|Brief;Tafel|quietschen;Hausaufgaben|Hund;Mathearbeit|schwitzen;Bürostuhl|Rollen;Feierabend|Uhr;Schulranzen|schwer;Videokonferenz|stumm;Abiball|Kleid;Krankmeldung|Montag;Nachsitzen|Strafe;Drucker|Hass;Pausenbrot|tauschen;Elternabend|kleine Stühle;Bewerbungsgespräch|Hemd;Überstunden|dunkel;Pausenhof|Lärm;Kaffeeküche|Klatsch;Vertretungslehrer|Film;Gehaltsabrechnung|Zahlen;Schließfach|Zahlen;Klassensprecher|Wahl;Praktikant|Kaffee;Passwort|vergessen;Teamevent|gezwungen;Geodreieck|zerbrochen;Firmenwagen|Schlüssel;Probezeit|Monate;Vokabeltest|gestern Abend;Schulkiosk|Schlange;Visitenkarte|Tasche;Gruppenarbeit|einer;Urlaubsantrag|Unterschrift`.split(';'),
  "Winter & Weihnachten": `Schneemann|Karotte;Weihnachtsmarkt|Gedränge;Schlitten|Hügel;Plätzchen|Dose;Tannenbaum|Nadeln;Schneeballschlacht|nass;Weihnachtsgans|Ofen;Eiskratzer|morgens;Christkind|Fenster;Lebkuchen|Haus;Krippenspiel|Rolle;Handschuhe|verlieren;Eisblume|Scheibe;Wunschzettel|schreiben;Schlittschuhe|wackelig;Adventskranz|vier;Rentier|Nase;Bleigießen|deuten;Kaminfeuer|knistern;Weihnachtspullover|hässlich;Lawine|Berg;Punsch|dampfen;Eiszapfen|spitz;Wichtelgeschenk|unbrauchbar;Mütze|Frisur;Nikolaus|Stiefel;Schneepflug|früh;Wärmflasche|Bett;Weihnachtsmann|Bart;Skilift|Bügel;Heizung|teuer;Kartoffelsalat|Streit;Geschenkpapier|Klebeband;Mistelzweig|Kuss;Iglu|rund;Glatteis|Gips;Schal|Oma;Kerze|Feuerwehr;Rodelbahn|Kurve;Winterreifen|Termin;Heiße Schokolade|Haube;Raclettepfännchen|warten;Schneesturm|blind;Lichterkette|verheddert;Umtausch|Januar`.split(';'),
  "Gefühle & Alltag": `Lampenfieber|Bühne;Déjà-vu|nochmal;Heimweh|weg;Langeweile|Decke;Schadenfreude|Sturz;Liebeskummer|Eis;Vorfreude|Tage;Höhenangst|Knie;Ausrede|Bahn;Niesen|dreimal;Schnarchen|Stoß;Mittagsschlaf|zu lang;Diät|Montag;Montagmorgen|Wecker;Funkloch|Dorf;Regenschauer|unpassend;Stromausfall|Kerzen;Frühjahrsputz|Fenster;Gänsehaut|Arme;Kitzeln|Füße;Eifersucht|Handy;Peinliche Stille|räuspern;Glücksbringer|Tasche;Albtraum|fallen;Gähnen|ansteckend;Muskelkater|Treppe;Nervosität|Hände;Einkaufszettel|zu Hause;Ohrwurm|Endlosschleife;Fernweh|Karte;Verschlafen|Panik;Neid|Nachbar;Zahnschmerzen|Backe;Wäscheberg|Stuhl;Erleichterung|ausatmen;Paketbote|Klingel;Müllabfuhr|Dienstag;Stau|Radio;Überraschung|Tür;Reue|nächster Tag;Trotz|Fuß;Parkplatzsuche|Kreis;Aufschieben|morgen;Schlüssel verloren|Tasche;Lachanfall|Bauch`.split(';')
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
Welchen Laden vermisst du?|In welchem Laden gibst du zu viel Geld aus?`.split('\n');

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
Schatzkarte|Pirat,Insel,Kreuz,Gold,suchen`;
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

const MIME = `Angeln;Zahnarzt;Pinguin;Yoga;Zombie;Boxen;Friseur;Tango;Roboter;Affe;Marionette;Dirigent;Torwart;Mumie;Skifahren;Golf;Schwimmen;Fallschirm;Kellner;Türsteher;Polizist;Ballett;Zauberer;Cowboy;Ritter;Vampir;Werwolf;Gespenst;Hexe;König;Baby;Oma;Koch;Pizza;Spaghetti;Zwiebel;Banane;Eis;Kaffee;Popcorn;Kaugummi;Suppe;Sushi;Sekt;Kater;Schluckauf;Niesen;Schnarchen;Gähnen;Kitzeln;Frieren;Schwitzen;Weinen;Lachen;Eifersucht;Angst;Langeweile;Verliebt;Müde;Betrunken;Seekrank;Muskelkater;Sonnenbrand;Mückenstich;Hund;Katze;Känguru;Schlange;Krokodil;Elefant;Giraffe;Hai;Krabbe;Spinne;Huhn;Frosch;Gorilla;Faultier;Biene;Pferd;Kamel;Schildkröte;Flamingo;Hase;Adler;Tennis;Fußball;Basketball;Bowling;Surfen;Klettern;Reiten;Bogenschießen;Gewichtheben;Fechten;Judo;Marathon;Trampolin;Seilspringen;Schlittschuhlaufen;Limbo;Breakdance;Gitarre;Schlagzeug;Klavier;Geige;Trompete;Karaoke;DJ;Opernsänger;Rapper;Selfie;Handy;Computer;Staubsauger;Bügeln;Fahrstuhl;Rolltreppe;Drehtür;Regenschirm;Spiegel;Schlüssel;Leiter;Hängematte;Dusche;Toilette;Zähneputzen;Rasieren;Schminken;Fahrrad;Motorrad;Busfahrer;Pilot;Astronaut;U-Boot;Achterbahn;Karussell;Stau;Einparken;Heiratsantrag;Hochzeit;Silvester;Schneemann;Weihnachtsmann;Osterhase;Geburtstag;Massage;Tätowierer;Bodybuilder;Detektiv;Einbrecher;Spion;Pirat;Clown;Jongleur;Hypnose;Statue;Zeitlupe;Schlafwandler;Lagerfeuer;Gewitter;Sturm;Erdbeben;Kettensäge;Hammer;Maler;Gärtner;Holzfäller;Windeln;Umarmung;Kuss;Flirten`.split(';');

const DRAW = `Diskokugel;Kater;Leuchtturm;Handyvertrag;Wolkenkratzer;Döner;Faultier;Zahnfee;Achterbahn;Stau;Heiratsantrag;WLAN;Schneekugel;Regenbogen;Vulkan;Ohrwurm;Bierpong;Fahrschule;Spiegelei;Kaktus;Flugzeugtoilette;Meerjungfrau;Schubkarre;Gartenzwerg;U-Boot;Toilettenpapier;Dinosaurier;Pizzabote;Schatzkarte;Riesenrad;Mückenstich;Tischkicker;Zahnspange;Wasserrutsche;Glühwein;Einhorn;Hängematte;Sonnenbrand;Kopfstand;Campingplatz;Schlüsselbund;Ampel;Wasserpistole;Vogelscheuche;Zeitreise;Raclette;Wackelkontakt;Marionette;Eiffelturm;Fledermaus;Waschbär;Brieftaube;Hamsterrad;Luftschloss;Bauchnabel;Schweinehund;Nachtisch;Hexenschuss;Handschuhfach;Zebrastreifen;Eselsbrücke;Löwenzahn;Fingerhut;Schildkröte;Hochstapler;Kuhglocke;Glühbirne;Geisterfahrer;Wasserhahn;Donauwelle;Pinguin;Schlagzeug;Kaffeefahrt;Ananas;Katzenklo;Bohrmaschine;Geisterbahn;Wurstbrot;Fahrstuhl;Krokodil;Zahnbürste;Festivalzelt;Skilift;Glatze;Heißluftballon;Taucher;Müllabfuhr;Banküberfall;Brautpaar;Kühlschrank;Kuckucksuhr;Gießkanne;Bademeister;Windmühle;Hochzeitstorte;Schlafmütze;Osterhase;Boxring;Popcorn;Rucksack;Schatten;Dönerspieß;Fischstäbchen;Himmelbett;Handstand;Maulwurf;Fahrradtour;Schlange;Wäscheleine;Froschkönig;Eishockey;Kirschkuchen;Regenwurm;Blumentopf;Tintenfisch;Spinnennetz;Hai;Pyramide;Bierkrug;Raupe;Kompass;Lagerfeuer;Drachenboot;Ohrring;Schornsteinfeger;Tresor;Leiter;Kopfhörer;Meerschweinchen;Hotdog;Schaukel;Sandburg;Rollschuhe;Brücke;Sternschnuppe;Ritterburg;Schnurrbart;Toaster;Giraffe;Ventilator;Luftballon;Trampolin;Bumerang;Seiltänzer;Quietscheente;Wachhund;Doppelbett;Pechsträhne;Wolkenbruch;Bücherwurm;Schwarzfahrer;Tomatensaft;Mondlandung;Blitzableiter;Flaschenpost;Apfelstrudel;Kettenkarussell;Lampenfieber;Affenhitze;Stubenhocker;Elefantenrüssel;Schnapsglas;Kartenhaus;Sauna;Gewitter;Ohrfeige;Nachtwächter;Zeitungsente;Partyhut;Trojanisches Pferd`.split(';');

/* „Nur ein Wort“: gut in einem Wort zu umschreiben */
const EINS = `Honig;Schnee;Vampir;Wecker;Kaffee;Hochzeit;Pirat;Zahnarzt;Wüste;Orchester;Spinne;Gefängnis;Brille;Regenschirm;Pinguin;Kater;Geist;Friseur;Fallschirm;Schokolade;Sauna;Bibliothek;Vulkan;Koffer;Zirkus;Pommes;Leiter;Krone;Detektiv;Kissen;Aquarium;Rakete;Ampel;Gitarre;Käse;Schatten;Tattoo;Oktoberfest;Schere;Briefkasten;Diät;Feuerwehr;Sanduhr;Zebra;Strand;Pizza;Hexe;Lotto;Anker;Igel;Banane;Spiegel;Drache;Parfüm;Marathon;Taxi;Nikolaus;Schach;Trommel;Wolke;Zwilling;Lagerfeuer;Kompass;Popcorn;Staubsauger;Roboter;Eiffelturm;Bienen;Trauzeuge;Kopfhörer;Schwert;Sushi;Ritter;Luftballon;Golf;Nebel;Kaktus;Mikrofon;Magnet;Champagner;Zucker;Pfeffer;Kühlschrank;Mond;Sonne;Flughafen;Schildkröte;Papagei;Königin;Ehering;Tresor;Zitrone;Schaf;Biene;Regen;Donner;Bauernhof;Polizist;Lehrer;Vegetarier;Kino;Theater;Klavier;Geige;Opa;Baby;Schnuller;Windel;Fußball;Torwart;Tennis;Boxer;Ski;Schlitten;Eiszapfen;Igluzelt;Kamel;Oase;Palme;Kokosnuss;Hai;Taucher;U-Boot;Leuchtturm;Kapitän;Schatz;Papierflieger;Passwort;Tastatur;Bildschirm;Drucker;Batterie;Steckdose;Kerze;Streichholz;Vollmond;Werwolf;Zauberer;Hase;Karotte;Ostern;Silvester;Feuerwerk;Champion;Medaille;Führerschein;Tankstelle;Fahrrad;Helm;Motorrad;Stau;Tunnel;Brücke;Insel;Italien;Paris;Ägypten;China;Oper;Ballett;Museum;Statue;Dinosaurier;Skelett;Friedhof;Blut;Knoblauch;Zwiebel;Träne;Clown;Witz;Geburtstag;Kuchen;Kellner;Trinkgeld;Hotel;Rezeption;Wolle;Socken;Teppich;Gardine;Balkon;Garten;Frosch;Prinz;Schneewittchen;Apfel;Schlange;Paradies`.split(';');

/* Nur mit Geräuschen darstellen */
const LAUT = `Zahnarztbohrer;Kaffeemaschine;Hahn am Morgen;Rasenmäher;Motorrad startet;Babygeschrei;Schnarchen;Regen auf dem Dach;Feuerwehrsirene;Kettensäge;Popcorn in der Mikrowelle;Laserschwertkampf;Pferd im Galopp;Handy vibriert;Tür knarrt;Eule bei Nacht;Dampflok;Staubsauger;Katzenkampf;Tennismatch;Sektkorken;Schreibmaschine;Mücke am Ohr;Ziege;Hubschrauber;Klospülung;Toaster springt raus;Fußballstadion beim Tor;Geist im Schloss;Weinende Möwe;Formel-1-Rennen;Wasserkocher;Schluckauf;Hund träumt;Kuhherde;Alter Computer fährt hoch;Fahrradklingel;Frosch im Teich;Dudelsack;Gewitter;Wolf bei Vollmond;Kasse im Supermarkt;Jemand isst Suppe;Reißverschluss;Truthahn;Bowlingkugel;Zug fährt ein;Schlagzeugsolo;Dose öffnen;Rückwärts fahrender Lkw;Affe;Gummiente;Niesanfall;Flugzeugstart;Hexe lacht;Wackelnder Zahn beim Zahnarzt;Kreissäge;Bienenstock;Türklingel;Telefon mit Besetztzeichen;Elefant;Seifenblase platzt;Sprinkleranlage;Pfeifender Teekessel;Bauchgrummeln;Drache speit Feuer;Skateboard;Luftballon verliert Luft;Kirchenglocken;Feueralarm;Kreide quietscht;Wasserhahn tropft;Eiswürfel im Glas;Kaugummiblase platzt;Rolltor geht hoch;Hahn mit Heiserkeit;Tür im Horrorfilm;Raketenstart;Papagei;Schlange;Alte Standuhr;Delfin;Sandpapier;Marschkapelle;Schneeschritte;Navi verrechnet sich;Uhu mit Schluckauf;Wellen am Strand;Trillerpfeife;Fritteuse`.split(';');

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
Wie heißt der Fluss durch Rom?|Tiber`.split('\n');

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

/* Geheime Missionen: "Punkte|Text"  – {p} wird durch einen Mitspieler ersetzt */
const MISSIONS = {
  locker: `1|Bring {p} dazu, dir recht zu geben, obwohl du deine Meinung gerade erst erfunden hast.
1|Lass dir von {p} etwas erklären, das du längst weißt.
1|Bring {p} dazu, etwas für dich zu holen, ohne direkt darum zu bitten.
1|Setz dich im Lauf des Abends auf einen Platz, auf dem vorher {p} saß.
1|Nimm dieselbe Körperhaltung ein wie {p}, dreimal an diesem Abend.
1|Bring {p} zum Gähnen, indem du selbst gähnst.
1|Bring das Wort „grundsätzlich“ in drei verschiedenen Gesprächen unter.
1|Bring das Wort „Leuchtturm“ in einem ganz normalen Satz unter.
1|Bring das Wort „Gartenzaun“ unter, ohne dass jemand nachfragt.
1|Bring das Wort „Schaltjahr“ ins Gespräch, als wäre es nichts.
1|Sag dreimal am Abend „Das sagt meine Nachbarin auch immer“.
1|Erwähne zweimal beiläufig einen Cousin namens Detlef, den es nicht gibt.
1|Trink dreimal genau dann einen Schluck, wenn {p} trinkt.
1|Bring {p} dazu, auf die Uhr oder das Handy zu schauen, ohne nach der Uhrzeit zu fragen.
1|Bring {p} dazu, aus dem Fenster zu schauen.
1|Bring {p} dazu, sich umzudrehen, ohne den Namen zu sagen.
1|Bring {p} dazu, von der Grundschule zu erzählen, ohne direkt danach zu fragen.
1|Bring {p} dazu, von einem Urlaub zu erzählen, ohne das Wort „Urlaub“ zu sagen.
1|Finde heraus, was {p} heute gefrühstückt hat, ohne direkt danach zu fragen.
1|Finde heraus, wann {p} heute aufgestanden ist, ohne direkt danach zu fragen.
1|Finde heraus, welche Serie {p} zuletzt gesehen hat, ohne direkt danach zu fragen.
1|Finde den zweiten Vornamen von jemandem heraus oder ob es keinen gibt, ohne direkt zu fragen.
1|Finde heraus, welches Haustier {p} gern hätte, ohne direkt danach zu fragen.
1|Lenk ein Gespräch aufs Wetter, ohne es selbst zuerst zu erwähnen.
1|Lenk ein Gespräch auf Möbel.
1|Lenk ein Gespräch auf Vögel und halte es eine Minute am Laufen.
1|Bring jemanden dazu, dir ungefragt ein Foto auf dem Handy zu zeigen.
1|Bring {p} dazu, dir eine Serie, einen Film oder ein Lied zu empfehlen.
1|Verrücke einen Gegenstand auf dem Tisch dreimal ein kleines Stück, ohne dass es jemand anspricht.
1|Leg etwas Kleines neben {p}, das dort nicht hingehört. Es muss 15 Minuten liegen bleiben.
1|Tausche unauffällig den Platz von zwei Gläsern, die niemand benutzt.
1|Lass {p} zehn Minuten lang immer zuerst ausreden.
1|Stell {p} fünf Fragen hintereinander, ohne selbst etwas zu erzählen.
1|Wiederhole im Gespräch dreimal das letzte Wort von {p}, als würdest du nachdenken.
1|Nicke {p} im Lauf des Abends fünfmal zu, ohne etwas zu sagen.
1|Mach {p} ein ehrliches Kompliment, das nichts mit dem Aussehen zu tun hat.
1|Lob einen ganz gewöhnlichen Gegenstand im Raum, bis dir jemand zustimmt.
1|Bring {p} dazu, einen Snack zu nehmen, ohne ihn anzubieten.
1|Bring {p} dazu, sich am Kopf oder im Gesicht zu kratzen, indem du es selbst tust.
1|Steh auf, kurz nachdem {p} aufgestanden ist, zweimal an diesem Abend.
2|Bring {p} dazu, einen Satz zu wiederholen, obwohl du ihn genau verstanden hast. Dreimal am Abend.
2|Sorg dafür, dass {p} dreimal „Genau“ sagt.
2|Sorg dafür, dass {p} das Wort „eigentlich“ sagt, während ihr zu zweit redet.
2|Bring {p} dazu, eine Farbe zu nennen, ohne nach einer Farbe zu fragen.
2|Bring {p} dazu, eine Zahl über hundert zu sagen, ohne nach einer Zahl zu fragen.
2|Bring {p} dazu, den Namen einer Stadt im Ausland zu sagen.
2|Bring {p} dazu, ein Tier zu erwähnen, ohne selbst eins zu nennen.
2|Bring zwei Leute dazu, über dasselbe Gericht zu reden.
2|Bring zwei Leute dazu, miteinander zu reden, und zieh dich unauffällig aus dem Gespräch zurück.
2|Bring jemanden dazu, das Licht, die Musik oder ein Fenster zu verändern, ohne darum zu bitten.
2|Bring {p} dazu, ein Lied mitzusummen, das du nebenbei gesummt hast.
2|Bring {p} dazu, dir den eigenen Stift, das Feuerzeug oder etwas Ähnliches zu leihen, und gib es erst eine halbe Stunde später zurück.
2|Bring ein Gerücht über dich selbst in Umlauf, das harmlos und frei erfunden ist. Jemand anderes muss es weitererzählen.
2|Erzähl {p} eine erfundene Kleinigkeit aus deiner Woche, ohne dass Zweifel aufkommen.
2|Bring jemanden dazu, dir einen Rat zu geben, den du gar nicht brauchst.
2|Lenk das Gespräch auf Dinosaurier, ohne das Wort selbst zuerst zu sagen.
2|Bring {p} dazu, eine Kindheitserinnerung zu erzählen, indem du zuerst eine eigene erzählst.
2|Bring drei Leute dazu, nacheinander auf ihr Handy zu schauen.
2|Steh irgendwann genau zwischen {p} und einer anderen Person, während die beiden reden, und lass es natürlich wirken.
2|Bring {p} dazu, einen Gegenstand für dich zu halten, und nimm ihn mindestens eine Minute nicht zurück.
2|Bring {p} dazu, dir von einem Nachbarn oder einer Nachbarin zu erzählen.
2|Bring {p} dazu, jemandem im Raum etwas auszurichten, das du genauso gut selbst sagen könntest.
2|Bring {p} dazu, etwas im Internet nachzuschlagen, um eine Frage von dir zu klären.
2|Bring {p} dazu, das Wort „früher“ zu sagen.`,
  frech: `2|Behaupte ganz nebenbei etwas falsches Unwichtiges, bis {p} dich verbessert.
2|Bring {p} dazu, eine Meinung zu verteidigen, der du vorher selbst widersprochen hast, obwohl du ihr zustimmst.
2|Gib einen Satz, den {p} heute gesagt hat, später als deinen eigenen aus, ohne dass es auffällt.
2|Übernimm eine typische Geste von {p}, bis sie dir fünfmal gelungen ist.
2|Übernimm ein Lieblingswort von {p} und benutz es viermal.
2|Nenn {p} zweimal beim falschen Namen und verbessere dich sofort, als wäre nichts.
2|Erzähl dieselbe kurze Geschichte zwei Leuten mit unterschiedlichem Ende.
2|Tu so, als hättest du {p} schon einmal von etwas erzählt, das du gerade zum ersten Mal erwähnst.
2|Sprich einen Satz an, den {p} angeblich letzte Woche gesagt hat, und bekomm ein „Kann sein“ oder etwas Ähnliches.
2|Bring {p} dazu, sich an etwas zu erinnern, das so nie passiert ist. Löst es am Ende des Abends auf.
2|Bring {p} dazu, dir ungefragt noch einmal etwas zu erklären, das du absichtlich leicht falsch verstanden hast.
2|Wechsle dreimal das Thema, sobald {p} eine Frage stellt, ohne dass es auffällt.
2|Lass im Gespräch mit {p} zweimal eine lange Pause, bis {p} von selbst weiterredet.
2|Lächle {p} jedes Mal an, wenn ein bestimmtes Wort fällt. Such dir das Wort jetzt aus.
2|Sag „Du weißt ja, wie das ist“ zu {p} und bekomm ein Ja, ohne zu erklären, was du meinst.
2|Versteck einen kleinen Gegenstand von {p} an einem leicht auffindbaren Ort und hilf beim Suchen.
2|Dreh drei Dinge im Raum um, zum Beispiel ein Buch, eine Tasse oder ein Bild. Niemand darf dich sehen.
2|Bring {p} dazu, leiser zu sprechen, indem du selbst immer leiser wirst.
2|Bring {p} dazu, schneller zu sprechen, indem du selbst immer schneller wirst.
2|Bring {p} dazu, einen Schritt zurückzugehen oder sich zurückzulehnen, ohne {p} zu berühren.
2|Bring {p} dazu, dir auf die Schuhe zu schauen, ohne sie zu erwähnen.
2|Bring {p} dazu, sich nach oben umzusehen, indem du selbst immer wieder an die Decke schaust.
2|Bring {p} dazu, über dieselbe Sache zweimal zu lachen.
2|Bring {p} dazu, ein Geheimnis anzukündigen oder „Aber sag es nicht weiter“ zu sagen.
2|Finde heraus, vor welchem Tier {p} sich ekelt, ohne direkt danach zu fragen.
2|Finde heraus, was {p} zuletzt online bestellt hat, ohne direkt danach zu fragen.
2|Finde eine Sache heraus, die {p} an dieser Wohnung ändern würde, ohne direkt danach zu fragen.
2|Finde heraus, wen aus der Runde {p} am längsten kennt, ohne direkt danach zu fragen.
2|Bring {p} dazu, freiwillig etwas wegzuräumen, ohne darum zu bitten.
2|Bring {p} dazu, dich vor jemand anderem zu loben, ohne danach zu fragen.
3|Bring zwei Leute dazu, über eine völlig unwichtige Frage zu streiten, und halt dich selbst heraus.
3|Bring {p} dazu, einen Vorschlag zu machen, den eigentlich du im Kopf hattest.
3|Bring die Runde dazu, die Plätze zu wechseln, ohne es selbst vorzuschlagen.
3|Sorg dafür, dass ein Gruppenfoto entsteht, ohne es selbst vorzuschlagen.
3|Sorg dafür, dass alle anstoßen, ohne es selbst vorzuschlagen.
3|Sorg dafür, dass die Musik gewechselt wird, ohne es selbst vorzuschlagen.
3|Sorg dafür, dass drei Leute gleichzeitig aufstehen, ohne sie aufzufordern.
3|Sorg dafür, dass die ganze Runde kurz still ist, ohne darum zu bitten.
3|Führ ein erfundenes Wort ein, bis jemand anderes es von selbst benutzt.
3|Gib einer Sache im Raum einen Spitznamen, bis jemand anderes ihn übernimmt.
3|Bring {p} dazu, das Wort „Verschwörung“ zu sagen, ohne es selbst zu benutzen.
3|Bring {p} dazu, die Worte „Das glaube ich dir nicht“ zu sagen, während du die Wahrheit sagst.
3|Überzeug {p} von einer erfundenen, harmlosen Tatsache. Löst sie am Ende des Abends auf.
3|Lass zwei Leute unabhängig voneinander dieselbe erfundene Kleinigkeit über dich glauben.
3|Bring {p} dazu, eine Frage zu beantworten, die du jemand anderem gestellt hast. Zweimal.
3|Führ mit {p} ein Gespräch von einer Minute, in dem du nur Fragen stellst.
3|Bring {p} dazu, dir eine Entscheidung abzunehmen, die du längst getroffen hast.
3|Finde heraus, wer hier gerade auch einen Auftrag erfüllt, und bring die Person unauffällig aus dem Konzept.
3|Lenk den Verdacht auf {p}, bis jemand sagt, dass {p} gerade einen Auftrag erfüllt.
3|Tu so auffällig unauffällig, dass jemand dich zu Unrecht beschuldigt.`
};

/* Letzte Runde: Art -> "Stufe|Text" (1 locker, 2 wild, 3 ab 18)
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
3|{a}, beschreib dein letztes Date in drei Wörtern oder {i2}.
3|{a}, was war dein peinlichster Moment im Schlafzimmer? Erzählen oder {i3}.
3|{a}, nenn deinen Promi-Crush. Findet ihn die Mehrheit fragwürdig, {i2}.
3|{a}, wann hast du zuletzt jemanden geküsst? Länger als einen Monat her? Dann {vi2}.
3|{a}, trag deinen besten Anmachspruch bei {b} vor. Lacht {b}, {i2}.
3|{a}, was ist bei dir ein sofortiger Abturner? Trifft es auf jemanden hier zu, {pt2} diese Person.
3|{a}, was steht ungefragt auf deiner Wunschliste? Antworten oder {i3}.
3|{a}, wie viele Ex-Partner würdest du auf deine Party einladen? So oft {i1}, höchstens 3.
3|{a}, bewerte deinen ersten Kuss von eins bis zehn. Unter fünf? Dann {vi2}.
3|{a}, hast du schon mal ein Profil bis ganz nach unten gescrollt und aus Versehen geliked? Wenn ja, {i2}.`.split('\n'),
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
3|{a} und {b} flirten eine Minute lang. Wer zuerst lacht, verliert.
3|{a} und {b} tragen je den schlechtesten Anmachspruch vor. Der schlechtere gewinnt.
3|{a} und {b} sagen abwechselnd Kosenamen. Wer hängt, verliert.
3|{a} und {b} lesen eine Zutatenliste so verführerisch wie möglich vor. Die Runde entscheidet.
3|{a} und {b} schätzen, wie viele Dates die andere Person dieses Jahr hatte. Wer näher dran ist, gewinnt.
1|{a} und {b} sagen abwechselnd die Monate rückwärts. Der erste Fehler verliert.
1|{a} und {b} zeichnen mit geschlossenen Augen ein Haus. Die Runde wählt das schönere.
1|{a} und {b} halten die Luft an. Wer zuerst atmet, verliert. Hört auf, sobald es unangenehm wird.
1|{a} und {b} reden nur in Fragen miteinander. Wer aussagt oder zögert, verliert.
1|{a} und {b} balancieren einen Gegenstand auf dem Handrücken. Wer ihn zuerst verliert, verliert.
1|{a} und {b} erzählen je einen Flachwitz. Der größere Lacher gewinnt.
1|{a} und {b} schätzen, wie viele Fotos auf dem Handy liegen, mit dem ihr gerade spielt. Wer weiter weg ist, verliert.
1|{a} und {b} nennen abwechselnd Dinge aus dem Kühlschrank. Wer hängt, verliert.`.split('\n'),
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
3|Alle, die Single sind, {V2}.
3|Alle, die vergeben sind, {T1}.
3|Alle, die schon mal einen Walk of Shame hatten, {T2}.
3|Alle, die schon mal nackt baden waren, {T2}.
3|Alle, die gerade eine Dating-App auf dem Handy haben, {T2}.
3|Alle, die schon mal jemanden aus dieser Runde attraktiv fanden, {T1}.
3|Alle, die schon mal einen Knutschfleck verstecken mussten, {T2}.
3|Alle, die schon mal was mit einer Person von der Arbeit hatten, {T3}.
3|Alle, die schon mal beim Date eine Ausrede erfunden haben, um zu gehen, {T2}.
3|Alle, die schon mal erwischt wurden, {T2}. Wobei, bleibt euer Geheimnis.`.split('\n'),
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
2|Wer aufs Klo geht, bringt für alle ein Kompliment mit. Sonst {t2}.
3|{a} muss {b} mit Kosenamen ansprechen. Jeder darf nur einmal vorkommen, sonst {pt1} {a}.
3|Nach jedem Satz sagt {a} „wenn du verstehst, was ich meine“. Sonst {pt1} {a}.
3|{a} und {b} sind frisch verliebt und benehmen sich auch so. Fallen sie aus der Rolle, {B1}.`.split('\n'),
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
3|Wer flirtet, ohne es zu merken?
3|Wer hatte das schlimmste Date?
3|Wer hat die meisten Herzen gebrochen?
3|Wer kann am besten küssen? Reine Vermutung.
3|Wer würde sich beim ersten Date verlieben?
3|Wer hat die wildeste Vergangenheit?
3|Wer würde nach zwei Wochen zusammenziehen?
3|Wer schreibt dem Ex noch heute Abend?
3|Wer hat das fragwürdigste Beuteschema?`.split('\n'),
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
3|Red Flags beim ersten Date
3|Kosenamen
3|Orte für ein gutes erstes Date
3|Gründe für einen Korb
3|Dinge, die man nicht im Bett sagen sollte
3|Schlechte Anmachsprüche`.split('\n'),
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
3|Humor|Aussehen
3|Erstes Date im Restaurant|Erstes Date in der Bar
3|Licht an|Licht aus
3|Der Ex zieht nebenan ein|Der Ex arbeitet im selben Büro
3|Küssen beim ersten Date|Lieber warten
3|Fernbeziehung|Sofort zusammenziehen`.split('\n'),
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

/* Blitzaufträge: für alle gleichzeitig */
const BLITZ = `Bring etwas Blaues in die Mitte.
Berühre drei Dinge aus Holz.
Zieh einen Schuh aus und stell ihn auf den Tisch.
Hol ein Glas Wasser und trink es aus.
Finde etwas mit dem Buchstaben Q darauf.
Mach ein Foto mit zwei anderen Personen.
Schreib „Ich habe gewonnen“ auf Papier.
Bring einen Gegenstand, der älter ist als du.
Falte einen Papierflieger, der zwei Meter weit fliegt.
Zeig einen Kassenbon vor.
Finde jemanden mit derselben Schuhgröße.
Mach zehn Hampelmänner.
Bring den kleinsten Gegenstand, den du findest.
Stell einen Timer auf genau 42 Sekunden und zeig ihn.
Bau einen Turm aus fünf verschiedenen Dingen.
Bring etwas, das gut riecht.
Finde etwas Rundes, das kein Ball ist.
Sag die Handynummer einer Person hier auswendig auf.
Bring drei Dinge derselben Farbe.
Finde ein Buch und lies den letzten Satz auf Seite 20 vor.
Zieh ein Kleidungsstück falsch herum an.
Finde eine Münze aus einem anderen Land als Deutschland.
Bring jemanden zum Lachen, ohne ihn zu berühren.
Nenn laut alle Mitspieler in alphabetischer Reihenfolge.
Mach das Licht im Raum einmal aus und wieder an.
Bring etwas mit einem Reißverschluss, den du gerade nicht trägst.
Finde einen Gegenstand mit einer Sieben darauf.
Zeig das älteste Foto auf deinem Handy.
Bilde mit zwei anderen einen Kreis und dreht euch einmal.
Zeichne in zehn Sekunden ein Schwein und zeig es allen.
Finde etwas, das genau so lang ist wie dein Unterarm.
Bring ein Geschirrtuch oder eine Serviette gefaltet zur Mitte.
Sag das Alphabet rückwärts von H bis A auf.
Bring zwei Dinge, die sich reimen.
Finde etwas Weiches, das kein Kissen ist.
Berühre jede Wand im Raum.
Buchstabiere deinen Vornamen rückwärts.
Balanciere fünf Sekunden lang etwas auf dem Kopf.
Bring etwas, das hier eigentlich niemand braucht.
Finde jemanden, der im selben Monat Geburtstag hat, oder frag alle durch.
Tausche mit jemandem den Platz.
Zeig drei verschiedene Schlüssel.
Bring etwas Durchsichtiges.
Nenn fünf Tiere mit demselben Anfangsbuchstaben.
Finde etwas, das leichter ist als ein Blatt Papier.`.split('\n');

/* Mordnacht: jeder Fall bekommt eine kleine Geschichte */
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

/* Letzte Runde: versteckte Stufe. Ablehnen kostet hier nie etwas. */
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
Schwer zu verpacken|Leicht zu verpacken`.split('\n'),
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
Schlechter Grund, die Party zu verlassen|Guter Grund, die Party zu verlassen`.split('\n')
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
Wie nennt man eine Gruppe Flamingos auf Englisch?|Flamboyance`.split('\n');
