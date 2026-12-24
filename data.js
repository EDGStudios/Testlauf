/* Spielinhalte. Neue Einträge einfach in die passende Liste schreiben. */

/* Imposter: Kategorie -> "Wort|Hinweis für den Imposter" */
const WORDS = {
  "Essen & Trinken": `Döner|Hand;Raclette|Winter;Spargel|Saison;Sushi|Reis;Currywurst|Imbiss;Avocado|Kern;Lasagne|Schichten;Brezel|Salz;Popcorn|Hitze;Espresso|klein;Glühwein|kalt;Fondue|Topf;Pommes|Gabel;Ananas|Schale;Knoblauch|Geruch;Nutella|Glas;Mozzarella|weiß;Bubble Tea|Strohhalm;Spätzle|Süden;Tiramisu|Löffel;Wassermelone|Sommer;Schnitzel|flach;Zuckerwatte|klebrig;Honig|Tier;Aperol Spritz|orange;Käsespätzle|Röstzwiebeln;Bratwurst|Grill;Smoothie|Mixer;Croissant|Krümel;Chili|Tränen;Ramen|schlürfen;Pfannkuchen|wenden;Radler|halb;Gurke|grün;Lakritz|Geschmackssache;Müsli|Schüssel;Kaugummi|kauen;Toast Hawaii|Dose;Spiegelei|Pfanne;Mettigel|Oma;Energydrink|Flügel;Marmelade|Frühstück;Falafel|Kugel;Eiswürfel|kalt;Austern|schlucken;Kartoffelsalat|Streit;Zimtschnecke|gerollt;Tequila|Zitrone;Rosinen|umstritten`.split(';'),
  "Orte": `Flughafen|warten;Sauna|Wärme;Friseur|Spiegel;Fitnessstudio|Vorsätze;Baumarkt|Wochenende;Zahnarzt|Angst;Kino|dunkel;Zoo|Zaun;Autobahnraststätte|Pause;Bibliothek|leise;Berghütte|Aussicht;Escape Room|Rätsel;Freibad|Handtuch;Festivalgelände|Matsch;U-Bahn|Tunnel;Casino|Glück;Campingplatz|Nachbarn;Leuchtturm|Küste;Möbelhaus|Pfeile;Museum|nicht anfassen;Tankstelle|nachts;Kreuzfahrtschiff|Buffet;Standesamt|Unterschrift;Achterbahn|Schlange;Fahrstuhl|Knopf;Dönerladen|nachts;Wartezimmer|Zeitschriften;Dachboden|Staub;Freizeitpark|anstehen;Schrebergarten|Regeln;Waschsalon|Münzen;Schulhof|Pause;Aufzug|Schweigen;Bahnhof|Durchsage;Weinberg|Hang;Parkhaus|Ebene;Krankenhaus|Flur;Kletterhalle|Hände;Spukhaus|knarren;Skihütte|Stiefel;Flohmarkt|handeln;Wüste|Sand;Tropfsteinhöhle|feucht;Eisdiele|Schlange;Tierheim|Augen;Raumstation|eng;Theater|Pause`.split(';'),
  "Dinge": `Regenschirm|vergessen;Fernbedienung|Sofa;Zahnbürste|täglich;Wecker|Morgen;Ladekabel|kurz;Kühlschrank|Licht;Sonnenbrille|Gesicht;Luftmatratze|Luft;Staubsauger|laut;Drohne|oben;Kopfhörer|Ohren;Toaster|springen;Kerze|Stimmung;Koffer|Rollen;Klebeband|Rolle;Föhn|Bad;Schlüssel|Tasche;Bügeleisen|heiß;Hängematte|Bäume;Taschenlampe|dunkel;Rollator|langsam;Gießkanne|Wasser;Waage|Zahl;Diskokugel|glitzern;Schneekugel|schütteln;Wasserwaage|gerade;Lichterkette|Knoten;Schneeschaufel|Einfahrt;Handtuch|reservieren;Korkenzieher|drehen;Teppich|Flecken;Rucksack|Rücken;Rauchmelder|Batterie;Socke|einzeln;Pfanne|Griff;Stempel|Behörde;Magnet|anziehend;Laubbläser|nervt;Türmatte|Eingang;Ohrstöpsel|Schnarchen;Mausefalle|zuschnappen;Fahrradschloss|Code;Spieluhr|Melodie;Zollstock|knicken;Thermoskanne|heiß;Kuckucksuhr|Schwarzwald;Boxsack|Wut;Luftpolsterfolie|Knall;Feuerzeug|verschwinden`.split(';'),
  "Tiere": `Pinguin|Kälte;Giraffe|hoch;Faultier|Zeit;Igel|Garten;Wespe|Sommer;Flamingo|Farbe;Hamster|Rad;Oktopus|Arme;Känguru|springen;Dackel|kurz;Chamäleon|Farbe;Biber|Holz;Fledermaus|Nacht;Qualle|Strand;Papagei|reden;Waschbär|Müll;Eule|Augen;Krokodil|Zähne;Lama|spucken;Mücke|Sommernacht;Maulwurf|unten;Pfau|angeben;Schildkröte|alt;Hai|Film;Ameise|viele;Schnabeltier|seltsam;Goldfisch|Glas;Specht|Kopfschmerzen;Hummel|rund;Esel|stur;Erdmännchen|Wache;Seepferdchen|Papa;Strauß|rennen;Gorilla|Brust;Taube|Stadt;Hirsch|Wand;Koala|schlafen;Zecke|Wiese;Truthahn|Fest;Skorpion|Schuh;Delfin|schlau;Hahn|früh;Nilpferd|unterschätzt;Alpaka|Wolle;Regenwurm|Boden;Wildschwein|Vorgarten;Ziege|Bart;Glühwürmchen|leuchten;Seestern|fünf`.split(';'),
  "Leute & Berufe": `Türsteher|Nein;Influencer|Licht;Hausmeister|Schlüssel;Pilot|oben;Fahrlehrer|Bremse;Weihnachtsmann|Jahr;Clown|Farbe;Barkeeper|zuhören;Schiedsrichter|unbeliebt;Schwiegermutter|Besuch;DJ|Knöpfe;Zauberer|Trick;Bestatter|schwarz;Tätowierer|für immer;Pirat|Meer;Trauzeuge|Rede;Paketbote|klingeln;Vermieter|Monat;Astronaut|schweben;Babysitter|Abend;Kontrolleur|Schein;Friseurin|Gespräche;Bademeister|pfeifen;Imker|Anzug;Mitbewohner|Küche;Lokführer|vorne;Steuerberater|Belege;Yogalehrer|atmen;Butler|Tablett;Spion|Tarnung;Kellner|merken;Gärtner|Verdacht;Wahrsagerin|Zukunft;Model|laufen;Archäologe|graben;Bauchredner|Lippen;Förster|Hund;Hebamme|Anfang;Kapitän|Schiff;Stuntman|Ersatz;Müllmann|früh;Richter|Hammer;Nachbar|Paket;Praktikant|Kaffee;Komiker|Publikum;Straßenmusiker|Hut`.split(';'),
  "Party & Freizeit": `Karaoke|Mut;Kater|Morgen;Bierpong|Tisch;Junggesellenabschied|Gruppe;Silvester|laut;Tanzfläche|Füße;Garderobe|Nummer;Afterhour|spät;Flaschendrehen|Kreis;Tinder|wischen;Polonaise|hintereinander;Fotobox|eng;Kostümparty|verkleidet;Lagerfeuer|Gitarre;Speeddating|Uhr;Wohnzimmerkonzert|nah;Bowling|Schuhe;WG-Party|Küche;Festivalbändchen|Arm;Taxi nach Hause|Ende;Selfie|Arm;Grillabend|Rauch;Minigolf|Bahn;Paintball|blaue Flecken;Spieleabend|Streit;Cocktail|Schirmchen;Limbo|tief;Playlist|Streit;Mottoparty|Kostüm;Festivaldusche|kalt;Dosenwerfen|Pyramide;Geburtstagskuchen|pusten;Bungee-Jumping|Seil;Grillparty|Rauch;Taxifahrt|heim;Whirlpool|Blasen;Tischkicker|drehen;Schnitzeljagd|Hinweis;Karneval|Umzug;Pubcrawl|weiter;Open-Air-Kino|Decke;Trinkspiel|Regeln;Tanzkurs|Partner;Skiurlaub|Muskelkater;Weinprobe|spucken;Nachtclub|Stempel`.split(';'),
  "Länder & Städte": `Italien|Hände;Paris|Liebe;Island|Vulkan;Las Vegas|Lichter;Schweiz|teuer;Japan|höflich;Venedig|Wasser;Mallorca|Eimer;Australien|unten;Ägypten|Dreieck;Berlin|spät;Norwegen|Küste;Rom|alt;Brasilien|tanzen;Amsterdam|Fahrrad;London|Regen;Türkei|Bazar;New York|gelb;Mexiko|scharf;Wien|Kaffee;Hamburg|Hafen;Kanada|Ahorn;Griechenland|Inseln;Indien|Gewürze;Dubai|hoch`.split(';'),
  "Schule & Arbeit": `Klassenfahrt|Bus;Spickzettel|klein;Betriebsfeier|peinlich;Kopierer|Stau;Kantine|Tablett;Homeoffice|Jogginghose;Meeting|E-Mail;Sportunterricht|Umkleide;Zeugnis|Eltern;Gehaltserhöhung|fragen;Referat|Karteikarten;Praktikum|kurz;Kündigung|Brief;Tafel|quietschen;Hausaufgaben|Hund;Mathearbeit|schwitzen;Bürostuhl|Rollen;Feierabend|Uhr;Schulranzen|schwer;Videokonferenz|stumm;Abiball|Kleid;Krankmeldung|Montag;Nachsitzen|Strafe;Drucker|Hass;Pausenbrot|tauschen`.split(';'),
  "Winter & Weihnachten": `Schneemann|Karotte;Weihnachtsmarkt|Gedränge;Schlitten|Hügel;Plätzchen|Dose;Tannenbaum|Nadeln;Schneeballschlacht|nass;Weihnachtsgans|Ofen;Eiskratzer|morgens;Christkind|Fenster;Lebkuchen|Haus;Krippenspiel|Rolle;Handschuhe|verlieren;Eisblume|Scheibe;Wunschzettel|schreiben;Schlittschuhe|wackelig;Adventskranz|vier;Rentier|Nase;Bleigießen|deuten;Kaminfeuer|knistern;Weihnachtspullover|hässlich;Lawine|Berg;Punsch|dampfen;Eiszapfen|spitz;Wichtelgeschenk|unbrauchbar;Mütze|Frisur`.split(';'),
  "Gefühle & Alltag": `Lampenfieber|Bühne;Déjà-vu|nochmal;Heimweh|weg;Langeweile|Decke;Schadenfreude|Sturz;Liebeskummer|Eis;Vorfreude|Tage;Höhenangst|Knie;Ausrede|Bahn;Niesen|dreimal;Schnarchen|Stoß;Mittagsschlaf|zu lang;Diät|Montag;Montagmorgen|Wecker;Funkloch|Dorf;Regenschauer|unpassend;Stromausfall|Kerzen;Frühjahrsputz|Fenster;Gänsehaut|Arme;Kitzeln|Füße;Eifersucht|Handy;Peinliche Stille|räuspern;Glücksbringer|Tasche;Albtraum|fallen;Gähnen|ansteckend`.split(';')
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
Was ist der beste Teil von Weihnachten?|Was ist der beste Teil vom Sommer?`.split('\n');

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
Hochstapler|lügen,betrügen,tun als ob,Titel,Kisten`;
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
const LAUT = `Zahnarztbohrer;Kaffeemaschine;Hahn am Morgen;Rasenmäher;Motorrad startet;Babygeschrei;Schnarchen;Regen auf dem Dach;Feuerwehrsirene;Kettensäge;Popcorn in der Mikrowelle;Laserschwertkampf;Pferd im Galopp;Handy vibriert;Tür knarrt;Eule bei Nacht;Dampflok;Staubsauger;Katzenkampf;Tennismatch;Sektkorken;Schreibmaschine;Mücke am Ohr;Ziege;Hubschrauber;Klospülung;Toaster springt raus;Fußballstadion beim Tor;Geist im Schloss;Weinende Möwe;Formel-1-Rennen;Wasserkocher;Schluckauf;Hund träumt;Kuhherde;Alter Computer fährt hoch;Fahrradklingel;Frosch im Teich;Dudelsack;Gewitter;Wolf bei Vollmond;Kasse im Supermarkt;Jemand isst Suppe;Reißverschluss;Truthahn;Bowlingkugel;Zug fährt ein;Schlagzeugsolo;Dose öffnen;Rückwärts fahrender Lkw;Affe;Gummiente;Niesanfall;Flugzeugstart;Hexe lacht;Wackelnder Zahn beim Zahnarzt;Kreissäge;Bienenstock;Türklingel;Telefon mit Besetztzeichen;Elefant;Seifenblase platzt;Sprinkleranlage;Pfeifender Teekessel;Bauchgrummeln;Drache speit Feuer;Skateboard;Luftballon verliert Luft;Kirchenglocken;Feueralarm`.split(';');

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
Wie viele Türchen hat ein Adventskalender normalerweise?|24`.split('\n');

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
Wie viele Sekunden brauchte Usain Bolt beim 100-Meter-Weltrekord?|9,58 Sekunden`.split('\n');

/* Geheime Missionen: "Punkte|Text"  – {p} wird durch einen Mitspieler ersetzt */
const MISSIONS = {
  locker: `1|Bring {p} dazu, dir das eigene Handy in die Hand zu geben.
1|Stoß dreimal am Abend auf etwas völlig Unwichtiges an.
1|Bring {p} dazu, dir etwas zu trinken zu holen.
1|Lass {p} dreimal hintereinander „Ja“ sagen.
1|Sag in einem Gespräch das Wort „Quietscheente“, ohne dass jemand nachfragt.
1|Bring {p} zum Gähnen.
1|Bring jemanden dazu, dir ein Foto vom eigenen Haustier oder Essen zu zeigen.
1|Mach mit {p} ein High Five, das {p} beginnt.
1|Lass dir von {p} einen Film oder eine Serie empfehlen und notiere sie sichtbar.
1|Bring zwei Leute dazu, über das Wetter zu reden.
1|Sprich {p} zehn Minuten lang mit einem neuen Spitznamen an.
1|Bring {p} dazu, sich am Kopf zu kratzen, indem du es selbst dauernd machst.
1|Lobe dreimal etwas völlig Belangloses in der Wohnung.
1|Bring {p} dazu, ein Lied zu summen oder mitzusingen.
1|Tausche unauffällig mit jemandem den Sitzplatz.
1|Beende drei Sätze mit „… sagt zumindest mein Steuerberater“.
1|Bring {p} dazu, dir einen Witz zu erzählen.
1|Lass {p} raten, wie spät es ist, ohne aufs Handy zu schauen.
1|Verschränke immer gleichzeitig mit {p} die Arme, insgesamt dreimal.
1|Bring jemanden dazu, eine Sprachnachricht vorzuspielen.
2|Bring drei Leute dazu, gleichzeitig aufzustehen.
2|Bring {p} dazu, etwas auszuziehen, zum Beispiel Schuhe, Jacke oder Mütze.
2|Trage mindestens zehn Minuten lang etwas, das {p} gehört.
2|Starte ein Gruppenfoto, ohne es selbst vorzuschlagen.
2|Erzähl eine erfundene Geschichte so, dass {p} sie glaubt.
2|Bring {p} dazu, „Das ist ja verrückt“ zu sagen.
2|Bring eine ganze Runde dazu, gemeinsam zu klatschen.
1|Bring {p} dazu, dir recht zu geben, obwohl du offensichtlich Quatsch erzählst.
1|Lass {p} raten, welches Sternzeichen du hast.
1|Leg heimlich etwas in die Nähe von {p}, das dort nicht hingehört. Es muss 15 Minuten liegen bleiben.
1|Bring zwei Leute dazu, dasselbe Getränk zu nehmen wie du.
1|Bedanke dich dreimal überschwänglich für etwas Winziges.
1|Bring {p} dazu, aus dem Fenster zu schauen.
1|Bring das Wort „grundsätzlich“ in drei Sätzen unter.
1|Bring {p} dazu, dir einen Snack zu reichen.
1|Lass dir von {p} etwas erklären, das du längst weißt.
1|Bring jemanden dazu, sein Horoskop vorzulesen.
1|Zeig {p} etwas an der Decke, das gar nicht da ist.
1|Stell {p} fünf Fragen hintereinander, ohne selbst etwas zu erzählen.
1|Lass {p} einen Satz von dir wiederholen, weil du angeblich nicht gehört hast, was du gesagt hast.
1|Bring jemanden dazu, sich die Hände zu waschen.
1|Mach zu drei Leuten ein ehrliches Kompliment über ihre Schuhe.
1|Bring {p} dazu, die Beine zu überkreuzen, indem du es vormachst.
1|Bring jemanden dazu, dir seine Lieblingsnudelsorte zu verraten.
1|Lass {p} drei Mal etwas für dich aufheben oder halten.
1|Erwähne dreimal am Abend einen erfundenen Cousin namens Detlef.
1|Bring {p} dazu, ein Lied in die Warteschlange zu packen, das du wolltest.
2|Bring drei Leute dazu, nacheinander zu niesen oder so zu tun.
2|Bring {p} dazu, dir etwas auf die Hand zu malen oder zu schreiben.
2|Bring die Runde dazu, über Dinosaurier zu reden. Mindestens zwei Minuten.
2|Bring {p} dazu, freiwillig etwas aufzuräumen.
2|Bring jemanden dazu, ein Tiergeräusch nachzumachen.
2|Trag fünf Minuten lang etwas Seltsames auf dem Kopf, ohne es zu erklären.
2|Lass {p} deine Schuhgröße schätzen und tu dann beleidigt.
2|Bring {p} dazu, eine Wette mit dir einzugehen, und verliere sie absichtlich.
2|Bring zwei Leute dazu, gleichzeitig dasselbe Wort zu sagen.
2|Organisiere ein Schere-Stein-Papier-Turnier mit mindestens vier Leuten.
2|Überzeuge {p}, dass du ein Instrument spielst, das du nicht spielst.
2|Bring jemanden dazu, dir ein Rezept zu diktieren.
2|Bring {p} dazu, ein Gedicht oder einen Reim aufzusagen.
2|Lass dich von {p} fotografieren und reklamiere das Bild mindestens zweimal.
2|Bring eine Person dazu, auf einem Bein zu stehen.
2|Bring die Runde dazu, einen gemeinsamen Teamnamen zu beschließen.
2|Bring {p} dazu, dir etwas beizubringen, das du heute noch vorführst.`,
  frech: `2|Überzeuge {p}, dass ihr euch schon als Kinder einmal begegnet seid.
2|Bring {p} dazu, eine Tanzbewegung vorzumachen.
2|Bring {p} dazu, dir das letzte Foto in der Galerie zu zeigen.
2|Sprich fünf Minuten lang mit leichtem Akzent. Wer es anspricht, erwischt dich.
2|Bring {p} dazu, einen Promi nachzumachen.
2|Verstecke einen Gegenstand von {p} und hilf beim Suchen.
2|Zettle eine Diskussion darüber an, ob Ananas auf Pizza gehört. Sie muss drei Minuten halten.
2|Bring {p} dazu, eine peinliche Geschichte aus der Schulzeit zu erzählen.
2|Sag zu {p} dreimal „Du weißt genau, was du getan hast“ und lös es nicht auf.
2|Bring jemanden dazu, etwas zu googeln, das du dir gerade ausgedacht hast.
2|Halte mit {p} zehn Sekunden Blickkontakt, ohne zu lachen.
2|Bring {p} dazu, einen Toast auf dich auszusprechen.
2|Bring drei verschiedene Leute dazu, dich zu umarmen.
2|Lass {p} beim Armdrücken gewinnen und fordere sofort eine Revanche.
2|Überrede zwei Leute zu einem Wettbewerb, den es nicht gibt, zum Beispiel Langsamtrinken.
2|Bring {p} dazu, ein Lied anzumachen, das alle peinlich finden.
3|Starte eine Polonaise mit mindestens drei Leuten.
3|Bring {p} dazu, jemanden anzurufen, der nicht hier ist.
3|Bring die ganze Runde dazu, zehn Sekunden still zu sein.
3|Bring {p} dazu, einen Karaoke-Refrain laut zu singen.
3|Halte eine kurze Rede und bekomme echten Applaus.
3|Überzeuge die Runde von einem erfundenen Feiertag, auf den alle anstoßen.
3|Bring {p} dazu, dir etwas zu versprechen, vor Zeugen.
3|Tausche mit {p} ein Kleidungsstück.
2|Rede drei Minuten lang wie eine Nachrichtensprecherin oder ein Nachrichtensprecher.
2|Bring {p} dazu, die eigene Lache nachzumachen.
2|Bring {p} dazu, sich bei dir für etwas zu entschuldigen, das nie passiert ist.
2|Sag fünf Minuten lang zu allem, was {p} sagt, „interessant, sehr interessant“.
2|Bring {p} dazu, die ersten drei Emojis der eigenen Tastatur vorzulesen.
2|Überzeuge zwei Leute, dass es morgen schneit, regnet oder brütend heiß wird.
2|Bring {p} dazu, einen Werbespruch laut aufzusagen.
2|Flüstere {p} etwas völlig Belangloses zu und tu so, als wäre es ein Riesengeheimnis.
2|Bring jemanden dazu, seinen Lebenslauf in drei Sätzen zu erzählen.
2|Behaupte, du hättest ein Déjà-vu, und zieh es fünf Minuten durch.
2|Bring {p} dazu, einen Zungenbrecher zu versuchen.
2|Bring {p} dazu, über die eigene Frisur aus der Schulzeit zu sprechen.
2|Bring jemanden dazu, sein Akkuproblem ausführlich zu erklären.
2|Bring {p} dazu, einen Handstand, eine Rolle oder einen Spagat zu versuchen oder ernsthaft abzulehnen.
2|Kommentiere zwei Minuten lang alles, was {p} tut, wie bei einem Fußballspiel.
2|Bring {p} dazu, dir die älteste Nachricht mit einer Person aus dieser Runde zu zeigen.
2|Lass {p} deine Stimme oder deine Art zu reden nachmachen.
2|Sorge dafür, dass {p} mindestens zweimal „Hä?“ sagt.
3|Bring drei Leute dazu, denselben Tanzschritt gleichzeitig zu machen.
3|Bring die Runde dazu, für {p} ein Ständchen zu singen.
3|Überzeuge {p}, dir die Schuhe zuzubinden.
3|Bring {p} dazu, einen Moderationstext für diesen Abend zu improvisieren.
3|Bring alle dazu, ihre Handys fünf Minuten auf einen Haufen zu legen.
3|Lass zwei Leute gegeneinander eine Laudatio auf dich halten.
3|Bring {p} dazu, eine Sprachnachricht mit Gesang zu verschicken.
3|Erfinde eine Begrüßung mit {p} und bring zwei weitere Leute dazu, sie zu benutzen.
3|Bring {p} dazu, etwas völlig Alltägliches wie im Teleshopping zu verkaufen.
3|Führe mit {p} ein Gespräch von einer Minute, das nur aus Fragen besteht.
3|Bring die ganze Runde dazu, an einem Getränk oder Snack zu riechen und zu urteilen.`,
  ab18: `2|Bring {p} dazu, vom schlimmsten Date zu erzählen.
2|Bring {p} dazu, das eigene Dating-Profil zu zeigen oder zu beschreiben.
2|Mach {p} drei Komplimente, die jedes Mal etwas flirtiger werden.
2|Bring {p} dazu, vom ersten Kuss zu erzählen.
2|Bring die Runde dazu, über den peinlichsten Morgen danach zu reden.
2|Bring jemanden dazu, den eigenen Beziehungsstatus ungefragt zu erklären.
2|Bring {p} dazu, den schlechtesten Anmachspruch aller Zeiten vorzutragen.
2|Lass {p} raten, welche Farbe deine Unterwäsche hat.
3|Bring {p} dazu, den eigenen Promi-Crush mit Begründung zu gestehen.
3|Starte eine Runde „Ich hab noch nie“, ohne den Namen des Spiels zu sagen.
3|Bring zwei Leute dazu, einen kitschigen Heiratsantrag nachzuspielen.
3|Bring {p} dazu, die eigene größte Red Flag zuzugeben.
3|Bring {p} dazu, dir eine Flirtnachricht laut vorzulesen, neu oder uralt.
3|Verteile Punkte für den besten Hüftschwung und finde mindestens drei Teilnehmer.
2|Bring {p} dazu, das eigene Beuteschema in drei Wörtern zu beschreiben.
2|Bring {p} dazu, von der schlimmsten Abfuhr zu erzählen.
2|Bring jemanden dazu, die seltsamste Nachricht aus einer Dating-App nachzuerzählen.
2|Bring {p} dazu, jemandem aus einer Serie den Titel „heiß“ zu geben.
2|Lass {p} deinen Flirtfaktor von eins bis zehn bewerten.
2|Bring {p} dazu, zu verraten, wie lange die längste Durststrecke war.
2|Bring die Runde dazu, über Kosenamen zu lästern.
2|Bring {p} dazu, ein Kompliment über dein Aussehen zu machen, ohne danach zu fragen.
2|Bring {p} dazu, den ungewöhnlichsten Ort für einen Kuss zu nennen.
2|Bring {p} dazu, zuzugeben, wessen Profil zuletzt gestalkt wurde.
2|Bring jemanden dazu, eine Trennungsgeschichte mit Happy End zu erzählen.
3|Bring {p} dazu, einen Schlafzimmerblick vorzuführen.
3|Bring zwei Leute dazu, einen Flirt in einer Bar nachzuspielen.
3|Bring {p} dazu, die perfekte Anmache für dich zu erfinden.
3|Bring die Runde dazu, über die drei wichtigsten Regeln beim Fremdflirten abzustimmen.
3|Bring {p} dazu, eine Sache von der eigenen Wunschliste zu verraten.
3|Bring {p} dazu, einen Liebesbrief an den Kühlschrank zu improvisieren.
3|Bring jemanden dazu, eine Weinflasche erotisch zu beschreiben.`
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
3|{a} und {b} schätzen, wie viele Dates die andere Person dieses Jahr hatte. Wer näher dran ist, gewinnt.`.split('\n'),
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
2|Zeche geprellt: Wer zuletzt am Handy war, {t2}.`.split('\n')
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
Mach das Licht im Raum einmal aus und wieder an.`.split('\n');

/* Mordnacht: jeder Fall bekommt eine kleine Geschichte */
const FALL = {
  wer: ['Graf Rabenhorst', 'Fürstin Dunkelfels', 'Der alte Schlossherr', 'Kommerzienrat Wolfsgrund', 'Tante Eulalia von Nebelstein', 'Ritter Kunibert der Letzte', 'Der Hofastronom'],
  wann: ['um Mitternacht', 'kurz nach dem Festmahl', 'beim letzten Glockenschlag', 'im Morgengrauen', 'mitten im Gewitter', 'während des Maskenballs'],
  fund: ['Die Kerze brannte noch.', 'Niemand will etwas gehört haben.', 'Das Fenster stand weit offen.', 'Der Hund hat nicht gebellt.', 'Ein Weinglas war noch halb voll.', 'Alle Uhren standen still.'],
  motiv: {
    morwen: ['Gräfin Morwen wollte das Familiensilber nicht länger teilen.', 'Das Opfer hatte Gräfin Morwens Alter laut ausgesprochen.', 'Gräfin Morwen stand seit drei Testamenten auf Platz zwei.'],
    eisenfels: ['Baron Eisenfels hatte beim Kartenspiel das ganze Schloss verloren.', 'Das Opfer kannte die wahren Schulden von Baron Eisenfels.', 'Baron Eisenfels wollte den Ehrenplatz am Kamin.'],
    nachtweih: ['Doktor Nachtweih brauchte dringend einen Patienten, der nicht widerspricht.', 'Das Opfer wollte die Rechnung von Doktor Nachtweih nicht bezahlen.', 'Doktor Nachtweih hatte die Diagnose schon vorher aufgeschrieben.'],
    grimm: ['Butler Grimm musste die Suppe zum dritten Mal aufwärmen.', 'Butler Grimm hatte seit zwölf Jahren keinen freien Tag.', 'Es war tatsächlich der Butler. Niemand wollte es glauben.'],
    zora: ['Mönch Zoran hatte sein Schweigegelübde satt, das Opfer nicht.', 'Das Opfer wusste, was wirklich im Messwein war.', 'Mönch Zoran wollte endlich die große Glocke läuten.'],
    wolfram: ['Das Opfer hatte bei der dritten Strophe von Barde Wolfram gegähnt.', 'Barde Wolfram brauchte Stoff für eine neue Ballade.', 'Das Opfer wollte Barde Wolfram durch einen Dudelsack ersetzen.']
  }
};

/* Letzte Runde: versteckte Stufe. Ablehnen kostet hier nie etwas. */
const SCHARF = {
  los: `{a}, zeig mit den Händen, wie groß dein Schwanz ist, oder der größte, den du je hattest. Die Runde darf nachfragen.
{a}, zeig mit den Händen deine Wunschgröße. Zu ehrgeizig? Dann {i1}.
{a}, Blowjob, Lecken oder Sex: Auf was könntest du nie verzichten, und warum?
{a}, was ist deine Lieblingsstellung, und was macht sie so gut?
{a}, wann hast du es dir zuletzt selbst gemacht, und woran hast du gedacht?
{a}, wie oft in der Woche machst du es dir selbst? Ehrlich oder {i2}.
{a}, wo kommst du am liebsten hin, oder wo soll man bei dir kommen?
{a}, schlucken, spucken oder gar nicht erst so weit? Deine Meinung, egal von welcher Seite.
{a}, führ mit einer Flasche oder Banane vor, wie ein guter Blowjob anfängt. Die Runde vergibt Noten.
{a}, erklär mit zwei Fingern in der Luft, wie man jemanden richtig fingert.
{a}, was war der schlechteste Sex deines Lebens? Fang mit dem ersten Warnsignal an.
{a}, rasiert, getrimmt oder Natur: Was magst du, und was trägst du gerade?
{a}, welcher Porno-Suchbegriff beschreibt dich am besten?
{a}, was ist das Versauteste, das du je im Bett gesagt hast? Bitte im Originalton.
{a}, Analsex: schon gemacht, neugierig oder niemals?
{a}, mit wie vielen Leuten hast du geschlafen? Zahl nennen oder {i3}.
{a}, wie lange hältst du durch, wenn du dir richtig Mühe gibst?
{a}, wie schnell warst du beim schnellsten Mal fertig?
{a}, was muss jemand mit der Zunge können?
{a}, wo willst du geleckt werden, wenn du es dir aussuchen darfst?
{a}, stell mit einem Kissen deine Lieblingsstellung nach. Fünf Sekunden reichen.
{a}, wurdest du schon mal beim Selbermachen erwischt? Wer stand in der Tür?
{a}, hart, schnell, langsam oder tief? Bring die richtige Reihenfolge.
{a}, welches Sexspielzeug besitzt du oder hättest du gern?
{a}, was machst du, damit dein Gegenüber kommt? Die Runde macht sich Notizen.
{a}, hast du dich schon mal beim Sex gefilmt? Und wo ist das Video jetzt?
{a}, wen aus der Runde hältst du für am besten im Bett, und woran machst du das fest?
{a}, was turnt dich an, obwohl es dir peinlich ist?
{a}, beschreib deinen letzten Orgasmus wie eine Wettervorhersage.
{a}, gib deinem besten Stück oder deiner Oberweite einen Namen. Er gilt bis zum Schluss.
{a}, was war dein bestes Mal, und was hat es so gut gemacht?
{a}, beschreib deine geheimste Fantasie in genau fünf Wörtern.
{a}, was macht dich sofort schwach? Sei konkret.
{a}, welcher war der riskanteste Ort, an dem du Sex hattest?
{a}, such dir jemanden aus, der Lust hat, und küss diese Person zehn Sekunden lang.
{a}, flüstere jemandem deiner Wahl etwas ins Ohr, das nur ins Schlafzimmer gehört.
{a}, zieh ein Kleidungsstück aus. Welches, entscheidest du.
{a}, küss jemanden, der einverstanden ist, langsam auf den Hals.
{a}, tanz dreißig Sekunden für eine Person deiner Wahl. Sie darf sitzen bleiben.
{a}, was würdest du mit {b} machen, wenn morgen niemand mehr davon wüsste?
{a}, wen aus der Runde hast du dir schon mal in einer heißen Situation vorgestellt?
{a}, wie laut bist du wirklich? Skala von eins bis Nachbarn klingeln.
{a}, was möchtest du im Bett unbedingt noch ausprobieren?
{a}, was hat dir jemand mal ins Ohr geflüstert, das du nie vergessen hast?
{a}, führst du lieber, oder lässt du dich führen? Und warum?
{a}, massier einer Person, die möchte, eine Minute lang den Nacken.
{a}, beschreib deinen perfekten Abend zu zweit. Fang da an, wo die Tür zugeht.
{a}, was ist dein Trick, von dem alle bisher begeistert waren?
{a}, wie lange war deine längste Nacht, und was ist passiert?
{a}, lass dir von {b} die Augen verbinden und errate, wer dir die Hand streichelt.
{a}, setz dich bis zu deinem nächsten Zug auf den Schoß einer Person, die das möchte.
{a}, was ist das Heißeste, das dir je jemand geschrieben hat? Aus dem Kopf, ohne Namen.
{a}, welche Rolle würdest du in einem Rollenspiel übernehmen? Gib eine Kostprobe.
{a}, stöhn so überzeugend, wie du kannst. Die Runde vergibt Noten.
{a}, was hast du im Nachttisch, das Gäste nicht finden sollen?
{a}, zeichne jemandem deiner Wahl mit dem Finger ein Wort auf den Rücken. Errät es die Person, darf sie dir auch eins schreiben.
{a}, hattest du schon mal etwas mit zwei Personen gleichzeitig? Und falls nein: Hättest du gern?
{a}, was war dein peinlichster Moment kurz vor dem Höhepunkt?
{a}, welches Kompliment über deinen Körper würdest du gern öfter hören? {b} darf anfangen.
{a}, beiß jemandem, der Lust hat, ganz sanft ins Ohrläppchen.
{a}, mit wem hier würdest du am ehesten eine Nacht im Hotel verbringen?
{a}, was ist dein größter Abturner mitten im Geschehen?
{a}, gib {b} drei Regeln für eine gemeinsame Nacht. Rein theoretisch.
{a}, wann hattest du zuletzt richtig guten Sex? Datum reicht.
{a}, beschreib {b} so, dass die ganze Runde plötzlich ein Date will.
{a}, welche Stelle an deinem Körper sollte man kennen, aber kaum jemand kennt sie?`.split('\n'),
  duell: `{a} und {b} führen an einer Flasche ihre beste Mundtechnik vor. Die Runde entscheidet.
{a} und {b} täuschen gleichzeitig einen Orgasmus vor. Der überzeugendere gewinnt.
{a} und {b} ziehen blind ein Kondom über eine Banane oder Flasche. Schneller gewinnt. Keins da? Dann nur pantomimisch.
{a} und {b} nennen abwechselnd Wörter für Schwanz. Wer hängt, verliert.
{a} und {b} nennen abwechselnd Wörter für Muschi. Wer hängt, verliert.
{a} und {b} stellen angezogen eine Stellung nach, wenn beide mögen. Die Runde rät, welche es ist.
{a} und {b} machen je zehn Sekunden Dirty Talk mit einem Stuhl. Die Runde entscheidet.
{a} und {b} nennen gleichzeitig die Zahl ihrer Bettgeschichten. Die höhere gewinnt.
{a} und {b} schauen sich aus zehn Zentimetern Abstand in die Augen. Wer zuerst zurückweicht oder küsst, verliert.
{a} und {b} liefern sich einen Lapdance-Wettbewerb mit einem Stuhl. Die Runde entscheidet.
{a} und {b} flüstern sich abwechselnd etwas Verdorbenes ins Ohr. Wer lacht oder rot wird, verliert.
{a} und {b} ziehen abwechselnd ein Teil aus. Wer zuerst aufhört, verliert. Aufhören ist jederzeit okay.
{a} und {b} essen eine Salzstange von beiden Enden. Wer zuerst loslässt, verliert.
{a} und {b} tragen je eine heiße Sprachnachricht vor, live und ohne Handy. Die Runde entscheidet.
{a} und {b} führen je den besten Schlafzimmerblick vor. Die Runde entscheidet.
{a} und {b} nennen abwechselnd Stellungen, echt oder erfunden. Wer hängt, verliert.
{a} und {b} nennen abwechselnd Orte für ein Abenteuer. Wer hängt, verliert.
{a} und {b} öffnen einen Knopf oder eine Schleife mit nur einer Hand. Schneller gewinnt.
{a} und {b} machen je ein Geräusch aus der letzten heißen Nacht nach. Die Runde entscheidet.
{a} und {b} beschreiben je in drei Sätzen, wie sie jemanden verführen. Die Runde entscheidet.
{a} und {b} schätzen, wie viele Leute die andere Person geküsst hat. Wer näher dran ist, gewinnt.
{a} und {b} tanzen eng, bis jemand zuerst Abstand nimmt. Diese Person verliert.
{a} und {b} essen eine Frucht oder einen Snack so verführerisch wie möglich. Die Runde entscheidet.
{a} und {b} verkaufen sich als perfekte Affäre. Die Runde entscheidet.`.split('\n'),
  alle: `Alle, die heute schon Sex hatten oder es sich selbst gemacht haben, {V3}.
Alle, die diese Woche einen Porno geschaut haben, {T1}.
Alle, die schon mal Analsex hatten, {T2}.
Alle, die schon mal beim Blowjob oder Lecken lachen mussten, {T2}.
Alle, die ihren Schwanz schon mal gemessen haben, {T2}. Und alle, die schon mal einen gemessen haben, auch.
Alle, die gerade keine Unterwäsche tragen, {V3}.
Alle, die schon mal ein Nacktbild an die falsche Person geschickt haben, {T3}.
Alle, die schon mal Sex hatten, während nebenan jemand wach war, {T2}.
Alle, die schon mal ohne Vorspiel losgelegt und es bereut haben, {T1}.
Alle, die im Intimbereich gerade rasiert sind, {T1}.
Alle, die schon mal einen Porno gedreht haben, und sei es nur fürs eigene Handy, {T3}.
Alle, die beim Sex schon mal vom Bett gefallen sind, {T2}.
Alle, die schon mal Sex im Freien hatten, {T2}.
Alle, die schon mal einen Orgasmus vorgetäuscht haben, {T2}.
Alle, die schon mal beim Sex erwischt wurden, {T2}.
Alle, die schon mal ein heißes Bild verschickt haben, {T1}.
Alle, die ein Spielzeug im Nachttisch haben, {V2}.
Alle, die schon mal einen Dreier hatten oder wollten, {T2}. Welches von beidem, bleibt offen.
Alle, die schon mal etwas mit dem Ex hatten, als es längst vorbei war, {T2}.
Alle, die schon mal beim Akt den falschen Namen gesagt haben, {T3}.
Alle, die schon mal Sex im Auto hatten, {T1}.
Alle, die schon mal jemanden gefesselt haben oder gefesselt wurden, {V2}.
Alle, die schon mal mit jemandem im Bett waren, den die halbe Runde kennt, {T2}.
Alle, die länger als ein halbes Jahr keinen Sex hatten, {V3}. Ihr habt es euch verdient.
Alle, die schon mal mittendrin eingeschlafen sind, {T3}.
Alle, die schon mal ein Rollenspiel probiert haben, {T1}.
Alle, die schon mal am selben Tag zwei Leute geküsst haben, {T2}.
Alle, die gerade an eine bestimmte Person denken, {T1}.
Alle, die in diesem Spiel schon rot geworden sind, {T1}.
Alle, die schon mal jemanden aus dieser Runde geküsst haben, {T2}.
Alle, die schon mal jemanden aus dieser Runde küssen wollten, {T1}.
Alle, die mit Licht an mögen, {T1}. Alle anderen auch, wegen der Heimlichtuerei.
Alle, die schon mal am Arbeitsplatz etwas hatten, {T3}.
Alle, die nach dem ersten Date schon mal zusammen aufgewacht sind, {T1}.
Alle, die gerade unpassende Unterwäsche tragen, {T1}. Beweise sind freiwillig.
Alle, die eine Liste führen, und sei es im Kopf, {T2}.`.split('\n'),
  regel: `{a} sagt statt „Glas“ nur noch „Schwanz“. Sonst {pt1} {a}.
Wer trinkt, stöhnt danach. Wer es vergisst, {t1}.
{a} kommentiert jede Karte mit „So mag ich das“. Sonst {pt1} {a}.
Vor jedem Satz sagt {a} „Schatz“. Sonst {pt1} {a}.
{a} und {b} dürfen nur noch flüstern, wenn sie miteinander sprechen. Sonst {B1}.
Das Wort „Sex“ ist verboten. Wer es sagt, {t1}. Findet andere Wörter.
{a} beendet jeden Satz mit „im Bett“. Sonst {pt1} {a}.
Wer rot wird, {t1}. Die Runde entscheidet.
{a} muss jede Frage mit einer zweideutigen Antwort kontern. Sonst {pt1} {a}.
Wer ein Kompliment bekommt, muss ein heißeres zurückgeben. Sonst {t1}.
{a} und {b} halten Körperkontakt, egal wie klein. Sonst {B1}. Aufhören ist jederzeit okay.
Wer wegschaut, wenn jemand Blickkontakt hält, {t1}.
{a} spricht mit Schlafzimmerstimme. Sonst {pt1} {a}.`.split('\n'),
  wahl: `Wer hat den Größten? Reine Vermutung.
Wer gibt den besten Blowjob?
Wer leckt am besten?
Wer kommt am schnellsten?
Wer macht es sich am häufigsten selbst?
Wer hat die längste Liste?
Wer steht auf richtig hart?
Wer schaut die seltsamsten Pornos?
Wer würde sich beim Sex filmen lassen?
Wer hatte die meisten One-Night-Stands?
Wer ist im Bett am lautesten?
Wer hat die schmutzigste Fantasie?
Wer tut unschuldig und ist es überhaupt nicht?
Wer würde sofort bei einem Dreier mitmachen?
Wer hat das spannendste Spielzeug zu Hause?
Wer führt im Bett Regie?
Wer hatte in diesem Jahr am meisten Spaß?
Wer schickt die heißesten Nachrichten?
Wer hatte schon Sex an einem Ort mit Hausverbot?
Wer küsst am besten? Wer es herausfinden will, fragt höflich.
Wer steht heimlich auf Fesseln?
Wer wäre die beste Affäre?
Wer wäre die gefährlichste Affäre?
Wer würde für Geld strippen?
Wer würde sogar ohne Geld strippen?
Wer hat die beste Ausdauer?
Wer redet mittendrin noch über die Arbeit?
Wer hat hier schon mal an jemanden aus der Runde gedacht?
Wer geht heute nicht allein nach Hause?`.split('\n'),
  reihum: `Wörter für Selbstbefriedigung
Sachen, die man beim Sex stöhnen kann
Dinge, die ungefähr so groß sind wie ein Schwanz
Porno-Titel, frei erfunden
Sexspielzeuge
Dinge, die man beim Blowjob nicht sagen sollte
Orte für ein spontanes Abenteuer
Wörter für Sex, ohne das Wort zu benutzen
Dinge, die sexy klingen, es aber nicht sind
Stellungen, die es geben sollte
Dinge, die man ins Schlafzimmer mitnehmen kann
Sätze, die sofort alles ruinieren
Sätze, die sofort funktionieren
Körperstellen, die unterschätzt werden
Rollen für ein Rollenspiel
Geräusche der Nachbarn und ihre harmlose Erklärung
Lieder für die perfekte Schlafzimmer-Playlist, nur der Titel
Gründe, morgens noch liegen zu bleiben
Titel für einen Erotikfilm in eurer Stadt
Ausreden, wenn plötzlich jemand reinkommt`.split('\n'),
  oder: `Schlucken|Spucken
Groß und ahnungslos|Klein und genial
Blowjob|Lecken
Von hinten|Von vorn
Nur noch Oralsex|Nie wieder Oralsex
Zu früh kommen|Gar nicht kommen
Rasiert|Natur
Dreier mit zwei Männern|Dreier mit zwei Frauen
Quickie auf dem Klo|Drei Stunden im Bett
Porno schauen|Porno drehen
Oben|Unten
Langsam|Wild
Führen|Geführt werden
Augen verbinden|Hände festhalten
Dusche|Küche
Morgens|Mitten in der Nacht
Nie wieder küssen|Nie wieder Vorspiel
Leise sein müssen|Laut sein dürfen
Zuschauen|Angeschaut werden
Heiße Nachrichten|Heißer Anruf
Erwischt werden|Jemanden erwischen
Im Zelt|Im Auto
Eine unvergessliche Nacht|Ein Jahr guter Durchschnitt
Dessous|Gar nichts
Kratzer auf dem Rücken|Knutschfleck am Hals
Dein Ex liest deine Fantasien|Deine Mutter liest deine Chats
Massage|Striptease`.split('\n'),
  fluch: `Handmaß: Alle zeigen auf drei mit den Händen ihre Lieblingsgröße. Wer am weitesten vom Rest weg ist, {t2}.
Chor der Lust: Alle stöhnen gleichzeitig, von leise bis laut. {a} dirigiert und bestimmt, wer {n2} bekommt.
Beichtzettel: Alle nennen reihum ihre Zahl an Bettgeschichten. Wer schweigt, {t1}, und niemand fragt nach.
Die Kerze flackert: {a} sucht sich jemanden, der Lust hat. Beide verschwinden zwei Minuten vor die Tür. Was passiert, bleibt dort.
Schankraum-Tausch: Alle setzen sich neben die Person, die sie am attraktivsten finden. Kein Kommentar erlaubt.
Der Wirt dimmt das Licht. Bis zur nächsten Karte sprechen alle nur im Flüsterton.
Der Rabe hat etwas gehört: {a} erzählt ein heißes Gerücht über sich selbst. Die Runde rät, ob es stimmt.
Flaschendrehen: {a} dreht. Wollen beide, wird geküsst. Will eine Person nicht, gibt es ein High Five.
Beichtstunde: Alle halten sich die Augen zu. Wer schon mal so richtig an jemanden aus der Runde gedacht hat, hebt die Hand. {a} schaut als Einzige oder Einziger und schweigt.
Abkühlung: Alle trinken ein Glas Wasser. Ihr habt es nötig.
Kleidertausch: {a} und {b} tauschen ein Kleidungsstück, wenn beide mögen.`.split('\n')
};
for (const k in SCHARF) RUNDE[k].push(...SCHARF[k].map(x => '4|' + x));
