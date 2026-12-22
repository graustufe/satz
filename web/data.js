// Geräte, Muskeln und Übungen.
// Zeile: Name | deutsche Suchwörter | Gerät | Typ | primär | sekundär | Ausführung (Schritte mit " / ")
// Typ: w = Gewicht × Wdh., b = Körpergewicht (+ Zusatz), a = mit Unterstützung, t = Zeit in Sekunden
var EQ = { LH: 'Langhantel', KH: 'Kurzhantel', MA: 'Maschine', KA: 'Kabelturm', KG: 'Körpergewicht', KB: 'Kettlebell', BA: 'Band' };
var MU = {
  br: 'Brust', la: 'Latissimus', ob: 'Oberer Rücken', tr: 'Trapez (Nacken)', un: 'Unterer Rücken',
  vs: 'Vordere Schulter', ss: 'Seitliche Schulter', hs: 'Hintere Schulter', ro: 'Rotatoren',
  bi: 'Bizeps', ti: 'Trizeps', ua: 'Unterarme', ba: 'Gerader Bauch', sb: 'Schräger Bauch', hf: 'Hüftbeuger',
  po: 'Gesäß', qu: 'Quadrizeps', bs: 'Beinbeuger', ad: 'Adduktoren', ab: 'Abduktoren', wa: 'Waden'
};
var RAW = `
Lat Pulldown (Wide Grip)|Latzug breit, Latziehen, Obergriff|KA|w|la|ob,bi,hs|Stange etwas weiter als schulterbreit greifen, Oberschenkel unter dem Polster fixieren / Brust anheben, Stange mit den Ellbogen zur oberen Brust ziehen / Langsam zurücklassen, bis die Arme fast gestreckt sind
Lat Pulldown (Close Grip)|Latzug eng, Latziehen, V-Griff|KA|w|la|bi,ob|Engen Griff einhängen, aufrecht sitzen / Griff zur oberen Brust ziehen, Ellbogen nah am Körper / Kontrolliert strecken, Schultern oben nicht hochreißen
Lat Pulldown (Neutral Grip)|Latzug neutral, Latziehen, Parallelgriff|KA|w|la|bi,ob|Parallelgriff schulterbreit fassen, Handflächen zueinander / Ellbogen nach unten zu den Hüften führen / Langsam in die Streckung zurück
Lat Pulldown (Underhand)|Latzug Untergriff, Latziehen, reverse grip|KA|w|la|bi,ob|Stange schulterbreit im Untergriff fassen / Zur oberen Brust ziehen, Ellbogen eng führen / Kontrolliert zurücklassen
Lat Pulldown (Single Arm)|Latzug einarmig, Latziehen|KA|w|la|bi,ob|Einzelgriff fassen, Rumpf stabil halten / Ellbogen seitlich zur Hüfte ziehen / Oben voll strecken, dann Seite wechseln
Lat Pulldown (Machine)|Latzug Maschine, Latziehen, plate loaded|MA|w|la|bi,ob|Sitz so einstellen, dass die Oberschenkel fest unter dem Polster liegen / Griffe nach unten ziehen, Brust bleibt oben / Langsam zurückführen
Straight-Arm Pulldown|Latdrücken, Überzüge am Kabel, Latzug gestreckte Arme|KA|w|la|ti,hs,ba|Leicht vorgebeugt stehen, Arme fast gestreckt / Stange im Bogen zu den Oberschenkeln drücken / Langsam bis auf Kopfhöhe zurück
Pull-Up|Klimmzug, Klimmzüge Obergriff|KG|b|la|bi,ob,ua|Im Obergriff etwas weiter als schulterbreit hängen / Schulterblätter nach unten ziehen, dann hochziehen, bis das Kinn über der Stange ist / Kontrolliert bis zur Streckung ablassen
Pull-Up (Wide Grip)|Klimmzug breit, Klimmzüge|KG|b|la|ob,bi,ua|Deutlich weiter als schulterbreit greifen / Brust Richtung Stange ziehen, Ellbogen nach unten / Langsam ablassen
Pull-Up (Neutral Grip)|Klimmzug neutral, Klimmzüge Parallelgriff|KG|b|la|bi,ob,ua|Parallele Griffe fassen, Handflächen zueinander / Hochziehen, bis das Kinn über den Griffen ist / Kontrolliert ablassen
Chin-Up|Klimmzug Untergriff, Klimmzüge|KG|b|la,bi|ob,ua|Schulterbreit im Untergriff hängen / Hochziehen, Ellbogen vor dem Körper führen / Langsam bis zur Streckung ablassen
Assisted Pull-Up (Machine)|Klimmzug assistiert, Klimmzugmaschine, Klimmzüge mit Unterstützung|MA|a|la|bi,ob,ua|Unterstützung einstellen: mehr Gewicht macht es leichter / Auf das Polster knien, Griffe fassen und hochziehen / Kontrolliert ablassen, bis die Arme gestreckt sind
Assisted Chin-Up (Machine)|Klimmzug assistiert Untergriff, Klimmzugmaschine|MA|a|la,bi|ob,ua|Unterstützung einstellen: mehr Gewicht macht es leichter / Im Untergriff hochziehen, bis das Kinn über der Stange ist / Langsam ablassen
Assisted Pull-Up (Band)|Klimmzug assistiert Band, Klimmzüge mit Band|BA|b|la|bi,ob,ua|Band an der Stange befestigen, Knie oder Fuß hineinstellen / Hochziehen, ohne zu schwingen / Kontrolliert ablassen
Negative Pull-Up|Klimmzug negativ, exzentrische Klimmzüge|KG|b|la|bi,ob,ua|Mit einem Kasten in die obere Position steigen / Drei bis fünf Sekunden langsam ablassen / Absteigen und erneut oben beginnen
Scapular Pull-Up|Klimmzug Schulterblatt, Scapula|KG|b|ob,tr|la,ua|Mit gestreckten Armen hängen / Nur die Schulterblätter nach unten und hinten ziehen / Kurz halten, langsam lösen
Dead Hang|Aushängen, Hängen an der Stange|KG|t|ua|la,ob|Stange schulterbreit greifen / Mit aktiven Schultern ruhig hängen / Zeit halten, dann kontrolliert absteigen
Seated Cable Row (Close Grip)|Rudern am Kabel eng, Kabelrudern, sitzend|KA|w|ob,la|bi,hs,un|Aufrecht sitzen, Knie leicht gebeugt / Griff zum Bauchnabel ziehen, Schulterblätter zusammenführen / Arme strecken, ohne den Rücken zu runden
Seated Cable Row (Wide Grip)|Rudern am Kabel breit, Kabelrudern, sitzend|KA|w|ob|la,hs,bi|Breite Stange im Obergriff fassen / Zum unteren Brustbein ziehen, Ellbogen nach außen / Langsam zurücklassen
Seated Cable Row (Single Arm)|Rudern am Kabel einarmig, Kabelrudern|KA|w|la,ob|bi,hs,sb|Einzelgriff fassen, Oberkörper gerade halten / Ellbogen dicht am Körper nach hinten ziehen / Strecken, danach Seite wechseln
Seated Row (Machine)|Rudermaschine Gewicht, Rudern Maschine, sitzend|MA|w|ob,la|bi,hs|Brustpolster so einstellen, dass die Arme vorne gestreckt sind / Griffe zum Körper ziehen, Brust bleibt am Polster / Langsam zurückführen
Chest-Supported Row (Machine)|Rudern brustgestützt, Rudern Maschine|MA|w|ob|la,hs,bi|Brust fest ans Polster legen / Griffe nach hinten ziehen, Schulterblätter zusammen / Kontrolliert strecken
High Row (Machine)|Rudern hoch, Hammer Strength, Rudern Maschine|MA|w|la,ob|bi,hs|Sitz so einstellen, dass du die Griffe über dir gestreckt erreichst / Ellbogen nach unten und hinten ziehen / Langsam zurückführen
T-Bar Row|T-Bar Rudern, T-Hantel|LH|w|ob,la|bi,hs,un|Hüfte beugen, Rücken gerade, Griff fassen / Stange zum Bauch ziehen / Kontrolliert ablassen, Oberkörper bleibt ruhig
Barbell Row|Langhantelrudern, Rudern vorgebeugt|LH|w|ob,la|bi,hs,un|Schulterbreit im Obergriff fassen, Oberkörper etwa 45 Grad vorbeugen / Stange zum Bauchnabel ziehen / Kontrolliert ablassen, Rücken bleibt gerade
Barbell Row (Underhand)|Langhantelrudern Untergriff, Yates Row|LH|w|la,ob|bi,hs,un|Im Untergriff fassen, leicht vorbeugen / Stange zum Unterbauch ziehen, Ellbogen eng / Langsam ablassen
Pendlay Row|Pendlay Rudern, Langhantelrudern vom Boden|LH|w|ob,la|bi,hs,un|Oberkörper fast waagerecht, Stange liegt am Boden / Explosiv zum unteren Brustbein ziehen / Jede Wiederholung am Boden absetzen
Smith Machine Row|Rudern Multipresse|MA|w|ob,la|bi,hs,un|Vorgebeugt an der Multipresse stehen, Rücken gerade / Stange zum Bauch ziehen / Kontrolliert ablassen
Dumbbell Row|Kurzhantelrudern einarmig, Rudern|KH|w|la,ob|bi,hs|Eine Hand und ein Knie auf der Bank abstützen / Hantel zur Hüfte ziehen, Ellbogen nah am Körper / Tief ablassen, danach Seite wechseln
Dumbbell Row (Chest-Supported)|Kurzhantelrudern brustgestützt, Schrägbank Rudern|KH|w|ob|la,hs,bi|Bäuchlings auf die Schrägbank legen / Beide Hanteln nach hinten ziehen, Schulterblätter zusammen / Langsam ablassen
Inverted Row|Rudern am Körpergewicht, Australian Pull-Up|KG|b|ob,la|bi,hs,ba|Unter eine hüfthohe Stange hängen, Körper gestreckt / Brust zur Stange ziehen / Kontrolliert ablassen
Face Pull (Rope)|Face Pulls Seil, Gesichtsziehen|KA|w|hs|ob,tr,ro|Seil auf Gesichtshöhe einstellen, Daumen zeigen zu dir / Seil zum Gesicht ziehen, Hände enden neben den Ohren / Kurz halten, langsam strecken
Face Pull (High Pulley)|Face Pulls von oben, Gesichtsziehen|KA|w|hs,ob|tr,ro|Rolle über Kopfhöhe einstellen / Seil schräg nach unten zur Stirn ziehen, Ellbogen nach außen / Langsam zurücklassen
Face Pull (Low Pulley)|Face Pulls von unten, Gesichtsziehen|KA|w|hs,tr|ss,ro,ob|Rolle tief einstellen, einen Schritt zurücktreten / Seil zum Gesicht hochziehen, dabei nach außen drehen / Kontrolliert ablassen
Face Pull (Seated)|Face Pulls sitzend, Gesichtsziehen|KA|w|hs|ob,tr,ro|Am Kabelzug aufrecht sitzen, Füße abstützen / Seil zum Gesicht ziehen, ohne nach hinten zu lehnen / Langsam strecken
Face Pull (Band)|Face Pulls Band, Gesichtsziehen|BA|b|hs|ob,tr,ro|Band auf Gesichtshöhe befestigen / Auseinander und zum Gesicht ziehen / Langsam lösen
Cable Rear Delt Fly|Reverse Fly Kabel, hintere Schulter|KA|w|hs|ob,ro|Kabel über Kreuz auf Schulterhöhe fassen / Arme fast gestreckt nach außen öffnen / Kontrolliert zurückführen
Reverse Pec Deck|Butterfly Reverse, hintere Schulter Maschine|MA|w|hs|ob,tr|Mit der Brust zum Polster sitzen, Griffe auf Schulterhöhe / Arme nach hinten öffnen / Langsam zurückführen
Dumbbell Rear Delt Fly|Reverse Fly Kurzhantel, vorgebeugtes Seitheben|KH|w|hs|ob,tr|Oberkörper mit geradem Rücken weit vorbeugen / Arme seitlich anheben, Ellbogen leicht gebeugt / Langsam senken
Band Pull-Apart|Band auseinanderziehen|BA|b|hs|ob,ro|Band schulterbreit vor der Brust halten / Mit gestreckten Armen auseinanderziehen / Langsam zurück
Chest Press (Machine)|Brustpresse, Brustdrücken Maschine|MA|w|br|vs,ti|Sitz so einstellen, dass die Griffe auf mittlerer Brusthöhe sind / Schulterblätter ans Polster, Griffe nach vorne drücken / Langsam zurück, bis die Brust gedehnt ist
Incline Chest Press (Machine)|Schrägbankdrücken Maschine, Brustpresse schräg|MA|w|br|vs,ti|Sitz so einstellen, dass die Griffe auf oberer Brusthöhe sind / Schräg nach oben drücken / Kontrolliert zurückführen
Decline Chest Press (Machine)|Negativ Brustpresse, Brustpresse nach unten|MA|w|br|ti,vs|Griffe auf unterer Brusthöhe einstellen / Nach vorne unten drücken, Schultern bleiben tief / Langsam zurück
Chest Press (Plate-Loaded)|Hammer Strength Brustpresse, Brustpresse Scheiben|MA|w|br|vs,ti|Scheiben auf beiden Seiten gleich beladen / Griffe nach vorne drücken, Rücken bleibt am Polster / Kontrolliert zurückführen
Chest Press (Single Arm, Machine)|Brustpresse einarmig|MA|w|br|vs,ti,sb|Aufrecht sitzen, eine Hand am Griff / Drücken, ohne den Rumpf zu drehen / Langsam zurück, danach Seite wechseln
Cable Chest Press|Brustpresse Kabel, Brustdrücken stehend|KA|w|br|vs,ti,ba|Rollen auf Brusthöhe, in Schrittstellung nach vorne lehnen / Beide Griffe nach vorne zusammen drücken / Kontrolliert zurück
Bench Press|Bankdrücken Langhantel, Flachbank|LH|w|br|vs,ti|Schulterblätter zusammenziehen, Füße fest aufstellen / Stange kontrolliert zur unteren Brust senken / Nach oben drücken, bis die Arme gestreckt sind
Incline Bench Press|Schrägbankdrücken Langhantel|LH|w|br|vs,ti|Bank auf etwa 30 Grad stellen / Stange zur oberen Brust senken / Kontrolliert nach oben drücken
Decline Bench Press|Negativbankdrücken Langhantel|LH|w|br|ti,vs|Beine auf der Negativbank fixieren / Stange zur unteren Brust senken / Nach oben drücken
Close-Grip Bench Press|Enges Bankdrücken|LH|w|ti|br,vs|Etwa schulterbreit greifen / Stange zur unteren Brust senken, Ellbogen nah am Körper / Nach oben drücken
Smith Machine Bench Press|Bankdrücken Multipresse|MA|w|br|vs,ti|Bank mittig unter die Stange stellen / Stange zur Brust senken / Nach oben drücken und am Ende einhaken
Smith Machine Incline Press|Schrägbankdrücken Multipresse|MA|w|br|vs,ti|Bank auf etwa 30 Grad unter die Stange stellen / Zur oberen Brust senken / Nach oben drücken und am Ende einhaken
Dumbbell Bench Press|Kurzhantel Bankdrücken|KH|w|br|vs,ti|Hanteln über der Brust halten, Schulterblätter zusammen / Seitlich bis auf Brusthöhe senken / Nach oben drücken
Dumbbell Incline Press|Kurzhantel Schrägbankdrücken|KH|w|br|vs,ti|Bank auf etwa 30 Grad stellen / Hanteln neben die obere Brust senken / Nach oben zusammendrücken
Floor Press (Dumbbell)|Bodendrücken Kurzhantel|KH|w|br,ti|vs|Auf dem Rücken liegen, Knie angestellt / Hanteln senken, bis die Oberarme den Boden berühren / Nach oben drücken
Pec Deck|Butterfly Maschine, Fliegende Maschine|MA|w|br|vs|Sitz so einstellen, dass die Griffe auf Brusthöhe sind / Arme im Bogen vor der Brust zusammenführen / Langsam öffnen
Cable Fly|Fliegende Kabel, Cable Crossover, Kabelziehen Brust|KA|w|br|vs|Rollen auf Schulterhöhe, leicht vorgebeugt stehen / Hände im Bogen vor der Brust zusammenführen / Kontrolliert öffnen
Cable Fly (High to Low)|Fliegende Kabel von oben, untere Brust|KA|w|br|vs|Rollen über Kopfhöhe einstellen / Hände im Bogen zur Hüfte führen / Langsam zurück
Cable Fly (Low to High)|Fliegende Kabel von unten, obere Brust|KA|w|br|vs|Rollen tief einstellen / Hände im Bogen bis auf Kinnhöhe führen / Langsam ablassen
Dumbbell Fly|Fliegende Kurzhantel, Flys|KH|w|br|vs|Hanteln über der Brust halten, Ellbogen leicht gebeugt / Arme weit öffnen, bis die Brust gedehnt ist / Im Bogen zurückführen
Push-Up|Liegestütz, Liegestütze|KG|b|br|ti,vs,ba|Hände etwas weiter als schulterbreit aufsetzen, Körper gerade / Brust bis kurz über den Boden senken / Hochdrücken
Push-Up (Incline)|Liegestütz erhöht, Liegestütze Bank|KG|b|br|ti,vs|Hände auf eine Bank stützen, Körper gerade / Brust zur Kante senken / Hochdrücken
Push-Up (Diamond)|Liegestütz eng, Trizeps Liegestütze|KG|b|ti|br,vs|Hände unter der Brust eng aufsetzen / Absenken, Ellbogen am Körper / Hochdrücken
Dip (Chest)|Dips Brust, Barrenstütz|KG|b|br|ti,vs|Im Stütz den Oberkörper leicht vorlehnen / Absenken, bis die Brust gedehnt ist / Hochdrücken
Dip (Triceps)|Dips Trizeps, Barrenstütz|KG|b|ti|br,vs|Aufrecht im Stütz halten, Ellbogen eng / Absenken, bis die Ellbogen etwa 90 Grad erreichen / Hochdrücken
Assisted Dip (Machine)|Dips assistiert, Dip Maschine|MA|a|ti,br|vs|Unterstützung einstellen: mehr Gewicht macht es leichter / Auf das Polster knien und absenken / Hochdrücken
Seated Dip (Machine)|Dips sitzend, Trizepsmaschine|MA|w|ti|br,vs|Aufrecht sitzen, Griffe neben den Hüften / Nach unten drücken, bis die Arme gestreckt sind / Langsam zurück
Bench Dip|Bankdips|KG|b|ti|br,vs|Hände hinter dir auf der Bankkante abstützen / Hüfte dicht an der Bank absenken / Hochdrücken
Dumbbell Pullover|Überzüge Kurzhantel|KH|w|la,br|ti|Quer oder längs auf der Bank liegen, Hantel über der Brust / Mit leicht gebeugten Armen hinter den Kopf senken / Im Bogen zurückziehen
Overhead Press|Schulterdrücken Langhantel stehend, Military Press|LH|w|vs|ss,ti,tr,ba|Stange auf Schlüsselbeinhöhe halten, Rumpf fest / Senkrecht über den Kopf drücken / Kontrolliert zurück
Seated Overhead Press|Schulterdrücken Langhantel sitzend|LH|w|vs|ss,ti|Rücken an die Lehne, Stange auf Schulterhöhe / Über den Kopf drücken / Langsam senken
Push Press|Schwungdrücken|LH|w|vs,ss|ti,qu,po|Stange auf den Schultern, kurz in die Knie gehen / Mit Schwung aus den Beinen nach oben drücken / Kontrolliert auf die Schultern senken
Shoulder Press (Machine)|Schulterpresse, Schulterdrücken Maschine|MA|w|vs|ss,ti|Sitz so einstellen, dass die Griffe auf Schulterhöhe sind / Nach oben drücken, Rücken bleibt am Polster / Langsam senken
Smith Machine Shoulder Press|Schulterdrücken Multipresse|MA|w|vs|ss,ti|Bank aufrecht unter die Stange stellen / Stange bis auf Kinnhöhe senken / Nach oben drücken
Dumbbell Shoulder Press|Schulterdrücken Kurzhantel|KH|w|vs|ss,ti|Hanteln auf Schulterhöhe halten, Rücken angelehnt / Nach oben drücken / Langsam bis auf Ohrhöhe senken
Arnold Press|Arnold Drücken|KH|w|vs,ss|ti|Hanteln vor der Brust, Handflächen zu dir / Beim Hochdrücken nach außen drehen / Auf gleichem Weg zurück
Landmine Press|Landmine Drücken, Schulterdrücken schräg|LH|w|vs|br,ti,ba|Hantelende auf Schulterhöhe halten / Schräg nach oben drücken / Kontrolliert zurück
Dumbbell Lateral Raise|Seitheben Kurzhantel|KH|w|ss|tr,vs|Hanteln neben dem Körper, Ellbogen leicht gebeugt / Arme bis auf Schulterhöhe anheben / Langsam senken, kein Schwung
Cable Lateral Raise|Seitheben Kabel|KA|w|ss|tr|Rolle tief, Griff mit der äußeren Hand fassen / Arm bis auf Schulterhöhe anheben / Langsam senken, danach Seite wechseln
Lateral Raise (Machine)|Seitheben Maschine|MA|w|ss|tr|Oberarme an die Polster legen / Arme bis auf Schulterhöhe anheben / Langsam senken
Dumbbell Front Raise|Frontheben Kurzhantel|KH|w|vs|ss,br|Hanteln vor den Oberschenkeln halten / Bis auf Schulterhöhe anheben / Langsam senken
Cable Front Raise|Frontheben Kabel|KA|w|vs|ss|Mit dem Rücken zur tiefen Rolle stehen, Kabel zwischen den Beinen / Arme bis auf Schulterhöhe anheben / Langsam senken
Upright Row|Aufrechtes Rudern|LH|w|ss,tr|bi,vs|Etwas weiter als schulterbreit greifen / Stange bis zur unteren Brust ziehen, Ellbogen nach außen / Langsam senken
Barbell Shrug|Schulterheben Langhantel, Nackenheben|LH|w|tr|ua|Stange mit gestreckten Armen halten / Schultern gerade nach oben ziehen / Kurz halten, langsam senken
Dumbbell Shrug|Schulterheben Kurzhantel, Nackenheben|KH|w|tr|ua|Hanteln neben dem Körper halten / Schultern gerade nach oben ziehen / Kurz halten, langsam senken
Cable External Rotation|Außenrotation Kabel, Rotatorenmanschette|KA|w|ro|hs|Rolle auf Ellbogenhöhe, Ellbogen 90 Grad am Körper / Unterarm nach außen drehen / Langsam zurück, danach Seite wechseln
Cable Internal Rotation|Innenrotation Kabel, Rotatorenmanschette|KA|w|ro|br,vs|Rolle auf Ellbogenhöhe, Ellbogen am Körper / Unterarm zum Bauch drehen / Langsam zurück, danach Seite wechseln
Barbell Curl|Bizepscurls Langhantel|LH|w|bi|ua|Schulterbreit im Untergriff fassen, Ellbogen am Körper / Stange zur Brust beugen / Langsam strecken, kein Schwung
EZ-Bar Curl|Bizepscurls SZ-Stange|LH|w|bi|ua|SZ-Stange an den schrägen Griffen fassen / Zur Brust beugen, Ellbogen bleiben ruhig / Langsam strecken
Preacher Curl (EZ-Bar)|Scottcurls SZ-Stange|LH|w|bi|ua|Oberarme flach auf das Pult legen / Stange nach oben beugen / Langsam fast ganz strecken
Preacher Curl (Machine)|Scottcurls Maschine, Bizepsmaschine|MA|w|bi|ua|Oberarme auf das Polster legen, Ellbogen auf Höhe der Drehachse / Griffe nach oben beugen / Langsam strecken
Dumbbell Curl|Bizepscurls Kurzhantel|KH|w|bi|ua|Hanteln neben dem Körper, Handflächen nach vorne / Zur Schulter beugen, Ellbogen bleiben ruhig / Langsam strecken
Hammer Curl|Hammercurls|KH|w|bi,ua||Hanteln mit den Handflächen zueinander halten / Zur Schulter beugen / Langsam strecken
Incline Dumbbell Curl|Schrägbankcurls|KH|w|bi|ua|Auf der Schrägbank die Arme senkrecht hängen lassen / Hanteln beugen, ohne die Oberarme zu bewegen / Langsam ganz strecken
Concentration Curl|Konzentrationscurls|KH|w|bi|ua|Sitzend den Oberarm an die Innenseite des Oberschenkels legen / Hantel zur Schulter beugen / Langsam strecken, danach Seite wechseln
Cable Curl|Bizepscurls Kabel|KA|w|bi|ua|Rolle tief, Stange im Untergriff / Zur Brust beugen, Ellbogen am Körper / Langsam strecken
Cable Hammer Curl (Rope)|Hammercurls Seil Kabel|KA|w|bi,ua||Rolle tief, Seil mit den Daumen nach oben fassen / Zur Schulter beugen / Langsam strecken
Bayesian Curl|Bizepscurls Kabel hinter dem Körper|KA|w|bi|ua|Mit dem Rücken zur tiefen Rolle stehen, Arm hinter dem Körper / Beugen, Oberarm bleibt hinten / Langsam strecken, danach Seite wechseln
Triceps Pushdown (Rope)|Trizepsdrücken Seil|KA|w|ti||Rolle oben, Ellbogen am Körper / Seil nach unten drücken und unten leicht öffnen / Langsam bis 90 Grad zurück
Triceps Pushdown (Bar)|Trizepsdrücken Stange|KA|w|ti|ua|Stange im Obergriff fassen, Ellbogen am Körper / Nach unten drücken, bis die Arme gestreckt sind / Langsam zurück
Overhead Triceps Extension (Cable)|Trizepsstrecken über Kopf Kabel|KA|w|ti||Mit dem Rücken zum Kabel, Seil hinter dem Kopf / Arme nach vorne oben strecken / Langsam beugen
Overhead Triceps Extension (Dumbbell)|Trizepsstrecken über Kopf Kurzhantel|KH|w|ti||Eine Hantel mit beiden Händen über dem Kopf halten / Hinter den Kopf senken, Ellbogen zeigen nach vorne / Nach oben strecken
Skull Crusher|French Press, Stirndrücken SZ-Stange|LH|w|ti||Liegend die Stange über der Brust halten / Zur Stirn oder knapp dahinter senken / Arme strecken, Ellbogen bleiben eng
Triceps Kickback|Trizeps Kickback Kurzhantel|KH|w|ti|hs|Vorgebeugt den Oberarm parallel zum Boden halten / Unterarm nach hinten strecken / Langsam beugen
Triceps Extension (Machine)|Trizepsmaschine, Trizepsstrecken|MA|w|ti||Ellbogen auf Höhe der Drehachse auflegen / Griffe nach unten strecken / Langsam zurück
Wrist Curl|Handgelenkcurls, Unterarme|KH|w|ua||Unterarme auf der Bank ablegen, Handflächen nach oben / Handgelenke nach oben beugen / Langsam senken
Reverse Curl|Reverse Curls, Bizepscurls Obergriff|LH|w|ua|bi|Stange im Obergriff fassen / Zur Brust beugen, Handgelenke gerade / Langsam strecken
Farmer's Walk|Farmers Walk, Koffertragen|KH|t|ua,tr|ba,sb,po|Schwere Hanteln seitlich aufnehmen / Aufrecht mit kurzen Schritten gehen / Nach Ablauf der Zeit kontrolliert absetzen
Back Squat|Kniebeuge Langhantel|LH|w|qu,po|ad,un,bs|Stange auf dem oberen Rücken, Füße schulterbreit / In die Hocke gehen, Knie folgen den Fußspitzen / Über den ganzen Fuß hochdrücken
Front Squat|Frontkniebeuge|LH|w|qu|po,ba,ob|Stange vorn auf den Schultern, Ellbogen hoch / Aufrecht in die Hocke gehen / Hochdrücken
Smith Machine Squat|Kniebeuge Multipresse|MA|w|qu,po|ad|Stange auf dem oberen Rücken, Füße leicht vor dem Körper / In die Hocke gehen / Hochdrücken und am Ende einhaken
Goblet Squat|Kniebeuge Kurzhantel, Goblet Kniebeuge|KH|w|qu,po|ad,ba|Hantel senkrecht vor der Brust halten / Aufrecht tief in die Hocke gehen / Hochdrücken
Hack Squat|Hackenschmidt, Kniebeuge Maschine|MA|w|qu|po,ad|Rücken und Schultern ans Polster, Füße schulterbreit / Tief absenken / Hochdrücken, Knie nicht hart durchstrecken
Pendulum Squat|Pendelkniebeuge, Kniebeuge Maschine|MA|w|qu|po|Schultern unter die Polster, Füße mittig / Langsam tief absenken / Hochdrücken
Belt Squat|Gürtelkniebeuge|MA|w|qu,po|ad|Gürtel anlegen und einhängen / Aufrecht in die Hocke gehen / Hochdrücken
Leg Press|Beinpresse|MA|w|qu,po|ad,bs|Füße schulterbreit auf die Platte / Absenken, ohne dass sich das Becken vom Polster löst / Hochdrücken, Knie nicht hart durchstrecken
Leg Press (Single Leg)|Beinpresse einbeinig|MA|w|qu,po|ad,bs|Einen Fuß mittig auf die Platte stellen / Kontrolliert absenken / Hochdrücken, danach Seite wechseln
Leg Extension|Beinstrecker|MA|w|qu||Knie auf Höhe der Drehachse, Polster über dem Fußrücken / Beine strecken, oben kurz halten / Langsam senken
Seated Leg Curl|Beinbeuger sitzend|MA|w|bs|wa|Knie auf Höhe der Drehachse, Oberschenkel fixieren / Fersen nach unten hinten ziehen / Langsam zurück
Lying Leg Curl|Beinbeuger liegend|MA|w|bs|wa|Bäuchlings liegen, Polster über den Fersen / Fersen zum Gesäß ziehen, Hüfte bleibt unten / Langsam senken
Nordic Curl|Nordic Hamstring Curl, Beinbeuger Körpergewicht|KG|b|bs|po|Knien, Füße fixieren, Körper gerade / Langsam nach vorne ablassen / Mit den Händen abfangen und zurückdrücken
Walking Lunge|Ausfallschritte gehend Kurzhantel|KH|w|qu,po|bs,ad|Hanteln seitlich halten, großen Schritt nach vorne / Hinteres Knie Richtung Boden senken / Hochdrücken und nächsten Schritt machen
Reverse Lunge|Ausfallschritt rückwärts|KH|w|po,qu|bs,ad|Schritt nach hinten setzen / Hinteres Knie Richtung Boden senken / Über das vordere Bein hochdrücken
Bulgarian Split Squat|Bulgarische Kniebeuge, Split Squats|KH|w|qu,po|ad,bs|Hinteren Fuß auf die Bank legen / Senkrecht absenken / Über den vorderen Fuß hochdrücken, danach Seite wechseln
Step-Up|Aufsteiger, Step Ups|KH|w|qu,po|bs|Einen Fuß ganz auf die Bank stellen / Nur mit diesem Bein hochdrücken / Kontrolliert absteigen
Bodyweight Squat|Kniebeuge Körpergewicht, Air Squat|KG|b|qu,po|ad|Füße schulterbreit, Arme nach vorne / In die Hocke gehen / Hochdrücken
Deadlift|Kreuzheben|LH|w|po,bs,un|qu,tr,ua,la|Stange über der Fußmitte, Rücken gerade, Spannung aufbauen / Boden wegdrücken und Stange am Körper hochführen / Hüfte strecken, kontrolliert absetzen
Sumo Deadlift|Sumo Kreuzheben|LH|w|po,ad|qu,bs,un,ua|Breiter Stand, Hände innerhalb der Knie / Knie nach außen drücken und Stange hochführen / Hüfte strecken, kontrolliert absetzen
Romanian Deadlift|Rumänisches Kreuzheben Langhantel, RDL|LH|w|bs,po|un,ua|Aufrecht stehen, Knie leicht gebeugt / Hüfte nach hinten schieben, Stange nah am Bein senken / Bei Dehnung der Beinrückseite Hüfte strecken
Dumbbell Romanian Deadlift|Rumänisches Kreuzheben Kurzhantel, RDL|KH|w|bs,po|un,ua|Hanteln vor den Oberschenkeln halten / Hüfte nach hinten schieben, Rücken bleibt gerade / Hüfte nach vorne strecken
Trap Bar Deadlift|Kreuzheben Hexbar, Trapbar|LH|w|qu,po|bs,un,tr,ua|In die Mitte der Stange stellen, Griffe fassen / Mit geradem Rücken aufstehen / Kontrolliert absetzen
Good Morning|Good Mornings, Rumpfbeuge Langhantel|LH|w|bs,un|po|Leichte Stange auf dem oberen Rücken / Hüfte nach hinten schieben, Oberkörper vorbeugen / Hüfte strecken
Hip Thrust (Barbell)|Hüftheben Langhantel, Beckenheben|LH|w|po|bs,qu|Schulterblätter auf die Bank, Stange auf der Hüfte / Hüfte bis zur Streckung heben, Kinn leicht zur Brust / Kurz halten, langsam senken
Hip Thrust (Machine)|Hüftheben Maschine, Glute Bridge Maschine|MA|w|po|bs,qu|Rücken ans Polster, Gurt oder Polster auf der Hüfte / Hüfte nach oben strecken / Oben kurz halten, langsam senken
Glute Bridge|Beckenheben, Brücke|KG|b|po|bs|Auf dem Rücken liegen, Füße aufgestellt / Hüfte heben, bis der Körper eine Linie bildet / Kurz halten, langsam senken
Cable Kickback|Glute Kickback Kabel, Gesäß|KA|w|po|bs|Fußschlaufe an der tiefen Rolle befestigen / Bein nach hinten strecken, Becken bleibt ruhig / Langsam zurück, danach Seite wechseln
Cable Pull-Through|Kabelzug durch die Beine|KA|w|po,bs|un|Mit dem Rücken zur tiefen Rolle, Seil zwischen den Beinen / Hüfte nach hinten schieben / Hüfte kräftig nach vorne strecken
Hip Abduction (Machine)|Abduktorenmaschine, Beine auseinander|MA|w|ab|po|Knie an die äußeren Polster legen / Beine nach außen drücken / Langsam zurück
Hip Adduction (Machine)|Adduktorenmaschine, Beine zusammen|MA|w|ad||Beine innen an die Polster legen / Zusammendrücken / Langsam öffnen
Back Extension|Rückenstrecker, Hyperextension|KG|b|un|po,bs|Hüfte am Polsterrand, Füße fixiert / Oberkörper mit geradem Rücken senken / Anheben, bis der Körper eine Linie bildet
Back Extension (Machine)|Rückenstrecker Maschine|MA|w|un|po|Becken fixieren, Polster am oberen Rücken / Oberkörper nach hinten strecken / Langsam zurück
Standing Calf Raise (Machine)|Wadenheben stehend Maschine|MA|w|wa||Fußballen auf die Kante, Schultern unter die Polster / Auf die Zehen drücken, oben kurz halten / Langsam tief absenken
Seated Calf Raise (Machine)|Wadenheben sitzend Maschine|MA|w|wa||Fußballen auf die Kante, Polster auf den Knien / Fersen anheben / Langsam tief absenken
Calf Press (Leg Press)|Wadendrücken Beinpresse|MA|w|wa||Nur die Fußballen auf den unteren Plattenrand / Platte mit den Füßen wegdrücken / Langsam in die Dehnung
Calf Raise (Bodyweight)|Wadenheben Körpergewicht|KG|b|wa||Fußballen auf eine Stufe stellen / Auf die Zehen drücken / Langsam tief absenken
Kettlebell Swing|Kettlebell Schwingen|KB|w|po,bs|un,ba,vs|Kettlebell zwischen den Beinen nach hinten schwingen / Hüfte explosiv strecken, Arme bleiben locker / Zurückschwingen lassen, Rücken gerade
Kettlebell Goblet Squat|Kettlebell Kniebeuge|KB|w|qu,po|ad,ba|Kettlebell vor der Brust halten / Aufrecht tief in die Hocke gehen / Hochdrücken
Turkish Get-Up|Türkisches Aufstehen|KB|w|ba,vs|sb,po,qu|Liegend die Kettlebell senkrecht über der Schulter halten / Über Ellbogen, Hand und Knie aufstehen / Auf gleichem Weg zurück
Plank|Unterarmstütz, Planke|KG|t|ba|sb,un|Unterarme unter den Schultern aufsetzen / Körper gerade halten, Bauch und Gesäß anspannen / Ruhig weiteratmen
Side Plank|Seitstütz, seitliche Planke|KG|t|sb|ba,ab|Seitlich auf den Unterarm stützen / Hüfte anheben, Körper gerade halten / Zeit halten, danach Seite wechseln
Crunch|Crunches, Bauchpresse|KG|b|ba|sb|Auf dem Rücken liegen, Knie angestellt / Schultern anheben und Rippen zum Becken ziehen / Langsam senken
Crunch (Machine)|Bauchmaschine, Crunch Maschine|MA|w|ba|sb|Griffe fassen, Rücken ans Polster / Oberkörper einrollen / Langsam zurück
Cable Crunch|Kabelcrunch, Bauch am Kabelzug|KA|w|ba|sb|Vor der oberen Rolle knien, Seil neben dem Kopf / Oberkörper einrollen, Hüfte bleibt ruhig / Langsam zurück
Decline Sit-Up|Sit-Ups Negativbank|KG|b|ba|hf,sb|Füße an der Negativbank fixieren / Oberkörper aufrollen / Langsam abrollen
Hanging Leg Raise|Beinheben hängend|KG|b|ba|hf,ua|An der Stange hängen, ohne zu schwingen / Beine anheben und das Becken einrollen / Langsam senken
Hanging Knee Raise|Knieheben hängend|KG|b|ba|hf,ua|An der Stange hängen / Knie zur Brust ziehen, Becken einrollen / Langsam senken
Captain's Chair Leg Raise|Beinheben im Stütz, Römischer Stuhl|KG|b|ba|hf|Unterarme auf die Polster, Rücken anlehnen / Knie oder gestreckte Beine anheben / Langsam senken
Lying Leg Raise|Beinheben liegend|KG|b|ba|hf|Auf dem Rücken liegen, unterer Rücken bleibt am Boden / Beine anheben / Langsam senken, nicht ablegen
Ab Wheel Rollout|Bauchroller, Ab Roller|KG|b|ba|la,sb|Knien, Roller unter den Schultern / Langsam nach vorne rollen, Rücken nicht durchhängen lassen / Zurückziehen
Russian Twist|Russischer Twist|KG|b|sb|ba|Sitzend leicht zurücklehnen, Füße aufstellen oder anheben / Oberkörper von Seite zu Seite drehen / Ruhig und kontrolliert bewegen
Cable Woodchopper|Holzhacker Kabel|KA|w|sb|ba,vs|Seitlich zur Rolle stehen, Arme fast gestreckt / Griff diagonal am Körper vorbeiziehen / Langsam zurück, danach Seite wechseln
Pallof Press|Pallof Press Kabel, Anti-Rotation|KA|w|sb,ba||Seitlich zur Rolle stehen, Griff vor der Brust / Arme nach vorne strecken, ohne den Rumpf zu drehen / Zurück, danach Seite wechseln
Dead Bug|Käfer, Rumpfstabilität|KG|b|ba|hf|Auf dem Rücken liegen, Arme und Knie nach oben / Gegenüberliegenden Arm und Bein langsam strecken / Zurück, Seite wechseln
Rowing Machine|Ruderergometer, Rudergerät Cardio, Rudern|MA|t|la,qu|ob,bs,bi|Mit den Beinen abdrücken / Oberkörper leicht zurücklehnen, dann Griff zum Bauch ziehen / In umgekehrter Reihenfolge zurück
Treadmill|Laufband, Laufen Cardio|MA|t|qu,wa|bs,po|Tempo und Steigung einstellen / Aufrecht laufen, ohne sich festzuhalten / Zum Ende das Tempo langsam senken
Stationary Bike|Fahrrad, Ergometer, Radfahren Cardio|MA|t|qu|po,bs,wa|Sattel so einstellen, dass das Knie unten leicht gebeugt bleibt / Gleichmäßig treten / Zum Ende locker ausfahren
Stair Climber|Treppensteiger, Stairmaster Cardio|MA|t|po,qu|wa,bs|Aufrecht stehen, Hände nur leicht auflegen / Ganze Stufen gleichmäßig steigen / Zum Ende das Tempo senken
Elliptical|Crosstrainer, Ellipsentrainer Cardio|MA|t|qu,po|bs,br,ob|Aufrecht stehen, ganze Füße aufsetzen / Gleichmäßig treten und die Arme mitführen / Zum Ende das Tempo senken
`;
var BASE = RAW.trim().split('\n').map(function (l) {
  var p = l.split('|');
  return {
    id: p[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    n: p[0], de: p[1], q: p[2], t: p[3], p: p[4].split(','), s: p[5] ? p[5].split(',') : [], how: p[6].split(' / ')
  };
});
// Startroutinen: [Name, [[Übung, Sätze, Wdh., Pause in s]]]
var SEED = [
  ['Push', [['chest-press-machine', 3, 8, 120], ['dumbbell-incline-press', 3, 10, 120], ['shoulder-press-machine', 3, 10, 120], ['dumbbell-lateral-raise', 3, 15, 60], ['triceps-pushdown-rope', 3, 12, 60]]],
  ['Pull', [['assisted-pull-up-machine', 3, 8, 150], ['lat-pulldown-wide-grip', 3, 10, 120], ['seated-cable-row-close-grip', 3, 10, 120], ['face-pull-rope', 3, 15, 60], ['dumbbell-curl', 3, 12, 60]]],
  ['Beine', [['leg-press', 4, 10, 150], ['romanian-deadlift', 3, 10, 150], ['leg-extension', 3, 12, 90], ['seated-leg-curl', 3, 12, 90], ['standing-calf-raise-machine', 4, 12, 60], ['plank', 3, 45, 60]]]
];
