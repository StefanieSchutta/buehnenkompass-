/* Bühnenkompass – Spielplan-Daten
   Wird wöchentlich neu erzeugt. Nur diese Datei ändern, nicht index.html.
   Felder je Vorstellung:
     h    = Haus-ID (muss in CONFIG.houses in index.html existieren)
     t    = Titel (Originaltitel, nicht übersetzen)
     next = nächster Termin, ISO ohne Zeitzone (Berliner Ortszeit), z. B. "2026-11-13T19:30"
     more = Anzahl weiterer Termine laut berlin.de
     typ  = schauspiel | oper | tanz | musical | show | kabarett | performance | gespraech | figuren
     d    = Kurzbeschreibung Deutsch, eigene Worte, max. ca. 15 Wörter ("" wenn keine)
     e    = dieselbe Kurzbeschreibung auf Englisch ("" wenn keine)
     url  = Termin-/Ticketseite bei berlin.de (vor dem Eintragen geprüft: Seite erreichbar und auf der aktuellen Kalenderseite des Hauses gelistet)
   quellen = Kalenderseiten bei berlin.de, aus denen gelesen wird (für die Aktualisierung)
   ohneDaten = Häuser, für die berlin.de aktuell keine Termine liefert */
window.SPIELPLAN = {
  stand: '2026-12-14',
  quelle: 'Ticketkalender berlin.de',
  quellen: {
    schaubuehne:  ['https://www.berlin.de/tickets/suche/orte/schaubuehne-am-lehniner-platz-a35606e8-b512-4462-9886-b5bf82117f77/'],
    volksbuehne:  ['https://www.berlin.de/tickets/suche/orte/volksbuehne-am-rosa-luxemburg-platz-grosses-haus-72611194-da66-491e-87fd-6cc05b65f397/'],
    dt:           ['https://www.berlin.de/en/tickets/search/venues/deutsches-theater-berlin-saal-b81dd0eb-2c48-4ac1-bc31-edd048369fb7/',
                   'https://www.berlin.de/en/tickets/search/venues/deutsches-theater-berlin-206503f2-f1bd-4ddd-bdb0-decd85e8696a/',
                   'https://www.berlin.de/en/tickets/search/venues/deutsches-theater-berlin-kammerspiele-a7238c71-1fea-4133-945f-0b12c2cf0ee1/'],
    gorki:        ['https://berlin.de/en/tickets/search/venues/maxim-gorki-theater-c0ca8967-f317-42fd-bb9f-f0d85c5fca1f'],
    be:           ['https://www.berlin.de/en/tickets/search/venues/berliner-ensemble-45400b0f-4798-429e-8d35-00a20b06530e/',
                   'https://www.berlin.de/en/tickets/search/venues/berliner-ensemble-grosses-haus-dea99d2a-5e11-4d03-ba72-2e17329ba1a1/'],
    hau:          ['https://www.berlin.de/tickets/suche/orte/hau-hebbel-am-ufer-hau1-75d04e26-3484-4ab6-b999-2a28b50760a9/',
                   'https://www.berlin.de/tickets/suche/orte/hebbel-am-ufer-hau2-831e3dcd-68e5-439f-b5dc-bfc199b534dc/'],
    sophiensaele: ['https://www.berlin.de/tickets/suche/orte/sophiensaele-9c545e13-a649-437e-a829-e57778d2ba9a/',
                   'https://www.berlin.de/en/tickets/search/venues/sophiensaele-hochzeitssaal-106458ab-0420-463b-9e07-2deb11f34ba4/',
                   'https://www.berlin.de/en/tickets/search/venues/sophiensaele-festsaal-6cb173f1-e482-4941-9ac6-d888f561ec31/'],
    naunyn:       ['https://www.berlin.de/tickets/suche/orte/ballhaus-naunynstrasse-708c55c0-6cbd-4ea3-b405-f24fb08d9cb1/'],
    komische:     ['https://www.berlin.de/tickets/suche/orte/komische-oper-berlin-schillertheater-grosser-saal-1a1d8774-457f-406e-a760-bd9427fb75c6/'],
    staatsoper:   ['https://www.berlin.de/en/tickets/search/venues/staatsoper-unter-den-linden-e7539a02-0c3a-495a-a1c2-67d21a9df9e3/'],
    dob:          ['https://www.berlin.de/tickets/suche/orte/deutsche-oper-berlin-e616b664-7c54-40c0-b12b-d57288f75607/',
                   'https://berlin.de/en/tickets/search/venues/deutsche-oper-berlin-e616b664-7c54-40c0-b12b-d57288f75607'],
    palast:       ['https://www.berlin.de/tickets/suche/orte/friedrichstadt-palast-f53a0499-08d9-4b2f-a3fd-062f00b62218/'],
    chamaeleon:   ['https://www.berlin.de/tickets/suche/orte/chamaeleon-berlin-in-den-hackeschen-hoefen-80e59bf9-9b69-472b-a593-e7e0799c4e88/'],
    wintergarten: ['https://www.berlin.de/tickets/suche/orte/wintergarten-variet-13c450b0-37f1-4ea5-9e90-a92fdbc38049/'],
    bjv:          ['https://www.berlin.de/en/tickets/search/venues/bar-jeder-vernunft-1fd39939-34a5-40c1-847d-39506eac57b8/'],
    wuehlmaeuse:  ['https://www.berlin.de/en/tickets/search/venues/die-wuehlmaeuse-d0c1cecd-0f40-4a95-87c4-b8408df8d8fc/'],
    renaissance:  ['https://www.berlin.de/en/tickets/search/venues/renaissance-theater-berlin-13878b58-ff81-41ab-8cb1-ebf152cbf2e2/'],
    etb:          ['https://www.berlin.de/en/tickets/search/venues/english-theatre-berlin-b6589713-ca1d-42d5-9034-5a2caf553b32/'],
    bka:          ['https://www.berlin.de/en/tickets/search/venues/bka-theater-08fedf05-a0b6-4fc8-815c-deecda48981e/',
                   'https://www.berlin.de/tickets/suche/orte/bka-theater-08fedf05-a0b6-4fc8-815c-deecda48981e/'],
    nko:          ['https://www.berlin.de/en/tickets/search/venues/neukoellner-oper-1fa5e421-9ca3-4b86-8784-a9a422c898d0/'],
    schaubude:    ['https://www.berlin.de/en/tickets/search/venues/schaubude-berlin-fcce6f8c-a526-4b09-87d1-3497be66e54f/'],
    tdw:          ['https://www.berlin.de/en/tickets/search/venues/theater-des-westens-e83a20b7-1417-4598-b3f6-d3563b308ea2/']
  },
  ohneDaten: ['gorki', 'radialsystem', 'dob', 'palast', 'wintergarten', 'schaubude'],
  events: [
    {h:'schaubuehne', t:'Im Herzen der Gewalt', next:'2026-12-18T20:00', more:2, typ:'schauspiel', d:'Nach Édouard Louis: eine gewaltsame Nacht in Paris und ihre Folgen.', e:'After Édouard Louis: a violent night in Paris and its aftermath.', url:'https://www.berlin.de/tickets/theater/im-herzen-der-gewalt-14d2b3ed-4997-4ae5-a2c2-8f001f4a345c/'},
    {h:'schaubuehne', t:'Richard III.', next:'2026-12-30T17:00', more:1, typ:'schauspiel', d:'Shakespeare in Thomas Ostermeiers Regie, mit Lars Eidinger.', e:'Shakespeare directed by Thomas Ostermeier, with Lars Eidinger.', url:'https://www.berlin.de/tickets/theater/richard-iii-4ba43c6b-1083-4cda-bc3f-55e0a0d42b8b/'},
    {h:'schaubuehne', t:'Ex', next:'2027-01-06T20:30', more:1, typ:'schauspiel', d:'Mayenburg: Nachts steht die Ex-Partnerin eines Architekten vor der Tür.', e:'Mayenburg: an architect’s former partner turns up at night.', url:'https://www.berlin.de/tickets/theater/ex-3697e313-b5e8-4599-8304-b17f1e89ef26/'},
    {h:'schaubuehne', t:'Stereophonic', next:'2027-01-15T19:30', more:2, typ:'schauspiel', d:'Eine Band arbeitet in einem kalifornischen Studio der 1970er an ihrem Album.', e:'A band works on its album in a 1970s California studio.', url:'https://www.berlin.de/tickets/theater/stereophonic-3a648f29-ea45-4d06-b51f-fa972e429d97/'},
    {h:'schaubuehne', t:'spinne', next:'2027-01-30T19:00', more:3, typ:'schauspiel', d:'Stück von Maja Zade.', e:'Play by Maja Zade.', url:'https://www.berlin.de/tickets/theater/spinne-25b1975e-331c-4859-8e1f-90d8b335c38a/'},

    {h:'volksbuehne', t:'Mononoke', next:'2026-12-15T19:30', more:3, typ:'performance', d:'Eine Frau will sich von einem Familienfluch befreien, mit Puppenspiel.', e:'A woman tries to break free from a family curse, with puppetry.', url:'https://www.berlin.de/tickets/vermischtes/mononoke-d5c7e0d5-a62d-46a7-9926-91ded2b7179a/'},
    {h:'volksbuehne', t:'Alles Glück der Welt', next:'2026-12-16T19:30', more:3, typ:'musical', d:'Musikalische Komödie nach Thomas Braschs unvollendetem Drehbuch.', e:'Musical comedy after Thomas Brasch’s unfinished screenplay.', url:'https://www.berlin.de/tickets/vermischtes/alles-glueck-der-welt-3ea20816-4b50-482a-a1b1-aa897c640727/'},
    {h:'volksbuehne', t:'Der Schnittchenkauf', next:'2026-12-25T19:30', more:0, typ:'schauspiel', d:'René Pollesch antwortet auf Brechts Messingkauf: Was soll Theater sein?', e:'René Pollesch answers Brecht’s Messingkauf: what should theatre be?', url:'https://www.berlin.de/tickets/vermischtes/der-schnittchenkauf-3c3a6ed7-cfa7-4c39-b2d9-803551eac030/'},
    {h:'volksbuehne', t:'Ich weiß nicht, was ein Ort ist, ich kenne nur seinen Preis (Manzini-Studien)', next:'2027-01-23T20:00', more:0, typ:'schauspiel', d:'Pollesch-Monolog über Gewohnheiten und kleine Strategien des Durchhaltens.', e:'Pollesch monologue about habits and small ways of coping.', url:'https://www.berlin.de/tickets/vermischtes/ich-weiss-nicht-was-ein-ort-ist-ich-kenne-nur-seinen-preis-manzini-studien-5cdf88fc-fe03-4e5d-805c-4c45aeb2305c/'},

    {h:'dt', t:'Jeder stirbt für sich allein', next:'2026-12-19T18:00', more:2, typ:'schauspiel', d:'Nach Fallada: Ein Berliner Ehepaar leistet Widerstand gegen die Nazis.', e:'After Fallada: a Berlin couple resist the Nazis.', url:'https://www.berlin.de/en/tickets/theatre/jeder-stirbt-fuer-sich-allein-every-man-dies-alone-0a276b66-dc92-4e49-8199-4a87fc1567f1/'},
    {h:'dt', t:'Polaris', next:'2026-12-21T20:00', more:2, typ:'schauspiel', d:'Jan-Christoph Gockel über eine Messerattacke in der Antarktis 2018.', e:'Jan-Christoph Gockel on a 2018 stabbing in Antarctica.', url:'https://www.berlin.de/en/tickets/theatre/polaris-120585e7-d2f8-4c92-8385-4c39c11ae0d5/'},
    {h:'dt', t:'Parzival', next:'2026-12-18T20:00', more:1, typ:'schauspiel', d:'Ein junger Ritter sucht den Gral.', e:'A young knight searches for the Grail.', url:'https://www.berlin.de/en/tickets/theatre/parzival-e442b4a3-5586-422c-9113-9b4c7b3b5e3f/'},
    {h:'dt', t:'Rosa L.', next:'2026-12-17T20:00', more:1, typ:'schauspiel', d:'Stück von Jelena Kovačić über Rosa Luxemburg.', e:'Play by Jelena Kovačić about Rosa Luxemburg.', url:'https://www.berlin.de/en/tickets/theatre/rosa-l-beca8dca-3a68-4831-8548-5da862094b7f/'},
    {h:'dt', t:'Bookpink: New Arrivals', next:'2026-12-22T20:00', more:0, typ:'schauspiel', d:'Miniaturen von Caren Jess mit Vogelfiguren.', e:'Miniature plays by Caren Jess featuring bird characters.', url:'https://www.berlin.de/en/tickets/theatre/bookpink-new-arrivals-54ee8a12-9fa9-42ec-bcfb-b23ae189e9a3/'},
    {h:'dt', t:'Die Holländerinnen', next:'2026-12-27T18:00', more:0, typ:'schauspiel', d:'', e:'', url:'https://www.berlin.de/en/tickets/theatre/die-hollaenderinnen-deutsches-theater-berlin-09a7b0ba-6c31-4beb-a399-5e41578739a0/'},
    {h:'dt', t:'Sophie Rois fährt gegen die Wand im Deutschen Theater', next:'2027-01-01T19:00', more:0, typ:'schauspiel', d:'Nach Marlen Haushofers Roman „Die Wand“.', e:'After Marlen Haushofer’s novel “The Wall”.', url:'https://www.berlin.de/en/tickets/theatre/sophie-rois-faehrt-gegen-die-wand-im-deutschen-theater-348128ca-7629-4892-94f3-b50ab2a47013/'},
    {h:'dt', t:'Darling', next:'2027-01-17T20:00', more:0, typ:'schauspiel', d:'Stück über zwei Führungskräfte rivalisierender Firmen.', e:'Play about two chief executives of rival firms.', url:'https://www.berlin.de/en/tickets/theatre/darling-64de3f91-a9a4-4d57-aaa6-0216f1a37ea9/'},

    {h:'be', t:'Christiane Paul liest: Marzahn Mon Amour', next:'2026-12-14T19:30', more:1, typ:'gespraech', d:'Lesung aus Katja Oskamps Berlin-Roman.', e:'Reading from Katja Oskamp’s Berlin novel.', url:'https://www.berlin.de/en/tickets/literature/christiane-paul-liest-marzahn-mon-amour-5eddad0f-6adf-40f7-9372-bd3cf505a44a/'},
    {h:'be', t:'Der Hauptmann von Köpenick', next:'2026-12-25T19:30', more:1, typ:'schauspiel', d:'Zuckmayers Stück über den falschen Hauptmann, vorgetragen von Max Hopp.', e:'Zuckmayer’s play about the bogus captain, performed by Max Hopp.', url:'https://www.berlin.de/en/tickets/theatre/the-captain-of-koepenick-der-hauptmann-von-koepenick-438d9a32-1d51-4bb0-ba2e-945af7bc0168/'},
    {h:'be', t:'De Profundis', next:'2027-01-09T19:30', more:1, typ:'schauspiel', d:'Jens Harzer in Oliver Reeses Inszenierung von Oscar Wildes Brief.', e:'Jens Harzer in Oliver Reese’s staging of Oscar Wilde’s letter.', url:'https://www.berlin.de/en/tickets/theatre/de-profundis-03d6e55b-94b3-4b27-bd2d-e0be84684156/'},
    {h:'be', t:'Kunst', next:'2027-01-15T19:30', more:0, typ:'schauspiel', d:'Yasmina Rezas Komödie über drei Freunde und ein Gemälde.', e:'Yasmina Reza’s comedy about three friends and a painting.', url:'https://www.berlin.de/en/tickets/theatre/art-kunst-23af5d06-27ae-4f22-9998-ede46ab8255a/'},

    {h:'hau', t:'BODEN', next:'2026-12-17T20:00', more:1, typ:'tanz', d:'Voguing und die Figur der Hexe: Tanz über Enteignung und Zugehörigkeit.', e:'Voguing and the witch figure: dance about dispossession and belonging.', url:'https://www.berlin.de/tickets/tanz/boden-ef395677-7951-4916-9ee3-cd1e516b2134/'},
    {h:'hau', t:'Die große Klassenrevue', next:'2026-12-18T20:00', more:2, typ:'performance', d:'Christiane Rösingers Agitpop-Revue über Klasse, mit Band und Fachleuten.', e:'Christiane Rösinger’s agitprop revue on class, with band and experts.', url:'https://www.berlin.de/tickets/konzerte/die-grosse-klassenrevue-3cc36049-b80a-4253-a431-1dee35ed7f0b/'},
    {h:'hau', t:'Di/STRAUSS technique', next:'2026-12-22T17:00', more:1, typ:'performance', d:'Ivo Dimchevs queere, partizipative Version von Strauss-Walzern.', e:'Ivo Dimchev’s queer, participatory take on Strauss waltzes.', url:'https://www.berlin.de/tickets/vermischtes/di-strauss-technique-f991970b-a238-4c05-b9eb-c1c721b3627e/'},
    {h:'hau', t:'The Pitch', next:'2027-01-09T19:00', more:3, typ:'performance', d:'Musikalische Collage des Kollektivs Post Paradies über Stadt und Peripherie.', e:'Musical collage by the Post Paradies collective on city and periphery.', url:'https://www.berlin.de/tickets/theater/the-pitch-a935b31a-08c5-4407-9e5e-39eda38442f3/'},
    {h:'hau', t:'LLL', next:'2027-01-15T20:00', more:5, typ:'performance', d:'Immersive Performance um eine Klang-KI, Intimität und Abhängigkeit.', e:'Immersive performance about a sound AI, intimacy and dependence.', url:'https://www.berlin.de/tickets/vermischtes/lll-9cb7ef37-7c19-47af-bf72-344a09b7df52/'},
    {h:'hau', t:'Gute Vibes zähmen die wilden Tiere', next:'2027-01-19T11:00', more:1, typ:'tanz', d:'Zeitgenössischer und urbaner Tanz über Verbindung jenseits digitaler Kommunikation.', e:'Contemporary and urban dance about connection beyond digital communication.', url:'https://www.berlin.de/tickets/tanz/gute-vibes-zaehmen-die-wilden-tiere-0f75cdd2-ae29-48f4-b34e-79d028ea3a6b/'},
    {h:'hau', t:'Death by Sun', next:'2027-01-28T19:00', more:3, typ:'tanz', d:'Tianzhuo Chen: Tanz, Klang und Video über die Sonne.', e:'Tianzhuo Chen: dance, sound and video about the sun.', url:'https://www.berlin.de/tickets/tanz/death-by-sun-deefe9db-d059-437b-8116-5aed42f44c55/'},

    {h:'sophiensaele', t:'Ewa Dziarnowska: EVERY/DAY/EXTRA/ORDINARY', next:'2026-12-17T19:00', more:3, typ:'tanz', d:'Gruppenstück zwischen formaler Choreografie, Improvisation und Alltagsbewegung.', e:'Group piece between formal choreography, improvisation and everyday movement.', url:'https://www.berlin.de/en/tickets/dance/ewa-dziarnowska-every-day-extra-ordinary-58b12adb-d194-467a-a5d0-847726290203/'},

    {h:'naunyn', t:'Arrival of the Village', next:'2026-12-19T20:00', more:3, typ:'performance', d:'Magda Korsinsky über alternative Formen von Familie und Fürsorge.', e:'Magda Korsinsky on alternative forms of family and care.', url:'https://www.berlin.de/tickets/theater/arrival-of-the-village-44e3010d-2b5c-43a5-bf3a-dd959a625c28/'},
    {h:'naunyn', t:'Memory of Dislocation', next:'2027-01-21T20:00', more:3, typ:'tanz', d:'Tanzsolo von Jao Moon über soziale Grenzen, mit Champeta-Musik.', e:'Dance solo by Jao Moon on social borders, with champeta music.', url:'https://www.berlin.de/tickets/theater/memory-of-dislocation-7e8bd619-1e73-4fba-81c1-1ca9dc50ba78/'},

    {h:'komische', t:'Madama Butterfly', next:'2026-12-18T19:00', more:3, typ:'oper', d:'Puccini in der Regie von Andrea Breth.', e:'Puccini directed by Andrea Breth.', url:'https://www.berlin.de/tickets/show/madama-butterfly-2da63228-2f5e-4a6f-8750-9b64f6074eb3/'},
    {h:'komische', t:'Król Roger', next:'2027-01-30T19:00', more:6, typ:'oper', d:'Szymanowskis Oper: Ein König auf der Suche nach seinem wahren Selbst.', e:'Szymanowski’s opera: a king in search of his true self.', url:'https://www.berlin.de/tickets/show/krl-roger-315b1118-bca5-4bdd-954d-de47c8180061/'},

    {h:'staatsoper', t:'La Bohème', next:'2026-12-16T19:30', more:5, typ:'oper', d:'Puccini: mittellose Künstler in Paris und die Liebe zu Mimì.', e:'Puccini: penniless artists in Paris and a love for Mimì.', url:'https://www.berlin.de/en/tickets/opera/la-bohme-cd27a197-9223-453b-8c05-af29135e3ed0/'},

    {h:'staatsballett', t:'Der Nussknacker', next:'2026-12-14T19:30', more:9, typ:'tanz', d:'Christian Spucks Neufassung in der Deutschen Oper nach E.T.A. Hoffmann.', e:'Christian Spuck’s new version at the Deutsche Oper, after E.T.A. Hoffmann.', url:'https://www.berlin.de/en/tickets/dance/the-nutcracker-511ab1d7-1969-4151-a78f-cc4392df9c1f/'},

    {h:'chamaeleon', t:'Kintsugi by Machine de Cirque', next:'2026-12-15T20:00', more:33, typ:'show', d:'Zeitgenössischer Zirkus aus Québec: neun Artist:innen an einer Bushaltestelle.', e:'Contemporary circus from Québec: nine acrobats at a bus stop.', url:'https://www.berlin.de/tickets/show/kintsugi-by-machine-de-cirque-be41c67f-f3b5-49a6-a473-321eee7e37b5/'},
    {h:'chamaeleon', t:'North of Now', next:'2027-01-26T20:00', more:107, typ:'show', d:'Circa zeigt Zirkus über Balance, Gewicht und gegenseitiges Auffangen.', e:'Circus by Circa about balance, weight and catching one another.', url:'https://www.berlin.de/tickets/show/north-of-now-c410c72c-de8b-4106-afc0-01c3553988ac/'},

    {h:'renaissance', t:'BERLINER WERDEN IN 60 MINUTEN', next:'2026-12-19T15:00', more:0, typ:'kabarett', d:'Comedy-Show mit Karsten Kaie über das Berliner-Werden.', e:'Comedy show with Karsten Kaie on becoming a Berliner (in German).', url:'https://www.berlin.de/en/tickets/theatre/berliner-werden-in-60-minuten-9865a454-c355-4ec6-8377-010be22b3600/'},
    {h:'renaissance', t:'Winterkreuzfahrt', next:'2026-12-26T15:00', more:0, typ:'gespraech', d:'Hans-Jürgen Schatz liest humorvolle Winter- und Weihnachtstexte.', e:'Hans-Jürgen Schatz reads humorous winter and Christmas texts.', url:'https://www.berlin.de/en/tickets/literature/winterkreuzfahrt-50c1d9b6-5c12-4556-9ed4-8500c2c22e74/'},
    {h:'renaissance', t:'Ferdinand von Schirach: Der stille Freund', next:'2027-02-06T20:00', more:15, typ:'gespraech', d:'Abend über Freundschaft, Schuld, Hoffnung und Erinnerung.', e:'An evening about friendship, guilt, hope and memory.', url:'https://www.berlin.de/en/tickets/literature/ferdinand-von-schirach-der-stille-freund-2479cb41-6450-42c7-9fe9-1b0974e9be3c/'},

    {h:'etb', t:'Sick and Tired', next:'2026-12-27T18:00', more:0, typ:'kabarett', d:'Zweisprachiges Kabarett über Behinderung, chronische Krankheit und Gesundheitswesen.', e:'Bilingual cabaret about disability, chronic illness and healthcare.', url:'https://www.berlin.de/en/tickets/comedy/sick-and-tired-05845742-c658-453a-9332-fe1bf201f265/'},
    {h:'etb', t:'Forecast Presents: The Past Is In Every Direction', next:'2027-01-23T20:00', more:0, typ:'performance', d:'Solo von Xabiso Vili mit Stand-up und Poesie über Identität.', e:'Solo by Xabiso Vili mixing stand-up and poetry about identity.', url:'https://www.berlin.de/en/tickets/theatre/forecast-presents-the-past-is-in-every-direction-fff6a1e6-ecc3-4ef7-a528-c4984ba4e59a/'},

    {h:'bjv', t:'Tim Fischer: Chansons', next:'2026-12-17T20:00', more:17, typ:'show', d:'Chanson-Abend mit Liedern aus vielen Quellen, darunter Brel und Kreisler.', e:'Chanson evening drawing on many sources, including Brel and Kreisler.', url:'https://www.berlin.de/en/tickets/jazz/tim-fischer-chansons-c9f45d04-6271-43ab-953d-1b71a383dd61/'},
    {h:'bjv', t:'Rosa von Praunheims Die Bettwurst – Das Musical!', next:'2027-01-13T20:00', more:9, typ:'musical', d:'Musical nach Rosa von Praunheims Film.', e:'Musical based on Rosa von Praunheim’s film.', url:'https://www.berlin.de/en/tickets/musical/rosa-von-praunheims-die-bettwurst-das-musical-f1b5faac-ff14-4207-9c37-fc9a48bfd63c/'},

    {h:'wuehlmaeuse', t:'Alle Kassen, auch Privat', next:'2026-12-19T15:00', more:1, typ:'kabarett', d:'Solo-Comedy über eine Hausarztpraxis und das Gesundheitssystem.', e:'Solo comedy about a GP’s practice and the health system (in German).', url:'https://www.berlin.de/en/tickets/cabaret-show/alle-kassen-auch-privat-e94578a1-6590-4c2e-bec5-5020a642219b/'},
    {h:'wuehlmaeuse', t:'Cavewoman', next:'2026-12-20T20:00', more:5, typ:'kabarett', d:'Solo-Comedy über Beziehungen und ihre Tücken.', e:'Solo comedy about relationships and their pitfalls (in German).', url:'https://www.berlin.de/en/tickets/comedy/cavewoman-praktische-tipps-zur-haltung-und-pflege-eines-beziehungstauglichen-partners-9a989957-a684-48e4-b1a1-41fdf6d85927/'},

    {h:'bka', t:'Ludique', next:'2026-12-15T20:00', more:0, typ:'show', d:'Weihnachtsprogramm mit Liedern und Anekdoten von Drent und Mulders.', e:'Christmas programme of songs and anecdotes by Drent and Mulders.', url:'https://www.berlin.de/en/tickets/concerts/ludique-0af00dcf-0d08-480b-9563-d82533f3502d/'},
    {h:'bka', t:'Ades Zabel Company: Wenn Ediths Glocken läuten', next:'2026-12-16T20:00', more:6, typ:'kabarett', d:'Weihnachtsshow mit Neuköllner Kunstfigur Edith Schröder und Ensemble.', e:'Christmas show with Neukölln stage character Edith Schröder (in German).', url:'https://www.berlin.de/tickets/vermischtes/die-ades-zabel-company-wenn-ediths-glocken-laeuten-vol-23-05c61953-b2d3-45f1-8060-1362ae079108/'},
    {h:'bka', t:'Ades Zabel Company: Hallo 2027 – mit Edith ins neue Jahr!', next:'2026-12-27T19:00', more:8, typ:'kabarett', d:'Neujahrsshow mit Edith Schröder, Lieblingsnummern und Improvisation.', e:'New Year show with Edith Schröder, favourites and improvisation (in German).', url:'https://www.berlin.de/tickets/comedy/die-ades-zabel-company-hallo-2027-mit-edith-ins-neue-jahr-231dc806-f2b9-493e-88c4-6fc10defb4c5/'},

    {h:'nko', t:'1984', next:'2026-12-15T20:00', more:4, typ:'musical', d:'Musiktheater nach Orwells Roman über totale Überwachung.', e:'Music theatre after Orwell’s novel about total surveillance.', url:'https://www.berlin.de/en/tickets/musical/1984-6db7df10-2f6b-4495-8fa8-1b0ec3a7ec78/'},

    {h:'tdw', t:'Salon Rosie – The Musical', next:'2026-12-18T19:30', more:32, typ:'musical', d:'Vorgeschichte zu „Wir sind am Leben“ um eine Salonbesitzerin und ihre Zwillingsschwester.', e:'Prequel to “Wir sind am Leben” about a salon owner and her twin.', url:'https://www.berlin.de/en/tickets/musical/salon-rosie-the-musical-5fe23c8b-0957-4dae-883a-eb493a7e956b/'},
    {h:'tdw', t:'The Royal Classical Ballet: The Nutcracker', next:'2027-01-25T16:30', more:0, typ:'tanz', d:'Gastspiel des Nussknacker-Balletts mit akrobatischen Einlagen.', e:'Touring Nutcracker ballet with acrobatic interludes.', url:'https://www.berlin.de/en/tickets/dance/the-royal-classical-ballet-the-nutcracker-1887836e-e953-44d1-a7e5-2c76cf18ad5e/'}
  ]
};
