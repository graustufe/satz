// Englische Texte. Schlüssel sind die deutschen Originale aus app.js.
var EQ_EN = { LH: 'Barbell', KH: 'Dumbbell', MA: 'Machine', KA: 'Cable', KG: 'Bodyweight', KB: 'Kettlebell', BA: 'Band' };
var MU_EN = {
  br: 'Chest', la: 'Lats', ob: 'Upper back', tr: 'Traps', un: 'Lower back', vs: 'Front delts', ss: 'Side delts', hs: 'Rear delts', ro: 'Rotator cuff',
  bi: 'Biceps', ti: 'Triceps', ua: 'Forearms', ba: 'Abs', sb: 'Obliques', hf: 'Hip flexors', po: 'Glutes', qu: 'Quads', bs: 'Hamstrings', ad: 'Adductors', ab: 'Abductors', wa: 'Calves'
};
var EN = {
  'Speichern fehlgeschlagen': 'Saving failed', 'Gelöschte Übung': 'Deleted exercise', ' Wdh.': ' reps', 'kg Hilfe': 'kg assist', 'kg Zusatz': 'kg added', 'kg je Hantel': 'kg each', 'Gewichtseinheit': 'Weight unit',
  'Zurück': 'Back', 'Training': 'Workout', 'Trainings': 'Workouts', 'Übungen': 'Exercises', 'Verlauf': 'History', 'Optionen': 'Settings', 'Weiter: ': 'Resume: ', 'Freies Training': 'Empty workout', '+ Routine': '+ Routine',
  'Noch keine Routine. Lege eine an oder starte ein freies Training.': 'No routines yet. Create one or start an empty workout.',
  ' Übung': ' exercise', ' Übungen': ' exercises', ' · zuletzt ': ' · last ', 'zuletzt ': 'last ', 'Noch leer. Über „Ändern“ fügst du Übungen hinzu.': 'Still empty. Tap “Edit” to add exercises.',
  'Ändern': 'Edit', 'Training starten': 'Start workout', 'Füge die erste Übung hinzu.': 'Add the first exercise.', ' · Pause ': ' · rest ', 'Routine ändern': 'Edit routine', 'Name der Routine': 'Routine name',
  'Löschen': 'Delete', '+ Übung': '+ Exercise', 'Sätze': 'Sets', 'Sekunden': 'Seconds', 'Wiederholungen': 'Reps', 'Pause': 'Rest', 'Nach oben': 'Move up', 'Nach unten': 'Move down', 'Entfernen': 'Remove', 'Fertig': 'Done',
  'Nichts gefunden. Du kannst sie als eigene Übung anlegen.': 'Nothing found. You can add it as a custom exercise.', 'sekundär': 'secondary', 'primär': 'primary', 'Übung wählen': 'Choose exercise', '+ Eigene': '+ Custom',
  'Suchen, z. B. Latzug': 'Search, e.g. pulldown', 'Übung suchen': 'Search exercises', 'Alle Geräte': 'All equipment', 'Alle Muskeln': 'All muscles', 'Übung antippen': 'Tap an exercise', 'Übungen antippen': 'Tap exercises',
  'Gerät': 'Equipment', 'Muskel': 'Muscle', 'Alle': 'All', 'Primär': 'Primary', 'Sekundär': 'Secondary', 'Ausführung': 'How to do it', 'Weniger Hilfe bedeutet hier Fortschritt.': 'Less assistance means progress here.',
  'Bearbeiten': 'Edit', 'Verlauf ansehen': 'View history', 'Gewicht × Wdh.': 'Weight × reps', 'Körpergewicht': 'Bodyweight', 'Mit Unterstützung': 'Assisted', 'Zeit': 'Time', 'Übung ändern': 'Edit exercise', 'Eigene Übung': 'Custom exercise', 'Name der Übung': 'Exercise name',
  'Erfassung': 'Tracking', 'Primäre Muskeln': 'Primary muscles', 'Sekundäre Muskeln': 'Secondary muscles', 'keine gewählt': 'none selected', 'Speichern': 'Save',
  'Noch keine Übung in diesem Training.': 'No exercises in this workout yet.', 'Verwerfen': 'Discard', 'Übungsmenü': 'Exercise menu', 'Satz': 'Set', 'Zuletzt ': 'Last ', 'Zuletzt': 'Last', 'Heute': 'Today', '+ Satz': '+ Set', '− Satz': '− Set',
  '‹ Vorige': '‹ Previous', 'Übersicht': 'Overview', 'Nächste ›': 'Next ›', 'jetzt': 'now', 'Weiter': 'Skip', 'Satz ': 'Set ', ' fertig': ' done', 'Nächste Übung': 'Next exercise', 'Training beenden': 'Finish workout',
  'Pause nach jedem Satz': 'Rest after each set', 'kg pro Schritt': 'kg per step', 'Ersetzen': 'Replace', 'Noch keine Übung.': 'No exercises yet.', ' von ': ' of ', ' Sätzen': ' sets', 'Beenden': 'Finish', 'Noch kein Satz erledigt.': 'No sets completed yet.', 'Bestwert': 'New best',
  ' Satz': ' set', ' Sätze': ' sets', ' Änderungen in Routine übernehmen': ' Apply changes to routine', 'Hier erscheinen deine Trainings, sobald du das erste gespeichert hast.': 'Your workouts will appear here once you save the first one.',
  'Noch keine Sätze aufgezeichnet.': 'No sets recorded yet.', 'Bestwert ': 'Best ', '  (weniger Hilfe ist besser)': '  (less assistance is better)', 'Bester Satz je Training, ': 'Best set per workout, ', ' bis ': ' to ',
  'Pause für neue Übungen': 'Rest for new exercises', 'Ton am Pausenende': 'Sound when rest ends', 'Lautstärke wie Musik': 'Uses media volume', 'An': 'On', 'Aus': 'Off', 'Vibration am Pausenende': 'Vibrate when rest ends', 'Signal testen': 'Test signal', 'Display im Training anlassen': 'Keep screen on in workout',
  'Backup jetzt sichern': 'Back up now', 'noch keins': 'none yet', 'Backup nach jedem Training': 'Back up after each workout', 'Backup einlesen': 'Restore backup', 'ersetzt alle Daten': 'replaces all data', 'Beispieldaten löschen': 'Delete sample data', 'Alle Daten löschen': 'Delete all data',
  '===== DATEN, BITTE NICHT ÄNDERN =====': '===== DATA, PLEASE DO NOT EDIT =====', 'Satz Backup vom ': 'Satz backup from ', 'In der App: Datei Satz-Backup.txt': 'In the app: file Satz-Backup.txt',
  'Das vorhandene Backup enthält mehr Trainings (': 'The existing backup has more workouts (', ') als die App (': ') than the app (', '). Trotzdem überschreiben?': '). Overwrite it anyway?', 'Überschreiben': 'Overwrite', 'Gesichert: Documents/Satz-Backup.txt': 'Saved: Documents/Satz-Backup.txt', 'Backup fehlgeschlagen: ': 'Backup failed: ',
  'Ohne Dateizugriff kein Backup': 'Backup needs file access', 'Abbrechen': 'Cancel', 'Übernehmen': 'Apply', 'Pause in Sekunden': 'Rest in seconds', 'Neue Routine': 'New routine', 'Routine „': 'Delete routine “', '“ löschen? Dein Verlauf bleibt erhalten.': '”? Your history is kept.',
  'Jetzt an Position ': 'Now at position ', 'Bitte einen Namen eingeben': 'Please enter a name', 'Gespeichert': 'Saved', 'Wird noch in Routine oder Verlauf benutzt': 'Still used in a routine or history', 'Eigene Übung löschen?': 'Delete custom exercise?',
  'Füge zuerst Übungen hinzu': 'Add exercises first', 'Es läuft noch ein Training. Verwerfen und neu starten?': 'A workout is still running. Discard it and start over?', 'Neu starten': 'Start over', 'Letzter Satz ist schon erledigt': 'The last set is already done',
  'Schon Sätze erledigt. Füge die Übung neu hinzu.': 'Sets already done. Add the exercise separately.', 'Übung samt erledigter Sätze aus diesem Training entfernen?': 'Remove this exercise and its completed sets from the workout?', 'Training gespeichert': 'Workout saved',
  'Dieses Training verwerfen? Die erledigten Sätze gehen verloren.': 'Discard this workout? Completed sets will be lost.', 'Dieses Training aus dem Verlauf löschen?': 'Delete this workout from your history?', 'In der App: liest Satz-Backup.txt': 'In the app: reads Satz-Backup.txt',
  'Backup ist beschädigt': 'Backup is damaged', 'Kein Backup gefunden': 'No backup found', 'Backup mit ': 'Restore the backup with ', ' Trainings einlesen? Es ersetzt alle Daten in der App.': ' workouts? It replaces all data in the app.', 'Einlesen': 'Restore', 'Backup eingelesen': 'Backup restored',
  'Beispieldaten löschen und leer starten? Die drei Startroutinen bleiben.': 'Delete the sample data and start empty? The three starter routines stay.', 'Alle Trainings, Routinen und eigenen Übungen endgültig löschen?': 'Permanently delete all workouts, routines and custom exercises?',
  'Pause läuft': 'Rest timer running', 'Pausensignal wurde vom System blockiert. Siehe Optionen, Timer im Hintergrund.': 'The system blocked the rest signal. See Settings, Background timer.', 'Timer im Hintergrund': 'Background timer', 'läuft bei Display aus weiter': 'keeps running with screen off', 'Erlauben': 'Allow', 'Nur in der App': 'Only in the app', 'Ist schon erlaubt': 'Already allowed', 'Diese Einstellung fehlt auf dem Gerät': 'This setting is missing on the device',
  'Beine': 'Legs'
};
var HOW_EN = {};
`
Lat Pulldown (Wide Grip)|Grip the bar slightly wider than shoulder width, thighs secured under the pad / Lift your chest and pull the bar to your upper chest with your elbows / Return slowly until your arms are almost straight
Lat Pulldown (Close Grip)|Attach the close grip and sit upright / Pull the handle to your upper chest, elbows close to your body / Extend with control, don't let your shoulders jerk up
Lat Pulldown (Neutral Grip)|Take the parallel grip at shoulder width, palms facing each other / Drive your elbows down toward your hips / Return slowly to full stretch
Lat Pulldown (Underhand)|Grip the bar underhand at shoulder width / Pull to your upper chest, elbows close / Return with control
Lat Pulldown (Single Arm)|Take the single handle and brace your core / Pull your elbow down to the side of your hip / Stretch fully at the top, then switch sides
Lat Pulldown (Machine)|Adjust the seat so your thighs are held firmly under the pad / Pull the handles down, keep your chest up / Return slowly
Straight-Arm Pulldown|Stand leaning slightly forward, arms almost straight / Push the bar in an arc to your thighs / Return slowly to head height
Pull-Up|Hang with an overhand grip slightly wider than shoulder width / Pull your shoulder blades down, then pull up until your chin is over the bar / Lower with control until your arms are straight
Pull-Up (Wide Grip)|Grip much wider than shoulder width / Pull your chest toward the bar, elbows down / Lower slowly
Pull-Up (Neutral Grip)|Take the parallel handles, palms facing each other / Pull up until your chin is over the handles / Lower with control
Chin-Up|Hang with an underhand grip at shoulder width / Pull up, keeping your elbows in front of your body / Lower slowly until your arms are straight
Assisted Pull-Up (Machine)|Set the assistance: more weight makes it easier / Kneel on the pad, take the handles and pull up / Lower with control until your arms are straight
Assisted Chin-Up (Machine)|Set the assistance: more weight makes it easier / Pull up underhand until your chin is over the bar / Lower slowly
Assisted Pull-Up (Band)|Loop the band over the bar and place your knee or foot in it / Pull up without swinging / Lower with control
Negative Pull-Up|Use a box to step into the top position / Lower slowly for three to five seconds / Step up and start again from the top
Scapular Pull-Up|Hang with straight arms / Pull only your shoulder blades down and back / Hold briefly, release slowly
Dead Hang|Grip the bar at shoulder width / Hang still with active shoulders / Hold for time, then step down with control
Seated Cable Row (Close Grip)|Sit upright, knees slightly bent / Pull the handle to your navel, squeeze your shoulder blades together / Extend your arms without rounding your back
Seated Cable Row (Wide Grip)|Take the wide bar overhand / Pull to your lower sternum, elbows out / Return slowly
Seated Cable Row (Single Arm)|Take the single handle, keep your torso square / Pull your elbow back close to your body / Extend, then switch sides
Seated Row (Machine)|Adjust the chest pad so your arms are straight in front / Pull the handles in, keep your chest on the pad / Return slowly
Chest-Supported Row (Machine)|Press your chest firmly into the pad / Pull the handles back, shoulder blades together / Extend with control
High Row (Machine)|Adjust the seat so you reach the handles above you with straight arms / Pull your elbows down and back / Return slowly
T-Bar Row|Hinge at the hips, back flat, take the handle / Pull the bar to your stomach / Lower with control, keep your torso still
Barbell Row|Overhand grip at shoulder width, torso leaning forward about 45 degrees / Pull the bar to your navel / Lower with control, keep your back flat
Barbell Row (Underhand)|Take an underhand grip and lean forward slightly / Pull the bar to your lower stomach, elbows close / Lower slowly
Pendlay Row|Torso almost horizontal, bar on the floor / Pull explosively to your lower sternum / Set the bar down on every rep
Smith Machine Row|Stand bent over at the Smith machine, back flat / Pull the bar to your stomach / Lower with control
Dumbbell Row|Support one hand and one knee on the bench / Pull the dumbbell to your hip, elbow close to your body / Lower fully, then switch sides
Dumbbell Row (Chest-Supported)|Lie face down on an incline bench / Pull both dumbbells back, shoulder blades together / Lower slowly
Inverted Row|Hang under a hip-height bar, body straight / Pull your chest to the bar / Lower with control
Face Pull (Rope)|Set the rope at face height, thumbs pointing toward you / Pull the rope to your face, hands finishing beside your ears / Hold briefly, extend slowly
Face Pull (High Pulley)|Set the pulley above head height / Pull the rope down at an angle to your forehead, elbows out / Return slowly
Face Pull (Low Pulley)|Set the pulley low and take a step back / Pull the rope up to your face while rotating outward / Lower with control
Face Pull (Seated)|Sit upright at the cable, feet braced / Pull the rope to your face without leaning back / Extend slowly
Face Pull (Band)|Anchor the band at face height / Pull it apart and toward your face / Release slowly
Cable Rear Delt Fly|Take the cables crossed at shoulder height / Open your almost straight arms outward / Return with control
Reverse Pec Deck|Sit with your chest to the pad, handles at shoulder height / Open your arms backward / Return slowly
Dumbbell Rear Delt Fly|Bend far forward with a flat back / Raise your arms to the sides, elbows slightly bent / Lower slowly
Band Pull-Apart|Hold the band at shoulder width in front of your chest / Pull it apart with straight arms / Return slowly
Chest Press (Machine)|Adjust the seat so the handles are at mid-chest height / Shoulder blades on the pad, press the handles forward / Return slowly until you feel a stretch in your chest
Incline Chest Press (Machine)|Adjust the seat so the handles are at upper-chest height / Press up at an angle / Return with control
Decline Chest Press (Machine)|Set the handles at lower-chest height / Press forward and down, shoulders stay low / Return slowly
Chest Press (Plate-Loaded)|Load both sides with the same plates / Press the handles forward, keep your back on the pad / Return with control
Chest Press (Single Arm, Machine)|Sit upright with one hand on the handle / Press without rotating your torso / Return slowly, then switch sides
Cable Chest Press|Pulleys at chest height, staggered stance, lean forward slightly / Press both handles forward and together / Return with control
Bench Press|Squeeze your shoulder blades together, feet planted firmly / Lower the bar with control to your lower chest / Press up until your arms are straight
Incline Bench Press|Set the bench to about 30 degrees / Lower the bar to your upper chest / Press up with control
Decline Bench Press|Secure your legs on the decline bench / Lower the bar to your lower chest / Press up
Close-Grip Bench Press|Grip at about shoulder width / Lower the bar to your lower chest, elbows close to your body / Press up
Smith Machine Bench Press|Center the bench under the bar / Lower the bar to your chest / Press up and rack it at the end
Smith Machine Incline Press|Place the bench under the bar at about 30 degrees / Lower to your upper chest / Press up and rack it at the end
Dumbbell Bench Press|Hold the dumbbells over your chest, shoulder blades together / Lower them at your sides to chest height / Press up
Dumbbell Incline Press|Set the bench to about 30 degrees / Lower the dumbbells beside your upper chest / Press up and together
Floor Press (Dumbbell)|Lie on your back, knees bent / Lower the dumbbells until your upper arms touch the floor / Press up
Pec Deck|Adjust the seat so the handles are at chest height / Bring your arms together in an arc in front of your chest / Open slowly
Cable Fly|Pulleys at shoulder height, lean forward slightly / Bring your hands together in an arc in front of your chest / Open with control
Cable Fly (High to Low)|Set the pulleys above head height / Bring your hands in an arc toward your hips / Return slowly
Cable Fly (Low to High)|Set the pulleys low / Bring your hands in an arc up to chin height / Lower slowly
Dumbbell Fly|Hold the dumbbells over your chest, elbows slightly bent / Open your arms wide until you feel a stretch in your chest / Return in an arc
Push-Up|Place your hands slightly wider than shoulder width, body straight / Lower your chest to just above the floor / Push up
Push-Up (Incline)|Place your hands on a bench, body straight / Lower your chest to the edge / Push up
Push-Up (Diamond)|Place your hands close together under your chest / Lower with your elbows close to your body / Push up
Dip (Chest)|In the support position, lean your torso slightly forward / Lower until you feel a stretch in your chest / Push up
Dip (Triceps)|Stay upright in the support position, elbows close / Lower until your elbows reach about 90 degrees / Push up
Assisted Dip (Machine)|Set the assistance: more weight makes it easier / Kneel on the pad and lower yourself / Push up
Seated Dip (Machine)|Sit upright, handles beside your hips / Push down until your arms are straight / Return slowly
Bench Dip|Place your hands behind you on the edge of the bench / Lower your hips close to the bench / Push up
Dumbbell Pullover|Lie across or along the bench, dumbbell over your chest / Lower it behind your head with slightly bent arms / Pull back in an arc
Overhead Press|Hold the bar at collarbone height, core tight / Press straight overhead / Return with control
Seated Overhead Press|Back against the pad, bar at shoulder height / Press overhead / Lower slowly
Push Press|Bar on your shoulders, dip your knees briefly / Use your legs to drive the bar up / Lower with control to your shoulders
Shoulder Press (Machine)|Adjust the seat so the handles are at shoulder height / Press up, keep your back on the pad / Lower slowly
Smith Machine Shoulder Press|Place an upright bench under the bar / Lower the bar to chin height / Press up
Dumbbell Shoulder Press|Hold the dumbbells at shoulder height, back supported / Press up / Lower slowly to ear height
Arnold Press|Dumbbells in front of your chest, palms toward you / Rotate outward as you press up / Return the same way
Landmine Press|Hold the end of the bar at shoulder height / Press up at an angle / Return with control
Dumbbell Lateral Raise|Dumbbells at your sides, elbows slightly bent / Raise your arms to shoulder height / Lower slowly, no swinging
Cable Lateral Raise|Pulley low, take the handle with your outside hand / Raise your arm to shoulder height / Lower slowly, then switch sides
Lateral Raise (Machine)|Place your upper arms against the pads / Raise your arms to shoulder height / Lower slowly
Dumbbell Front Raise|Hold the dumbbells in front of your thighs / Raise to shoulder height / Lower slowly
Cable Front Raise|Stand with your back to the low pulley, cable between your legs / Raise your arms to shoulder height / Lower slowly
Upright Row|Grip slightly wider than shoulder width / Pull the bar to your lower chest, elbows out / Lower slowly
Barbell Shrug|Hold the bar with straight arms / Pull your shoulders straight up / Hold briefly, lower slowly
Dumbbell Shrug|Hold the dumbbells at your sides / Pull your shoulders straight up / Hold briefly, lower slowly
Cable External Rotation|Pulley at elbow height, elbow bent 90 degrees at your side / Rotate your forearm outward / Return slowly, then switch sides
Cable Internal Rotation|Pulley at elbow height, elbow at your side / Rotate your forearm toward your stomach / Return slowly, then switch sides
Barbell Curl|Underhand grip at shoulder width, elbows at your sides / Curl the bar to your chest / Extend slowly, no swinging
EZ-Bar Curl|Take the EZ bar on the angled grips / Curl to your chest, keep your elbows still / Extend slowly
Preacher Curl (EZ-Bar)|Rest your upper arms flat on the pad / Curl the bar up / Extend slowly until almost straight
Preacher Curl (Machine)|Upper arms on the pad, elbows in line with the pivot / Curl the handles up / Extend slowly
Dumbbell Curl|Dumbbells at your sides, palms forward / Curl to your shoulders, keep your elbows still / Extend slowly
Hammer Curl|Hold the dumbbells with palms facing each other / Curl to your shoulders / Extend slowly
Incline Dumbbell Curl|Let your arms hang straight down on an incline bench / Curl without moving your upper arms / Extend fully and slowly
Concentration Curl|Sit and rest your upper arm against your inner thigh / Curl the dumbbell to your shoulder / Extend slowly, then switch sides
Cable Curl|Pulley low, take the bar underhand / Curl to your chest, elbows at your sides / Extend slowly
Cable Hammer Curl (Rope)|Pulley low, hold the rope with thumbs up / Curl to your shoulders / Extend slowly
Bayesian Curl|Stand with your back to the low pulley, arm behind your body / Curl while your upper arm stays back / Extend slowly, then switch sides
Triceps Pushdown (Rope)|Pulley high, elbows at your sides / Push the rope down and spread it slightly at the bottom / Return slowly to 90 degrees
Triceps Pushdown (Bar)|Take the bar overhand, elbows at your sides / Push down until your arms are straight / Return slowly
Overhead Triceps Extension (Cable)|Back to the cable, rope behind your head / Extend your arms forward and up / Bend slowly
Overhead Triceps Extension (Dumbbell)|Hold one dumbbell overhead with both hands / Lower it behind your head, elbows pointing forward / Extend up
Skull Crusher|Lie down and hold the bar over your chest / Lower it to your forehead or just behind / Extend your arms, keep your elbows in
Triceps Kickback|Bend forward, upper arm parallel to the floor / Extend your forearm back / Bend slowly
Triceps Extension (Machine)|Rest your elbows in line with the pivot / Extend the handles down / Return slowly
Wrist Curl|Rest your forearms on the bench, palms up / Curl your wrists up / Lower slowly
Reverse Curl|Take the bar overhand / Curl to your chest, wrists straight / Extend slowly
Farmer's Walk|Pick up heavy dumbbells at your sides / Walk upright with short steps / Set them down with control when time is up
Back Squat|Bar on your upper back, feet shoulder width apart / Squat down, knees tracking over your toes / Drive up through your whole foot
Front Squat|Bar across the front of your shoulders, elbows high / Squat down, staying upright / Drive up
Smith Machine Squat|Bar on your upper back, feet slightly in front of you / Squat down / Drive up and rack it at the end
Goblet Squat|Hold the dumbbell upright in front of your chest / Squat deep, staying upright / Drive up
Hack Squat|Back and shoulders on the pads, feet shoulder width apart / Lower deep / Drive up without locking your knees hard
Pendulum Squat|Shoulders under the pads, feet centered / Lower slowly and deep / Drive up
Belt Squat|Put on the belt and hook it in / Squat down, staying upright / Drive up
Leg Press|Feet shoulder width apart on the platform / Lower without your pelvis lifting off the pad / Push up without locking your knees hard
Leg Press (Single Leg)|Place one foot in the middle of the platform / Lower with control / Push up, then switch sides
Leg Extension|Knees in line with the pivot, pad above your feet / Extend your legs, hold briefly at the top / Lower slowly
Seated Leg Curl|Knees in line with the pivot, thighs secured / Pull your heels down and back / Return slowly
Lying Leg Curl|Lie face down, pad above your heels / Pull your heels to your glutes, hips stay down / Lower slowly
Nordic Curl|Kneel with your feet secured, body straight / Lower yourself forward slowly / Catch yourself with your hands and push back
Walking Lunge|Dumbbells at your sides, take a long step forward / Lower your back knee toward the floor / Push up and take the next step
Reverse Lunge|Step backward / Lower your back knee toward the floor / Push up through your front leg
Bulgarian Split Squat|Place your back foot on the bench / Lower straight down / Push up through your front foot, then switch sides
Step-Up|Place one whole foot on the bench / Push up using only that leg / Step down with control
Bodyweight Squat|Feet shoulder width apart, arms forward / Squat down / Drive up
Deadlift|Bar over mid-foot, back flat, build tension / Push the floor away and keep the bar close to your body / Extend your hips, set down with control
Sumo Deadlift|Wide stance, hands inside your knees / Push your knees out and lift the bar / Extend your hips, set down with control
Romanian Deadlift|Stand upright, knees slightly bent / Push your hips back and lower the bar close to your legs / Extend your hips once you feel your hamstrings stretch
Dumbbell Romanian Deadlift|Hold the dumbbells in front of your thighs / Push your hips back, keep your back flat / Drive your hips forward
Trap Bar Deadlift|Stand in the middle of the bar and take the handles / Stand up with a flat back / Set down with control
Good Morning|Light bar on your upper back / Push your hips back and bend your torso forward / Extend your hips
Hip Thrust (Barbell)|Shoulder blades on the bench, bar on your hips / Raise your hips to full extension, chin slightly tucked / Hold briefly, lower slowly
Hip Thrust (Machine)|Back on the pad, belt or pad across your hips / Extend your hips upward / Hold briefly at the top, lower slowly
Glute Bridge|Lie on your back, feet flat on the floor / Raise your hips until your body forms a line / Hold briefly, lower slowly
Cable Kickback|Attach the ankle strap to the low pulley / Extend your leg back, keep your pelvis still / Return slowly, then switch sides
Cable Pull-Through|Back to the low pulley, rope between your legs / Push your hips back / Drive your hips forward
Hip Abduction (Machine)|Place your knees against the outer pads / Push your legs outward / Return slowly
Hip Adduction (Machine)|Place the inside of your legs against the pads / Squeeze them together / Open slowly
Back Extension|Hips at the edge of the pad, feet secured / Lower your torso with a flat back / Raise until your body forms a line
Back Extension (Machine)|Secure your pelvis, pad on your upper back / Extend your torso backward / Return slowly
Standing Calf Raise (Machine)|Balls of your feet on the edge, shoulders under the pads / Rise onto your toes, hold briefly at the top / Lower deep and slowly
Seated Calf Raise (Machine)|Balls of your feet on the edge, pads on your knees / Raise your heels / Lower deep and slowly
Calf Press (Leg Press)|Only the balls of your feet on the lower edge of the platform / Push the platform away with your feet / Return slowly into the stretch
Calf Raise (Bodyweight)|Place the balls of your feet on a step / Rise onto your toes / Lower deep and slowly
Kettlebell Swing|Swing the kettlebell back between your legs / Extend your hips explosively, arms stay loose / Let it swing back, keep your back flat
Kettlebell Goblet Squat|Hold the kettlebell in front of your chest / Squat deep, staying upright / Drive up
Turkish Get-Up|Lie down and hold the kettlebell straight above your shoulder / Stand up via elbow, hand and knee / Return the same way
Plank|Place your forearms under your shoulders / Keep your body straight, brace your abs and glutes / Keep breathing steadily
Side Plank|Support yourself sideways on your forearm / Raise your hips and keep your body straight / Hold for time, then switch sides
Crunch|Lie on your back, knees bent / Lift your shoulders and bring your ribs toward your pelvis / Lower slowly
Crunch (Machine)|Take the handles, back on the pad / Curl your torso / Return slowly
Cable Crunch|Kneel in front of the high pulley, rope beside your head / Curl your torso, keep your hips still / Return slowly
Decline Sit-Up|Secure your feet on the decline bench / Curl your torso up / Roll back down slowly
Hanging Leg Raise|Hang from the bar without swinging / Raise your legs and curl your pelvis / Lower slowly
Hanging Knee Raise|Hang from the bar / Pull your knees to your chest and curl your pelvis / Lower slowly
Captain's Chair Leg Raise|Forearms on the pads, back supported / Raise your knees or straight legs / Lower slowly
Lying Leg Raise|Lie on your back, lower back stays on the floor / Raise your legs / Lower slowly without touching down
Ab Wheel Rollout|Kneel with the wheel under your shoulders / Roll forward slowly, don't let your back sag / Pull back
Russian Twist|Sit leaning back slightly, feet down or raised / Rotate your torso from side to side / Move calmly and with control
Cable Woodchopper|Stand side-on to the pulley, arms almost straight / Pull the handle diagonally across your body / Return slowly, then switch sides
Pallof Press|Stand side-on to the pulley, handle in front of your chest / Extend your arms forward without rotating your torso / Return, then switch sides
Dead Bug|Lie on your back, arms and knees up / Slowly extend the opposite arm and leg / Return and switch sides
Rowing Machine|Push off with your legs / Lean back slightly, then pull the handle to your stomach / Return in reverse order
Treadmill|Set speed and incline / Run or walk upright without holding on / Slow down gradually at the end
Stationary Bike|Adjust the seat so your knee stays slightly bent at the bottom / Pedal steadily / Cool down easily at the end
Stair Climber|Stand upright, rest your hands only lightly / Climb full steps at a steady pace / Slow down at the end
Elliptical|Stand upright, whole feet on the pedals / Move steadily and use your arms / Slow down at the end
`.trim().split('\n').forEach(function (l) { l = l.split('|'); HOW_EN[l[0]] = l[1].split(' / '); });
