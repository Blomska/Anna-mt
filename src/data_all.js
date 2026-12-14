const TOPICS = [
  {id:'aufbau', name:'Aufbau & Funktion der Bandscheibe', short:'Aufbau BS'},
  {id:'stadien', name:'Stadien der BS-Pathomorphologie', short:'Stadien BS'},
  {id:'instab', name:'Klinisch lumbale Instabilität', short:'Instabilität'},
  {id:'lumbrad', name:'Lumbale Radikulopathie', short:'Lumbale Radik.'},
  {id:'zervbs', name:'Zervikale BS-Patho & Instabilität', short:'Zervikal BS'},
  {id:'zervrad', name:'Zervikale Radikulopathie', short:'Zervikale Radik.'},
  {id:'myelo', name:'Zervikale Myelopathie', short:'Myelopathie'},
  {id:'hcanat', name:'Neuroanatomie & Anatomie hochzervikal', short:'Anatomie HC'},
  {id:'hcpatho', name:'Pathologie hochzervikal', short:'Patho HC'},
  {id:'hwspatho', name:'Pathologie HWS', short:'Patho HWS'},
  {id:'vask', name:'Vaskuläre Pathologie HWS', short:'Vaskulär'},
  {id:'lwspatho', name:'Pathologie LWS', short:'Patho LWS'},
  {id:'isg', name:'Pathologie ISG', short:'Patho ISG'},
  {id:'neuro', name:'Reflexe, Kennmuskeln & Nervendehntests', short:'Neuro-Untersuchung'},
  {id:'kopf', name:'Kopfschmerz & Schwindel', short:'Kopf & Schwindel'},
  {id:'huefte', name:'Pathologie Hüfte', short:'Patho Hüfte'},
  {id:'knie', name:'Pathologie Knie', short:'Patho Knie'},
  {id:'fuss', name:'Pathologie Fuß & Sprunggelenk', short:'Patho Fuß'},
  {id:'bindeg', name:'Bindegewebe', short:'Bindegewebe'},
  {id:'schmerz', name:'Schmerzarten & Referred Pain', short:'Schmerzarten'},
  {id:'wund', name:'Flaggensystem & Wundheilung', short:'Flaggen & Wundheilung'},
  {id:'einteil', name:'Einteilung der Pathologie', short:'Einteilung Patho'},
  {id:'auto', name:'Autoimmunerkrankungen', short:'Autoimmun'},
  {id:'bwspatho', name:'Pathologie BWS', short:'Patho BWS'},
  {id:'rippen', name:'Pathologie Rippen & Sternum', short:'Rippen & Sternum'}
];

const FOLDERS=[
  {id:'patho', name:'Pathologien Wirbelsäule & Thorax', ids:['stadien','instab','lumbrad','zervbs','zervrad','myelo','hcpatho','hwspatho','vask','bwspatho','rippen','lwspatho']},
  {id:'extr', name:'Pathologien Becken & Beine', ids:['isg','huefte','knie','fuss']},
  {id:'allg', name:'Allgemeine Pathologie', ids:['einteil','bindeg','wund','schmerz','auto']},
  {id:'grund', name:'Anatomie & Untersuchung', ids:['aufbau','hcanat','neuro','kopf']}
];
const W = [
// ================= AUFBAU =================
{t:'aufbau', q:`Aus welchen zwei Hauptanteilen besteht die Bandscheibe?`, a:`Nucleus pulposus und Anulus fibrosus.
Im Erwachsenenalter wird der Aufbau immer homogener und faserknorpeliger.`},
{t:'aufbau', q:`Welche Zonen hat der Anulus fibrosus und womit sind sie verbunden?`, a:`• Innenzone (zusammen mit dem Nucleus): kaudal und kranial mit den Deckplatten der WK verwachsen (hyaliner Knorpel)
• Außenzone: Kontakt zur Apophysis anularis`},
{t:'aufbau', q:`Wo entstehen in der Bandscheibe i. d. R. die ersten Schäden?`, a:`Zwischen den Fasern der Innen- und Außenzone des Anulus.
Meist dorsal, weil die Flexion die dorsalen Fasern am stärksten auf Zug bringt (ventral und lateral sind die Fasern dicker).`},
{t:'aufbau', q:`Was sind Sharpey-Fasern und warum sind sie klinisch wichtig?`, a:`• Äußerste Schicht der Außenzone des Anulus, also die Ummantelung der BS
• Dick und widerstandsfähig
• Erst wenn die Sharpey-Fasern reißen, kann BS-Material prolabieren.`},
{t:'aufbau', q:`Welche Zellen sitzen außen bzw. innen in der Bandscheibe und was produzieren sie?`, a:`• Außen: Fibroblasten/Fibrozyten → reagieren auf Zug → Kollagen Typ I
• Innen: Chondroblasten/Chondrozyten → reagieren auf Druck → Kollagen Typ II`},
{t:'aufbau', q:`Woraus besteht die Matrix der Bandscheibe?`, a:`Aus Grundsubstanz, Wasser sowie kollagenen und elastischen Fasern.
Die Grundsubstanz besteht aus Proteoglykanaggregaten (an einer Hyaluronsäurekette).`},
{t:'aufbau', q:`Wie sind die Proteoglykanaggregate aufgebaut und warum binden sie Wasser?`, a:`• Am Anfang: Keratansulfat
• Am Ende: viel Chondroitinsulfat (negativ geladen → bindet Wasser)
• Die Anteile stoßen sich gegenseitig ab → halten die BS „aufgespannt“`},
{t:'aufbau', q:`Wofür braucht die Bandscheibe viel Wasser?`, a:`Für ihre Formstabilität. Formstabilität bedeutet passive segmentale Stabilität.`},
{t:'aufbau', q:`Welche 5 Faktoren steuern den Wasseraustausch der Bandscheibe?`, a:`1. Bewegungsabhängiger Transport
2. Bindungskraft der Proteoglykane (negative Ladung)
3. Kompression durch das Körpergewicht
4. Abstoßungskräfte von Keratan- und Chondroitinsulfat
5. Dehnungsrezeptoren, die bei maximaler Wassermenge den Stopp auslösen
Tendenz: 1 + 2 eher Wasser rein, 3–5 eher Wasser raus.`, fix:'Ergänzt: Tendenz Wasser rein/raus'},
{t:'aufbau', q:`Beschreibe Hydration und Dehydration der Bandscheibe im Tagesverlauf.`, a:`• Tagsüber: Sitzen und Stehen bringen viel Kompression → Dehydration (wird durch die Proteoglykanaggregate begrenzt)
• Nachts: Bindungskraft der Proteoglykanaggregate → Hydration (begrenzt durch Dehnungsrezeptoren)
→ Morgens viel Wasser, tagsüber nimmt es ab, in Entlastungsphasen kommt wieder Wasser hinein.`},
{t:'aufbau', q:`Was ist die piezoelektrische Aktivität der Bandscheibe und wozu ist sie gut?`, a:`Bei Bewegung entstehen wechselnde Spannungszustände, weil positiv und negativ geladene Bestandteile bei wechselnder Belastung innerhalb der BS verschoben werden.
Hohe piezoelektrische Aktivität → mehr Synthese der Fibroblasten → mehr Zellen und Bausteine der Grundsubstanz.`},
{t:'aufbau', q:`Wie wird die Bandscheibe ernährt?`, a:`Durch Diffusion und Osmose.
Embryonal gibt es noch mehr Gefäße, beim Erwachsenen nicht mehr (nur noch am äußeren Rand).`},
{t:'aufbau', q:`Wie ist die Bandscheibe innerviert?`, a:`• Dorsaler Anteil aus dem N. sinuvertebralis (im Skript „A. sinuvertebralis“)
• Multisegmental
• Laterales Drittel: unilateral, mittleres Drittel: bilateral`},
{t:'aufbau', q:`Wofür sorgt die Bandscheibe (4 Funktionen)?`, a:`• Segmentale passive Stabilität
• Puffer von Stoß und Kompression
• Auffangen von Zug- und Rotationskräften
• Limitierung endgradiger Bewegung`},

// ================= STADIEN =================
{t:'stadien', q:`Wodurch entsteht eine BS-Pathomorphologie und wer ist typischerweise betroffen?`, a:`Durch einseitiges Belastungs- und Bewegungsverhalten.
• I. d. R. zwischen 18 und 35 Jahren (Studium, Ausbildung, weniger Sport), heute immer jünger
• Hält das an, entsteht eine pathomorphologische Veränderung
• Meist L4/L5 und L5/S1
• Verläuft progredient (außer z. B. durch Unfall)`},
{t:'stadien', q:`Nenne die 5 Stadien der BS-Pathomorphologie in Reihenfolge.`, a:`1. Bulging Disc
2. Kleine Protrusion
3. Große Protrusion
4. Prolaps
5. Sequester`},
{t:'stadien', q:`Welche Stadien sind „contained“, welche „non-contained disc lesions“ und was ist der Unterschied?`, a:`• Contained (kleine + große Protrusion): Schäden der Anulusfasern, Sharpey-Fasern intakt → BS-Material kann nicht prolabieren
• Non-contained (Prolaps + Sequester): große Schäden der Anulusfasern, dorsale Sharpey-Fasern rupturiert`},
{t:'stadien', q:`Welche Heilungsstrategie hat welches Stadium?`, a:`• Bulging Disc: physiologisch → Regeneration (6 Wo – 3 Mo)
• Ab kleiner Protrusion: pathologisch → Reparation`},
{t:'stadien', q:`Wie unterscheiden sich kleine und große Protrusion in Haltungsabhängigkeit und Deviation?`, a:`• Kleine Protrusion: haltungsabhängige Beschwerden, keine Deviation
• Große Protrusion: nicht haltungsabhängige Beschwerden, korrigierbare oder nicht korrigierbare Deviation`},
{t:'stadien', q:`Welche Varianten gibt es beim Prolaps und beim Sequester (bezogen auf das LPP)?`, a:`Jeweils:
• limitiert: Lig. longitudinale posterius intakt
• nicht limitiert: LPP rupturiert`},
{t:'stadien', q:`Bulging Disc: Wie entsteht sie?`, a:`Erste pathomorphologische Veränderung, Folge von langem Sitzen (je länger, desto stärker die Dehydration).
• Aktivität reicht nicht für bewegungsabhängigen Transport
• Weniger Wasser und Nährstoffe; zu wenig Proteoglykanaggregate, um Wasser zu binden
• Weniger piezoelektrische Aktivität → wenig Fibroblasten-Synthese → weniger Grundsubstanz
→ Höhenabnahme, weniger intradiskaler Druck, weniger Formstabilität, mehr Belastung der dorsalen Anulusfasern durch Translation nach anterior`},
{t:'stadien', q:`Bulging Disc: Leitsymptomatik?`, a:`• Rückenschmerzen nach langem Sitzen (6–8 Stunden), Zeit verkürzt sich mit der Zeit
• Verschwinden nach kurzer Bewegung (Gehen)
• Verkürzung der schmerzfreien Zeit im Sitzen
• Progrediente Beschwerden`},
{t:'stadien', q:`Bulging Disc: Warum hat der Patient Schmerzen im Sitzen und warum verschwinden sie beim Aufstehen?`, a:`Verlust der Formstabilität → anterolisthierende Kraft des oberen WK → dorsale Anulusfasern kommen auf Zug → lokaler Schmerz.
Sobald der Patient aufsteht und das lokale muskuläre System korrigiert, verschwindet der Schmerz.`},
{t:'stadien', q:`Bulging Disc: Was zeigt der Flexionstest im Stand?`, a:`• Beschleunigte Flexion: Höhenminderung und Verlust der Formstabilität → keine passive segmentale Stabilität, die dorsalen Anulusfasern bremsen erst spät (Kommode wird gekippt, Schublade rutscht nach vorn)
• Verzögerte Deflexion: Segment ist nach der Flexion noch nach ventral transliert (Schublade muss erst wieder geschlossen werden)
• Ggf. unkoordinierter Deflexionsweg durch Instabilität`},
{t:'stadien', q:`Bulging Disc: Merkmale und Therapie?`, a:`Merkmale: alle Bewegungen endgradig ausführbar, sportfähig, kein Referred Pain aus dem Duralärmel, keine Radikulopathie. Meist zu wenig Beschwerden für die Praxis.
Therapie: Haltungs- und Bewegungsverhalten ändern: Sport, wenig Sitzen, Spazieren, Automobilisation.`},
{t:'stadien', q:`Kleine Protrusion: Wie entsteht sie?`, a:`Progrediente Folge einer unbehandelten Bulging Disc.
• Anhaltende Belastung der dorsalen Anulusfasern
• Erste Risse (Rim lesions) am Übergang der inneren zu den äußeren Fasern, zuerst vertikale, später horizontale Risse
• Weiterhin weniger Wasser, aber das Wasser migriert in die Risse
• Dehnungsrezeptoren geschädigt → melden nicht mehr „genug Wasser“
• Zu wenig Proteoglykanaggregate → immer mehr ungebundenes Wasser in den Rissen
• Sharpey-Fasern intakt`},
{t:'stadien', q:`Kleine Protrusion: Warum hat der Patient morgens Schmerzen?`, a:`Nachts kann die Hydration wegen der verletzten Dehnungsrezeptoren nicht gestoppt werden → morgens viel Wasser in der BS → Druck auf die verletzten Fasern → Morgenschmerz.
DD: M. Bechterew.`},
{t:'stadien', q:`Kleine Protrusion: Leitsymptomatik?`, a:`• Rückenschmerzen nach längerem Sitzen (2–4 Stunden)
• Verschwinden nach kurzem Gehen/Bewegen
• Verkürzung der schmerzfreien Zeit im Sitzen
• Progrediente Beschwerden
• Schmerzen morgens (DD Bechterew)`},
{t:'stadien', q:`Kleine Protrusion: Was zeigt der Flexionstest im Stand?`, a:`• Unauffällige Flexion (kein Wasserdefizit, sondern zu viel ungebundenes Wasser)
• Nicht verzögerte Deflexion (keine Translation nach ventral)
• Steife Deflexion: Wasser migriert bei Flexion in die Risse und muss bei Deflexion langsam verteilt werden → Druckgefühl, ggf. Abstützen am Oberschenkel
• Eingeschränkte Extension (Wasserreste in den Rissen → Druckanstieg dorsal)
• Unkoordinierte Deflexion (klinisch lumbale Instabilität)`},
{t:'stadien', q:`Kleine Protrusion: Merkmale?`, a:`• Sportfähig (unter Bewegung wird das Wasser gut verteilt, lokales System arbeitet)
• Kein Referred Pain aus dem Duralärmel und keine Radikulopathie: Läsion zu klein, um den Duralärmel zu erreichen`},
{t:'stadien', q:`Kleine Protrusion: Therapie nach Heilungsphasen?`, a:`• Entzündungsphase: Sitzzeit reduzieren, aktives Bewegen, Beckenkippen in SL, Spazieren
• Proliferationsphase: segmentale Mobi + Automobi im schmerzfreien Bereich, Stabilizer, Haltungs- und Bewegungsverhalten ändern
• Konsolidierungsphase: endgradige segmentale Mobi, Extension erarbeiten`},
{t:'stadien', q:`Große Protrusion: Wie entsteht sie?`, a:`• Trotz kleiner Protrusion ändert sich das Haltungs- und Belastungsverhalten nicht
• Größere Schäden mit horizontalen Rissen und multilaminärem Verlauf
• Zu viel ungebundenes Wasser, mehr Migration in die Risse
• Ggf. Druck auf den Duralärmel → Referred Pain monosegmental, unilateral (selten Radikulopathie, aber möglich)
• Nachts so starke Hydration, dass der Patient mit Schmerzen aufwacht`},
{t:'stadien', q:`Große Protrusion: Leitsymptomatik?`, a:`• Rückenschmerzen nach kurzem Sitzen (20 min – 1 Stunde)
• Längere Bewegung nötig, um die Beschwerden zu lindern
• Ggf. haltungsunabhängige Beschwerden
• Progredienz
• Nächtliches Aufwachen mit Schmerz und Schmerz nach dem Aufstehen
• Ggf. Referred Pain
• Flexionstest im Stand: Deviation zur heterolateralen Seite, eingeschränkte Flexion, steife Deflexion, stark eingeschränkte Extension, unkoordinierte Deflexion`, fix:'Ergänzt: Flexionstest'},
{t:'stadien', q:`Große Protrusion: Was zeigt der Flexionstest im Stand?`, a:`• Deviation zur heterolateralen Seite, um Druck von den beschädigten Fasern zu nehmen
• Eingeschränkte Flexion
• Steife Deflexion
• Stark eingeschränkte Extension
• Unkoordinierte Deflexion`},
{t:'stadien', q:`Große Protrusion: Merkmale und Besonderheiten der Untersuchung?`, a:`Merkmale: nicht mehr sportfähig, alle aktiven Bewegungen endgradig eingeschränkt.
Untersuchung:
• Extension nicht in BL testen
• Homonyme Flexion in SL möglich
• Lumbale Stabi mit Stabilizer möglich
• Verdacht auf Referred Pain → Slump in SL
• Verdacht auf Radikulopathie → neurologische Untersuchung`},
{t:'stadien', q:`Große Protrusion: Therapie nach Heilungsphasen?`, a:`• Entzündung: Belastung und Bewegung reduzieren, Beckenkippen in SL im schmerzfreien Bereich, ggf. Spaziergänge
• Proliferation: segmentale Mobi + Automobi im schmerzfreien Bereich, Stabilizer, Haltungs- und Bewegungsverhalten ändern
• Konsolidierung: endgradige segmentale Mobi, Bewegung in Arbeitspausen, tägliche Gehstrecke steigern, Rückentraining, nach 6–8 Wo sportfähig`},
{t:'stadien', q:`Wann ist bei BS-Pathomorphologie eine OP indiziert?`, a:`Nur bei (lumbaler) Radikulopathie mit:
• therapieresistenten neuropathischen Schmerzen
• Lähmung
• Störung der Blasen-/Mastdarmfunktion`},
{t:'stadien', q:`Prolaps: Wie entsteht er?`, a:`• Trotz großer Protrusion ändert sich das Haltungs- und Belastungsverhalten nicht
• Schäden werden größer, Sharpey-Fasern nicht mehr intakt
• BS-Material und Wasser treten aus dem Inneren aus
• Raumforderung so groß, dass Druck auf den Duralärmel kommt → Referred Pain, ggf. Radikulopathie
• Oft mit Riss des Lig. longitudinale posterius`},
{t:'stadien', q:`Prolaps: Leitsymptomatik?`, a:`• Durchgehend Rückenschmerzen (24 h)
• Starke Schmerzen bei Belastung
• Sitzen kaum möglich
• Deutlich eingeschränkte Bewegungsbereitschaft, alle aktiven Bewegungen stark eingeschränkt
• Heterolateraler Shift im Stand
• Referred Pain aus dem Duralärmel (unilateral, monosegmental)
• Ggf. Radikulopathie
Flexionstest: keine Bereitschaft zum Ausführen.`},
{t:'stadien', q:`Wann sind 24-Stunden-Schmerzen eine Red Flag?`, a:`Wenn sie ohne vorangegangene Klinik einer BS-Pathomorphologie auftreten.`},
{t:'stadien', q:`Prolaps/Sequester: Was gilt für die Untersuchung?`, a:`• Klinische regionale und segmentale Untersuchung nicht möglich
• Stabilizer oft nicht möglich
• Verdacht auf Referred Pain → Slump in SL
• Verdacht auf Radikulopathie → neurologische Untersuchung
• SLR nur bei neuropathischen Schmerzen`},
{t:'stadien', q:`Prolaps: Therapie nach Heilungsphasen?`, a:`• Entzündung: Bettruhe + Stufenlage, kein Sitzen, kleine Gänge im Haus, Belastung und Bewegung reduzieren, Beckenkippen in SL
• Proliferation: segmentale Flexion (ID), Automobi im schmerzfreien Bereich, Mobi umliegender Gelenke
• Konsolidierung: Stabilizer, Bewegung in Arbeitspausen, tägliche Gehstrecke steigern, nach 6–8 Wo endgradige segmentale Mobi und Training
• Umbauphase: Manipulation erst nach 3 Mo, Sportfähigkeit
Danach meist rezidivierende Rückenschmerzen → andauerndes Stabi-Training und Mobi.`},
{t:'stadien', q:`Wann muss ein Patient mit Kennmuskellähmung bei Prolaps „EILE“ zur OP?`, a:`Wenn Zehenspitzen- oder Fersengang nicht mehr möglich ist.`},
{t:'stadien', q:`Was ist der Nachteil einer Cortisoninjektion und wann wird sie gemacht?`, a:`Sie hemmt die Synthese der Fibroblasten → die Heilung wird erschwert.
Sie wird gemacht, wenn die konservative Behandlung erfolglos war.`},
{t:'stadien', q:`Sequester: Was passiert pathomorphologisch?`, a:`• Fortgeschrittenes Stadium
• Ausgetretenes BS-Material wird „abgeklemmt“ und gelangt in den Epiduralraum (i. d. R. bei Extension)
• Fast immer mit Ruptur des Lig. longitudinale posterius
• Bei Flexion kann der Sequester nach kranial wandern → multisegmentale Radikulopathien, ggf. Kauda-Syndrom`},
{t:'stadien', q:`Sequester: Leitsymptomatik und Vorgehen?`, a:`• 24 Stunden Schmerz
• Starke Schmerzen bei Belastung
• Meist ist der Schmerz so stark, dass eine direkte Überweisung zum Arzt erfolgt`},
{t:'stadien', q:`Kann ein Patient Stadien der BS-Pathomorphologie überspringen?`, a:`Ja: Durch Traumata, abrupte Extension o. Ä. können größere Schäden entstehen und Stadien übersprungen werden. I. d. R. verläuft es aber progredient.`},
{t:'stadien', q:`Ordne die Sitzzeit bis zum Schmerz dem Stadium zu: 6–8 h, 2–4 h, 20 min–1 h, gar nicht.`, a:`• 6–8 h → Bulging Disc
• 2–4 h → kleine Protrusion
• 20 min – 1 h → große Protrusion
• Sitzen kaum möglich / 24-h-Schmerz → Prolaps (bzw. Sequester)`},

// ================= INSTABILITÄT =================
{t:'instab', q:`Wie hängen klinisch lumbale Instabilität und BS-Pathomorphologie zusammen?`, a:`Die klinisch lumbale Instabilität entwickelt sich zwangsläufig parallel zu einer BS-Pathomorphologie.`},
{t:'instab', q:`Durch welche drei Subsysteme wird die Stabilität der LWS gewährleistet?`, a:`• Passives Subsystem (Wirbelsäule: Diskus, Kapsel-Band-Apparat)
• Aktives Subsystem (spinale Muskeln)
• Kontrollierendes Subsystem (neurogene Strukturen)
Nur wenn alle drei funktionieren, ist die Wirbelsäule stabil.`},
{t:'instab', q:`Passives Subsystem: Aufgaben und Untersuchung?`, a:`• Limitiert endgradige Bewegungen
• Sorgt für ein stabiles Bewegungsende
Untersuchung: Anamnese, regionale und segmentale Untersuchung.`},
{t:'instab', q:`Was limitieren Facettengelenke, Gelenkkapseln, Bandscheiben und Ligamente jeweils?`, a:`• Facettengelenke: Extension
• Gelenkkapseln: Flexion, Rotation, Lateralflexion
• Bandscheiben: passive Stabi in allen Richtungen
• Lig. longitudinale ant.: Extension
• Lig. longitudinale post., Lig. interspinale, Lig. flavum: Flexion`},
{t:'instab', q:`Was passiert bei passiver Stabilisierung in Extension?`, a:`• Kompression des dorsalen Diskus
• Zug auf die ventralen Fasern des Diskus
• Facettengelenke schließen
• Zug auf das Lig. longitudinale ant.`},
{t:'instab', q:`Was passiert bei passiver Stabilisierung in Flexion?`, a:`• Ventraler Diskus wird komprimiert
• Zug auf die dorsalen Fasern des Diskus
• Gelenkkapseln der Facettengelenke und Lig. longitudinale post. kommen auf Zug
• Lig. interspinale und Lig. flavum verstärken die Stabi`},
{t:'instab', q:`Was passiert bei passiver Stabilisierung in Rotation, Lateralflexion und mehrdimensionaler Bewegung?`, a:`Einzelne Anteile der Gelenkkapsel, Facettengelenke und Anulusfasern kommen auf Zug; Ligamente verstärken die Stabi.`},
{t:'instab', q:`Lokales System: Welche Muskeln gehören dazu?`, a:`Tiefe, monosegmental oder gering multisegmental verlaufende Muskeln, z. B.:
• Mm. multifidi
• Mm. rotatores breves
• Mm. interspinales
• M. quadratus lumborum
• M. transversus abdominis`},
{t:'instab', q:`Lokales System: Nenne die Eigenschaften.`, a:`• Stabilisiert einzelne Bewegungssegmente während aller Bewegungen
• Zuständig für die aktive Kontrolle der neutralen Zone
• Spannt unabhängig von der Bewegungsrichtung an (z. B. M. rotator brevis nicht nur bei Rotation)
• Kontinuierliche Kraftlieferung
• Beide Seiten spannen gleichzeitig an
• Benötigt propriosensorischen Input (bei BS-Patho fehlt er durch Sitzen)`},
{t:'instab', q:`Lokales System: Wie wird es untersucht?`, a:`Anamnese, Flexionstest, Stabilizer (und Untersuchung auf BS-Pathomorphologie).`},
{t:'instab', q:`Globales System: Welche Muskeln gehören dazu?`, a:`Oberflächliche, multisegmentale Rücken- und Bauchmuskulatur, z. B. M. erector spinae, M. iliocostalis, M. rectus abdominis.`},
{t:'instab', q:`Globales System: Nenne die Eigenschaften.`, a:`• Puffert und stabilisiert nur größere Kräfte
• Zuständig für die Kontrolle der ROM
• Aktivität ist richtungsabhängig
• Kraftlieferung nicht kontinuierlich
• Synergisten und Antagonisten, konzentrisch und exzentrisch möglich
• Gibt die Richtung der Bewegung im Raum an
• Limitiert endgradige Bewegungen → unterstützt das passive Subsystem
Untersuchung: Anamnese, Krafttests, Bewegungsuntersuchung.`},
{t:'instab', q:`Was ist die neutrale Zone?`, a:`Der Bereich um die Mittelstellung, in dem die Bewegung mit minimalem Widerstand erfolgt, also keine Struktur die Bewegung hemmt. Kontrolliert wird sie aktiv vom lokalen System.`},
{t:'instab', q:`Kontrollierendes Subsystem: Woraus besteht es und was passiert bei Ausfall?`, a:`• Motorische Netzwerke, die lokales und globales System ansteuern
• Sensorische Nerven, die Bewegungsverlauf und -ende rückmelden, um ggf. über Reflexe einzugreifen
Bei Ausfall (neurologische Erkrankung) geht die aktive Stabi unmittelbar und die passive Stabi perspektivisch verloren.
Untersuchung: Anamnese, neurologische Untersuchung; bei Verdacht auf neurologische Störung → Arzt.`},
{t:'instab', q:`Instabiler Bewegungsweg: Wie heißt diese Form noch und was sind die Befunde?`, a:`= aktive Instabilität
• Ggf. diskontinuierlicher Bewegungsverlauf beim Flexionstest im Stand
• Unspezifische Rückenschmerzen
• Ggf. Klinik einer Bulging Disc / kleinen Protrusion
Mehr Translation im Verhältnis zur Angulation, Rhythmus und Verlauf diskontinuierlich.`},
{t:'instab', q:`Instabiler Bewegungsweg: Welche Fehlfunktion liegt im passiven Subsystem vor?`, a:`• Vergrößerte neutrale Zone
• Abnahme des Widerstands der Gelenkflächen
• Bulging Disc / kleine Protrusion → Verlust der Formstabilität → vermehrte Translation → größere neutrale Zone`},
{t:'instab', q:`Instabiler Bewegungsweg: Welche Fehlfunktion liegt im lokalen System vor?`, a:`• Vergrößerte neutrale Zone
• Fehlende Bewegung → fehlender propriosensorischer Input → Atrophie und Fehlfunktion
• Muskeln werden durch Pathologie und Nozisensorik gehemmt
→ Parallel zur BS-Patho entsteht eine Funktionsstörung des lokalen Systems („aktive Instabilität“).`},
{t:'instab', q:`Instabiler Bewegungsweg: Therapie?`, a:`Je nach Stadium der BS-Pathologie:
• Wo 1–3: Stabilizer
• Ab Wo 4: Mattenprogramm, Training, sportspezifisch`},
{t:'instab', q:`Was passiert bei einer Flexionsbewegung, die vom globalen System ausgeführt wird?`, a:`a) Lokales System funktioniert nicht → aktive Instabilität
b) Lokales System funktioniert → segmentale Stabi`},
{t:'instab', q:`Instabiles Bewegungsende: Wie heißt diese Form noch und was sind die Befunde?`, a:`= passive Instabilität
• Vergrößerte ROM
• Unspezifischer Rückenschmerz
• Ggf. Klinik einer großen Protrusion, eines Prolapses oder Sequesters`},
{t:'instab', q:`Instabiles Bewegungsende: Ursache und Therapie?`, a:`Ursache ist strukturell: Strukturen des passiven Systems limitieren nicht mehr (i. d. R. Prolaps, Sequester, große Protrusion oder Trauma) → dann Trainingstherapie.
Fehlfunktion des lokalen Systems kann ebenfalls zu vergrößerter ROM führen: Bewegungen werden nicht mehr in submaximaler Position gestoppt → morphologische Veränderung der passiv stabilisierenden Strukturen. Therapie s. Läsion Ligg./BS/Facettengelenke.`},
{t:'instab', q:`Zusammenfassung: Instabiler Bewegungsweg vs. instabiles Bewegungsende?`, a:`• Instabiler Bewegungsweg: vergrößerte neutrale Zone; Ursachen Bulging Disc, kleine Protrusion, Fehlfunktion lokales System
• Instabiles Bewegungsende: vergrößerte ROM; Ursachen große Protrusion, Prolaps, Sequester, posttraumatische Läsion`},
{t:'instab', q:`Warum entwickelt sich innerhalb einer BS-Patho progredient eine Instabilität mit vergrößerter neutraler Zone?`, a:`Geringe propriosensorische Informationsdichte durch zu wenig Bewegung, dazu hemmt die Nozisensorik das lokale System.`},

// ================= LUMBALE RADIKULOPATHIE =================
{t:'lumbrad', q:`Wie entsteht die Radix dorsalis und was läuft über sie?`, a:`Im Hinterhorn treten für jedes neuroanatomische Segment paarige Fila radicularia dorsalia ein, die aus der Radix dorsalis kommen. Distal bildet sie das dorsale Spinalganglion (dort liegen die Zellkörper der Afferenzen).
Über sie laufen sensible afferente Informationen zum RM und weiter zum Gehirn.`},
{t:'lumbrad', q:`Wie entsteht die Radix ventralis und was läuft über sie?`, a:`Im Vorderhorn treten paarige Fila radicularia ventralia aus und bilden die Radix ventralis.
Über sie laufen efferente motorische Informationen vom Gehirn über das RM in die Peripherie.`},
{t:'lumbrad', q:`Was bilden Radix dorsalis und Radix ventralis zusammen?`, a:`Den Spinalnerv. Er wird vom Duralärmel ummantelt.`},
{t:'lumbrad', q:`Auf welcher Höhe treten die Fila radicularia von L5 ins Rückenmark ein?`, a:`Auf Höhe BWK 11. Radix ventralis und dorsalis laufen dann innerhalb von Dura, Arachnoidea und Pia mater als Teil der Cauda equina nach kaudal.`},
{t:'lumbrad', q:`Beschreibe die Entrance Zone des Spinalnervs L5.`, a:`Entrance Zone = Recessus lateralis.
• Auf Höhe des unteren Drittels von LWK 4 verlassen die Wurzeln die Dura und laufen mit eigenem Duralärmel als Spinalnerv L5 durch den Canalis vertebralis
• Verlauf ganz lateral-ventral im Recessus lateralis
• Passiert die BS L4/5 (= Weichteil-Recessus lateralis) und den WK L5 (= knöcherner Recessus lateralis)`},
{t:'lumbrad', q:`Beschreibe die Middle Zone des Spinalnervs L5.`, a:`Middle Zone = Foramen intervertebrale.
• Auf Höhe des Diskus L5/S1 tritt der Spinalnerv L5 durch das Foramen intervertebrale L5/S1 aus
• Im Foramen besteht er aus dem dorsalen Spinalganglion (Teil der Radix dorsalis, Afferenzen) und der Radix ventralis (Efferenzen)`},
{t:'lumbrad', q:`Was ist die Exit Zone?`, a:`Der Bereich des Austritts aus dem Foramen. Distal davon verläuft der Nerv als peripherer Nerv weiter nach kaudal.`},
{t:'lumbrad', q:`Welche Nerven kann die BS L5/S1 bedrängen und wo?`, a:`• Nerv S1 im Weichteil-Recessus (Entrance Zone)
• Nerv L5 im Foramen intervertebrale L5/S1 (Middle Zone)`},
{t:'lumbrad', q:`An welchen zwei Stellen kann der Nerv L5 durch eine Bandscheibe bedrängt werden?`, a:`• Entrance Zone im Weichteil-Recessus L4/5
• Middle Zone im Foramen L5/S1`},
{t:'lumbrad', q:`Warum ist Druck im Foramen S1/S2 grundlegend erstmal eine Red Flag?`, a:`Zwischen S1 und S2 gibt es keine Bandscheibe → physiologisch kein Druck durch eine BS möglich.
Ausnahme: vollständige Lumbalisation von S1, dann gibt es dort eine BS mit möglicher Bedrohung im Foramen.`},
{t:'lumbrad', q:`Welche Arterien versorgen Radix dorsalis und Radix ventralis und worin unterscheiden sie sich?`, a:`• Radix dorsalis + dorsales Spinalganglion: A. radicularis posterior → dünneres Lumen, dünne Intimawand
• Radix ventralis: A. radicularis anterior → dickeres Lumen
→ Bei Druck gerät zuerst die A. radicularis post. in Versorgungsnot.`},
{t:'lumbrad', q:`Was reagiert bei Druck im lateralen Rezessus zuerst und warum?`, a:`Die Nervenfasern, die am meisten Blut benötigen: je dicker die Faser (dick myelinisiert, am schnellsten), desto mehr Blut.
Reihenfolge: Ia + Ib → II → IIIb → Efferenzen.`},
{t:'lumbrad', q:`Was reagiert bei Druck im Foramen intervertebrale zuerst und warum?`, a:`Die Zellkörper der afferenten Nerven, die am meisten Blut benötigen, denn im Foramen liegt das dorsale Spinalganglion mit den Zellkörpern.
Je größer das Gesamtlumen (Länge × Durchmesser), desto größer der Blutbedarf → II-Fasern zuerst.`},
{t:'lumbrad', q:`Warum haben die II-Fasern das größte Gesamtvolumen?`, a:`Die längsten Fasern laufen bis ganz distal im Segment (z. B. L5 bis zum großen Zeh). Ia-, Ib- und IIIb-Fasern werden im RM über Interneurone verschaltet, II-Fasern nicht: Sie laufen direkt zum Gehirn.
→ II-Fasern sind die längsten mit dem größten Gesamtvolumen (Zellkörper unterschiedlich groß, je nachdem wie weit distal sie laufen).`},
{t:'lumbrad', q:`Nenne die Auslöser einer lumbalen Radikulopathie im lateralen Rezessus.`, a:`• Große Protrusion, Prolaps, Sequester (!)
• Intradurales Hämatom
• Verklebung
• Narbengewebe
• Neoplasie
• Degenerative Retrolisthese`},
{t:'lumbrad', q:`Nenne die Auslöser einer lumbalen Radikulopathie im Foramen intervertebrale.`, a:`• Große Protrusion, Prolaps, Sequester (!)
• Verklebung
• Narbengewebe
• Neoplasie
• Kompression durch Osteophyten am Facettengelenk`},
{t:'lumbrad', q:`Welche Funktion haben Ia-, Ib-, II- und IIIb-Fasern im Kontext der Radikulopathie?`, a:`• Ia: Reflexe
• Ib: Vibrationsempfinden
• II: Oberflächen-/Tiefensensibilität (Parästhesie, später Taubheit)
• IIIb: neuropathischer Schmerz
• Efferenzen: Kraft der Kennmuskulatur`},
{t:'lumbrad', q:`Was bedeutet „Konduktionsblock“?`, a:`Die Faser leitet bei anhaltendem Druck gar nicht mehr. Zum Beispiel bei Ia/Ib: Areflexie und kein Vibrationsempfinden; bei II: Taubheit; bei Efferenzen: Lähmung.`},
{t:'lumbrad', q:`Druck im lateralen Rezessus L4/L5: Welches Segment, welcher Referred Pain?`, a:`Protrusion dorsal → Entrance Zone im Weichteil-Rezessus, Duralärmel Nerv L5 (neuroanatomisches Segment L5).
• Duralärmel: monosegmental + unilateral
• Kleine Area radicularis: Trochanter
• Große Area radicularis: lateraler Oberschenkel bis Knie
(abhängig von der Größe des Schadens und der Sensibilität des Patienten)`},
{t:'lumbrad', q:`Druck im lateralen Rezessus L4/L5: Beschreibe die Symptom-Reihenfolge.`, a:`1. Ia + Ib: abgeschwächte Reflexe L5 (Fußrücken, Tibialis post.) + Vibration med. Kalkaneus (merkt Patient nicht) → Konduktionsblock: Areflexie, keine Vibration
2. II: Parästhesien im Bereich der höchsten sensorischen Dichte (ventromedialer Unterschenkel) → Taubheit
3. IIIb: neuropathischer Schmerz im gesamten Verlauf L5
4. A. radicularis ant.: Schwäche der Kennmuskulatur → Lähmung`},
{t:'lumbrad', q:`Druck im lateralen Rezessus L5/S1: Welches Segment, welcher Referred Pain?`, a:`Protrusion dorsal → Entrance Zone im Weichteil-Rezessus, Nerv S1.
• Duralärmel: monosegmental + unilateral
• Kleine Referred Area: Tuber (ischiadicum)
• Große Referred Area: dorsaler Oberschenkel`},
{t:'lumbrad', q:`Druck im lateralen Rezessus L5/S1: Beschreibe die Symptom-Reihenfolge.`, a:`1. Ia + Ib: abgeschwächter Achillessehnenreflex + Vibration Malleolus (lat.) → Konduktionsblock: Areflexie
2. II: Parästhesien an der dorsolateralen Wade → Taubheit dorsolaterale Wade
3. IIIb: neuropathischer Schmerz im gesamten Verlauf S1
4. Efferenz: Schwäche der Kennmuskulatur → Lähmung`},
{t:'lumbrad', q:`Druck im Foramen L5/S1: Welches Segment, welcher Referred Pain?`, a:`Protrusion dorsolateral → Middle Zone, Duralärmel Nerv L5.
• Monosegmental + unilateral
• Kleine Area radicularis: Trochanter
• Große Area radicularis: lateraler Oberschenkel bis Knie`},
{t:'lumbrad', q:`Druck im Foramen L5/S1: Beschreibe die Symptom-Reihenfolge.`, a:`1. II-Fasern (längste): spontane Entladung → Parästhesien am großen Zeh
2. Dying back: distale II-Fasern Konduktionsblock → Taubheit Großzehe; proximal endende II-Fasern Versorgungsnot → Parästhesien medialer Fußrand
3. Ia + Ib: Abnahme Reflexe (Fußrücken, Tib. post.) + Vibration Großzehengrundgelenk → Areflexie, Vibrationsverlust
4. IIIb: neuropathischer Schmerz im gesamten Gebiet L5
5. Efferenz: Schwäche → Lähmung der Kennmuskulatur`},
{t:'lumbrad', q:`Was ist das Dying-back-Phänomen?`, a:`Bei längerem/stärkerem Druck im Foramen bekommen die II-Fasern, die nach distal laufen, einen Konduktionsblock (Taubheit ganz distal, z. B. Großzehe), während die proximaler endenden II-Fasern in Versorgungsnot geraten (Parästhesien weiter proximal, z. B. medialer Fußrand).`},
{t:'lumbrad', q:`Druck im Foramen S1/S2 (bei Lumbalisation): Symptom-Reihenfolge?`, a:`Referred Pain: Tuber / dorsaler Oberschenkel
1. II: Parästhesien kleiner Zeh → Dying back: Taubheit kleiner Zeh, Parästhesien lateraler Fußrand
2. Ia + Ib: Abnahme Achillessehnenreflex + Vibration Kleinzehengrundgelenk → Areflexie
3. IIIb: neuropathischer Schmerz im gesamten Gebiet S1
4. Efferenz: Schwäche → Lähmung
Ohne Lumbalisation: Taubheit/Kribbeln kleiner Zeh = Red Flag (mit unklaren Beckenschmerzen v. a. Beckentumor).`},
{t:'lumbrad', q:`Können II-Fasern vor den Ia/Ib-Fasern auffällig sein (lateraler Rezessus)?`, a:`Ja, die II-Fasern können schon vor einem Konduktionsblock der Ia/Ib-Fasern auffällig sein, aber nicht vor Beginn der Abschwächung der Ia/Ib-Qualität.`},
{t:'lumbrad', q:`Was kann beim forcierten Heben in Flexion passieren?`, a:`Neuropathische Schmerzen durch schnellen Druckaufbau im Foramen intervertebrale (bei forcierter Extension oder Heben schwerer Gegenstände in Flexion).`},
{t:'lumbrad', q:`Wann sind Radikulopathie-Symptome eine Red Flag?`, a:`Wenn der Patient Symptome einer Radikulopathie zeigt, ohne die Symptomatik einer Protrusion/eines Prolapses (also ohne BS-Klinik).`},
{t:'lumbrad', q:`Wie ist der Ablauf der Befundung bei Radikulopathie?`, a:`1. Anamnese → Stadium der BS-Pathomorphologie bestimmen
2. Regionale/segmentale Untersuchung
3. Provokationstest Duralärmel
4. Neurologische Untersuchung`},
{t:'lumbrad', q:`Welche Provokationstests für den Duralärmel gibt es und was ist zu beachten?`, a:`• Slump in SL (nicht im Sitz, wegen Belastung der BS): positiv = Referred Pain im neuroanatomischen Segment (große/kleine Area)
• Ggf. Neri (HWS) und Bragard (Fuß), um lateralen Rezessus oder Foramen zu ermitteln: geringe Sensitivität/Spezifität
• Nicht bei neuropathischem Schmerz (zu hohe Belastung)`},
{t:'lumbrad', q:`Neurologische Tabelle: L5 bei Druck im lateralen Rezessus (L4/5)?`, a:`• Ia Reflex: Fußrücken + Tibialis post.
• Ib Vibration: med. Kalkaneus
• II Sensibilität: ventromedialer Unterschenkel
• IIIb neuropath. Schmerz: Trochanter / lat. Oberschenkel
• Kraft: Extensor hallucis longus`},
{t:'lumbrad', q:`Neurologische Tabelle: S1 bei Druck im lateralen Rezessus (L5/S1)?`, a:`• Ia Reflex: Achillessehne
• Ib Vibration: Malleolus lat.
• II Sensibilität: dorsolaterale Wade
• IIIb: Tuber / dorsaler Oberschenkel
• Kraft: Gastrocnemius`},
{t:'lumbrad', q:`Neurologische Tabelle: L5 bei Druck im Foramen (L5/S1)?`, a:`• Ia Reflex: Fußrücken + Tibialis post.
• Ib Vibration: Großzehengrundgelenk
• II Sensibilität: Großzehe + medialer Fußrand
• IIIb: Trochanter / lat. Oberschenkel
• Kraft: Extensor hallucis longus`},
{t:'lumbrad', q:`Neurologische Tabelle: S1 bei Druck im Foramen (S1/S2, Lumbalisation)?`, a:`• Ia Reflex: Achillessehne
• Ib Vibration: Kleinzehengrundgelenk
• II Sensibilität: Kleinzehe + lateraler Fußrand
• IIIb: Tuber / dorsaler Oberschenkel
• Kraft: Gastrocnemius`},
{t:'lumbrad', q:`Wie unterscheidet man an der Klinik, ob L5 im Rezessus oder im Foramen bedrängt wird?`, a:`• Rezessus L4/5: zuerst Ia/Ib (merkt Pat. nicht), Parästhesien ventromedialer Unterschenkel, Vibration med. Kalkaneus
• Foramen L5/S1: zuerst Parästhesien großer Zeh, dann Dying back (Taubheit Großzehe, Parästhesien med. Fußrand), Vibration Großzehengrundgelenk`},
{t:'lumbrad', q:`Wann müssen SLR und Kennmuskeltests in der neurologischen Untersuchung durchgeführt werden?`, a:`• SLR (Straight leg raise, Lasègue): nur wenn neuropathischer Schmerz beschrieben wird
• Kennmuskeltests: wenn neuropathischer Schmerz vorliegt, da danach die Efferenzen als nächstes betroffen wären (beginnende Schwäche bemerkt der Pat. ggf. nicht)`},
{t:'lumbrad', q:`Wie testet man Oberflächen- und Tiefensensibilität und Vibration?`, a:`• Oberflächensensibilität: steriles Wattestäbchen
• Tiefensensibilität: steriler Holzspatel
• Vibration: Stimmgabel nach Rydel-Seiffer
• Reflexe: Reflexhammer
Immer im Seitenvergleich.`},
{t:'lumbrad', q:`Warum muss die Sensibilität nicht getestet werden, wenn nur Ia/Ib betroffen sein können?`, a:`Weil Störungen der II-Fasern mit spürbaren Parästhesien beginnen. Hat der Patient keine Parästhesien, sind die II-Fasern noch nicht betroffen.`},
{t:'lumbrad', q:`Was ist die medizinische Untersuchung bei lumbaler Radikulopathie und wie wird therapiert?`, a:`• Medizinisch: im Wesentlichen MRT, je nach Befund Neurologe
• Therapie: wie bei der zugrunde liegenden BS-Pathologie (große Protrusion, Prolaps, Sequester)`},

// ================= ZERVIKALE BS-PATHO & INSTABILITÄT =================
{t:'zervbs', q:`Welche entwicklungsphysiologische Anpassung hat die zervikale Bandscheibe?`, a:`Als Vierbeiner brauchten wir viel Lateralflexion; die BS limitierte die Rotation. Auf zwei Beinen brauchen wir Rotation → die BS musste sich ändern:
• Ab ca. 8 J. entstehen Riss-/Spaltbildungen, um Rotation zu ermöglichen (bei Frauen reißt sie in ein kraniales und ein kaudales Kompartiment)
• Bis ca. 8 J. richten sich die Procc. uncinati der kranialen WK auf und bilden Uncovertebralgelenke; ab hier läuft die Lateralflexion um diese Gelenke und wird von ihnen limitiert und stabilisiert`},
{t:'zervbs', q:`Warum gibt es zervikal keine progrediente BS-Pathomorphologie wie lumbal?`, a:`Aufgrund der Rissbildung enthält die zervikale BS weniger Wasser als die lumbale → keine progrediente Abfolge Bulging Disc → kleine Protrusion …`},
{t:'zervbs', q:`Wodurch prolabieren zervikale Bandscheiben und in welchen Segmenten?`, a:`Traumatisch, degenerativ oder bei zervikaler Instabilität. I. d. R. C5/6, C4/5, C6/7.
Je größer die Ext-/Rot-Fähigkeit eines Segments, desto größer die pathologische Neigung.`},
{t:'zervbs', q:`Was kann ein dorsaler zervikaler Prolaps komprimieren?`, a:`Die Dura mater und das Myelon (→ zervikale Myelopathie). Duralärmel und Radix im Foramen sind dadurch nur schwer erreichbar.`},
{t:'zervbs', q:`Welche Funktion hat der M. longus colli?`, a:`Er delordosiert die mittlere HWS und ist im wachen Zustand physiologisch dauerhaft aktiv.`},
{t:'zervbs', q:`Was passiert, wenn der M. longus colli nicht angespannt ist?`, a:`Andere multisegmentale Muskeln (Sternocleidomastoideus, Scaleni) verändern ihre Funktion → vermehrte Lordose → veränderte Bewegungsachse.
Die HWS gleitet mehr in die Lordose → facettäre Extension → Retrolisthesis → Foramina intervertebralia werden funktionell verengt (Facetten schließen).
Betroffen sind i. d. R. Frauen zwischen 20 und 30.`},
{t:'zervbs', q:`Was ist im Röntgen bei der HWS Normalbefund, was pathologisch?`, a:`• Normalbefund: „Steilstellung“ der HWS
• Pathologisch: „ausgeprägte Lordose“`},
{t:'zervbs', q:`Zervikale Instabilität: Befund?`, a:`• Hyperextensionsposition der HWS im Sitzen
• Rezidivierende Nackenschmerzen
• Diskontinuierliche Deflexion (physiologische Deflexion bei Fixation HWK 5 auf 6)`},
{t:'zervbs', q:`Zervikale Instabilität: Therapie?`, a:`• Stabilizer
• Aufrichtende Muskeln trainieren
• CTÜ in Extension/Rotation mobilisieren
• Mobi mittlere HWS`},

// ================= ZERVIKALE RADIKULOPATHIE =================
{t:'zervrad', q:`Wie verlaufen die zervikalen Nervenwurzeln?`, a:`Radix ventralis und dorsalis treten zervikal fast horizontal aus, vereinen sich in einem gemeinsamen Duralärmel zum Spinalnerv und treten nahezu horizontal (etwas ventral-kaudal) durch das Foramen intervertebrale. Geführt wird der Nervenkomplex im Sulcus nervi spinalis auf dem Proc. transversus.`},
{t:'zervrad', q:`Wo liegt zervikal die Radix dorsalis mit dem Spinalganglion und wie ist sie von der Radix ventralis getrennt?`, a:`Dorsal im Spinalnerv, in unmittelbarer Nähe zum Proc. articularis sup. (des unten liegenden Wirbels). Im Duralärmel ist sie durch ein bindegewebiges Septum von der ventralen Radix getrennt.`},
{t:'zervrad', q:`Wo tritt der zervikale Spinalnerv im Verhältnis zum Wirbel aus?`, a:`Oberhalb des gleichnamigen WK. Es gibt 7 Halswirbel, aber 8 Spinalnervenpaare. (Beispiel: C6 tritt im Segment C5/C6 aus.)`},
{t:'zervrad', q:`Welche Fasern sind zervikal die längsten und was reagiert bei Druck im Foramen zuerst?`, a:`Die längsten Fasern (z. B. C6) laufen bis in die Spitze von Daumen und Zeigefinger. Die II-Fasern sind die längsten (nicht über Interneurone verschaltet). Sie sind die drittdicksten nach Ia/Ib, haben aber das größte Gesamtlumen → ihre Zellkörper reagieren bei Druck im Foramen zuerst.`},
{t:'zervrad', q:`Was ist der Hauptauslöser zervikaler Radikulopathien?`, a:`Druck von dorsal durch den Proc. articularis sup. des unten liegenden Wirbels bei (degenerativer) Retrolisthesis (z. B. durch Longus-colli-Insuffizienz).`},
{t:'zervrad', q:`Welche weiteren Auslöser zervikaler Radikulopathien gibt es?`, a:`• Druck von dorsal durch Osteophyten bei Spondylarthrose
• Druck von ventral durch uncovertebrale Osteophyten bei Uncovertebralarthrose
• BS-Gewebe (traumatisch oder degenerativ)`},
{t:'zervrad', q:`Was passiert bei einer zervikalen Retrolisthese?`, a:`Der obere Wirbel gleitet durch die Ausrichtung der Facettengelenke nach dorsal-kaudal → Raum zwischen den WK verkleinert sich → der Proc. articularis sup. wird gegen den Duralärmel mit Spinalnerv, Radix dorsalis (+ Spinalganglion) und Radix ventralis gedrückt.
• Bei Instabilität: Retrolisthese durch mangelnde Funktion des Longus colli
• Bei Degeneration: durch Höhenabnahme der BS + Osteochondrosis intervertebralis`},
{t:'zervrad', q:`Druck von dorsal vs. ventral: Welche Störungen weisen worauf hin?`, a:`• Radix dorsalis mit Spinalganglion hat Bezug zum Proc. articularis sup. → sensorische Störungen weisen auf Druck von dorsal
• Radix ventralis hat Bezug zum Proc. uncinatus und ggf. zur BS → motorische Störungen weisen auf Druck von ventral`},
{t:'zervrad', q:`Duralärmel C5, C6, C7: kleine und große Referred Area?`, a:`• C5: kleine = laterale Schulter, große = gesamter lateraler Oberarm
• C6: kleine = ventrale Schulter, große = gesamter ventraler Oberarm (bis Ellenbeuge)
• C7: kleine = dorsale Schulter, große = gesamter dorsaler Oberarm`},
{t:'zervrad', q:`C5/C6 Druck von dorsal: Beschreibe die Symptom-Reihenfolge.`, a:`Retrolisthese → Proc. art. sup. C6 drückt gegen Duralärmel C6.
1. Rezidivierende Nackenschmerzen
2. Referred Pain Duralärmel C6 (monosegmental, unilateral): ventrale Schulter → ventraler OA bis Ellenbeuge
3. A. radicularis post. in Versorgungsnot → II-Fasern: Parästhesien in der Spitze von Daumen + Zeigefinger
4. Dying back: Taubheit Spitze Daumen/Zeigefinger, Parästhesien weiter proximal
5. Ia/Ib: Vibration Daumengrundgelenk ↓, Reflexe C6 ↓ (Bizeps, Brachioradialis, Radiusperiost) → Areflexie
6. Alarmzustand IIIb: rezidivierende massive neuropathische Schmerzen im Verlauf C6 (ULTT)
7. Erst dann Efferenzen: Lähmung der Kennmuskulatur (in der Praxis sehr selten)`},
{t:'zervrad', q:`Warum ist die A. radicularis ant. bei Druck von dorsal (C5/C6) noch nicht betroffen?`, a:`• Druck kommt von dorsal, nicht von ventral
• Dickeres Lumen
• Das Septum wirkt als Puffer`},
{t:'zervrad', q:`Warum reagieren zervikal die IIIb-Fasern nach den Ia/Ib-Fasern und nicht die Efferenzen?`, a:`Die IIIb-Fasern sind die drittdicksten Fasern bzw. haben eine niedrigere Reizschwelle → Alarmzustand. Die Reizschwelle der Efferenzen wird erst danach überschritten.`},
{t:'zervrad', q:`Welche Reflexe gehören zu C6 und wo testet man die Vibration?`, a:`Reflexe: Bizepssehnenreflex, Brachioradialisreflex, Radiusperiostreflex (Daumenreflex).
Vibration: ganz distal am Daumengrundgelenk.`},
{t:'zervrad', q:`Welcher Test zeigt bei zervikaler Radikulopathie den neuropathischen Schmerz?`, a:`Der Upper Limb Tension Test (ULTT).`},
{t:'zervrad', q:`C5/C6 Druck von ventral: Wodurch und mit welcher Symptomfolge?`, a:`Sehr selten; durch uncovertebrale Osteophyten oder BS-Gewebe (topografisch kaum möglich).
1. Rezidivierende Nackenschmerzen
2. Referred Pain Duralärmel C6: ventrale Schulter → ventraler OA bis Ellenbeuge
3. Versorgungsnot A. radicularis ant. (wegen großem Lumen erst spät) → abgeschwächte Kennmuskulatur C6
4. Konduktionsblock → Lähmung der Kennmuskulatur
5. Erst dann Afferenzen (A. radicularis post.), in der Praxis fast nie`},
{t:'zervrad', q:`Welche Kennmuskeln und Reflexe gehören zu C5, C6 und C7?`, a:`Kennmuskeln (Skript Reflexe & Kennmuskeln):
• C5: M. deltoideus & M. supraspinatus
• C6: M. biceps
• C7: M. triceps
Reflexe: Bizeps, Brachioradialis, Radiusperiost C5–C6; Trizepssehnenreflex C7.`},

// ================= MYELOPATHIE =================
{t:'myelo', q:`Was ist eine zervikale Myelopathie?`, a:`Kompression von außen gegen das Myelon oder Druck im Inneren des zervikalen Myelons. Außen und innen führen zu unterschiedlicher Klinik.`},
{t:'myelo', q:`Wovon ist das Rückenmark ummantelt und welche Hülle ist nozisensiv innerviert?`, a:`Pia mater, Arachnoidea mater (innen, nicht nozisensiv innerviert) und Dura mater (außen).
Die Dura ist nozisensiv innerviert: bilateral, multisegmental (6-9-12).`},
{t:'myelo', q:`Wie sind die Fasern im ventralen/lateralen und im dorsalen Myelon angeordnet?`, a:`• Ventral und lateral: außen sakrale Fasern, in der Mitte lumbale, innen zervikale Fasern
• Dorsal: von medial nach lateral sakral, lumbal, zervikal
(Die graue Substanz enthält Vorder- und Hinterhörner.)`},
{t:'myelo', q:`Druck von außen gegen das Myelon: Ursachen?`, a:`Selten (wenn, durch anatomische Gegebenheiten / Spondylophyten am dorsalen WK).
• Degenerative Retrolisthese (passiert selten, eher Radikulopathie): hinterer Rand des unteren WK drückt gegen Dura und Myelon
• Bandscheibe (seltener als lumbal): Prolaps nach dorsal, traumatisch oder degenerativ. Zervikale BS prolabiert eher mit Druck auf das Myelon als auf den Spinalnerv
• Duraler/intraduraler Tumor (z. B. Meningeom, Neurinom)`},
{t:'myelo', q:`Druck von außen durch BS: Wie ist die Symptomfolge?`, a:`1. Nackenschmerz
2. Referred Pain aus der Dura mater (bilateral, multisegmental 6-9-12), z. B. C5/6: Referred Pain C2 – Th1
3. Bei längerem Druck: bilaterale Parästhesien im sakralen Innervationsgebiet (Gesäß, dorsaler Oberschenkel, Wade, Zeh 2–4)
4. Erst bei noch längerem Druck lumbal, thorakal, zervikal`},
{t:'myelo', q:`Warum treten bei Druck von außen zuerst sakrale Parästhesien auf?`, a:`Weil die sakralen Fasern außen liegen und den Druck zuerst bekommen.`},
{t:'myelo', q:`Wie kann man den Referred Pain der Dura provozieren, wenn er anamnestisch nicht klar ist?`, a:`Mittels Slump (+ Neri).`},
{t:'myelo', q:`Warum ist ein duraler/intraduraler Tumor eine Red Flag?`, a:`Er kann ohne Referred Area auftreten: direkt Parästhesien im sakralen Innervationsgebiet ohne Referred Pain (anamnestisch und im Slump).`},
{t:'myelo', q:`Druck von innen gegen das Myelon: Ursachen?`, a:`RED FLAG
• Zentral neurologische Erkrankungen: MS, Parkinson, ALS
• Spinale Blutungen
• Primärtumoren / Metastasen
• Spinaler Infarkt`},
{t:'myelo', q:`Druck von innen gegen das Myelon: Klinik?`, a:`• Patient beschreibt in jedem Fall bilaterale, multisegmentale Parästhesien im zervikalen Innervationsgebiet
• Kein Referred Pain aus der Dura
• Da innen die zervikalen Fasern liegen: erst zervikal, bei längerem Druck thorakal, lumbal, sakral
• Ggf. motorische Störungen`},
{t:'myelo', q:`Was passiert bei Verschluss der A. spinalis anterior?`, a:`Spinaler Infarkt mit motorischen Ausfällen.`},
{t:'myelo', q:`Zusammenfassung: Druck von außen vs. von innen auf das Myelon?`, a:`• Außen: selten; multisegmentaler (6-9-12) bilateraler Referred Pain aus der Dura, anschließend bilaterale Parästhesien im sakralen Gebiet
• Innen: häufiger; kein Referred Pain, oft bilaterale Parästhesien im zervikalen Gebiet, ggf. thorakal/lumbal, evtl. motorische Störungen`},
{t:'myelo', q:`Nenne Differentialdiagnosen zur zervikalen Myelopathie und ihre Klinik.`, a:`• Peripheres Nervenentrapment: unilateral in einer Area nervosa
• Zervikale/lumbale Radikulopathie: unilateral in einer Area radicularis
• Polyneuropathie: multisegmental in mehreren Areae nervosae
• Erkrankungen des Gehirns: zusätzliche Klinik (Ataxien, Myoklonien, Sprach-/Sehstörungen, Paresen, Gedächtnisstörungen, Spastik, Athetosen)`},
];

// ===== Neuroanatomie & anatomische Grundlagen hochzervikal =====
W.push(
{t:'hcanat', q:`Welche Referred Areas haben C2, C3 und C4 (Kopf/Nacken)?`, a:`• C2: Occipital, frontal, orbital und/oder temporal (Kopf)
• C3: Nacken (hinterer Hals)
• C4: Schulter/oberer Trapezrand
C1 hat kein neuroanatomisches Segment für Referred Pain.`},
{t:'hcanat', q:`Wie sind die Gelenke C0/C1, C1/C2, C2/C3, Uncovertebralgelenk C2/C3 und Diskus C2/C3 neuroanatomisch innerviert?`, a:`• Gelenk C0/C1: (C1,) C2
• Gelenk C1/C2: (C1,) C2, C3
• Gelenk C2/C3: C2, C3, C4
• Uncovertebralgelenk C2/C3: C2, C3, C4
• Diskus C2/C3: C2, C3, C4
Gelenke + Diskus: unilateral, multisegmental. Aber: C1 hat kein neuroanatomisches Segment für Referred Pain.`},
{t:'hcanat', q:`Wie sind Ligg. alaria, Lig. transversum atlantis und Duralärmel C2 innerviert?`, a:`• Ligg. alaria: C2 (unilateral, monosegmental)
• Lig. transversum atlantis: nicht innerviert (Ø)
• Duralärmel C2: C2`},
{t:'hcanat', q:`Warum kommt der Duralärmel C2 in der Praxis kaum als Schmerzquelle vor?`, a:`Der Duralärmel bekommt sonst Druck durch Procc. art. sup., Osteophyten der Uncovertebralgelenke oder die BS. Diese Strukturen gibt es bei C1/C2 nicht (Bikonvexität).`},
{t:'hcanat', q:`Warum strahlt C2 auch nach frontal, orbital und temporal aus?`, a:`Über aufsteigende Bahnen (Tractus spinothalamicus) werden Informationen aus C2 auf dieselben Neurone verschaltet wie afferente Fasern des N. trigeminus. Deshalb strahlt C2 nicht nur ins Gebiet des N. occipitalis major (occipital), sondern auch in V1 (frontal), V2 (orbital) und V3 (temporal).`},
{t:'hcanat', q:`Welche Strukturen werden ausschließlich von C2 innerviert?`, a:`Ligg. alaria und Duralärmel C2.`},
{t:'hcanat', q:`Welche Strukturen machen ausschließlich in C2 Referred Pain und welche sieht man in der Praxis wirklich?`, a:`Ausschließlich C2 Referred Pain: Facettengelenke C0/C1, Ligg. alaria, Duralärmel C2.
In der Praxis wirklich: Facettengelenke C0/C1 und Ligg. alaria (der Duralärmel C2 bekommt kaum Druck).`},
{t:'hcanat', q:`Welche Strukturen werden ausschließlich und/oder auch von C2 innerviert?`, a:`Ligg. alaria, Duralärmel C2, Facettengelenke C0/C1, C1/C2, C2/C3, Diskus C2/C3, Uncovertebralgelenk C2/C3.`, fix:'Diskus C1/C2 gestrichen'},
{t:'hcanat', q:`Konstruiere eine Blockierung, bei der Zug auf das rechte Lig. alare kommt und Referred Pain entsteht.`, a:`1. Lateralflexion C0/C1 rechts blockiert → bei Rotation links kommt Zug auf das Alare (häufig, weil Rechtshänder oft in Rotation links schreiben)
2. Rotation C1/C2 rechts blockiert → bei Lateralflexion links kommt Zug auf das Alare
3. C2/C3 blockiert → hochzervikal bewegt nicht mit
Regel: Die Blockade liegt immer in der Bewegung, die das Alare annähert, und die Etage darunter ist heteronym blockiert.`},
{t:'hcanat', q:`Wann ossifizieren die Atlasbögen?`, a:`• Vollständige Ossifikation nach dem 1.–2. LJ (Verschmelzung der Knochenkerne variiert)
• Hinterer Atlasbogen schließt bei manchen Kindern erst bis zum 4. LJ
• Vorderer Atlasbogen schließt erst mit 7–10 Jahren`},
{t:'hcanat', q:`Was gehört zur hochzervikalen Region und welche Hauptbewegung hat jedes Gelenk?`, a:`• Atlas mit gelenkiger Verbindung zum Occiput = C0/C1 → Lateralflexion
• Axis mit gelenkiger Verbindung zum Atlas = C1/C2 → Rotation
• Funktionell zählt C2/C3 auch dazu: wegen des ligamentären Mechanismus muss C2/C3 immer mitbewegen`},
{t:'hcanat', q:`Beschreibe den Aufbau des Atlas.`, a:`• Ringförmig, ohne WK → stattdessen Massae laterales
• Nach kranial: Facies articulares superiores zu den Occiputkondylen = bikonvex
• Nach kaudal: Facies articulares inferiores zu den superioren Axiskondylen = bikonkav (umgeben von meniskoider Falte)
• Lateral an den Massae laterales: Procc. transversi mit je einem Foramen transversarium
• Rückseite des vorderen Atlasbogens hyalin überknorpelt, artikuliert mit der Vorderseite des Dens
• Dorsal kein Spinosus, nur Tuberculum post.`},
{t:'hcanat', q:`Welche Bewegungsausmaße haben C0/C1 und C1/C2?`, a:`• C0/C1: 10° Flex, 20° Ext, 8° Lateralflexion, keine aktive Rotation
• C1/C2: 10° Flex, 10° Ext, 35–40° Rotation, keine aktive Lateralflexion`},
{t:'hcanat', q:`Beschreibe den Aufbau des Axis.`, a:`• Nach kranial ragt der Dens axis (ventral und dorsal hyalin überknorpelt)
• Ventral artikuliert er mit der Rückseite des vorderen Atlasbogens, dorsal mit dem Lig. transversum atlantis
• Facies articulares superiores: sagittal konvex, transversal plan oder konvex
• Nach kaudal hat er Eigenschaften eines midzervikalen Wirbels: Procc. art. inf. bilden mit dem 3. HW das erste Facettengelenk (dorsokaudal → ventrokranial)
• Kaudal wird der WK von den Procc. uncinati des 3. HW eingefasst + BS C2/C3
• Foramina transversaria für die A. vertebralis
• Am Spinosus setzen midzervikale und hochzervikale Muskeln an`},
{t:'hcanat', q:`Welche hochzervikalen Bänder entsprechen den Bändern der restlichen WS?`, a:`• Lig. longitudinale ant. = Lig. transversum atlantis (laut Skript)
• Lig. flavum = „Lig. atlantum post.“ (laut Skript)
• Lig. longitudinale post. = Membrana tectoria
• Lig. supraspinale = Lig. nuchae
Dazu: Lig. cruciforme, Ligg. alaria, Lig. apicis dentis.`},
{t:'hcanat', q:`Wie verlaufen die Ligg. alaria und was bewirken sie (Heteronymität)?`, a:`Sie laufen jeweils vom dorsolateralen, kranialen Drittel des Dens zum ventromedialen Rand des Occiputs am Foramen magnum.
→ Rotation und Lateralflexion verlaufen gegensinnig (heteronym).`},
{t:'hcanat', q:`Was passiert bei Lateralflexion links bzw. Rotation links hochzervikal (Alaria)?`, a:`• Lateralflexion links → rechtes Alare kommt auf Zug → zieht am Dens → Rotation des Axis nach links = gleichbedeutend Rotation C1/C2 nach rechts
• Rotation links → rechtes Alare kommt auf Zug → zieht den Kopf in Lateralflexion rechts = Lateralflexion C0/C1 rechts`},
{t:'hcanat', q:`Was passiert bei hochzervikaler Flex/Ext und bei midzervikaler Flex/Ext?`, a:`• Hochzervikale Flex: vorderer Atlasbogen drückt den Dens nach dorsal = Ext C2/C3
• Hochzervikale Ext: Lig. apicis dentis kommt auf Zug und zieht den Dens nach ventral = Flex C2/C3 (Alaria entspannt)
• Flex midzervikal: Lig. nuchae unter Spannung → zieht hochzervikal in Ext
• Ext midzervikal: Lig. transversum atlantis zieht den vorderen Atlasbogen nach kaudal = hochzervikale Flex
→ C2/C3 muss immer mitbewegen.`},
{t:'hcanat', q:`Wann kann eine endgradige Lateralflexion C0/C1 eingeschränkt sein?`, a:`• Lateralflexion C0/C1 eingeschränkt/blockiert
• Rotation C1/C2 zur Gegenseite eingeschränkt/blockiert
• C2/C3 eingeschränkt/blockiert`},
{t:'hcanat', q:`Wann kann eine endgradige Rotation C1/C2 eingeschränkt sein?`, a:`• Rotation C1/C2 eingeschränkt/blockiert
• Lateralflexion C0/C1 zur Gegenseite eingeschränkt/blockiert
• C2/C3 eingeschränkt/blockiert`},
{t:'hcanat', q:`Wann kann eine endgradige Flexion bzw. Extension hochzervikal eingeschränkt sein?`, a:`Flexion eingeschränkt, wenn: Flexion C0/C1, Flexion C1/C2 oder Extension C2/C3 eingeschränkt/blockiert.
Extension eingeschränkt, wenn: Extension C0/C1, Extension C1/C2 oder Flexion C2/C3 eingeschränkt/blockiert.`},
);

// ===== Vaskuläre Pathologie HWS =====
W.push(
{t:'vask', q:`Was umfasst die vaskuläre Pathologie der HWS und welche Gefäße sind v. a. betroffen?`, a:`Versorgungsstörungen, Dissektionen, Hypoplasien und Blutungen zervikaler, hirnversorgender Gefäße.
V. a. A. vertebralis und A. carotis interna, außerdem A. carotis externa, Temporalarterien, A. occipitalis, V. jugularis, zervikokraniale Gefäße.
Großes Risiko für die Manuelle Therapie → Patienten müssen rausgefiltert werden!`},
{t:'vask', q:`Welche Risikofaktoren gibt es für vaskuläre Pathologien und was muss man immer tun?`, a:`Alter, Übergewicht, Rauchen, Bluthochdruck …
→ Blutdruck IMMER messen!`},
{t:'vask', q:`Leitsymptome A. vertebralis bei Durchflussstörung (Arteriosklerose, uncovertebrale Osteophyten)?`, a:`• Nackenschmerz
• Occipitaler Kopfschmerz
• (Dreh-)Schwindel
• Schlaganfall
• Ggf. TIA`},
{t:'vask', q:`Leitsymptome A. vertebralis bei Hypoplasie und bei Dissektion?`, a:`• Hypoplasie: klinisch stumm, ggf. zerebrale Ischämie
• Dissektion: Nackenschmerz, occipitaler Kopfschmerz, (Dreh-)Schwindel, Ausfall Hirnnerven, ggf. TIA`},
{t:'vask', q:`Leitsymptome A. carotis bei Durchflussstörung (Arteriosklerose, Thrombose, Stenose, Aneurysma)?`, a:`• Karotidynie (Schmerz im Verlauf der Arterie)
• Nackenschmerz
• Horner-Syndrom (ggf. nur Ptosis)
• TIA
• Schlaganfall
• Dysfunktion Hirnnerven`},
{t:'vask', q:`Leitsymptome A. carotis bei Hypoplasie und bei Dissektion?`, a:`• Hypoplasie: klinisch stumm, ggf. zerebrale Ischämie
• Dissektion: Nackenschmerzen, Kopfschmerzen, TIA, Horner-Syndrom (ggf. nur Ptosis), Ausfall Hirnnerven`},
{t:'vask', q:`Welche weiteren Symptome können bei vaskulären Pathologien auftreten?`, a:`• Pathologischer Nystagmus
• Gesichtsfeldstörung
• Parästhesien im Gesicht
• Synkopische Anfälle`},
{t:'vask', q:`Was gilt für die Symptome vaskulärer Pathologien in der Praxis?`, a:`• Symptome variieren individuell und können isoliert oder gemeinsam auftreten
• „Red-Flag“-Symptome wie Horner oder Synkopen → sofort zum Arzt
• Symptome wie Nackenschmerz sind erstmal weniger auffällig → genauer Befund!`},
{t:'vask', q:`Wann ist manualtherapeutisch bei vaskulärer Pathologie etwas möglich?`, a:`Nur bei uncovertebralen Osteophyten mit Druck auf die A. vertebralis: dann Kompensationsstrategien mit Mobi umliegender Gelenke.`},
{t:'vask', q:`Was ist die vertebrobasiläre Insuffizienz (VBI)?`, a:`(Bewegungsabhängige) Durchflussstörung einer der beiden Aa. vertebrales, durch Arteriosklerose (überall) oder seltener durch uncovertebrale Osteophyten bei Arthrose (nur in V2).`},
{t:'vask', q:`Beschreibe den Verlauf der A. vertebralis.`, a:`• Entspringt paarig angelegt aus der A. subclavia, verläuft ab dem Foramen transversarium von C6
• Paravertebral durch die Foramina C6–C2
• Austritt aus dem Foramen von C2, dann nach medial durch den Sulcus arteriae vertebralis und von dorsal um die Massa lateralis atlantis
• Ventral begrenzt durch das Atlantooccipitalgelenk, dorsal durch die Mm. rectus capitis post. & sup. → bildet eine Schlinge, um die Rotation C1/C2 zu ermöglichen
• Durchdringt Dura, Arachnoidea und Pia mater und läuft intrakranial in die A. basilaris → versorgt das Kleinhirn
• Grundsätzlich reicht das Blut einer A. vertebralis zur Versorgung des Kleinhirns`},
{t:'vask', q:`Was ist das A.-carotis-interna-Syndrom?`, a:`Durchflussstörung durch Arteriosklerose, Stenose oder Dissektion der A. carotis interna.`},
{t:'vask', q:`Was gehört zur MT-Untersuchung bei Verdacht auf vaskuläre Pathologie?`, a:`• Genaue Diagnose können wir nicht stellen
• Risikofaktoren und Symptome müssen abgefragt werden
• Blutdruck messen, zentral-neurologische Untersuchung, HNO-Test, Hirnnerventest!
• Bluthochdruck → zum Arzt + kein manipulatives Handling`},
{t:'vask', q:`Welche Blutdruckwerte sind ok, welche müssen abgeklärt werden?`, a:`OK:
• Optimal: < 120/80
• Normal: 120–129/80–84
• Hochnormal: 130–139/85–89
Abklären:
• Grad I: 140–159/90–99
• Grad II: 160–179/100–109
• Grad III: > 180/> 110
• Isoliert systolisch: > 140/< 90`},
{t:'vask', q:`Nenne die 12 Hirnnerven und was man jeweils testet.`, a:`I N. olfactorius: Geruch
II N. opticus: Sehtafel
III N. oculomotorius, IV N. trochlearis, VI N. abducens: Augenbewegung, Lider, Zittern, Augenfolgeprobe
V N. trigeminus: Oberflächen- und Tiefensensibilität Gesicht
VII N. facialis: Halbseitenlähmung
VIII N. vestibulocochlearis: Hörtest + Nystagmus
IX N. glossopharyngeus, X N. vagus: Gaumensegel
XI N. accessorius: Trapez & Sternocleido
XII N. hypoglossus: Zunge rausstrecken (Schwindeldiagnostik)`},
);

// ===== Pathologie hochzervikal =====
W.push(
{t:'hcpatho', q:`Was ist eine Atlasassimilation und welche Folgen hat sie?`, a:`Verschmelzung des Atlas mit dem Occiput.
• Keine Sichtbefunde
• Hochzervikale Funktionsstörungen (Lateralflexion & Rotation)
• Hochzervikale Lateralflexion nicht möglich → damit Rotation eingeschränkt
• Folge: degenerative Veränderungen midzervikal`},
{t:'hcpatho', q:`Was bewirken Hyper- und Hypoplasien der Kondylen?`, a:`• Keine Sichtbefunde
• Hochzervikale Funktionsstörungen (Hyper-/Hypo), ggf. hochzervikale Instabilität
• Verändertes hochzervikales Bewegungsverhalten
• Hypoplasien → Hyperfunktion + Instabilität
• Hyperplasien → Funktionseinschränkungen
• DD: Klippel-Feil`},
{t:'hcpatho', q:`Was gilt allgemein für kongenitale knöcherne Veränderungen hochzervikal?`, a:`• Meist klinisch stumm
• Basiläre Impression, Os odontoideum und Atlas inferior können zervikale Myelopathien verursachen
• Keine intensive Mobi/Manipulation hochzervikal!`},
{t:'hcpatho', q:`Atlas superior vs. Atlas inferior: Was ist der Unterschied?`, a:`• Atlas superior (Atlas in Ext): hinterer Atlasbogen inferior, vorderer superior → geringe Sicherung des Dens, nur die Densspitze gesichert → Luxationsgefahr bei Manipulation oder Trauma
• Atlas inferior (Atlas in Flex): hinterer Bogen superior, vorderer inferior → Dens ragt über den Atlasbogen, ggf. verengt er das Foramen magnum. Macht primär keine Beschwerden, nur mit weiteren Faktoren (Neoplasie, Entzündung, Trauma), die das zervikale Myelon bedrängen`},
{t:'hcpatho', q:`Was ist eine basiläre Impression?`, a:`Abweichung, bei der der Dens ins Foramen magnum reicht, z. B. durch Atlas inferior oder atlantoaxiale Hypoplasie.
• Oft Teil eines Klippel-Feil-Syndroms oder einer Dysplasie des Atlas; kann Begleitbild einer Trisomie 21 sein
• Erworben: Folge von Trauma, Osteomalazie, rheumatischer Arthritis
• Sichtbefund: kurzer Nacken, tiefer Haaransatz
• Bei Tangierung des Myelons: Schwindel, Übelkeit, Dyspnoe, Horner-Syndrom
• DD: zentral neurologische Erkrankungen`},
{t:'hcpatho', q:`Was ist ein Os odontoideum?`, a:`Fusionsstörung oder Ossifikationsstörung des Dens axis.
• Kein Sichtbefund, ggf. hochzervikale Instabilität, Referred Pain Dura mater, zervikale Myelopathie
• CAVE: Luxationsgefahr`},
{t:'hcpatho', q:`Welche Formvarianten des Atlas gibt es?`, a:`Hypoplasie des Arcus dorsalis atlantis, des vorderen Atlasbogens, Aplasie des Atlasbogens …`},
{t:'hcpatho', q:`Traumatische Läsionen hochzervikal: Was ist häufiger, Kapsel oder Bandapparat?`, a:`Isolierte Läsionen der Gelenkkapsel sind selten, Läsionen des Bandapparats häufig.
• Kapseln kommen bei endgradigen heteronymen Bewegungen auf Zug und können nur nach heteronymen Traumamechanismen isoliert verletzt werden (z. B. falsch ausgeführte Manipulation)
• Häufiger: 1-D-Trauma in Lateralflexion oder homonyme Kopplungen (z. B. Sturz auf die Schulter) → Ligg. alaria kommen auf Zug
• Trauma in hochzervikaler Flex: Dens übt Kraft gegen Lig. transversum atlantis aus`},
{t:'hcpatho', q:`Kapselläsionen hochzervikal: Ursache und Symptome?`, a:`Isoliert nur bei isoliertem heteronymem Trauma: durch falsch ausgeführte Manipulation oder Begleitverletzung nach Sturz/Unfall.
Schmerz bei Lateralflexion C0/C1 oder Rotation C1/C2, ggf. unilateraler Referred Pain.`},
{t:'hcpatho', q:`Ligg. alaria: Traumamechanismus und Symptome?`, a:`Sturz in eindimensionale hochzervikale Lateralflexion, eindimensionale Rotation oder homonyme Kopplungen: Bei Stürzen auf die Seite wird der Kopf in Lateralflexion + ggf. homolaterale Rotation beschleunigt, dabei kommt das Alare auf Zug (auch bei Tritten möglich). Ruptur nur nach Hochrasanztrauma als Begleitverletzung.
Symptome: starke lokale Schmerzen, eingeschränkte Bewegungsbereitschaft, Referred Pain Lig. alare (C2): occipital, frontal, orbital und/oder temporal.`},
{t:'hcpatho', q:`Lig. transversum atlantis: Traumamechanismus und Symptome?`, a:`Oft entzündlich verändert bei Rheuma, kann bei Trisomie 21 fehlen!
Mechanismus: hochzervikale Flex (erste Phase WAD) oder axiale Kompression → der vordere Atlasbogen drückt den Dens nach dorsal gegen das Band, der Dens wird mit großer Kraft gegen das Myelon gedrückt.
Bei Überdehnung: Nacken-/Kopfschmerz, Myelopathiezeichen, Referred Pain Dura mater. Ruptur wird fast nie überlebt (dislozierte Atlasfraktur).
Das Lig. selbst ist nicht nozisensorisch innerviert → isolierte Verletzung spürt der Patient evtl. nicht → positiver Instabilitätstest!`},
{t:'hcpatho', q:`Hochzervikale Frakturen: Arten, Ursachen, Behandlung?`, a:`Kompression, Distraktion, Rotation, Erhängen, Osteoporose (selten).
Ursache i. d. R. Schleudertrauma oder starke Krafteinwirkung von außen (axiale Kompression durch herabfallende Gegenstände, Erhängen). Selten Sportverletzung.
Stabil: konservativ, instabil: OP.`},
{t:'hcpatho', q:`Wie werden Atlas- und Axisfrakturen eingeteilt?`, a:`Atlas: vorderer/hinterer Bogen, beide Bögen, Fraktur Massa lateralis (OP), Jefferson-Fraktur = vorderer + hinterer Bogen + Lig. transversum atlantis (OP).
Axis: Einteilung nach Dislokation, Densfraktur (Spitze, Basis, Hals), Dislokation + Dens, Hangman = Bogenwurzel.
C1/C2 kombiniert: ossär, osteoligamentär, ligamentär.`},
{t:'hcpatho', q:`Was ist bei Rheumatismen hochzervikal wichtig?`, a:`• Schübe & Remission, multiple Regionen (Gelenke, Muskeln, Sehnen, innere Organe, Augen)
• Spondylarthritiden: Bechterew, M. Reiter, Psoriasis-Arthritis, M. Crohn, Colitis ulcerosa
• Oft ist das Lig. transversum atlantis entzündlich verändert → ggf. hochzervikale Instabilität; nicht nozisensiv innerviert → merkt Pat. ggf. nicht!
• Bei rheumatischen Erkrankungen KEINE Manipulation
• Kopfgelenke sind beim Bechterew oft nicht mitbetroffen`},
{t:'hcpatho', q:`Postinfektiöse Pathologien hochzervikal: Zeichen und Beispiele?`, a:`• Persistierende Schmerzen, die bei Belastung stärker werden
• Geschwollene, gerötete, überwärmte Gelenke/Muskeln
• Infekte, offene Wunden, OPs in der Vergangenheit; endogene & exogene Keime
• Hochzervikal: postinfektiöse Osteomyelitis & Grisel-Syndrom`},
{t:'hcpatho', q:`Arthrose der Kopfgelenke: Ursache und Klinik?`, a:`Selten, i. d. R. durch kongenitale Vorerkrankungen, entzündliche Erkrankungen oder posttraumatisch.
• Hochzervikale unilaterale Schmerzen
• Morgendlicher Schmerz, Funktionseinschränkung
• Referred Pain: C0/C1 = occipital, C2/C3 = occipital + Nacken
• Muskulärer Hypertonus`},
{t:'hcpatho', q:`Neoplastische Prozesse: Woran erkennst du sie?`, a:`• B-Symptomatik: Fieber, Nachtschweiß, Gewichtsverlust, bewegungsunabhängiger Schmerz
• Unerklärliche Schmerzen & Schwellung
• Knochentumore selten, eher Metastasierung aus inneren Organen`},
{t:'hcpatho', q:`Wie ist die Reihenfolge der hochzervikalen Funktionsuntersuchung?`, a:`1. Stabitest
2. Regional 3D C0–C3 heteronym
3. Segmental C2/C3
4. Lateralflexion C0/C1
5. Rotation C1/C2
6. Segmental C0/C1 3D
7. Zervikal & CTÜ`},
{t:'hcpatho', q:`Was passiert im Gelenk bei Lateralflexion C0/C1 rechts und Rotation C1/C2 rechts?`, a:`• Lateralflexion C0/C1 re: rechte Gelenke gleiten ineinander, linke Gelenke öffnen
• Rotation C1/C2 re: rechtes Gelenk muss nach dorsal, linkes nach ventral
→ Immer beides untersuchen!`},
{t:'hcpatho', q:`Restriktion vs. Blockierung: Wie unterscheiden sie sich im Endgefühl?`, a:`• Restriktion: EG im Seitenvergleich fester, am Ende nur geringes Nachfedern
• Blockierung: EG im Seitenvergleich deutlich fester, am Ende kein Nachfedern`},
);

// ===== Pathologie LWS =====
W.push(
{t:'lwspatho', q:`Welche knöchernen kongenitalen WK-Anomalien gibt es an der LWS?`, a:`1. Formationsstörungen, z. B. Keilwirbel (kann zu Skoliose/Kyphose führen)
2. Segmentationsstörungen, z. B. Blockwirbel
Beides können wir manualtherapeutisch nicht ändern, nur Funktionsstörungen ausschließen.
Spezialformen: Lumbalisation und Sakralisation.`},
{t:'lwspatho', q:`Was ist eine Lumbalisation und warum ist sie klinisch relevant?`, a:`Fusionsstörung S1: Der Sakralwirbel ist „frei“ als 6. LWK.
Patienten können Beschwerden auf S1 haben, wo eigentlich keine sein dürften (z. B. kein Diskus/keine Facette).
Formen: vollständig, unvollständig, Kombination, beginnend.`},
{t:'lwspatho', q:`Was ist eine Sakralisation und was ist die Folge?`, a:`Blockwirbel L5/S1, also Fusion von L5 mit dem Sakrum.
Fehlende Mobilität L5/S1 → Kompensation in L4/5!
Einteilung wie Lumbalisation (vollständig, unvollständig, Kombination, beginnend).`},
{t:'lwspatho', q:`Was gilt allgemein für kongenitale Erkrankungen der LWS?`, a:`Klinisch machen sie erstmal keine Symptome (Ausnahme: Spina bifida cystica), führen aber zu Spondylarthrosen und Bandscheibenpathologien.`},
{t:'lwspatho', q:`Was ist eine Spina bifida occulta?`, a:`Fehlerhafte Ausbildung des Neuralrohrs → kein geschlossener Wirbelbogen.
• Sichtbefund: ggf. mehr Haare
• Primär keine Beschwerden, aber bei sakralen Parästhesien oder Blasenstörungen im Hinterkopf behalten`},
{t:'lwspatho', q:`Was ist eine Spondylolyse?`, a:`Pedikeldefekt = Spaltbildung im Wirbelbogen.
• Kann zur Spondylolisthesis werden
• Röntgen: „Scotty Dog“`},
{t:'lwspatho', q:`Was ist ein kongenitaler Facetten-Tropismus?`, a:`Veränderte Stellung der Facettengelenke.
• Physiologisch: tieflumbal eher frontal, hochlumbal etwas frontaler. Durch die Stellung kann eigentlich keine Anterolisthesis passieren, bei Fehlausrichtung aber schon
• Öffnen & Schließen gestört → MT: segmentale Bewegungsuntersuchung`},
{t:'lwspatho', q:`Wie werden LWS-Frakturen eingeteilt (3-Säulen-Modell und AO)?`, a:`3-Säulen-Modell:
• A vorne: vordere 2/3 WK + Lig. longitudinale ant. + BS
• B Mitte: hinteres Drittel WK + Lig. longitudinale post. + BS
• C hinten: Wirbelbogen + Ligg. interspinalia/supraspinalia/flava
AO:
• A Kompression (umliegende Segmente vorsichtig mobilisieren)
• B Distraktion
• C Translation (sehr große Krafteinwirkung, ggf. Organbeteiligung)
Frakturen = Red Flag: Klopftest + Kompressionstest.`},
{t:'lwspatho', q:`Was ist eine infektiöse Spondylodiszitis und wie gehst du vor?`, a:`Entzündung durch Bakterien bei immunsupprimierten Patienten oder durch nicht sterile Injektionen.
Positiver Klopftest; akut keine MT + Arzt aufsuchen.
(Weitere entzündliche Erkrankungen: Psoriasis-Arthritis, M. Crohn, Colitis ulcerosa, Bechterew.)`},
{t:'lwspatho', q:`Was ist eine Osteochondrose und wie sieht die Modic-Klassifikation aus?`, a:`Degenerative Veränderung der BS + WK; auf Dauer ggf. Blockwirbel. Keine klare Symptomatik (ggf. Rücken).
Irgendwann zu viel Druck auf die hinteren Säulen → Höhenminderung!
Modic:
• Typ I: Ödem deckplattennaher WK
• Typ II: Fettgewebskonversion
• Typ III: Sklerosierung`},
{t:'lwspatho', q:`Spondylarthrose: Symptome und Schmerzausbreitung?`, a:`= Facettengelenksarthrose
• Lumbale/paravertebrale Schmerzen + Anlaufschmerz + Funktionseinschränkungen + homonyme Ext schmerzhaft
• Unilateral & multisegmental: beteiligte Wirbel, z. B. L4/5, und der darüberliegende L3`},
{t:'lwspatho', q:`Spondylolisthesis: Ursache, Verlauf und Klassifikation?`, a:`Degenerativ oder kongenital; Röntgen: „Scotty Dog“.
• Frühes Stadium oft symptomlos, später unspezifische Rückenschmerzen, ggf. Radikulopathie (findet im Foramen statt) oder Kauda-equina-Syndrom
• I. d. R. anteriores Gleiten von L5 gegenüber S1 → Nerven bekommen von dorsal Druck (physiologisch eigentlich nicht möglich, weil tieflumbal die Facetten frontal ausgerichtet sind)
Meyerding: I 0–25 %, II 26–50 %, III 51–75 %, IV 76–100 %, V > 100 % = Spondyloptose`, fix:'Ergänzt: Die Radikulopathie findet im Foramen statt'},
{t:'lwspatho', q:`Degenerative Retrolisthesis (LWS): Entstehung und Klinik?`, a:`Resultiert aus Osteochondrose + Spondylarthrose: Höhenabnahme des Diskus → Translation des LWK nach dorsal/kaudal.
• Langsames Gehen + Stehen verschlimmert die Schmerzen (dorsales Gleiten)
• Uni- oder bilaterale Ausstrahlung möglich (Druck auf den lateralen Rezessus, wo z. B. S1 austritt)
• Extension in der Untersuchung auffällig
• Aktivität lindert die Symptome`},
{t:'lwspatho', q:`Spinalkanalstenose: Klinik, Ursache, Therapie?`, a:`Verdacht = Red Flag.
• Rücken- & Beinschmerzen, beim Laufen besonders schlimm → häufiges Stehenbleiben lindert
• Laufen flektiert statt Ext
• Ursache: degenerative Retrolisthesis mit bilateraler Radikulopathie (Druck lat. Rezessus) oder Spondylolisthesis
• HG: Mobilisieren in Ext + Stabitraining + homonyme Flex`},
{t:'lwspatho', q:`Osteoporose und neoplastische Prozesse an der LWS: Was musst du wissen?`, a:`Osteoporose: oft Frauen nach der Menopause, „Tannenbaumphänomen“ der WS.
Neoplastisch:
• Primärtumore in der WS selten, oft Metastasierung (insb. Mamma- und Prostata-CA, vertebral-venöser Typ)
• Grundlegend: benigne eher hinten (wo wenig Blut ist), maligne eher vorne (wo viel Blut ist)
• Plasmozytom: Knochentumor mit v. a. stammnahen Schmerzen, die bei Belastung schlimmer werden
• B-Symptomatik: Fieber, Nachtschweiß, Gewichtsverlust, bewegungsunabhängiger Schmerz`},
{t:'lwspatho', q:`Welche Funktionsstörungen gibt es an der LWS?`, a:`• Restriktion: Ende der homonymen Flex/Ext im Seitenvergleich fester
• Blockierung
• Instabilität
• Hypomobilität`},
{t:'lwspatho', q:`Welche LWS-Strukturen machen unilaterale, welche bilaterale Schmerzen?`, a:`Unilateral: Facettengelenk, Muskulatur (Rotatores brevis, Multifidi), Discus (laterales Drittel), Duralärmel.
Bilateral: medialer Teil des Diskus, Lig. longitudinale post., Lig. longitudinale ant., duraler Sack (Dura mater). (Lig. flavum: keine nozisensorische Innervation.)`},
{t:'lwspatho', q:`Discus (laterales Drittel): Wie strahlt er aus?`, a:`• Nucleus pulposus hat keine Nozisensoren (nur Druck), der Anulus schon (Zug & Druck)
• Unilateraler & multisegmentaler Schmerz, multisegmental = 2–3 Segmente
• Bsp.: BS L4/L5 → Ausstrahlung L3/L4/L5; obenliegendes Segment immer, untenliegendes manchmal
• Überlappung kranial stärker`},
{t:'lwspatho', q:`Facette: Wie strahlt sie aus?`, a:`Unilateral & multisegmental (2–3 Segmente).
Bsp.: Facette L4/L5 → Ausstrahlung L3/L4/L5; obenliegendes Segment immer, untenliegendes manchmal. Überlappung kranial stärker.`},
{t:'lwspatho', q:`Was ist die einzige unilaterale und monosegmentale Struktur der LWS?`, a:`Der Duralärmel (nur 1 Etage), oft L5 & S1 (Facette & Diskus sind multisegmental).
L5 → Trochanter! Test: Slump.`},
{t:'lwspatho', q:`Wie strahlt die Muskulatur der LWS aus?`, a:`Selten Referred Pain (hohe nozisensorische Dichte), unilateral & multisegmental.`},
{t:'lwspatho', q:`Wie strahlen Diskus (medial), Lig. longitudinale post./ant. und Dura mater aus?`, a:`Alle bilateral & multisegmental.
• Diskus: z. B. L4/5 → Schmerz L3/4/5; drüber immer, drunter manchmal; Überlappung kranial stärker
• Lig. longitudinale post.: wie Diskus
• Lig. longitudinale ant.: klinisch keine hohe Relevanz, nur bei Anterolisthese
• Dura mater: 6–9 (12) Segmente! Durazeichen: starker, multisegmentaler Referred Pain`},
{t:'lwspatho', q:`Welche Ausnahme gibt es beim Referred Pain lateral an der Crista?`, a:`Schmerzen lateral an der Crista kommen von hochlumbal (Hautnerven L1/2/3, die zur Crista ziehen).`},
);

// ===== Pathologie ISG =====
W.push(
{t:'isg', q:`Lumbalisation und Sakralisation: Was bedeuten sie für das ISG?`, a:`• Lumbalisation: S1 als „alleinstehender“ Wirbel mit Bandscheibe und Facettengelenk → vermehrtes Bewegungsverhalten, ggf. Instabilität, andere Kraftübertragung
• Sakralisation: L5 hat knöcherne Verbindung zum Sakrum → wenig Bewegung → benachbarte Segmente kompensieren (= Instabilität)
Jeweils vollständig, unvollständig, Kombination, beginnend.`},
{t:'isg', q:`Beckentorsion und Hypo-/Hyperplasien: Was musst du wissen?`, a:`• Beckentorsion: Inspektion & Palpation, bei Verdacht Röntgen; ggf. Veränderung der WS
• Hypo-/Hyperplasien, z. B. kleines oder großes Ilium; Relevanz: Geburtsvorgang`},
{t:'isg', q:`Traumatische Kapselläsionen und Symphysiolysis am Becken?`, a:`• Kapselläsionen (selten): Sturz aus hoher Höhe auf beide Beine, aufs Sakrum, auf die Seite. Ligg. gut gesichert → selten, ggf. in Kombination mit Beckenringfraktur
• Symphysiolysis: z. B. Sturz aufs Becken, Landung auf einem Bein, Geburtstrauma. Röntgen im Einbeinstand, Symphysentest: „Federn“`},
{t:'isg', q:`Beckenfrakturen: Ursache und AO-Klassifikation der Beckenringfraktur?`, a:`Red Flag. Grundlegend durch Hochrasanztraumen, Stürze aus großer Höhe, bei Älteren inadäquates Trauma → oft Polytraumata.
Beckenring (AO): A stabil, B rotatorisch instabil, C rotatorisch & vertikal instabil.`},
{t:'isg', q:`Wie werden Sakrumfrakturen nach Denis eingeteilt?`, a:`• Zone I: lateral der Foramina durch die Massa lateralis (Gefahr der Gelenkbeteiligung)
• Zone II: durch die Foramina (Spinalnerven können beteiligt sein)
• Zone III: quer/zentral (Cauda equina kann betroffen sein)
Coccygisfraktur: v. a. nach Reitunfällen.
Symphysensprengung: selten; wenn, durch Geburtstrauma (Instabilität durch hormonelle Veränderung).`},
{t:'isg', q:`Piriformis-Syndrom: Ursache und wichtigste DD?`, a:`Muskelläsion: traumatische Ereignisse oder evtl. Körperhaltung/langes Sitzen → Kompression des N. ischiadicus durch Hypertonus des Piriformis (N. ischiadicus verläuft durch das Foramen ischiadicum majus).
DD: Referred Pain Duralärmel S1 durch Druck auf den lateralen Rezessus vom Diskus L5/S1 (unilateral & monosegmental).
Würde der N. ischiadicus wirklich komprimiert, gäbe es neuropathischen Schmerz!`},
{t:'isg', q:`Entzündliche Erkrankungen am ISG: Beispiele und Röntgenbild beim Bechterew?`, a:`Schübe & Remission, multiple Körperregionen (Gelenke, Muskeln, Faszien, innere Organe).
Insb. Bechterew, M. Reiter, Psoriasis-Arthritis, M. Crohn, Colitis ulcerosa.
Bechterew: Röntgen Sklerosierung + fehlender Gelenkspalt; Frühphase nur MRT; Symptome: morgendlicher, tiefsitzender Rückenschmerz, der bei Bewegung besser wird (kann auch bei M. Crohn vorkommen).`},
{t:'isg', q:`ISG-Arthrose: Ursache und Symptome?`, a:`Selten idiopathisch, meist mit Vorgeschichte (z. B. Trauma oder postinfektiös) und in Kombination mit Osteoporose.
Symptome: lokale Gelenkschmerzen, morgendlicher Anlaufschmerz, Belastungsschmerz, ggf. homolaterale multisegmentale Ausstrahlung.`},
{t:'isg', q:`Neoplastische Prozesse im Becken: Warnzeichen?`, a:`B-Symptomatik! Ggf. Sign of the Buttock, Störung der Blasen-/Darmfunktion, anale/vaginale Blutung.
Z. B. Prostata-, Hoden-, Zervix-, Ovarial-, Blasen-, Rektumkarzinome.`},
{t:'isg', q:`Welche Funktionsstörungen gibt es am ISG?`, a:`• Restriktion
• Blockierungen (Patienten laufen sehr auffällig, ähnlich wie z. B. Parkinson-Patienten mit kleinem Gang)
• Instabilität bzw. Hyperfunktion (z. B. auch Hormonumstellung in der SS)`},
{t:'isg', q:`Wie entsteht ein Ilium posterior bzw. Ilium anterior?`, a:`Ilium posterior (öfter, mehr Nutationshemmer):
1. Ursache-Folge-Kette: Umknicken → Fibula kaudal → Zug Biceps femoris → Ilium posterior (braucht Zeit!)
2. Tritt in Grube/Treppe verfehlt: viel Gewichtskraft vs. Reaktivkraft → mehr Druck → Verkantung in Ilium post.
Ilium anterior:
1. HG in MCPP: viel Ext → Bewegung kommt im Ilium an, z. B. Fuß bleibt hängen`},
);

// ===== Pathologie HWS =====
W.push(
{t:'hwspatho', q:`Segmentationsstörungen der HWS: Was ist der Unterschied zwischen kompletter und inkompletter Segmentation?`, a:`Ausbleibende bzw. nicht komplette Segmentation des Mesenchyms der WS.
• Komplette Segmentationsstörung = Blockwirbel → mono- oder multisegmental, oft C3/C4 & C6/C7
• Inkomplette Segmentation = Skoliosen, pathologische Kyphosen/Lordosen`},
{t:'hwspatho', q:`Klippel-Feil-Syndrom: Befunde und Beschreibung?`, a:`= angeborener Kurzhals, Synostose mehrerer Wirbel (DD: basiläre Impression), oft mit Rippenfusion & basilärer Impression.
Befunde: kurzer Hals, tiefer Haaransatz, flügelartiger Halsübergang, eingeschränkte HWS-Funktion, Hypermobilität gesunder HWS-Abschnitte.
• Segmentationsstörung mehrerer Halswirbel (Verschmelzung), hochzervikal und mittlere/untere HWS (ggf. bis BWS)
• Oft mit Skoliosen, Herzfehlern, Taubheit
• Behandlung durch Spezialisten, OP bei Myelopathie`},
{t:'hwspatho', q:`Formationsstörungen der HWS: Befunde?`, a:`Von Hypoplasie bis Aplasie.
• Lateraler Halbwirbel (Keilwirbel): Fehlstellung in Lateralflexion = Skoliose
• Ventraler Halbwirbel (Keilwirbel): kein Sichtbefund (anders als in LWS & BWS)
• Multisegmentale Halbwirbel: kein Sichtbefund`},
{t:'hwspatho', q:`Einengung des zervikalen Canalis vertebralis: Ursachen und Klinik?`, a:`Zahlreiche kongenitale Abweichungen, z. B. verkürzte oder verdickte Pedikel, verkürzte Laminae.
I. d. R. ohne Befund, aber nach multifaktoriellen Begleitfaktoren (Neoplasie, Trauma, Entzündung): Referred Pain Dura + Parästhesien sakrales Innervationsgebiet (Druck auf Dura/Myelon).`},
{t:'hwspatho', q:`Halsrippe: Was ist das und welche DD gibt es?`, a:`Anlage einer rudimentären oder vollständigen Rippe am 7. HWK.
I. d. R. stumm; Symptome durch Irritation des Plexus brachialis oder Druck auf die A. axillaris (Symptome eines TOCS).
DD: TOCS, Pancoast-Tumor!`},
{t:'hwspatho', q:`Zervikale Spina bifida: Häufigkeit und Definition?`, a:`Nur 1 % zervikal (eher lumbal). Fehlerhafte Ausbildung des Neuralrohrs → kein geschlossener Wirbelbogen.`},
{t:'hwspatho', q:`Traumatische Kapselläsionen und Frakturen der HWS?`, a:`Kapselläsionen: isoliert so gut wie nie; i. d. R. durch Trauma (Begleitverletzung) oder falsch ausgeführte Manipulation; Facetten- oder Uncovertebralgelenke.
Frakturen: Kompressions-, Distraktions-, Rotationsverletzung oder inadäquates Trauma.
• Starke lokale Schmerzen + deutlich eingeschränkte Bewegungsbereitschaft, ggf. zervikale Radikulopathien/Myelopathien
• Klassifikation: vorderer Anteil (WK, Deckplatte, vorderes Längsband), hinterer Anteil (Dornfortsatz, Bogen, Ligg.), vorderer + hinterer; jeweils vorwiegend ossär, osteoligamentär, vorwiegend ligamentär
• Ggf. MRT/CT; stabil: konservativ, instabil: OP`},
{t:'hwspatho', q:`Zervikale Bandscheibenläsionen und Luxationen: Was ist typisch?`, a:`BS-Läsionen: Trauma in Flex/Ext (Distraktion) oder Rot (z. B. Sturz von der Leiter); starke lokale Schmerzen, eingeschränkte Bewegungsbereitschaft.
• Nicht so leicht verletzt wie lumbal: wegen physiologischer Rissbildung weniger Wasser und weniger Formstabilität
• Isolierte BS-Verletzungen selten → werden mit Frakturen eingeteilt
• Horizontale Rupturen: Luxationsgefahr → OP, sonst konservativ
Luxationen: nach Hochrasanztraumata mit instabilen Frakturen oder kompletter Zerreißung der BS + ggf. Muskel-/Sehnenverletzungen.`},
{t:'hwspatho', q:`Wie läuft ein Schleudertrauma (Whiplash) beim Auffahrunfall ab?`, a:`Kompression des Thorax → Hyperext der mittleren HWS + Hyperflex hochzervikal → danach Hyperflex der mittleren HWS + Hyperext hochzervikal.
Erste Phase: Beschleunigung des Schädels nach posterior, zweite Phase nach anterior. Durch die Trägheit der Masse entsteht eine relative Gegenbeschleunigung von Gehirn und Dura.
Prinzipiell kann jede Struktur der WS geschädigt werden; durch Ext mehr Beschwerden (falsch eingestellte Nackenlehne).`},
{t:'hwspatho', q:`Schleudertrauma: Leitsymptome und weitere Befunde?`, a:`• Schockzustand (Flight or Fight): je früher & stärker, desto schlechter die Prognose
• Nackenschmerzen, Kopfschmerzen, Schwindel, Übelkeit/Erbrechen (vegetative Reaktion oder Gehirnerschütterung)
Weitere mögliche Befunde: Rippenverletzungen, Milz-/Nierenverletzung, zervikale Radikulopathie/Myelopathie.`},
{t:'hwspatho', q:`Schütteltrauma bei Säuglingen/Kleinkindern: Was passiert und welche Leitsymptome?`, a:`Schädigung des Gehirns durch massive Schüttelung; die schwache HWS-Muskulatur kann nicht aktiv stabilisieren → Zerreißung von Blutgefäßen & Nerven + Schleudertrauma. Kann zu schweren Behinderungen und zum Tod führen, i. d. R. ohne Wunden/Blutergüsse; Eltern verheimlichen es oft aus Scham.
Leitsymptome: Blässe, Reizbarkeit, Apathie, Erbrechen, Krampfanfälle, Atemstillstand, Blutungen der Netzhaut, subdurale Blutungen.`},
{t:'hwspatho', q:`Was ist das Grisel-Syndrom?`, a:`RED FLAG: schmerzhafter Schiefhals.
• Nach HNO-Infekten (Streptokokken, Staphylokokken), v. a. nach Tonsillitis; seltener rheumatisch
• I. d. R. Säuglinge/Kleinkinder, oft 8 J. (jedes Alter möglich)
• Multiple Arthritiden der HWS, kann atlantoaxiale Instabilität beinhalten
• Bakterien breiten sich in den Retropharyngealraum + die WS aus; Röntgen: retropharyngealer Abszess
• Lig. transversum atlantis oft betroffen → nicht nozisensiv innerviert! (atlantodentale Instabilität)
Leitsymptome: Schiefhals, Nackenschmerz, zurückliegender HNO-Infekt → Gefahr atlantodentaler Subluxation + ggf. vertebraler Frakturgefahr!
Bei Kindern in der Anamnese nach Infekten fragen!`},
{t:'hwspatho', q:`Zervikale Spondylarthrose: Entstehung und Leitsymptome?`, a:`Durch Haltungsinsuffizienz, entzündliche Erkrankungen, posttraumatisch, kongenital (z. B. Skoliose), oft Überbelastung im Job (Überkopfarbeit, Maler); v. a. ältere Leute.
Beginnt mit Osteochondrose der zervikalen BS → mehr Druck aufs Facettengelenk (trotz des eh schon niedrigen Diskus reicht es, Druck auszuüben). Osteophytäre Anbauten → Radikulopathie mit Druck von dorsal (Referred Pain Duralärmel).
Leitsymptome: zervikale, ggf. unilaterale paravertebrale Schmerzen, morgendlicher Schmerz, Belastungsschmerz, Funktionseinschränkungen, größte Schmerzprovokation = homonyme Ext (facettärer Impact). Konservative Behandlung.
Weitere: muskulärer Hypertonus, ggf. Referred Pain Duralärmel, ggf. zervikale Radikulopathie.`},
{t:'hwspatho', q:`Uncovertebralarthrose: Entstehung und Leitsymptome?`, a:`Ursachen wie Spondylarthrose; v. a. ältere Leute, durch entzündliche Erkrankungen auch jünger.
Beginnt mit Osteochondrose der zervikalen BS → Einsinken der Uncovertebralgelenke. Osteophyten → Radikulopathie mit Druck von ventral; uncovertebrale Osteophyten können Druck auf die A. vertebralis ausüben = vertebrobasiläre Insuffizienz.
Leitsymptome: zervikale, ggf. unilaterale paravertebrale Schmerzen, morgendlicher Schmerz, Belastungsschmerz, Funktionseinschränkungen in Lateralflexion.
Weitere: muskulärer Hypertonus, ggf. Referred Pain Duralärmel, ggf. Radikulopathie, VBI.`},
{t:'hwspatho', q:`Was ist die Osteochondrosis intervertebralis zervikal und wozu kann sie führen?`, a:`= BS-Degeneration: degenerative Veränderung der zervikalen BS + angrenzenden WK. Die BS hat physiologisch schon weniger Wasser + Rissbildung → Höhenabnahme reicht, um Schmerzen zu verursachen.
• Kann zur degenerativen Retrolisthese führen → zervikale Radikulopathie/Myelopathie
• Erhöht den intraartikulären Druck in Facetten- und Uncovertebralgelenken → fortlaufend Spondylarthrose + Uncovertebralarthrose
• Konservativ behandelt; Osteophyten → Radikulopathie/Myelopathie, uncovertebral → VBI → OP!`},
{t:'hwspatho', q:`Ösophaguskarzinom: Symptome?`, a:`• Frühstadium: o. B.
• Spätstadium: Schluckbeschwerden, Dysphagie
• Weitere: Heiserkeit, Schmerz beim Schlucken, Sodbrennen, BWS-Beschwerden
Schnellster Verbreitungsanstieg in westlichen Ländern. (Allgemein neoplastisch: B-Symptomatik, unerklärliche Schmerzen & Schwellung, eher Metastasen als Knochentumore.)`},
{t:'hwspatho', q:`Restriktion und Blockierung an Facetten- und Uncovertebralgelenken: Wie unterscheidest du sie?`, a:`Facettengelenke:
• Restriktion: segmentales EG fester im Seitenvergleich, nur geringes Nachfedern
• Blockierung: segmentales EG deutlich fester, kein Nachfedern
Uncovertebralgelenke:
• Restriktion: segmentales EG in Lateralflexion aus submax. heteronymer Flex/Ext fester, geringes Nachfedern
• Blockierung: dasselbe deutlich fester, kein Nachfedern
Jeweils durch Immobilisation, Arthrosen, entzündlich, traumatisch, neoplastisch.`},
{t:'hwspatho', q:`Nackenschmerzen bei Kindern (bis ca. 12/13 J.): Wie gehst du vor?`, a:`• Säugling: Verhaltensmuster aufnehmen (Schreien bei Lagerungswechsel, Meiden der Kopfdrehung) + Inspektion (z. B. Schiefhals)
• Kind: Beschwerden aufnehmen (Bewegungsarmut + Schmerz)
→ Nach Trauma fragen! (z. B. vom Wickeltisch gefallen, Sportunfall, je nach Alter)
→ Nach Infekten fragen! Aktuell oder zurückliegend (v. a. Grisel) = Red Flag
→ Kein Trauma, kein Infekt → zurück zum Arzt, da Kinder keine Nackenschmerzen ohne Trauma/HNO-Infekt haben. Ausnahme: Adipositas + Bewegungsmangel abwägen.`},
);

// ===== Reflexe, Kennmuskeln & neurologische Untersuchung (oEx) =====
W.push(
{t:'neuro', q:`Welche Qualitäten prüft die neurologische Untersuchung?`, a:`Vibrationsempfinden, Berührungsempfinden, Schmerzempfinden, Reflexverhalten, Kraft, dazu Bewegungs-, Lage- und Temperaturempfinden.`},
{t:'neuro', q:`Definiere Parästhesie, Dysästhesie, Hyperalgesie, Allodynie und Hyperpathie.`, a:`• Parästhesie: Missempfindung (Kribbeln)
• Dysästhesie: belastende Missempfindung
• Hyperalgesie: verstärkte Schmerzempfindung auf adäquate Reize
• Allodynie: verstärkte Schmerzempfindung auf inadäquate Reize
• Hyperpathie: anhaltendes Schmerzempfinden
(Allodynie & Hyperpathie: zentral-neurologische Erkrankung)`},
{t:'neuro', q:`Wodurch entstehen Parästhesien/Dysästhesien und Hyperpathie/Allodynie?`, a:`• Parästhesien & Dysästhesien: Schädigung peripherer Nerven (Nervenkompression, PNP), Schädigung der Nervenwurzel (BS, Herpes, Borreliose)
• Dysästhesien auch bei zentraler Läsion Hirnstamm/Kortex, z. B. Tumor
• Hyperpathie & Allodynie: Thalamusläsion`},
{t:'neuro', q:`Wie testet man Duralärmel und Dura an der oberen Extremität?`, a:`Für die OEx gibt es keinen separaten Test wie den Slump für die UEx → wir nutzen Nervendehntests. Kriterium: Provokation von Referred Pain (beim Nervendehntest sonst: Provokation neuropathischer Schmerz).
• C5 & C6: Radialis
• C7: Medianus
• C8: Ulnaris
Bei v. a. neuropathischem Schmerz den Test, der am wenigsten provoziert: C6 → Ulnaris.`},
{t:'neuro', q:`ULNT 1 (N. medianus, C6–Th1): ASTE und Ausführung?`, a:`ASTE: RL; Arm in Abd auf dem Oberschenkel des Th.; Th.-Hand umfasst insb. Daumen & Mittelhandknochen („Daumen auf Daumen“); EBG im rechten Winkel; andere Th.-Hand kontrolliert, dass keine Elevation der Schulter stattfindet.
Ausführung:
1. Schulter Abd bis 110°
2. DExt Hand + Finger Ext
3. Supination
4. Leichte ARot Schulter
5. EBG Ext`},
{t:'neuro', q:`ULNT 2a (N. medianus): ASTE und Ausführung?`, a:`ASTE: RL, Schulter liegt frei; Th. steht neben dem Kopf des Pat., Hüfte gegen die Schulter gelehnt; patientennahe Hand umfasst den Ellenbogen.
Ausführung:
1. Durch Hüfteinsatz: Depression Schulter
2. EBG-Ext
3. ARot Arm + Sup. mit Spreizgriff
4. DExt Hand + Finger Ext
5. Ca. 20° Schulter Abd`},
{t:'neuro', q:`ULNT 2b (N. radialis): ASTE und Ausführung?`, a:`ASTE wie ULNT 2a (RL, Schulter frei, Hüfte gegen Schulter, Hand am Ellenbogen).
Ausführung:
1. Durch Hüfteinsatz: Depression Schulter
2. EBG-Ext
3. IRot des Arms + Pronation
4. Hand Faust, Daumen innen
5. 30–40° Abd Schulter`},
{t:'neuro', q:`ULNT 3 (N. ulnaris): ASTE und Ausführung?`, a:`ASTE: RL, EBG liegt auf dem OS des Th., Arm gestreckt & leicht abduziert, Th. steht dazwischen.
Ausführung:
1. Hand Ext durch „Hand auf Hand“ (4. & 5. Finger!)
2. Pronation
3. EBG Flex (am Ende zieht der Th. sein Knie weg)
4. ARot Schulter
5. Depression durch Hand
6. Abd Schulter`},
{t:'neuro', q:`Was ist ein Reflex? Unterschied Eigen- vs. Fremdreflex?`, a:`Reflex: unwillkürliche Antwort auf Reize afferenter Nervenbahnen, die den Reiz zum RM/Gehirn leiten; vom ZNS gelangt die Antwort über efferente Bahnen zum Muskel.
• Eigenreflex: propriozeptiv, Muskeldehnungsreflex, monosynaptisch: Afferenz + Efferenz schließen sich in einem RM-Segment
• Fremdreflex: exterozeptiv, polysynaptisch; Exterozeptoren der Haut → Kontraktion des Muskels; Reflexbogen über mehrere Segmente, Rezeptor & Effektor nicht identisch`},
{t:'neuro', q:`Eigenreflexe (Ia) der oberen Extremität und ihre Segmente?`, a:`• Bizepssehnenreflex: C5–C6
• Brachioradialisreflex: C5–C6
• Radiusperiostreflex: C5–C6
• Daumenreflex: C6–C8
• Trizepssehnenreflex: C7
• Trömner-Reflex (Fingerbeuge-Reflex): C7–Th1`},
{t:'neuro', q:`Wo testet man das Vibrationsempfinden (Ib) bei Foramen-Problematik C6–Th1 und wie?`, a:`• C6: Daumengrund- und Sattelgelenk
• C7: Mittelgelenke des Mittelfingers
• C8: Mittelgelenke des Kleinfingers
• Th1: Epicondylus humeroulnaris
Stimmgabel ansetzen; sobald der Pat. nichts mehr spürt, ans andere Bein/den anderen Arm; Dauer der Wahrnehmung dokumentieren, Augen geschlossen. Differenz > 4 Sek. = positiv.`},
{t:'neuro', q:`Wo testet man Berührungs- und Tiefensensibilität (II) bei Foramen-Problematik C6–Th1?`, a:`• C6: Spitze Daumen & Zeigefinger
• C7: Spitze Mittelfinger
• C8: Spitze Kleinfinger
• Th1: Epicondylus humeroulnaris
Mit Pinsel (Berührung) / Nadel (Tiefe) über das Hautareal, Augen geschlossen.`},
{t:'neuro', q:`Wie testet man die IIIb-Fasern an der OEx und was bedeutet positiv?`, a:`Mit Nervendehntests (= „UEx-Slump“ für die OEx), jetzt als Provokation von Radix & Spinalnerv. Positiv = neuropathischer Schmerz.
Dura & Muskeln werden auch provoziert, wir testen aber neurogene Strukturen.`},
{t:'neuro', q:`Nenne die Kennmuskeln C1–Th1 laut Skript.`, a:`• C1: Rectus capitis ant. („Doppelkinn“ in SL & Sitz)
• C2: Obliquus capitis sup., Rectus capitis post. („Kopf in den Nacken“ in SL & Sitz); Sternocleido (heteronyme Flex in SL & Sitz)
• C3: Trapez (RL & Sitz)
• C4: Diaphragma (RL & Sitz)
• C5: Deltoideus & Supraspinatus (RL & Sitz)
• C6: Bizeps (SL & Sitz)
• C7: Trizeps (SL & Sitz)
• C8: Adductor pollicis (Daumen Add), Add. digiti quinti (Kleinfinger)
• Th1: Mm. interossei palmares/dorsales`},
{t:'neuro', q:`Wie ist die Kraftgradeinteilung (Stufe 0–5)?`, a:`• 5: volle Beweglichkeit gegen großen Widerstand (100 %)
• 4: gegen mittelgroßen Widerstand (75 %)
• 3: gegen die Schwerkraft (50 %)
• 2: volle Beweglichkeit ohne Überwindung der Schwerkraft (25 %)
• 1: Anspannung ohne Fähigkeit zu bewegen (10 %)
• 0: keine Muskelkontraktion auslösbar`},
{t:'neuro', q:`Nenne physiologische und pathologische Fremdreflexe.`, a:`Physiologisch: Bauchhautreflex, Kremasterreflex, Bulbocavernosusreflex, Analreflex.
Pathologisch:
• Babinski (Bestreichen laterale Fußsohle)
• Oppenheim (Herabstreichen Tibia mit Daumen & Zeigefinger)
• Gordon (Pressen Wadenmuskulatur)
• Chaddock (Bestreichen laterale Fußkante dorsal)
• Strümpell (Beugen Knie gegen Widerstand)`},
);

// ===== Kopfschmerz & Schwindel =====
W.push(
{t:'kopf', q:`Ist Kopfschmerz eine Erkrankung? Welche Schmerzcharaktere gibt es?`, a:`Nein: Kopfschmerz ist ein Leitsymptom, keine Erkrankung.
Charaktere: stechend, pulsierend, nagend, bohrend, dumpf, scharf, diffus, einseitig/beidseitig, massiv.`},
{t:'kopf', q:`Welche Begleitbefunde bei Kopfschmerz fragst du ab?`, a:`Übelkeit/Erbrechen, Licht-/Geräuschempfindlichkeit, Aura, Schwindel, Sehstörung, Augen-/Zahn-/Ohrenschmerz, Nackenschmerz, Bluthochdruck, neurologische Symptomatik, Infekte/Fieber, niedrige Reizschwelle …`},
{t:'kopf', q:`Woher kommt zervikogener Kopfschmerz und wo strahlt er hin?`, a:`I. d. R. Folge von Referred Pain aus C2-innervierten Strukturen: Ligg. alaria, Facettengelenke C0/C1, C1/C2, C2/C3, Uncovertebralgelenke + Diskus C2/C3.
Referred Pain C2: occipital, frontal, temporal und/oder orbital.
Wir müssen zervikogenen & muskulär bedingten Kopfschmerz von anderen Ursachen unterscheiden!`},
{t:'kopf', q:`Welche Kopfschmerzlokalisation kann KEINE zervikogene Ursache haben?`, a:`Schmerzen auf dem Kopf/Schädeldach!
Andere Ursachen: zu wenig Flüssigkeit, Alkohol-/Drogenabusus/-entwöhnung, Medikamente, Schlafmangel, Migräne, trigemino-autonome Kopfschmerzen, Spannungskopfschmerz, psychiatrische Ursache, Tumore, Aneurysmen, Blutungen, Dissektionen, Stenose zervikaler Gefäße, Commotio cerebri, Diäten, Hirnnerven.`},
{t:'kopf', q:`Primäre vs. sekundäre Kopfschmerzen?`, a:`Primär: idiopathisch; häufigste Ursache Spannungskopfschmerz oder Migräne; seltener Clusterkopfschmerz & trigemino-autonome.
Sekundär: durch Verletzung/Trauma, Gefäßstörung, intrakranielle Störungen, Substanzen/Entzug, Störung der Homöostase, HNO (Tumore, Aneurysma), psychiatrische Ursache.`},
{t:'kopf', q:`Nenne die Red Flags bei Kopfschmerz.`, a:`• In Verbindung mit neurologischen Erkrankungen/Schwindel
• Apoplektiform mit Vernichtungskopfschmerz
• Stärkere Intensität
• Änderung des bekannten Schmerzes (Dauer, Lokalisation …)
• Meningismus (Nackensteife)
• Herdneurologische Ausfälle, Stauungspapille
• Epileptische Anfälle
• Neuropsychologische Auffälligkeiten, Vigilanzstörung
• Ungewöhnliches Manifestationsalter
• Therapieresistenz`},
{t:'kopf', q:`Zervikogener Kopfschmerz: Welche zusätzlichen Schmerzen je nach Struktur und häufigste Ursache?`, a:`• Ausstrahlung einer nozisensorisch innervierten C2-Struktur
• C2/C3-Struktur: zusätzlich Nackenschmerz
• C2/C3/C4-Struktur: zusätzlich Nackenschmerz + Trapez
Häufigste Ursachen: Blockierung C0/C1 (Referred Pain C2), C1/C2 mit Einklemmung meniskoider Falte (Referred Pain C2, C3) oder Schmerz aus dem Lig. alare (Trauma oder Blockade mit RS!, Referred Pain C2).`},
{t:'kopf', q:`Was sind die häufigsten Ursachen von Schwindel?`, a:`Schwindel ist ein Leitsymptom, keine Erkrankung.
Häufigste Ursachen: HNO, zentral neurologisch; auch oft Flüssigkeitsmangel, Schlafmangel, Intoxikation, Diäten.`},
{t:'kopf', q:`Drehschwindel: Merkmale und Ursachen?`, a:`„Karussell fahren“; spezifisch bzw. gerichtet.
Ursachen: M. Menière (chronische Erkrankung des Innenohrs), zervikovaskuläre oder zentral neurologische Erkrankung, vestibulärer Schwindel (oft mit Übelkeit + Erbrechen).
I. d. R. nicht von der HWS! → für uns i. d. R. Red Flag.`},
{t:'kopf', q:`Schwankschwindel: Merkmale und Ursachen?`, a:`„Auf einem Schiff“; unspezifisch bzw. ungerichtet.
Ursachen: bilaterale Vestibulopathie, zervikogener Blockierungsschwindel, zentral neurologisch.
Unterscheidung: Schwankgefühl in Ruhe + Schwanken der Umgebung.
Kann als einziger Schwindel etwas für uns sein.`},
{t:'kopf', q:`Benommenheitsschwindel, Bewegungsunsicherheit, Fahrstuhlgefühl: Merkmale und Ursachen?`, a:`• Benommenheitsschwindel: „nicht ganz klar im Kopf“, „Watte im Kopf“, „drohende Ohnmacht“; Ursachen: Medikamentenintoxikation, Nahrungskarenz, phobischer Schwankschwindel
• Bewegungsunsicherheit: z. B. daneben greifen, Fehltritte, breitbasiges Laufen, Ataxie; Ursachen: zerebellär, PNP, spinale Ataxien, extrapyramidal-motorisches System
• Fahrstuhlgefühl: vestibulärer Schwindel, Fahrstuhlgefühl im ebenerdigen Stand`},
{t:'kopf', q:`Welche physiologischen Reizschwindel gibt es? Was ist der zervikogene Blockierungsschwindel?`, a:`• Bewegungsschwindel: durch Bewegung ausgelöst (z. B. Autofahren), oft mit Müdigkeit, Übelkeit, Erbrechen
• Höhenschwindel: visuell ausgelöste Stand- & Bewegungsunsicherheit mit Angst + vegetativen Symptomen
• Zervikogener Blockierungsschwindel: Blockierung der oberen Kopfgelenke, Schwankschwindel durch unterschiedliche sensorische Informationen über Lage & Bewegung des Kopfes im Raum. Behandlung: Deblockierung`},
{t:'kopf', q:`Nenne peripher-vestibuläre Schwindelformen.`, a:`• Benigner paroxysmaler Lagerungsschwindel (BPLS): Drehschwindelattacken durch „Wanderung“ von Kristallen in den posterioren (oder horizontalen) Bogengang
• Neuritis vestibularis: akuter viraler oder parainfektiöser Ausfall des N. vestibularis, Dauerdrehschwindel mit Übelkeit
• M. Menière: Labyrinthhydrops mit periodischen Rupturen, Drehschwindel, ggf. Tinnitus, Nystagmus (Reizphase zur betroffenen Seite, Paresephase zur gesunden)`},
{t:'kopf', q:`Nenne zentral-vestibuläre und nicht-vestibuläre Schwindelformen.`, a:`Zentral-vestibulär:
• Zentraler Lagerungsschwindel: Tumore, Blutungen → Nystagmustest pos.!
• Vertebrobasiläre Insuffizienz: Drehschwindel
• MS: Schwankschwindel
• Vestibuläre Epilepsie, Basilarismigräne
Nicht vestibulär:
• Phobischer Schwankschwindel: attackenartig & situativ (z. B. Einkaufshäuser)
• Psychogen
• Pharmakologische Nebenwirkungen`},
{t:'kopf', q:`Wie ist der Untersuchungsablauf bei Schwindel?`, a:`1. Anamnese: Dauer, Art, Häufigkeit, Auslöser, Nebenerkrankung, Medis
2. Zentral-neurologische Untersuchung (9 Tests): Romberg, Unterberger, Babinski-Weil, Gangbild, Hautant, Barré, Finger-Nase, Dysdiadochokinese, Ferse-Knie/Ferse-Unterschenkel
3. HNO: Dreh-Stopp-Probe
4. Test auf Nystagmus & Gesichtsfeld`},
{t:'kopf', q:`Wie wird die Dreh-Stopp-Probe durchgeführt?`, a:`Pat. auf einem Drehhocker, Th. dreht 20 Sek., danach Nystagmus beobachten.
> 30 Sek. = positiv!`},
{t:'kopf', q:`Wie testest du Gesichtsfeld und Nystagmus?`, a:`Pat. auf Hocker, Th. ca. 60 cm – max. 1 m entfernt.
• Gesichtsfeld: Pat. fixiert beide Zeigefinger des Th., Th. bewegt sie nach außen; Pat. sagt, sobald er einen Finger nicht mehr sieht → eingeschränktes Blickfeld: N. opticus
• Nystagmus: Th. hält einen Zeigefinger vor die Nase des Pat., Pat. fixiert ihn (15–20 Sek.) → Nystagmus = pos.`},
{t:'kopf', q:`Wie werden Augenfolgeprobe und Sakkadenprobe durchgeführt?`, a:`Pat. auf Hocker, Th. ca. 60 cm – max. 1 m entfernt.
• Augenfolgeprobe: Th. bewegt seinen Finger abwechselnd von li nach re (45°) und nach oben/unten (30°); Pat. folgt ohne HWS-Bewegung (ca. 5× jede Richtung) → Nystagmus = pos.
• Sakkadenprobe: Th. hält beide Finger vor den Pat. (ca. 30° re & li); Pat. schaut ohne HWS-Bewegung im Wechsel von li nach re (ca. 5× jede Richtung) → Nystagmus = pos.`},
{t:'kopf', q:`Romberg-Versuch: Durchführung und Bewertung?`, a:`Pat. steht mit geschlossenen Augen und dicht aneinanderstehenden Füßen 30 Sek.; Position soll stabil gehalten werden.
Ggf. „sensibilisierter Test“: ein Fuß vor dem anderen oder Einbeinstand; ggf. zusätzlich Flex/Ext HWS.
Schwanken darf sein; bei Ausfallschritt & Fallneigung positiv.`},
{t:'kopf', q:`Unterberger-Tretversuch: Durchführung und Bewertung?`, a:`Pat. läuft mit geschlossenen Augen langsam auf der Stelle, Hüfte & Knie in 90° Flex, 50 Schritte.
Drehung bis 45° normal, > 45° = pos.
Abweichung in eine Richtung: vestibulär; Abweichung in wechselnde Richtung: zerebellär.`},
{t:'kopf', q:`Probe nach Babinski-Weil und Gangbild-Untersuchung?`, a:`• Babinski-Weil: Pat. läuft mit geschlossenen Augen ca. 5 Schritte vorwärts & rückwärts, 3–4×. Pos.: sternförmige Abweichung (oder „parallele Abweichung“)
• Gangbild: Pat. läuft vor & zurück mit a) offenen, b) geschlossenen Augen. Auffällig: ataktischer Gang, Koordination, Schrittlänge, breitbasig, „tapsen“`},
{t:'kopf', q:`Hautant'sche Probe: Durchführung und Beurteilung?`, a:`Pat. sitzt vor dem Th.
a) Augen geschlossen, Arme 90° Flex, Handinnenseite nach unten (Pronation); Th. positioniert seine Finger unter den Mittelfingern des Pat. (keine Berührung)
b) Pat. stellt die HWS in Ext mit Rot nach re & li ein (Test beginnt erst in Endposition), Augen können offen bleiben
Beurteilung: Tremor, Fallneigung.`},
{t:'kopf', q:`Probe nach Barré: Durchführung und Bewertung?`, a:`a) Pat. sitzt mit 90° Flex der Arme, Handinnenfläche nach oben (Sup.), Augen geschlossen → Absacken + Pronation = pos.
b) In BL werden die Unterschenkel mit 45° Knieflex angehoben → Absacken = pos.`},
{t:'kopf', q:`Finger-Nase-Versuch, Dysdiadochokinese und Knie-Ferse-Versuch: Durchführung?`, a:`• Finger-Nase: im Sitz mit geschlossenen Augen den Zeigefinger aus 90° Flex zur Nase führen, Start EBG Ext, beide Finger. Vestibuläre Störung: Finger weicht in betroffene Richtung ab; auch pos.: Tremor, Ataxie
• Dysdiadochokinese: antagonistische Bewegung schnell, z. B. Pro/Sup der Unterarme ca. 10 Sek. Pos.: Rhythmus, veränderte Bewegung
• Knie-Ferse / Ferse-Unterschenkel: in RL mit geschlossenen Augen a) mit der li Ferse das re Knie berühren, b) die li Ferse über den re Unterschenkel streichen, + andersherum`},
{t:'kopf', q:`Wie gehst du bei einem Patienten mit Schwankschwindel vor?`, a:`1. Anamnese
2. ZNS (9 Tests) → pos.: Arzt
3. Neg. → HNO → pos.: Arzt
4. Neg. → HWS-MT`},
{t:'kopf', q:`Wie gehst du bei einem Patienten mit Drehschwindel vor?`, a:`I. d. R. hat Drehschwindel keine HWS-Ursache → für uns Red Flag. Wir testen, um mit genauen Infos zum Arzt zu überweisen.
1. Anamnese
2. ZNS (9 Tests) → pos.: Arzt
3. Neg. → HNO → pos.: Arzt
4. Neg. → Nystagmus & Gesichtsfeld → pos.: Arzt (i. d. R. wäre ZNS schon pos., also wahrscheinlich zervikale vaskuläre Patho)
5. Neg. → Hirnnerventest`},
);

// ===== Pathologie Hüfte =====
W.push(
{t:'huefte', q:`Welche Erkrankungen können Leistenbeschwerden machen?`, a:`Eine Vielzahl, u. a.:
• Impingements
• Labrumschäden
• Riss des Lig. capitis femoris
• Frakturen
• Arthrose
• Hernien
• Dysplasie`},
{t:'huefte', q:`Angeborene Hüftdysplasie/-luxation: Was ist das und wie wird sie erkannt?`, a:`Reifungsstörung: Die Gelenkpfanne bildet sich nicht aus. In Westeuropa schnell therapiert → selten Erwachsene.
• Keine zuverlässigen sichtbaren Merkmale
• Oft einhergehend mit Coxa valga / ausgeprägter Antetorsion
• Untersuchung: Abduktionsdefizit beim Bewegen der Fußsohlen zueinander
• Sonografie (in der U3)!; ggf. Röntgen`},
{t:'huefte', q:`Wie wird die Hüftdysplasie behandelt und wann macht sie beim Erwachsenen Probleme?`, a:`Behandlung i. d. R. konservativ: Wickeln, Spreizhose, Spreizbandage, Gipsverband, ggf. Overhead-Extension (für 4 Wo). Nach 2× kein Erfolg: OP.
Beim Erwachsenen kann sie vor dem 40. LJ Probleme machen: Leistenschmerzen (v. a. bei Belastung), kein Trauma, keine Infekte.
DD: Hüftkopfnekrose & Tumore.`},
{t:'huefte', q:`Was ist der CCD-Winkel und welche Werte gelten für Coxa valga und Coxa vara?`, a:`CCD-Winkel = Winkel zwischen Caput und Collum; er verändert sich von Geburt bis zum Erwachsenenalter.
• Coxa valga: vergrößerter CCD-Winkel > 140°
• Coxa vara: verkleinerter CCD-Winkel < 120°`},
{t:'huefte', q:`Coxa valga: Ursache, Befund und Therapie?`, a:`• I. d. R. kongenital, selten erworben (z. B. Schäden der Epiphyse)
• CCD-Winkel > 140°
• Primär keine Beschwerden, im Röntgen sichtbar
• Konservativ: Training der Gesäßmuskulatur
• Operativ: Varisierungsosteotomie`},
{t:'huefte', q:`Coxa antetorta: Was ist das, wie erkennt man sie und wie wird sie behandelt?`, a:`Fehlentwicklung der Antetorsion (Antetorsionswinkel = Winkel zwischen Femurkondylen- und Schenkelhalsachse, T-Ebene).
• Sichtbefund: Abrollen über die Fußinnenseite
• Röntgen: Antetorsionswinkel > 50°
• Behandlung i. d. R. durch Derotationsosteotomie`},
{t:'huefte', q:`Was ist eine Coxa valga antetorta und wozu führt sie?`, a:`Kombination aus Coxa valga + Coxa antetorta.
Führt häufig zur Hüftluxation. Klinik, Diagnostik und Therapie wie bei der Hüftdysplasie.`},
{t:'huefte', q:`Coxa vara: Befund, Untersuchung, Behandlung?`, a:`• CCD-Winkel < 120°
• Primär keine Beschwerden
• Einseitig: verkürzte Beinlänge + Insuffizienz der Abduktoren
• Untersuchung: Palpation Trochanter (Hochstand), Abd-Kraft im Seitenvergleich, Röntgen
• Behandlung: Orthesenversorgung + Abduktoren kräftigen; OP`},
{t:'huefte', q:`CAM- vs. Pincer-Deformität: Was ist der Unterschied?`, a:`• CAM: Verdickung des Collum femoris
• Pincer: vermehrte Überdachung des Caput femoris durch erweiterte/verdickte Acetabulum-Strukturen
Beide verursachen primär keine Beschwerden. Durch Überbelastung + posttraumatisch kann es zu Leistenschmerzen & Bewegungseinschränkungen kommen → dann CAM- bzw. Pincer-Impingement.`},
{t:'huefte', q:`Kongenitaler Femurdefekt: Merkmale und Behandlung?`, a:`• Oft bilateral
• Fehlbildung des Femurs in longitudinaler Ausrichtung → Abweichung in Varus
• Femurkopf & Acetabulum können dysplastisch verändert sein
• Röntgen
• Konservative Versorgung mittels Orthese oder OP
Merke: Bei kongenitalen und Reifestörungen ist MT oft allein nicht ausreichend, sondern z. B. Umstellungsosteotomie bei zu erwartender Arthrose (starke Abweichung der o. g. Winkel).`},
{t:'huefte', q:`Bandläsionen der Hüfte: Was gilt grundsätzlich und welche Ausnahme gibt es?`, a:`Grundlegend sehr selten, wenn dann in Verbindung mit Kapsel/Frakturen.
Ausnahme: Lig. capitis femoris.`},
{t:'huefte', q:`Lig. capitis femoris: Traumamechanismus, Symptome, Diagnostik, Therapie?`, a:`• Trauma in Rotation, Hyperext, starke Kompression in Kombination mit Translation
• Leistenschmerzen, die durch Kompression verstärkt werden
• Kann zum fovealen Impingement führen (Reizung/Einklemmung des Lig. capitis femoris)
• MT schwer zu untersuchen: Flex/Add/IR provoziert Schmerz, aber z. B. auch bei Labrumläsionen
• Goldstandard Arthroskopie, sonst Röntgen/MRT
• Grundsätzlich konservativ; keine Besserung oder foveales Impingement → OP`},
{t:'huefte', q:`Was bedeuten posttraumatische Leistenschmerzen, die bei Kompression aus Flex/Add/IR stärker werden?`, a:`→ Röntgen!!! (Frakturausschluss)`},
{t:'huefte', q:`Kapselläsion der Hüfte: Wann und wie untersuchen?`, a:`Isolierte Kapselverletzungen kommen so gut wie nie vor → Kapsel verletzt nach großen Traumata zusammen mit Femur, Acetabulum oder Ligg.
• MT: passive anguläre Bewegungsüberprüfung → vorher Coxitis (Drehmann-Zeichen) & Frakturen (Sign of the Buttock) ausschließen
• Grundlegend sollte Bildgebung erfolgen
• Kleinere Verletzungen/Überdehnungen: konservativ, Belastung reduzieren`},
{t:'huefte', q:`Labrumläsionen: Entstehung, Symptome, Diagnostik, Therapie?`, a:`Läsion der knorpeligen Umrandung des Acetabulums.
• Entstehen durch repetitive strain injuries (RSI) oder degenerativ, oft durch Rotationstraumen
• Begünstigt durch Hüftdysplasien
• DD: Impingements, Ruptur Lig. capitis femoris
• Symptome: Einklemmung, Leistenschmerz
• Labrumtests, MRT & Arthroskopie
• Kleine Läsionen konservativ, größere ggf. OP`},
{t:'huefte', q:`Welche Labrumtests gibt es und was können sie?`, a:`• Fitzgerald: aus Flex/Abd/AR in Add/IR → „Loch“ oder Schmerz = anteriores Labrum
• Flex-Add-Axiale Kompression: untermauert beim „Loch“ oder Schmerzpunkt
• Impingement-Test: aus Neutral in 1) Add/IR/Flex (kein Vorteil gegenüber Fitzgerald), 2) Abd/AR/Ext = posteriores Labrum
→ Sie können ausschließen, aber nicht belegen!`},
{t:'huefte', q:`Acetabulumfrakturen: Einteilung, Leitsymptomatik, Therapie?`, a:`• Ventraler Pfeiler: vordere Hälfte Acetabulum, ventrales Ilium mit SIAS & SIAI, Ramus sup. & inf.
• Dorsaler Pfeiler: hintere Hälfte Acetabulum, SIPI, Ramus ossis ischii
Entstehen durch starke Traumen (Autounfälle …); im Alter steigt das Frakturrisiko.
Leitsymptomatik: starker posttraumatischer Leistenschmerz, Unfähigkeit zu Gehen/Stehen. Weitere: leeres EG bei Flex, starke Schmerzen bei Kompression, ggf. Luxation.
Nicht dislozierte Frakturen konservativ, sonst OP.`},
{t:'huefte', q:`Proximale Femurfrakturen: Ursache, Leitsymptomatik, Einteilung?`, a:`• Oft ohne adäquates Trauma → Osteoporose; Motorradunfälle, Sturz auf die Seite
• Leitsymptomatik & Sichtbefund: Unfähigkeit zu Stehen/Gehen, leeres EG bei Flex, Schmerz bei Kompression, Dislokation, ARot des Beins
• Einteilung nach Pauwels (Frakturlinie zur Horizontalen: I 30°, II 30–70°, III 70–100°) oder Garden (Prognose für Hüftkopfnekrose)`},
{t:'huefte', q:`Subtrochantäre Frakturen: Definition, Ursache, Vorgehen?`, a:`Alle Frakturen bis 7 cm unterhalb des Trochanter minor; alles darunter = Femurschaftfrakturen.
• Durch Sprungtraumen, Stürze, Autounfälle, Osteoporose
• MT-Untersuchung: leeres EG bei Flex, unfähig zu gehen bzw. nur unter starken Schmerzen → bei Verdacht Röntgen!
• Selten konservativ, i. d. R. OP (mit Röntgenkontrolle, um auch nach 1 Jahr Nekrosen auszuschließen)`},
{t:'huefte', q:`Periprothetische Frakturen: Was musst du wissen?`, a:`Frakturen in der Nähe der Prothese.
• Einteilung nach Lokalisation, Frakturrichtung, Anzahl der Fragmente und stabil/instabil
• Können ohne adäquates Trauma entstehen, aber auch durch Stürze; Osteoporose ist ein begünstigender Faktor
• Untersuchung: Röntgen, Behandlung: OP`},
{t:'huefte', q:`Zusammenfassung Hüftfrakturen: Wie wird behandelt und wer ist betroffen?`, a:`• Stabile, nicht dislozierte Frakturen → konservativ
• Ansonsten operativ, auch Schrauben/Platten
• Periprothetisch können ohne Trauma entstehen → OP
• Epiphysiolysis capitis femoris i. d. R. bei Jugendlichen; ansonsten sind bei Frakturen eher ältere Menschen betroffen`},
{t:'huefte', q:`Epiphysiolysis capitis femoris: Was ist das, wer ist betroffen, wie untersuchen?`, a:`„Epiphysenlösung des Femurkopfes mit Dislokation des Schenkelhalses“
• Kann akut oder schleichend entstehen, bis zur kompletten Abkippung
• Gefahr der Ruptur versorgender Gefäße → Hüftkopfnekrose
• Betroffen sind insb. Jugendliche
• MT: Drehmann-Zeichen; Röntgen
• Operative Versorgung je nach Grad der Abkippung`},
{t:'huefte', q:`Muskelläsionen an der Hüfte: Welche Muskeln sind oft betroffen?`, a:`Häufig bei Sportverletzungen: Zerrungen, Faserrisse, Bündelrisse, komplette Rupturen.
Oft Glutealmuskulatur, Adduktoren, Piriformis.`},
{t:'huefte', q:`Entzündliche Erkrankungen der Hüfte: Rheuma und postinfektiös?`, a:`• Rheumatisch: HG ist eher selten betroffen
• Postinfektiös: durch endogene & exogene Keime; Leitsymptomatik: persistierende Schmerzen, die bei Belastung stärker werden; geschwollene, gerötete, überwärmte Gelenkregion nach infektiösem Geschehen
• Häufig: postinfektiöse Osteomyelitis`},
{t:'huefte', q:`Coxitis fugax („Hüftschnupfen“): Ursache, Klinik, Untersuchung, Therapie?`, a:`• Folge einer Immunreaktion nach Infekt
• I. d. R. Kinder zw. 4 & 8 J.
• Nicht bakterielle, temporär auftretende Entzündung des HG
• Leistenschmerzen ohne erkennbare Ursache + Funktionseinschränkung (auch im Gangbild), Knieschmerzen
• Untersuchung: Sonografie, Entzündungsparameter
• Therapie: Entlastung
• CAVE: M. Perthes ausschließen (insb. bei Beschwerden über 14 Tage)`},
{t:'huefte', q:`Coxarthrose: Ursachen und Symptome?`, a:`Das HG ist sehr häufig von Arthrose betroffen (Kraftübertragung von WS auf Becken).
• Primär: idiopathisch
• Sekundär: kongenitale Abweichungen, Neoplasien, Entzündungen, Traumen (auch möglich: M. Perthes, Epiphysiolysis)
• Symptome: Morgensteifigkeit, morgendlicher Anlaufschmerz, Kapselmuster: IR (90°), Flex, Abd, IR (0°), Ext; Belastungsschmerz, wird im Laufe des Tages schlimmer`},
{t:'huefte', q:`Coxarthrose: Untersuchung und Behandlung?`, a:`Untersuchung: passiv angulär, Iliopsoas, LWS (vermehrte Lordose, um fehlende Ext zu kompensieren), Trendelenburg & Duchenne (fehlende Abd).
Behandlung: Traktion/Kompression, Roll-Gleit-Mobi, LWS/ISG, Dehnung Iliopsoas, Kräftigung, Spazieren mit großen Schritten. OP: Endoprothese.`},
{t:'huefte', q:`Neoplastische Prozesse und Funktionsstörungen an der Hüfte?`, a:`• Primärtumore: Osteosarkom, Ewing-Sarkom, Synovialsarkom
• Funktionsstörungen: Restriktionen, Blockierungen, Instabilität, Lähmung, Spastik`},
{t:'huefte', q:`CAM-Impingement: Ursache, wer, Provokation, Untersuchung?`, a:`• Oft durch kongenitale CAM-Deformität; auch posttraumatisch oder durch Epiphysiolysis capitis femoris
• Leistenschmerzen nach sportlicher Aktivität, M > F
• Provozierbar: Flex, Add, IRot
• Präarthrotische Deformität
• Untersuchung: Impingementtest, Flex-Add-Axiale Kompression, Fitzgerald → können nicht belegen = weitere Untersuchung nötig!`},
{t:'huefte', q:`Pincer-Impingement: Ursache, wer, Provokation, Untersuchung?`, a:`• Oft durch kongenitale Pincer-Deformität; auch posttraumatisch
• Leistenschmerzen nach sportlicher Aktivität, F > M (nach 40 LJ)
• Provozierbar: Flex, Add, IRot
• Präarthrotische Deformität
• Untersuchung: Impingementtest, Flex-Add-Axiale Kompression, Fitzgerald → können nicht belegen = weitere Untersuchung nötig!`},
{t:'huefte', q:`Foveales Impingement: Ursache, Symptome, Untersuchung?`, a:`• Multifaktorielles Geschehen: kongenital (HG-Dysplasie), traumatisch, degenerativ, neoplastisch, Loose Bodies
• Entsteht durch Ruptur/Dysfunktion/Deformität des Lig. capitis femoris
• Symptome: Leistenschmerz & Einklemmungsgefühl
• Provozierbar: Flex, Add, IRot; präarthrotische Deformität
• Untersuchung: Impingementtest, Flex-Add-Axiale Kompression, Fitzgerald → können nicht belegen = weitere Untersuchung nötig!`},
{t:'huefte', q:`Psoas-Impingement, Coxa saltans und Bursitis subtrochanterica: Was ist das?`, a:`• Psoas-Impingement: Reibung der Psoas-Sehne gegen endoprothetisches Material (ohne TEP möglich, aber selten)
• Coxa saltans: schmerzhaftes Springen des Tractus über den Trochanter major, z. B. durch hypertrophen Trochanter, verkürzten Tensor/Tractus
• Bursitis subtrochanterica: sehr selten → an Referred Pain Duralärmel L5 denken! Überlastung oder Sturz auf die Seite; Schmerz am Trochanter, z. B. in SL`},
{t:'huefte', q:`M. Perthes und idiopathische Hüftkopfnekrose: Wer und welche Klinik?`, a:`Aseptische Knochennekrosen.
• M. Perthes: aseptische Knochennekrose ohne klare Ursache; insb. Kinder 4–8 LJ; Leisten- & Knieschmerzen, die bei Belastung zunehmen; nächtlicher Ruheschmerz
• Idiopathische Hüftkopfnekrose: zw. 30–60 LJ, oft bilateral; progredienter, belastungsabhängiger Leistenschmerz`},
{t:'huefte', q:`Leistenschmerz: Woran musst du bei Frauen, Fußballern und Männern denken?`, a:`• Bei Frauen: gynäkologische Beschwerden im Auge haben
• Bei Fußballern: Schambeinentzündung, Adduktoren
• Bei Männern: Hodentorsion, Hernien`},
{t:'isg', q:`Welche 5 Durchtritte gibt es am Becken und was zieht hindurch?`, a:`1. Lacuna vasorum: A. & V. femoralis
2. Lacuna musculorum: N. cutaneus femoris lateralis (Haut lat. Oberschenkel), N. femoralis, M. iliopsoas
3. Foramen obturatorium: N. obturatorius (sensibel & motorisch Add), R. cutaneus (sensibel Oberschenkelinnenseite), A. & V. obturatoria
4. Foramen ischiadicum majus: M. piriformis, N. ischiadicus, N./A./V. glutea inf., N./A./V. glutea sup., N. cutaneus femoris post. (Haut hinterer Oberschenkel)
5. Foramen ischiadicum minus: N. pudendus, A. & V. pudenda interna, N. obturatorius int.`},
{t:'isg', q:`Wo gibt es an den Beckendurchtritten typische mechanische Obstruktionen?`, a:`• N. cutaneus femoris lateralis (Lacuna musculorum): Obstruktion z. B. durch Gürtel, Fettschürze → Haut lateraler Oberschenkel
• Foramen obturatorium: mögliche mechanische Obstruktion von N. obturatorius, R. cutaneus, A. & V. obturatoria`},
{t:'isg', q:`Welche Besonderheit hat das Foramen ischiadicum minus?`, a:`N. pudendus, A. & V. pudenda interna und N. obturatorius int. ziehen durch das Foramen ischiadicum majus raus, um die Spina und durch das Foramen ischiadicum minus wieder rein.
Sie sind die einzigen Strukturen, die durch das Foramen ischiadicum minus ziehen: nichts raus, nur rein.`},
);

// ===== Pathologie Knie =====
W.push(
{t:'knie', q:`Genu valgum vs. Genu varum: Was ist das, Ursache, Therapie?`, a:`• Genu valgum: Achsabweichung des Unterschenkels nach lateral; oft durch z. B. Knick-Senk-Fuß, Vitamin-D-Mangel oder genetisch
• Genu varum: Achsabweichung des Unterschenkels nach medial
Beide i. d. R. konservativ durch Einlagen.`},
{t:'knie', q:`Genu recurvatum: Merkmale und Ursachen?`, a:`• Häufig bilateral
• Tibiaplateau nach ventral gekippt → Roll-Gleit-Verhalten ändert sich + dorsale Kapsel
• KG in Hyperext, z. B. durch Spitzfuß, Lähmung Quadrizeps, Verletzung HKB
→ Ursache erkennen & therapieren!`},
{t:'knie', q:`Patella-Dysplasie: Was ist das?`, a:`• Oft in Verbindung mit Fehlbildungssyndromen, z. B. Trisomie 21
• Atypische Ausbildung der Patellarfacetten: Die mediale ist eigentlich leicht konkav und die laterale leicht konvex.`},
{t:'knie', q:`Patellaluxation: Richtung, Ursachen, Risikofaktoren?`, a:`Das Knie ist am häufigsten von Sportverletzungen betroffen.
• I. d. R. nach lateral
• Ursache: Sturz auf flektiertes Knie
• Oft in Verbindung mit kongenitalen Vorerkrankungen: Genu valgum, Patella alta, Patellasehne zu weit lateral, Dysplasie der Trochlea
• Habituell möglich → OP`},
{t:'knie', q:`Patellaluxation: Diagnostik und Therapie?`, a:`• Röntgen, um Begleitverletzungen auszuschließen; Apprehension-Test!
• Therapeutisch: Propriozeption/Stabi, Vastus med. + Patella-Mobi nach medial → eine erneute habituelle Luxation kann man konservativ kaum verhindern
• OP: MPFL-Plastik (Verstärkung der medialen Sicherung = Rekonstruktion des Lig. patellofemorale)`},
{t:'knie', q:`Meniskusläsion: Welche Entstehungsmechanismen gibt es?`, a:`• Trauma isolierte Meniskusverletzung: Hyperext, Hyperflex, Rotation (aber nahezu jede abrupte Bewegung)
• Degenerative Ruptur: z. B. durch kniebelastenden Job/Sport
• Kombinationstrauma: Flexions-Valgus-, Flexions-Varus-Trauma (Ligg. zusätzlich)`},
{t:'knie', q:`Meniskus: Symptome, Kollagen und Regeneration?`, a:`• Symptome: stechender Schmerz; nach längerer Läsion temporär auftretender Schmerz bei Belastung
• Kollagen I: Zug, Kollagen II: Druck
• Lokalisation der Schädigung bestimmt die Regenerationsmöglichkeit: zentral wenig durchblutet, äußerer Rand gut durchblutet (rot-rote, rot-weiße, weiß-weiße Zone)`},
{t:'knie', q:`Warum ist der Innenmeniskus häufiger betroffen?`, a:`Der Innenmeniskus ist oft an Kombinationsverletzungen beteiligt: Er ist verwachsen mit Lig. collaterale med., medialer Kapsel, Semitendinosus und Vastus med. → dadurch auch schlechtere Beweglichkeit.
(Außenmeniskus: Popliteus + Vastus lat.)`},
{t:'knie', q:`Welche Meniskusrisse und welche Meniskustests gibt es?`, a:`Risse: Längsriss, Korbhenkelriss, Vorderhorn-/Hinterhornlappenriss, Querriss, Horizontalriss (aus Längsriss kann ein Korbhenkel entstehen).
Tests: Steinmann I, Steinmann II, Joint Line Tenderness, Payr-Test/-Zeichen, McMurray, Böhler-Krömer, Apley (in RL bzw. BL).`},
{t:'knie', q:`Meniskusläsion: Untersuchung und Behandlung?`, a:`• Untersuchung: Meniskustests (schlechte Sensitivität + Spezifität) + MRT
• Degenerativ → konservativer Therapieansatz
• Traumatisch → Meniskusnaht (es soll möglichst viel Meniskusmaterial erhalten bleiben = Teilresektion); ggf. bei großen Rissen in der weißen Zone, aber: Präarthrose`},
{t:'knie', q:`Hoffaitis/Hoffa-Kastert-Syndrom und Bursitis am Knie: Ursachen?`, a:`• Hoffaitis: Hypertrophie mit ggf. Entzündung des Hoffa'schen Fettkörpers; durch Sturz auf flektiertes Knie oder Überlastung durch lang anhaltende kniende Tätigkeit
• Bursitis: traumatisch oder Überlastung nach kniender Tätigkeit`},
{t:'knie', q:`Loose Body am Knie: Symptome und Vorgehen?`, a:`• Twinges, federndes EG, Giving way, wechselnde Beschwerdelokalisation
• 3 Techniken: Varus Strain, Cyriax in BL, Rocking the Tibia
• Im Röntgen knöchern → Arzt!`},
{t:'knie', q:`Vordere Kreuzbandruptur: Traumamechanismus und Risikogruppe?`, a:`• Trauma isolierte VKB-Ruptur: Ext, IRot
• Trauma anteromediale KG-Instabilität: Flex + Valgus (IM, VKB, LCM)
• Frauen > Männer (zyklusbedingt: Östrogen ↑ + größerer Valguswinkel)
• Anteromediales Bündel (AM) fast immer betroffen, posterolaterales Bündel (PL) seltener`},
{t:'knie', q:`Vordere Kreuzbandruptur: Untersuchung und Therapie?`, a:`Untersuchung: vordere Schublade (schlecht), Lachmann, Pivot-Shift, MRT, Arthroskopie.
Kann konservativ & operativ versorgt werden → je jünger & sportlicher, desto eher operativ (i. d. R. Semitendinosusplastik).`},
{t:'knie', q:`Wie heilen Kreuzbänder?`, a:`• Blutversorgungsdichte nimmt zur Mitte der Kreuzbänder ab → heilt schlecht
• Totalruptur in der Mitte: heilt gar nicht
• Proximal: bessere Durchblutung, bessere Heilungschance
• HKB besser durchblutet als VKB`},
{t:'knie', q:`Wann sind Kollateralbänder, VKB und HKB gespannt bzw. entspannt?`, a:`• Kollateralbänder: in Ext/ARo gespannt, in IRot/Flex entspannt
• VKB: ARo entspannt, Ext gespannt
• HKB: ARo entspannt, Flex auf Zug`},
{t:'knie', q:`Hintere Kreuzbandruptur: Mechanismus, Untersuchung, Prognose?`, a:`• Trauma: Flex, Add, IRot; in Flex explosive Translation der Tibia nach dorsal
• Posterolaterale KG-Instabilität: Flex-Varus
• Wesentlich seltener als VKB
• Untersuchung: Gravity-Sign, hintere Schublade, MRT, Arthroskopie
• Operativ oder konservativ → höhere Erfolgschancen als beim VKB (bessere Durchblutung)`},
{t:'knie', q:`Lig. collaterale mediale vs. laterale: Mechanismus, Untersuchung, Prognose?`, a:`• Mediale: Flex-Valgus-Trauma (Krafteinwirkung mit Valgusstress auf leicht flektiertes Knie); Untersuchung: med. Aufklappbarkeit in 5–10° Flex, MRT; gutes adaptives Vermögen → selten OP
• Laterale: Flex-Varus-Trauma (Varusstress auf leicht flektiertes Knie); Untersuchung: lat. Aufklappbarkeit in 5–10° Flex, MRT; isoliert sehr selten; gutes adaptives Vermögen → selten OP`},
{t:'knie', q:`Zusammenfassung Bandverletzungen am Knie?`, a:`• Traumatisch oft VKB & Innenband
• HKB & Außenband selten
• VKB oft OP, die anderen Bänder oft konservativ
• Anteromediale Instabilität: IM + LCM + VKB`},
{t:'knie', q:`Kapselläsion am Knie: Mechanismus, Befund, Therapie?`, a:`• Explosive Traumamechanismen, insb. in Rot oder Hyperext
• Oft zusammen mit dem Innenband verletzt
• I. d. R. mit Erguss = tanzende Patella + Baker-Zyste
• I. d. R. konservativ mit kurzer Ruhigstellung, sonst Kontraktur der hinteren Kapsel → Ext-Einschränkung!`},
{t:'knie', q:`Frakturen am Knie: Welche gibt es und wodurch?`, a:`Red Flag!
• Distale Femurfraktur: osteoporotisch oder Polytraumen; selten konservativ
• Tibiakopffraktur: Sturz auf das Knie, Anpralltrauma, Autounfall, Impressionsfrakturen …
• Fibulakopffraktur: isoliert sehr selten, oft mit Tibiakopf; Kombi mit Ausriss LCL
• Patellafraktur: Sturz auf flektiertes Knie, Anpralltrauma, Autounfall
• Bone Bruise
• Traumatische KG-Luxation: massives Trauma`},
{t:'knie', q:`Gonarthrose: Ursachen, Symptome, radiologische Einteilung?`, a:`• Primär: idiopathisch; sekundär: kongenital (z. B. Genu valgum), Trauma, Tumore …
• Symptome: morgendlicher Anlaufschmerz, Morgensteifigkeit, Kapselmuster Flex > Ext
• Radiologisch: 1 = Auffaserung Knorpeloberfläche, 2 = größere Auffaserung + Einrisse, 3 = Knorpeldefekte bis zum Knochen, 4 = freier Knochen`},
{t:'knie', q:`Gonarthrose: konservative und operative Therapie?`, a:`Konservativ: Roll-Gleit-Mobi in Flex & Ext + Traktion/Kompression, Patella-Mobi, aktives Bewegen & Trainieren (Ergometer, Spazieren …), NSAR, Punktion, Einlagen …
Operativ: Arthroskopie, Schlittenprothese, Endoprothese …`},
{t:'knie', q:`Retropatellararthrose und Arthrose des proximalen Tibiofibulargelenks?`, a:`• Retropatellararthrose: primär & sekundär wie Gonarthrose; Symptome: Schmerzen unterhalb der Patella, Schmerzen Sitz → Stand, Treppe runter; Gradeinteilung wie Gonarthrose
• Arthrose prox. Tibiofibulargelenk: selten isoliert, oft posttraumatisch, Kombi mit Gonarthrose`},
{t:'knie', q:`Plica-Syndrom: Symptome und Therapie?`, a:`• Schmerz bei Belastung
• Blockierungsgefühl bei Ext
• Reibendes Geräusch
• Plica kann anschwellen
• Nicht behandelt kann sie zu Knorpelschäden führen
• Konservativ oder operativ`},
{t:'knie', q:`Baker-Zyste: Symptome und Ursache?`, a:`• Spannung Kniekehle, Druckdolenzen
• Zystische Aussackung an der dorsalen Kapsel aufgrund von Arthrosen, Entzündungen …
• Die zugrunde liegende Erkrankung sollte therapiert werden`},
{t:'knie', q:`Neoplastische Prozesse und Funktionsstörungen am Knie?`, a:`• Primärtumor: Ewing-Sarkom, Osteosarkom …
• Funktionsstörungen: Restriktion, Blockierung, Instabilität, Spastik, Lähmung`},
{t:'knie', q:`Runner's Knee: Ursache, Symptome, Therapie?`, a:`• Kontrakter Tractus bzw. Tensor
• Schmerz am Kniegelenk außen
• Druckdolenz Bursa iliotibialis
• Therapie: Entlastung`},
{t:'knie', q:`Wachstumsschmerzen: Merkmale und was du ausschließen musst?`, a:`• Unklare Schmerzen, die am nächsten Morgen weg sind
• Bis 10 LJ
• Treten in unregelmäßigen Abständen auf
• Keine Ursache
• Ernsthafte Erkrankung ausschließen!`},
{t:'knie', q:`M. Sinding-Larsen-Johansson, M. Osgood-Schlatter und Chondromalacia patellae?`, a:`• M. Sinding-Larsen-Johansson (Patellaspitzensyndrom): Überlastung durch RSI; Schmerzen distal der Patella
• M. Osgood-Schlatter: aseptische Knochennekrose an der Tuberositas tibiae durch RS; Jungs zw. 15–25 J. (laut Skript)
• Chondromalacia patellae: präpubertär! Schmerz unter der Kniescheibe durch Schädigung des retropatellaren Knorpels
➕ Ergänzung: In Lehrbüchern wird für Osgood-Schlatter meist das Alter ca. 10–15 J. (Wachstumsphase) angegeben. Bitte mit dem Skript/der Dozentin abgleichen.`},
);

const F = [
// ================= LUMBALE RADIKULOPATHIE =================
{t:'lumbrad', q:`Eine 29-jährige Bürokauffrau beschreibt seit Wochen Rückenschmerzen nach ca. 30 Minuten Sitzen. Sie wacht nachts mit Schmerzen auf. Seit einigen Tagen strahlt der Schmerz über den Trochanter bis zum lateralen Oberschenkel aus. Parästhesien oder einschießende Schmerzen verneint sie.`, a:`Konklusion: Große Protrusion L4/L5 mit Druck im lateralen Rezessus auf den Duralärmel L5 (Referred Pain, große Area). Alternativ kann der Druck im Foramen L5/S1 liegen; dann würde die Radikulopathie mit Parästhesien am großen Zeh beginnen, was nicht der Fall ist.
Im Rezessus reagieren zuerst die Ia/Ib-Fasern, was die Patientin nicht merkt.

Neurologische Untersuchung: Reflexe L5 (Fußrückenreflex, Tibialis-posterior-Reflex) mit dem Reflexhammer, Vibrationsempfinden am medialen Kalkaneus (Rydel-Seiffer), jeweils im Seitenvergleich.
Nicht nötig: Sensibilität (II-Fasern beginnen mit spürbaren Parästhesien), SLR (kein neuropathischer Schmerz), Kennmuskeltests (Efferenzen erst nach neuropathischem Schmerz).`},
{t:'lumbrad', q:`Ein 34-jähriger Student mit bekannten „Bandscheibenproblemen“ hat seit 2 Wochen 24-Stunden-Rückenschmerzen, kann kaum sitzen und steht mit heterolateralem Shift. Er beschreibt Schmerzen am lateralen Oberschenkel und ein Kribbeln am ventromedialen Unterschenkel.`, a:`Konklusion: Prolaps L4/L5 mit Druck im lateralen Rezessus auf L5. Duralärmel (Referred Pain lat. Oberschenkel) und II-Fasern sind betroffen (Parästhesien im Bereich der höchsten sensorischen Dichte, ventromedialer Unterschenkel). Die Ia/Ib-Fasern sind sicher schon betroffen, ggf. bereits Konduktionsblock.

Neurologische Untersuchung: Oberflächen- (Wattestäbchen) und Tiefensensibilität (Holzspatel) am ventromedialen Unterschenkel, Reflexe L5 (Fußrücken, Tibialis post.), Vibration medialer Kalkaneus, jeweils Seitenvergleich.
Nicht nötig: SLR und Kennmuskeltests, da (noch) kein neuropathischer Schmerz.
Regionale/segmentale Untersuchung ist beim Prolaps nicht möglich.`},
{t:'lumbrad', q:`Ein Patient mit Prolaps-Klinik beschreibt Schmerzen am lateralen Oberschenkel, eine taube Stelle am ventromedialen Unterschenkel und seit einigen Tagen immer häufiger massiv einschießende Schmerzen im gesamten lateralen Bein bis zum Fuß.`, a:`Konklusion: Prolaps L4/L5 mit Druck im lateralen Rezessus auf L5. Ia/Ib im Konduktionsblock (zu erwarten: Areflexie, Vibrationsverlust), II-Fasern im Konduktionsblock (Taubheit), jetzt Alarmzustand der IIIb-Fasern (neuropathischer Schmerz L5).

Neurologische Untersuchung: Sensibilität ventromedialer Unterschenkel, Reflexe L5, Vibration med. Kalkaneus, SLR (Gradzahl, ab der neuropathischer Schmerz auftritt), Kennmuskeltest L5 (Extensor hallucis longus), da als Nächstes die Efferenzen betroffen wären und der Patient beginnende Schwäche ggf. nicht bemerkt.
Kein Slump (bei neuropathischem Schmerz zu hohe Belastung).`},
{t:'lumbrad', q:`Eine 41-jährige Patientin beschreibt Merkmale eines Prolapses und Schmerzen am Tuber ischiadicum. Weitere Ausstrahlung, Kribbeln oder Taubheit verneint sie.`, a:`Konklusion: Prolaps L5/S1 mit Druck im lateralen Rezessus auf den Duralärmel S1 (kleine Referred Area). Im Rezessus reagieren die Ia/Ib-Fasern zuerst, was die Patientin nicht merkt.
(Druck im Foramen S1/S2 ist ohne Lumbalisation nicht möglich.)

Neurologische Untersuchung: Achillessehnenreflex, Vibration am Malleolus lateralis, Seitenvergleich.
Nicht nötig: Sensibilität (keine Parästhesien), SLR (kein neuropathischer Schmerz), Kennmuskeltests.`},
{t:'lumbrad', q:`Ein 30-jähriger Lagerarbeiter hat seit 10 Tagen durchgehende Rückenschmerzen und Schmerzen im gesamten dorsalen Oberschenkel. Seit drei Tagen ist die dorsolaterale Wade taub. Einschießende Schmerzen hat er nicht.`, a:`Konklusion: Prolaps L5/S1 mit Druck im lateralen Rezessus auf S1. Duralärmel S1 (große Referred Area), Ia/Ib-Fasern im Konduktionsblock zu erwarten, II-Fasern im Konduktionsblock (Taubheit dorsolaterale Wade).

Neurologische Untersuchung: Oberflächen- und Tiefensensibilität dorsolaterale Wade, Achillessehnenreflex (Areflexie erwartet), Vibration Malleolus lateralis, Seitenvergleich.
Nicht nötig: SLR und Kennmuskeltests, da kein neuropathischer Schmerz. Wird der neuropathische Schmerz auftreten, kommen SLR und Gastrocnemius-Test dazu.`},
{t:'lumbrad', q:`Ein Patient beschreibt Merkmale einer großen Protrusion mit Schmerzen über dem Trochanter. Außerdem kribbelt seit einigen Tagen sein großer Zeh.`, a:`Konklusion: Große Protrusion L5/S1 mit Druck im Foramen intervertebrale auf L5. Duralärmel L5 (kleine Area: Trochanter). Im Foramen reagieren die Zellkörper der II-Fasern zuerst (längste Fasern, größtes Gesamtlumen) → spontane Entladung = Parästhesien am großen Zeh. Ia/Ib können bereits betroffen sein, was der Patient nicht merkt.

Neurologische Untersuchung: Oberflächen- und Tiefensensibilität am großen Zeh und medialen Fußrand, Reflexe L5 (Fußrücken, Tibialis post.), Vibration am Großzehengrundgelenk, Seitenvergleich.
Nicht nötig: SLR und Kennmuskeltests (kein neuropathischer Schmerz).`},
{t:'lumbrad', q:`Eine Patientin mit Prolaps-Klinik hat Schmerzen am lateralen Oberschenkel bis zum Knie. Der große Zeh ist taub, am medialen Fußrand kribbelt es. Seit gestern hat sie zusätzlich einschießende Schmerzen im ganzen lateralen Bein.`, a:`Konklusion: Prolaps L5/S1 mit Druck im Foramen intervertebrale auf L5. Dying-back-Phänomen der II-Fasern (Taubheit Großzehe, Parästhesien medialer Fußrand), Ia/Ib vermutlich schon im Konduktionsblock, jetzt IIIb-Fasern im Alarmzustand (neuropathischer Schmerz L5).

Neurologische Untersuchung: Sensibilität Großzehe + medialer Fußrand, Reflexe L5, Vibration Großzehengrundgelenk, SLR, Kennmuskeltest Extensor hallucis longus (Efferenzen als Nächstes).
Kein Slump (neuropathischer Schmerz).`},
{t:'lumbrad', q:`Ein 62-jähriger Patient beschreibt seit drei Wochen ein Kribbeln im kleinen Zeh und dumpfe Schmerzen am Tuber, die er nicht genau zuordnen kann. Rückenschmerzen nach Sitzen, Morgenschmerz oder Bewegungseinschränkungen hat er nicht.`, a:`Konklusion: Die Klinik ist unklar. Das Muster entspräche Druck im Foramen S1/S2. Dort gibt es ohne vollständige Lumbalisation von S1 keine Bandscheibe, physiologisch ist kein Druck möglich. Außerdem fehlt jede BS-Klinik.
→ Red Flag: Überweisung zum Arzt mit Verdacht auf Beckentumor.

Anmerkung: Parästhesien im kleinen Zeh können auch harmlose Ursachen haben (z. B. pAVK, Diabetes, Polyneuropathie). Ein Arzt muss trotzdem hinzugezogen werden, solange die Ursache nicht geklärt ist.`},
{t:'lumbrad', q:`Eine 45-jährige Patientin klagt über Parästhesien am ventromedialen Unterschenkel und Schmerzen am lateralen Oberschenkel. Auf Nachfrage hat sie keine Rückenschmerzen, sitzt problemlos stundenlang, ist sportlich und hat keine Bewegungseinschränkungen.`, a:`Konklusion: Das Bild entspricht einer Radikulopathie L5 (lateraler Rezessus), aber ohne Symptomatik einer Protrusion oder eines Prolapses.
→ Red Flag: Radikulopathie ohne BS-Klinik. Andere Auslöser im Rezessus (Neoplasie, intradurales Hämatom, Verklebung, Narbengewebe, degenerative Retrolisthese) müssen ärztlich abgeklärt werden → Überweisung zum Arzt.`},
{t:'lumbrad', q:`Ein Patient mit bekanntem Prolaps L4/L5 berichtet, dass er beim Gehen mit dem Fuß „hängen bleibt“. In der Untersuchung kann er auf der betroffenen Seite nicht auf der Ferse gehen. Vorher hatte er über Wochen massive einschießende Schmerzen ins laterale Bein.`, a:`Konklusion: Prolaps L4/L5 mit Druck im lateralen Rezessus auf L5. Nach IIIb ist jetzt die A. radicularis ant. in Versorgungsnot → Efferenzen im Konduktionsblock = Lähmung der Kennmuskulatur L5.
→ EILE: Fersengang nicht möglich → sofort zum Arzt, OP-Indikation (Radikulopathie mit Lähmung).

Kennmuskeltest Extensor hallucis longus im Seitenvergleich zur Dokumentation.`},
{t:'lumbrad', q:`Ein Patient mit Prolaps-Klinik berichtet, dass er seit gestern seinen Stuhlgang und das Wasserlassen schlecht kontrollieren kann. Er hat Schmerzen in beiden Beinen.`, a:`Konklusion: Verdacht auf Kauda-Syndrom (z. B. durch einen nach kranial gewanderten Sequester mit multisegmentaler Radikulopathie). Störung der Blasen-/Mastdarmfunktion ist eine absolute OP-Indikation.
→ Sofortige Überweisung zum Arzt, keine weitere physiotherapeutische Untersuchung.`},
{t:'lumbrad', q:`Ein 27-jähriger Umzugshelfer hat seit Monaten Rückenschmerzen nach 1 h Sitzen. Beim Heben einer Waschmaschine mit gebeugtem Rücken spürte er plötzlich einen massiv einschießenden Schmerz bis in den großen Zeh.`, a:`Konklusion: Vorbestehende große Protrusion (Sitzzeit 20 min – 1 h). Durch Heben schwerer Gegenstände in Flexion kann es durch schnellen Druckaufbau im Foramen intervertebrale (hier L5/S1) direkt zu neuropathischen Schmerzen kommen. Möglich ist auch, dass sich die Protrusion zum Prolaps verschlimmert hat.

Neurologische Untersuchung: Sensibilität Großzehe/medialer Fußrand, Reflexe L5, Vibration Großzehengrundgelenk, SLR, Kennmuskeltest Extensor hallucis longus.`},
{t:'lumbrad', q:`Ein Patient beschreibt Merkmale eines Prolapses und Schmerzen im gesamten dorsalen Oberschenkel. Bei der Untersuchung ist der Achillessehnenreflex links nicht auslösbar, das Vibrationsempfinden am Malleolus lateralis fehlt. Der Patient selbst bemerkt nur den Schmerz.`, a:`Konklusion: Prolaps L5/S1 mit Druck im lateralen Rezessus auf S1. Duralärmel S1 (große Referred Area). Die Ia/Ib-Fasern sind bereits im Konduktionsblock (Areflexie, Vibrationsverlust), was der Patient nicht spürt. Als Nächstes sind die II-Fasern zu erwarten (Parästhesien dorsolaterale Wade).

Weiteres Vorgehen: Sensibilität dorsolaterale Wade im Verlauf kontrollieren. SLR und Kennmuskeltest Gastrocnemius sind noch nicht nötig (kein neuropathischer Schmerz).`},

// ================= STADIEN =================
{t:'stadien', q:`Ein 23-jähriger Informatikstudent sitzt den ganzen Tag am Schreibtisch und macht keinen Sport mehr. Nach etwa 7 Stunden Sitzen bekommt er Rückenschmerzen, die nach einem kurzen Spaziergang verschwinden. Im Flexionstest im Stand fällt eine beschleunigte Flexion und eine verzögerte Deflexion auf.`, a:`Konklusion: Bulging Disc (Sitzzeit 6–8 h, beschleunigte Flexion durch Verlust der Formstabilität, verzögerte Deflexion durch ventrale Translation). Keine Duralärmel-Klinik, keine Radikulopathie, alle Bewegungen endgradig möglich, sportfähig.
Heilung: physiologisch, Regeneration (6 Wo – 3 Mo).

Therapie: Haltungs- und Bewegungsverhalten ändern: Sport, weniger Sitzen, Spazieren, Automobilisation.
Keine neurologische Untersuchung nötig.`},
{t:'stadien', q:`Eine 26-jährige Masterstudentin hat seit Monaten Rückenschmerzen nach 2–3 Stunden Sitzen in der Bibliothek, die nach kurzem Gehen verschwinden. Auffällig sind Schmerzen direkt nach dem Aufstehen am Morgen. Beim Aufrichten aus der Flexion stützt sie sich am Oberschenkel ab, die Extension ist eingeschränkt.`, a:`Konklusion: Kleine Protrusion (Sitzzeit 2–4 h, Morgenschmerz durch nächtliche ungebremste Hydration, steife Deflexion, eingeschränkte Extension). DD Morgenschmerz: M. Bechterew bedenken.
Kein Referred Pain, keine Radikulopathie, sportfähig.

Therapie:
• Entzündung: Sitzzeit reduzieren, aktives Bewegen, Beckenkippen in SL, Spazieren
• Proliferation: segmentale Mobi + Automobi im schmerzfreien Bereich, Stabilizer, Haltungs-/Bewegungsverhalten ändern
• Konsolidierung: endgradige segmentale Mobi, Extension erarbeiten`},
{t:'stadien', q:`Ein 31-jähriger Pendler hat Rückenschmerzen schon nach 30 Minuten Autofahrt. Er wacht nachts mit Schmerzen auf, die erst nach längerem Bewegen besser werden. Beim Flexionstest weicht er zur Gegenseite aus, die Extension ist stark eingeschränkt. Sport macht er seit Wochen nicht mehr.`, a:`Konklusion: Große Protrusion (Sitzzeit 20 min – 1 h, nächtliches Aufwachen, heterolaterale Deviation, stark eingeschränkte Extension, nicht sportfähig).

Untersuchung: Extension nicht in BL testen; homonyme Flexion in SL möglich; Stabilizer möglich. Bei Ausstrahlung (Verdacht Referred Pain) Slump in SL, bei Verdacht auf Radikulopathie neurologische Untersuchung.

Therapie: Entzündung: Belastung/Bewegung reduzieren, Beckenkippen in SL; Proliferation: segmentale Mobi/Automobi im schmerzfreien Bereich, Stabilizer; Konsolidierung: endgradige Mobi, Bewegung in Arbeitspausen, Gehstrecke steigern, Rückentraining, nach 6–8 Wo sportfähig.`},
{t:'stadien', q:`Ein 38-jähriger Patient hat seit 5 Tagen durchgehende Rückenschmerzen, auch nachts. Sitzen ist kaum möglich, er steht mit deutlichem Shift zur Gegenseite. Schmerzen strahlen in den dorsalen Oberschenkel aus. Den Flexionstest möchte er nicht ausführen. Vorher hatte er über ein Jahr zunehmende Rückenschmerzen nach dem Sitzen.`, a:`Konklusion: Prolaps (24-h-Schmerz, Sitzen kaum möglich, heterolateraler Shift, keine Bereitschaft zum Flexionstest) mit Referred Pain aus dem Duralärmel S1 (dorsaler Oberschenkel → lateraler Rezessus L5/S1). Vorangegangene BS-Klinik vorhanden → keine Red Flag.

Untersuchung: regionale und segmentale Untersuchung nicht möglich, Stabilizer oft nicht möglich. Slump in SL bei Referred Pain, neurologische Untersuchung (Achillessehnenreflex, Vibration Malleolus lat.). SLR nur bei neuropathischem Schmerz.

Therapie Entzündungsphase: Bettruhe + Stufenlage, kein Sitzen, kleine Gänge im Haus, Beckenkippen in SL.`},
{t:'stadien', q:`Eine 52-jährige Patientin hat seit einer Woche Tag und Nacht starke Rückenschmerzen. Sie hatte nie zuvor Rückenprobleme, keinen Unfall und keine Schmerzen beim Sitzen.`, a:`Konklusion: 24-Stunden-Schmerzen ohne vorangegangene Klinik einer BS-Pathomorphologie und ohne Trauma → Red Flag.
→ Überweisung zum Arzt zur Abklärung (z. B. Tumor, Entzündung, Fraktur).`},
{t:'stadien', q:`Ein Patient mit seit Wochen bestehendem Prolaps L5/S1 bückt sich tief nach vorn. Danach hat er plötzlich Schmerzen und Kribbeln in mehreren Segmenten beider Beine sowie Taubheit im Gesäßbereich.`, a:`Konklusion: Verdacht auf Sequester, der bei Flexion nach kranial gewandert ist → multisegmentale Radikulopathien und ggf. Kauda-Syndrom (Reithosenanästhesie).
→ Sofort zum Arzt. Beim Sequester ist der Schmerz meist so stark, dass ohnehin direkt überwiesen wird.`},
{t:'stadien', q:`Eine 24-jährige Handballerin knickt beim Sprungwurf mit überstreckter LWS ab. Seitdem hat sie 24-Stunden-Rückenschmerzen und Schmerzen am lateralen Oberschenkel. Vorher hatte sie nie Rückenschmerzen.`, a:`Konklusion: Traumatische BS-Läsion. Durch Trauma und abrupte Extension können größere Schäden entstehen und Stadien übersprungen werden → wahrscheinlich Prolaps mit Referred Pain aus dem Duralärmel L5 (L4/5 Rezessus oder Foramen L5/S1).
Die fehlende Vorgeschichte ist durch das Trauma erklärt; die 24-h-Schmerzen sind hier keine „unklare“ Red Flag. Ärztliche Abklärung (MRT) ist trotzdem sinnvoll.

Untersuchung wie beim Prolaps: keine regionale/segmentale Untersuchung, Slump in SL, neurologische Untersuchung.`},
{t:'stadien', q:`Ein Patient mit Prolaps ist nach 4 Monaten konservativer Therapie schmerzfrei. Er fragt, ob er wieder Fußball spielen kann und ob er sich „einrenken“ lassen darf. Er hatte früher immer wieder Rückenschmerzen.`, a:`Konklusion: Umbauphase nach Prolaps. Manipulation ist erst nach 3 Monaten erlaubt, also jetzt möglich. Sportfähigkeit wird in der Umbauphase wieder erarbeitet.
Strategie der Heilung ist Reparation; Patienten haben i. d. R. rezidivierende Rückenschmerzen → andauerndes Stabi-Training und Mobi sind nötig (lokales System wegen klinisch lumbaler Instabilität).`},
{t:'stadien', q:`Eine Patientin mit Prolaps L4/L5 und Lähmung des Extensor hallucis longus wurde nach 6 Wochen erfolgloser Physiotherapie mit einer Cortisoninjektion behandelt. Sie fragt, warum die Heilung jetzt langsamer gehen könnte.`, a:`Konklusion: Cortison hemmt die Synthese der Fibroblasten → die Heilung (Reparation) wird erschwert. Die Injektion wird nur gemacht, wenn die konservative Behandlung erfolglos war.
Bei Lähmung: prüfen, ob Zehenspitzen-/Fersengang noch möglich ist. Wenn nicht: EILE → OP-Indikation.`},

// ================= INSTABILITÄT =================
{t:'instab', q:`Eine 28-jährige Bürokauffrau mit bekannter kleiner Protrusion hat unspezifische Rückenschmerzen. Beim Flexionstest im Stand fällt ein ruckartiger, diskontinuierlicher Bewegungsverlauf in der Deflexion auf. Die ROM ist nicht vergrößert.`, a:`Konklusion: Klinisch lumbale Instabilität mit instabilem Bewegungsweg (aktive Instabilität). Vergrößerte neutrale Zone durch Verlust der Formstabilität (passives Subsystem) und Fehlfunktion des lokalen Systems (fehlender propriosensorischer Input durch Sitzen, Hemmung durch Nozisensorik).

Untersuchung lokales System: Anamnese, Flexionstest, Stabilizer.
Therapie: Wo 1–3 Stabilizer, ab Wo 4 Mattenprogramm, Training, sportspezifisch.`},
{t:'instab', q:`Ein 45-jähriger Patient hatte vor 2 Jahren einen Prolaps L5/S1. Jetzt hat er unspezifische Rückenschmerzen. In der segmentalen Untersuchung ist die ROM in L5/S1 deutlich vergrößert, ein festes Bewegungsende fehlt.`, a:`Konklusion: Klinisch lumbale Instabilität mit instabilem Bewegungsende (passive Instabilität). Ursache ist strukturell: Nach dem Prolaps limitieren die Strukturen des passiven Systems (BS, Kapsel-Band-Apparat) nicht mehr → vergrößerte ROM.

Therapie: Trainingstherapie (globales System unterstützt das passive Subsystem bei der Limitierung endgradiger Bewegungen; lokales System für die neutrale Zone).`},
{t:'instab', q:`Eine 50-jährige Patientin kommt mit Rückenschmerzen und berichtet nebenbei, dass ihr in letzter Zeit öfter Dinge aus der Hand fallen und sie beim Gehen unsicher ist. Sie hat keine typische BS-Klinik.`, a:`Konklusion: Verdacht auf Störung des kontrollierenden Subsystems durch eine neurologische Erkrankung. Bei Ausfall geht die aktive Stabilität unmittelbar und die passive Stabilität perspektivisch verloren.

Untersuchung: Anamnese, neurologische Untersuchung.
→ Bei Verdacht auf neurologische Störung: Arzt.`},
{t:'instab', q:`Ein 33-jähriger Patient mit Bulging Disc zeigt im Flexionstest, dass die Bewegung vor allem über eine starke Anspannung des Erector spinae geführt wird. Im Stabilizer-Test kann er den Druck kaum halten.`, a:`Konklusion: Instabiler Bewegungsweg (aktive Instabilität): Die Flexion wird vom globalen System ausgeführt, das lokale System funktioniert nicht (Atrophie/Fehlfunktion durch fehlenden propriosensorischen Input, Hemmung durch Nozisensorik). Das globale System puffert nur größere Kräfte und kann die neutrale Zone nicht kontrollieren.

Therapie: Wo 1–3 Stabilizer (lokales System), ab Wo 4 Mattenprogramm, Training, sportspezifisch. Dazu Haltungs-/Bewegungsverhalten ändern (Bulging Disc).`},

// ================= ZERVIKAL BS / INSTABILITÄT =================
{t:'zervbs', q:`Eine 26-jährige Grafikdesignerin sitzt mit vorgeschobenem Kopf und überstreckter HWS am Bildschirm. Sie hat immer wieder Nackenschmerzen. Beim Aufrichten aus der Flexion ist der Bewegungsablauf diskontinuierlich, mit Fixation von HWK 5 auf 6 läuft die Deflexion physiologisch. Im Röntgen steht „ausgeprägte Lordose“.`, a:`Konklusion: Zervikale Instabilität durch Insuffizienz des M. longus colli. Ohne Longus colli gleitet die HWS in die Lordose (multisegmentale Muskeln verändern ihre Funktion) → facettäre Extension → Retrolisthese → funktionelle Verengung der Foramina. Typisch: Frauen 20–30. Röntgen: ausgeprägte Lordose ist pathologisch (normal: „Steilstellung“).

Therapie: Stabilizer, aufrichtende Muskeln trainieren, CTÜ in Extension/Rotation mobilisieren, Mobi mittlere HWS.`},
{t:'zervbs', q:`Ein 35-jähriger Patient hatte vor einer Woche einen Auffahrunfall. Seitdem hat er starke Nackenschmerzen und Schmerzen an der ventralen Schulter rechts. Welches Segment ist wahrscheinlich betroffen und warum passt der Unfall?`, a:`Konklusion: Zervikale BS prolabieren traumatisch, degenerativ oder bei Instabilität, meist in C5/6 (auch C4/5, C6/7), da dort die Ext-/Rot-Fähigkeit am größten ist. Ventrale Schulter = kleine Referred Area des Duralärmels C6 → Segment C5/C6.
Da zervikal keine progrediente BS-Patho abläuft, ist das Trauma die plausible Ursache.

Untersuchung: neurologische Untersuchung C6 (Bizeps-, Brachioradialis-, Radiusperiostreflex, Vibration Daumengrundgelenk, Sensibilität Daumen/Zeigefinger). Nach Trauma ärztliche Abklärung.`},

// ================= ZERVIKALE RADIKULOPATHIE =================
{t:'zervrad', q:`Eine 29-jährige Patientin mit Longus-colli-Insuffizienz beschreibt rezidivierende Nackenschmerzen, Schmerzen an der ventralen Schulter und am ventralen Oberarm bis zur Ellenbeuge. Seit einer Woche kribbeln die Spitzen von Daumen und Zeigefinger.`, a:`Konklusion: Retrolisthese C5/C6 durch Instabilität → Druck von dorsal (Proc. articularis sup. C6) auf das Foramen mit Duralärmel und Spinalnerv C6. Referred Pain C6 (große Area), II-Fasern reagieren zuerst (Zellkörper mit größtem Gesamtlumen im Spinalganglion) → Parästhesien in der Spitze von Daumen/Zeigefinger. Ia/Ib können schon betroffen sein.

Neurologische Untersuchung: Sensibilität Daumen/Zeigefinger, Reflexe C6 (Bizeps, Brachioradialis, Radiusperiost), Vibration Daumengrundgelenk, Seitenvergleich.
Nicht nötig: ULTT (kein neuropathischer Schmerz), Kennmuskeltests.`},
{t:'zervrad', q:`Ein 58-jähriger Patient mit bekannter Osteochondrose der HWS beschreibt Schmerzen am ventralen Oberarm, eine taube Daumenspitze und Kribbeln weiter proximal am Daumen. Seit einigen Tagen hat er immer wieder massive einschießende Schmerzen bis in die Hand.`, a:`Konklusion: Degenerative Retrolisthese C5/C6 (Höhenabnahme der BS + Osteochondrosis intervertebralis) mit Druck von dorsal auf den Spinalnerv C6. Dying back der II-Fasern (Taubheit Spitze, Parästhesien proximal), Ia/Ib vermutlich im Konduktionsblock, jetzt Alarmzustand der IIIb-Fasern (neuropathischer Schmerz C6).

Neurologische Untersuchung: Sensibilität Daumen/Zeigefinger, Reflexe C6, Vibration Daumengrundgelenk, Upper Limb Tension Test, Kennmuskeltest C6: Bizeps (Efferenzen als Nächstes).`},
{t:'zervrad', q:`Ein 67-jähriger Patient mit Uncovertebralarthrose hat rezidivierende Nackenschmerzen und Schmerzen an der ventralen Schulter. Ihm fällt auf, dass er Einkaufstaschen mit dem Arm schlechter anheben kann. Kribbeln oder Taubheit hat er nicht.`, a:`Konklusion: Druck von ventral auf Duralärmel und Spinalnerv C6 (Segment C5/C6) durch uncovertebrale Osteophyten. Bei Druck von ventral gerät zuerst die A. radicularis ant. in Versorgungsnot (erst spät, großes Lumen) → Schwäche der Kennmuskulatur C6. Motorische Störungen ohne Sensibilitätsstörung weisen auf Druck von ventral.
Sehr seltene Konstellation.

Untersuchung: Kennmuskeltest C6: Bizeps, Reflexe und Sensibilität zum Vergleich. Afferenzen sind in der Praxis fast nie zusätzlich betroffen.`},
{t:'zervrad', q:`Eine Patientin beschreibt rezidivierende Nackenschmerzen und Schmerzen an der dorsalen Schulter, die in den gesamten dorsalen Oberarm ziehen. Kribbeln, Taubheit oder Schwäche verneint sie.`, a:`Konklusion: Referred Pain aus dem Duralärmel C7 (kleine Area: dorsale Schulter, große Area: gesamter dorsaler Oberarm) → Segment C6/C7 (C7 tritt oberhalb von HWK 7 aus). Wahrscheinlich Druck von dorsal durch Retrolisthese; noch keine Faserbeteiligung, die die Patientin spürt.

Neurologische Untersuchung: Reflexe und Vibration C7 im Seitenvergleich (Trizepssehnenreflex), da Ia/Ib unbemerkt betroffen sein können; Sensibilität nicht nötig (keine Parästhesien), ULTT nicht nötig (kein neuropathischer Schmerz).`},
{t:'zervrad', q:`Ein Patient beschreibt Nackenschmerzen und Schmerzen an der lateralen Schulter und am lateralen Oberarm. Welcher Duralärmel und welches Segment sind betroffen?`, a:`Konklusion: Duralärmel C5 (kleine Area: laterale Schulter, große Area: gesamter lateraler Oberarm) → Segment C4/C5 (C5 tritt oberhalb von HWK 5 aus).
Neurologische Untersuchung je nach Klinik; ohne Parästhesien und neuropathischen Schmerz: Reflexe/Vibration C5 im Seitenvergleich (Bizepssehnenreflex; Kennmuskel M. deltoideus & Supraspinatus).`},

// ================= MYELOPATHIE =================
{t:'myelo', q:`Ein 55-jähriger Patient hat seit Wochen Nackenschmerzen. Seit einiger Zeit strahlen sie beidseits in Hinterkopf, Schultern, Arme und bis zwischen die Schulterblätter aus. Neu ist ein beidseitiges Kribbeln am Gesäß, an der Rückseite der Oberschenkel und an den Waden.`, a:`Konklusion: Druck von außen gegen das Myelon, z. B. durch einen dorsalen Prolaps C5/C6. Referred Pain aus der Dura mater (bilateral, multisegmental, C2–Th1), bei längerem Druck bilaterale Parästhesien im sakralen Innervationsgebiet, da die sakralen Fasern außen liegen und den Druck zuerst bekommen.

Vorgehen: Zervikale Myelopathie → Überweisung zum Arzt (MRT). Falls der Referred Pain anamnestisch nicht klar ist, kann er mit Slump (+ Neri) provoziert werden.`},
{t:'myelo', q:`Eine 48-jährige Patientin hat seit einigen Wochen ein beidseitiges Kribbeln am Gesäß, dorsalen Oberschenkel und an den Zehen 2–4. Nacken- oder Rückenschmerzen hat sie nicht, auch im Slump entsteht kein Referred Pain.`, a:`Konklusion: Bilaterale sakrale Parästhesien ohne Referred Pain aus der Dura (anamnestisch und im Slump) → Verdacht auf duralen/intraduralen Tumor (z. B. Meningeom, Neurinom), der von außen auf das Myelon drückt.
→ Red Flag, Überweisung zum Arzt.`},
{t:'myelo', q:`Ein 34-jähriger Patient bemerkt seit einigen Wochen Kribbeln in beiden Händen und Unterarmen, mittlerweile auch am Rumpf. Schmerzen hat er nicht. Kürzlich hatte er für einige Tage verschwommenes Sehen auf einem Auge.`, a:`Konklusion: Bilaterale, multisegmentale Parästhesien im zervikalen Innervationsgebiet ohne Referred Pain → Druck von innen im Myelon (zervikale Fasern liegen innen, bei längerem Druck thorakal → lumbal → sakral). Sehstörung als zusätzliche Klinik → Verdacht auf zentral neurologische Erkrankung, z. B. MS.
→ Red Flag, Überweisung zum Arzt (Neurologe).`},
{t:'myelo', q:`Eine 71-jährige Patientin mit bekannten Gefäßerkrankungen bekommt innerhalb kurzer Zeit eine deutliche Schwäche beider Beine, kann kaum noch stehen. Sensibel bemerkt sie wenig.`, a:`Konklusion: Verdacht auf spinalen Infarkt durch Verschluss der A. spinalis anterior → vor allem motorische Ausfälle. Druck/Störung von innen = Red Flag.
→ Notfall, sofort ärztlich abklären.`},
{t:'myelo', q:`Ein 50-jähriger Patient mit Diabetes beschreibt Kribbeln und Taubheit in beiden Füßen, strumpfförmig, ohne Nacken- oder Rückenschmerzen. Ist das eine zervikale Myelopathie?`, a:`Konklusion: Eher nicht. Multisegmentale Klinik in mehreren Areae nervosae passt zur Polyneuropathie (DD). Bei Druck von außen auf das Myelon käme vorher Nacken- und Referred Pain aus der Dura, sakrale Parästhesien wären am Gesäß, dorsalen OS, Wade und Zehen 2–4 betont.
Abgrenzung: peripheres Entrapment = unilateral in einer Area nervosa, Radikulopathie = unilateral in einer Area radicularis.
→ Ärztliche Abklärung, da die Ursache nicht erwiesen ist.`},
{t:'myelo', q:`Eine 42-jährige Patientin beschreibt Kribbeln an der Daumenspitze und am Zeigefinger, nur rechts, vor allem nachts. Nackenschmerzen und Ausstrahlung in Schulter oder Oberarm hat sie nicht. Spricht das für eine Myelopathie oder eine Radikulopathie?`, a:`Konklusion: Weder typisch für Myelopathie (wäre bilateral, multisegmental) noch klassisch für eine Radikulopathie C6 (hier würden rezidivierende Nackenschmerzen und Referred Pain aus dem Duralärmel C6 vorausgehen).
Unilateral in einer Area nervosa → eher peripheres Nervenentrapment (DD zur zervikalen Myelopathie).
➕ Ergänzung: typisch für ein Karpaltunnelsyndrom (N. medianus).`},
];

// ===== Fälle neue Themen =====
F.push(
// --- hochzervikal Anatomie / Funktion ---
{t:'hcanat', q:`Eine 32-jährige Rechtshänderin schreibt den ganzen Tag mit dem Kopf in Rotation links. Sie hat Kopfschmerzen hinten am Kopf, die bis zur Stirn und hinter das Auge ziehen. Bei Rotation links wird es schlimmer.`, a:`Konklusion: Wahrscheinlich Blockierung der Lateralflexion C0/C1 rechts. Bei Rotation links kommt Zug auf das rechte Lig. alare → Referred Pain C2 (occipital, frontal, orbital; über die Verschaltung mit dem N. trigeminus). Häufig, weil Rechtshänder oft in Rotation links schreiben.

Untersuchung: hochzervikale Funktionsuntersuchung (Stabitest, regional 3D C0–C3 heteronym, segmental C2/C3, Lateralflexion C0/C1, Rotation C1/C2, segmental C0/C1 3D, zervikal & CTÜ).
Lateralflexion C0/C1 re: rechte Gelenke gleiten ineinander, linke öffnen → beide Seiten untersuchen.`},
{t:'hcanat', q:`Bei einer Patientin ist die endgradige Rotation C1/C2 nach rechts eingeschränkt. Welche drei Ursachen kommen in Frage?`, a:`Konklusion: Eine endgradige Rotation C1/C2 kann eingeschränkt sein, wenn
• die Rotation C1/C2 (rechts) selbst eingeschränkt/blockiert ist,
• die Lateralflexion C0/C1 zur Gegenseite (links) eingeschränkt/blockiert ist (Ligg. alaria, heteronyme Kopplung),
• C2/C3 eingeschränkt/blockiert ist (C2/C3 muss immer mitbewegen).
→ Alle drei segmental testen.`},
{t:'hcanat', q:`Ein Patient kann den Kopf hochzervikal nicht vollständig nach vorne nicken. Die Flexion C0/C1 und C1/C2 ist im Test frei. Was ist wahrscheinlich eingeschränkt und warum?`, a:`Konklusion: Extension C2/C3 eingeschränkt/blockiert.
Bei hochzervikaler Flex drückt der vordere Atlasbogen den Dens nach dorsal = Ext C2/C3. Ist die Ext C2/C3 blockiert, ist die endgradige hochzervikale Flexion eingeschränkt.`},

// --- vaskulär ---
{t:'vask', q:`Ein 64-jähriger, übergewichtiger Raucher kommt mit Nackenschmerzen. Bei Rotation und Extension der HWS wird ihm kurz schwindelig, „alles dreht sich“. Sein Blutdruck liegt bei 168/102.`, a:`Konklusion: Verdacht auf vertebrobasiläre Insuffizienz (bewegungsabhängige Durchflussstörung der A. vertebralis), Risikofaktoren Alter, Übergewicht, Rauchen, Bluthochdruck. Blutdruck Grad II (160–179/100–109) → abklären.
Drehschwindel hat i. d. R. keine HWS-Ursache → Red Flag.

Vorgehen: kein manipulatives Handling, Überweisung zum Arzt mit genauen Infos (zentral-neurologische Untersuchung, HNO-Test, Nystagmus/Gesichtsfeld, Hirnnerventest).`},
{t:'vask', q:`Eine 44-jährige Patientin hat seit gestern plötzlich starke, einseitige Nacken- und Kopfschmerzen nach einer ruckartigen Kopfdrehung beim Einparken. Ihr Ehemann bemerkt, dass ein Augenlid hängt.`, a:`Konklusion: Verdacht auf Dissektion der A. carotis (interna): Nacken-/Kopfschmerz, Horner-Syndrom (hier nur Ptosis).
Horner ist ein Red-Flag-Symptom → sofort zum Arzt (Notfall, Schlaganfallgefahr). Keine MT.`},
{t:'vask', q:`Ein 70-jähriger Patient mit bekannter Uncovertebralarthrose bekommt bei Rotation des Kopfes nach links leichten Schwindel. Arzt und Bildgebung haben eine Kompression der A. vertebralis durch uncovertebrale Osteophyten bestätigt, sonst ist alles unauffällig.`, a:`Konklusion: Vertebrobasiläre Insuffizienz durch uncovertebrale Osteophyten (Abschnitt V2). Das ist der einzige Fall, in dem manualtherapeutisch etwas möglich ist.

Therapie: keine Mobi des betroffenen Segments in die provozierende Richtung, sondern Kompensationsstrategien mit Mobi umliegender Gelenke. Blutdruck messen, Symptome bei jeder Behandlung abfragen.`},

// --- hochzervikal Patho ---
{t:'hcpatho', q:`Ein 8-jähriges Kind hat seit 3 Tagen einen schmerzhaften Schiefhals. Kein Sturz, kein Unfall. Die Mutter erzählt, dass es vor zwei Wochen eine Mandelentzündung hatte.`, a:`Konklusion: Verdacht auf Grisel-Syndrom (schmerzhafter Schiefhals nach HNO-Infekt, typischerweise Kinder um 8 J.). Bakterien breiten sich in den Retropharyngealraum aus; das Lig. transversum atlantis ist oft betroffen (nicht nozisensiv innerviert) → Gefahr atlantodentaler Subluxation.
→ RED FLAG: keine MT, sofort zum Arzt.`},
{t:'hcpatho', q:`Ein 28-jähriger Radfahrer ist bei einem Sturz seitlich auf die Schulter und den Kopf gefallen. Er hat starke lokale Schmerzen hochzervikal, kann den Kopf kaum bewegen und hat Kopfschmerzen occipital, frontal und hinter dem Auge.`, a:`Konklusion: Verdacht auf Läsion der Ligg. alaria: Sturz auf die Seite → Kopf wird in Lateralflexion + ggf. homolaterale Rotation beschleunigt, dabei kommt das Alare auf Zug. Referred Pain Lig. alare (C2): occipital, frontal, orbital und/oder temporal.

Vorgehen: Nach Trauma Frakturausschluss beim Arzt. Zuerst Stabitest! Keine Manipulation.`},
{t:'hcpatho', q:`Eine 55-jährige Patientin mit rheumatoider Arthritis bittet dich, ihre HWS „einzurenken“, weil sie Nackenschmerzen hat.`, a:`Konklusion: Bei Rheuma ist das Lig. transversum atlantis oft entzündlich verändert → ggf. hochzervikale Instabilität. Das Lig. ist nicht nozisensiv innerviert, die Patientin merkt es also ggf. nicht.
→ Bei rheumatischen Erkrankungen KEINE Manipulation. Stabitest durchführen; bei positivem Test Arzt.`},
{t:'hcpatho', q:`Eine Patientin hatte vor 3 Wochen einen Auffahrunfall. Jetzt hat sie Nacken- und Kopfschmerzen, kribbelnde Beine beidseits und starke, ausgedehnte Schmerzen über Nacken und Rücken. Der Instabilitätstest ist positiv.`, a:`Konklusion: Verdacht auf Überdehnung des Lig. transversum atlantis (hochzervikale Flex in der ersten Phase des WAD → Dens wird gegen das Band und das Myelon gedrückt). Symptome: Nacken-/Kopfschmerz, Myelopathiezeichen (bilaterale Parästhesien), Referred Pain Dura mater.
→ Positiver Instabilitätstest = Red Flag, sofort zum Arzt (Bildgebung). Keine MT hochzervikal.`},
{t:'hcpatho', q:`Ein 49-jähriger Patient hat seit Wochen dumpfe, einseitige Schmerzen hochzervikal, nachts schlimmer und unabhängig von Bewegung. Er hat 5 kg abgenommen, ohne es zu wollen, und schwitzt nachts.`, a:`Konklusion: B-Symptomatik (Nachtschweiß, Gewichtsverlust, bewegungsunabhängiger Schmerz) → Verdacht auf neoplastischen Prozess (eher Metastase aus inneren Organen als primärer Knochentumor).
→ Red Flag, Überweisung zum Arzt.`},

// --- LWS Patho ---
{t:'lwspatho', q:`Ein 72-jähriger Patient bekommt beim Spazierengehen nach ca. 200 m Schmerzen in Rücken und beiden Beinen. Er muss oft stehen bleiben und sich nach vorn beugen, dann wird es besser. Fahrradfahren geht gut.`, a:`Konklusion: Verdacht auf Spinalkanalstenose: Rücken- & Beinschmerzen beim Laufen, häufiges Stehenbleiben und flektierte Haltung lindern (Ext verschlimmert). Ursache meist degenerative Retrolisthesis mit bilateraler Radikulopathie (Druck lateraler Rezessus) oder Spondylolisthesis.
→ Verdacht = Red Flag, ärztlich abklären.
Therapie (nach Abklärung): Mobilisieren in Ext + Stabitraining + homonyme Flex.`},
{t:'lwspatho', q:`Eine 60-jährige Patientin hat Rückenschmerzen, die beim langsamen Gehen und langen Stehen schlimmer werden. Bei zügiger Aktivität geht es ihr besser. In der Untersuchung ist die Extension auffällig, sie hat eine Ausstrahlung ins rechte Bein. Im Röntgen: Osteochondrose und Spondylarthrose L4/5.`, a:`Konklusion: Degenerative Retrolisthesis: Osteochondrose + Spondylarthrose → Höhenabnahme des Diskus → Translation des LWK nach dorsal/kaudal. Langsames Gehen/Stehen verschlimmert (dorsales Gleiten), Aktivität lindert, Ext auffällig. Ausstrahlung durch Druck im lateralen Rezessus.

Untersuchung: Duralärmel-Provokation (Slump in SL), neurologische Untersuchung des betroffenen Segments.`},
{t:'lwspatho', q:`Ein 16-jähriger Turner hat seit Monaten tiefe Rückenschmerzen bei Hohlkreuzbewegungen. Im Röntgen sieht man an L5 einen „Scotty Dog“ mit Halsband.`, a:`Konklusion: Spondylolyse (Pedikeldefekt = Spaltbildung im Wirbelbogen), Röntgen „Scotty Dog“. Kann zur Spondylolisthesis werden (i. d. R. anteriores Gleiten L5 gegen S1).
Klassifikation bei Gleiten nach Meyerding (I 0–25 % … V > 100 % = Spondyloptose).
Vorgehen: Ärztliche Abklärung.
➕ Ergänzung: keine Mobi/Manipulation in Ext auf Höhe L5, Stabilisation.`},
{t:'lwspatho', q:`Eine 75-jährige Frau stürzt zu Hause auf den Po. Seitdem hat sie starke Rückenschmerzen, der Klopftest über L1 ist positiv. Sie ist seit 25 Jahren in der Menopause.`, a:`Konklusion: Verdacht auf osteoporotische Fraktur (Frau nach der Menopause, inadäquates Trauma). Frakturen = Red Flag: Klopftest + Kompressionstest positiv.
→ Sofort ärztliche Abklärung, keine MT.
(Einteilung AO: A Kompression → umliegende Segmente vorsichtig mobilisieren, B Distraktion, C Translation.)`},
{t:'lwspatho', q:`Ein Patient zeigt mit dem Finger auf einen Schmerz unilateral über der Crista iliaca. Aus welchem Bereich kommt dieser Schmerz?`, a:`Konklusion: Schmerzen lateral an der Crista sind eine Ausnahme beim Referred Pain: Sie kommen von hochlumbal (Hautnerven L1/2/3, die zur Crista ziehen).
→ Hochlumbale Segmente untersuchen, nicht nur tieflumbal.`},
{t:'lwspatho', q:`Ein Patient hat unilaterale Schmerzen paravertebral auf Höhe L3 bis L5. Ein anderer hat bilaterale, über 6–9 Segmente ausgedehnte Rückenschmerzen. Welche Strukturen passen jeweils?`, fix:'Klargestellt: Segmente = Referred Pain', a:`Wichtig: Die Segmentangaben beziehen sich auf den Referred Pain, also wo der Patient den Schmerz spürt, nicht auf den Ort der geschädigten Struktur.
Patient 1: unilateral & multisegmental (2–3 Segmente) → Facettengelenk oder laterales Drittel des Diskus (z. B. L4/5 → Ausstrahlung L3/4/5, oben immer, unten manchmal) oder Muskulatur.
Patient 2: bilateral & 6–9 (12) Segmente → Dura mater (Durazeichen: starker, multisegmentaler Referred Pain).
Monosegmental & unilateral wäre nur der Duralärmel.`},

// --- ISG ---
{t:'isg', q:`Ein 35-jähriger Fußballer hat nach einem Umknicken vor 6 Wochen jetzt einseitige ISG-Schmerzen. Damals war nur der Knöchel dick.`, a:`Konklusion: Wahrscheinlich Ilium posterior über die Ursache-Folge-Kette: Umknicken → Fibula kaudal → Zug Biceps femoris → Ilium posterior (braucht Zeit!).
Untersuchung: ISG-Funktion (Restriktion/Blockierung), Fibulakopf und Sprunggelenk mitbehandeln.`},
{t:'isg', q:`Eine Büroangestellte sitzt viel und hat seit Wochen Gesäßschmerzen rechts mit Ausstrahlung in den dorsalen Oberschenkel. Kein Kribbeln, keine einschießenden Schmerzen. Der Piriformis ist stark verspannt. Woran musst du differentialdiagnostisch denken?`, a:`Konklusion: Verdacht auf Piriformis-Syndrom (Hypertonus durch Haltung/langes Sitzen). Wichtigste DD: Referred Pain aus dem Duralärmel S1 durch Druck im lateralen Rezessus vom Diskus L5/S1 (unilateral & monosegmental: Tuber/dorsaler OS).
Würde der N. ischiadicus wirklich komprimiert, gäbe es neuropathischen Schmerz.

Untersuchung: BS-Anamnese (Sitzzeit, Morgenschmerz), Slump in SL, neurologische Untersuchung S1.`},
{t:'isg', q:`Ein 24-jähriger Mann hat seit Monaten tiefsitzende Rückenschmerzen, morgens schlimmer, mit Morgensteifigkeit. Nach Bewegung wird es besser. Im Röntgen ist alles unauffällig.`, a:`Konklusion: Verdacht auf M. Bechterew (morgendlicher, tiefsitzender Rückenschmerz, der bei Bewegung besser wird; junger Mann). In der Frühphase zeigt nur das MRT Veränderungen; später im Röntgen Sklerosierung + fehlender Gelenkspalt.
→ Ärztliche Abklärung (Rheumatologe). DD: Morgenschmerz der kleinen Protrusion.`},
{t:'isg', q:`Eine 58-jährige Patientin hat Schmerzen im Gesäß. Sie berichtet nebenbei von Blutungen nach der Menopause und hat ungewollt abgenommen.`, a:`Konklusion: B-Symptomatik + vaginale Blutung → Verdacht auf neoplastischen Prozess im Becken (z. B. Zervix- oder Ovarialkarzinom). Weitere Warnzeichen: Sign of the Buttock, Störung der Blasen-/Darmfunktion.
→ Red Flag, sofort zum Arzt.`},

// --- HWS Patho ---
{t:'hwspatho', q:`Ein 62-jähriger Maler hat seit Jahren Nackenschmerzen, morgens und nach Belastung. Am schlimmsten wird es, wenn er an die Decke schaut. Er beschreibt zusätzlich Schmerzen am ventralen Oberarm.`, a:`Konklusion: Zervikale Spondylarthrose (Überkopfarbeit, morgendlicher Schmerz, Belastungsschmerz, größte Schmerzprovokation homonyme Ext = facettärer Impact). Ventraler Oberarm = Referred Pain Duralärmel C6 → osteophytärer Druck von dorsal (Segment C5/C6).

Untersuchung: neurologische Untersuchung C6 (Reflexe Bizeps/Brachioradialis/Radiusperiost, Vibration Daumengrund-/Sattelgelenk, Sensibilität Spitze Daumen/Zeigefinger). Konservative Behandlung.`},
{t:'hwspatho', q:`Eine 38-jährige Patientin hatte vor 2 Tagen einen Auffahrunfall, die Nackenlehne war zu tief eingestellt. Sie hat Nacken- und Kopfschmerzen, Schwindel und Übelkeit. Direkt nach dem Unfall stand sie unter Schock und zitterte stark.`, a:`Konklusion: Schleudertrauma (WAD): Thoraxkompression → Hyperext mittlere HWS + Hyperflex hochzervikal → danach umgekehrt. Falsche Nackenlehne → mehr Ext → mehr Beschwerden. Starker früher Schockzustand → schlechtere Prognose.
Übelkeit/Schwindel: vegetative Reaktion oder Gehirnerschütterung.

Vorgehen: ärztliche Abklärung (Fraktur, Lig. transversum atlantis, Commotio), Stabitest, neurologische Untersuchung (Radikulopathie/Myelopathie möglich).`},
{t:'hwspatho', q:`Ein 23-jähriger Patient hat einen kurzen Hals, einen tiefen Haaransatz und einen flügelartigen Hals-Schulter-Übergang. Die HWS-Rotation ist stark eingeschränkt, einzelne Abschnitte sind hypermobil.`, a:`Konklusion: Verdacht auf Klippel-Feil-Syndrom (angeborener Kurzhals, Synostose mehrerer Halswirbel, oft mit Rippenfusion & basilärer Impression, Skoliosen, Herzfehlern, Taubheit). DD: basiläre Impression.
Vorgehen: Behandlung gehört in die Hand von Spezialisten; keine intensive Mobi/Manipulation; bei Myelopathie OP.`},
{t:'hwspatho', q:`Ein 6-jähriges Kind hat Nackenschmerzen. Es gab keinen Unfall und keinen Infekt. Das Kind ist normalgewichtig und sportlich.`, a:`Konklusion: Kinder haben keine Nackenschmerzen ohne Trauma oder HNO-Infekt.
→ Zurück zum Arzt (Red Flag). Ausnahme wäre z. B. Adipositas + Bewegungsmangel, trifft hier nicht zu.
Vorher genau nach Trauma (z. B. Wickeltisch, Sport) und Infekten (aktuell/zurückliegend, v. a. Grisel) fragen.`},

// --- Neuro ---
{t:'neuro', q:`Ein Patient mit Retrolisthese C5/C6 hat Referred Pain am ventralen Oberarm. Neuropathische Schmerzen hat er nicht. Mit welchem Nervendehntest provozierst du den Duralärmel, und welchen nimmst du, wenn er schon einschießende Schmerzen hätte?`, a:`Konklusion: Duralärmel C6 → für C5 & C6 den Radialis-Test (ULNT 2b) nutzen; Kriterium ist die Provokation des Referred Pain.
Bei v. a. neuropathischem Schmerz nimmt man den Test, der am wenigsten provoziert: für C6 → Ulnaris (ULNT 3).`},
{t:'neuro', q:`Ein Patient hat Kribbeln an der Spitze des Mittelfingers. Welches Segment ist betroffen und was testest du?`, a:`Konklusion: Spitze Mittelfinger = II-Fasern C7 (Foramen-Problematik, Segment C6/C7).
Neurologische Untersuchung:
• Sensibilität (Pinsel/Nadel) Spitze Mittelfinger
• Vibration Mittelgelenke des Mittelfingers (Differenz > 4 Sek. = pos.)
• Reflex: Trizepssehnenreflex (C7)
• Kennmuskel C7: Trizeps, wenn neuropathischer Schmerz vorliegt
• Duralärmel C7 provozieren: Medianus-Test`},
{t:'neuro', q:`Bei einem Patienten mit unklarem Gangbild löst das Bestreichen der lateralen Fußsohle eine Dorsalextension der Großzehe aus. Was bedeutet das?`, a:`Konklusion: Positiver Babinski-Reflex = pathologischer Fremdreflex → Hinweis auf zentral-neurologische Störung.
➕ Ergänzung: typischerweise Läsion der Pyramidenbahn.
→ Red Flag, Überweisung zum Arzt/Neurologen.
Weitere pathologische Fremdreflexe zur Bestätigung: Oppenheim, Gordon, Chaddock, Strümpell.`},

// --- Kopfschmerz / Schwindel ---
{t:'kopf', q:`Eine 45-jährige Patientin hat seit Jahren Kopfschmerzen, die genau oben auf dem Kopf (Schädeldach) sitzen. Sie fragt, ob das von der HWS kommt.`, a:`Konklusion: Nein: Schmerzen auf dem Kopf/Schädeldach können keine zervikogene Ursache haben (zervikogen über C2 nur occipital, frontal, temporal, orbital).
Andere Ursachen abklären: Flüssigkeit, Schlaf, Medikamente, Spannungskopfschmerz, Migräne, psychiatrische Ursachen, Gefäße.
Bei Red Flags (Änderung des bekannten Schmerzes, neurologische Ausfälle …) → Arzt.`},
{t:'kopf', q:`Ein 52-jähriger Patient bekam vor einer Stunde schlagartig die „schlimmsten Kopfschmerzen seines Lebens“. Er ist benommen und hat einen steifen Nacken.`, a:`Konklusion: Red Flags: apoplektiformer Vernichtungskopfschmerz, Meningismus (Nackensteife), Vigilanzstörung → Verdacht auf Blutung.
➕ Ergänzung: typisch für eine Subarachnoidalblutung.
→ Notfall, sofort Notarzt.`},
{t:'kopf', q:`Eine 38-jährige Patientin klagt über Schwankschwindel, „wie auf einem Schiff“, dazu Nackenschmerzen und Kopfschmerzen am Hinterkopf. Romberg, Unterberger und die anderen ZNS-Tests sind unauffällig, die Dreh-Stopp-Probe ist negativ.`, a:`Konklusion: Schwankschwindel kann als einziger Schwindel etwas für uns sein. ZNS-Tests und HNO negativ → Verdacht auf zervikogenen Blockierungsschwindel (Blockierung der oberen Kopfgelenke, widersprüchliche sensorische Infos über die Kopfposition).
Vorgehen: HWS-MT, hochzervikale Funktionsuntersuchung, Deblockierung.`},
{t:'kopf', q:`Ein 66-jähriger Patient berichtet, dass sich beim Umdrehen im Bett für ca. 30 Sekunden alles dreht. Ihm wird übel. Beim Unterberger-Tretversuch dreht er sich um 70° nach rechts.`, a:`Konklusion: Drehschwindel, lageabhängig, kurze Attacken → Verdacht auf benignen paroxysmalen Lagerungsschwindel (BPLS: Kristalle im posterioren/horizontalen Bogengang). Unterberger > 45° in eine Richtung = vestibulär.
Drehschwindel hat i. d. R. keine HWS-Ursache → für uns Red Flag. Wir testen (ZNS, HNO, Nystagmus/Gesichtsfeld, Hirnnerven), um mit genauen Infos zum Arzt (HNO) zu überweisen.`},
{t:'kopf', q:`Beim Unterberger-Tretversuch weicht ein Patient mal nach links, mal nach rechts ab. Beim Finger-Nase-Versuch zittert der Finger kurz vor der Nase. Was spricht wofür?`, a:`Konklusion: Abweichung in wechselnde Richtung = zerebellär (vestibulär wäre eine Richtung). Tremor/Ataxie im Finger-Nase-Versuch spricht ebenfalls für eine zerebelläre Störung.
→ Zentral-neurologischer Befund pos. → Arzt (Neurologe).`},
);

// ===== Pathologie Fuß =====
W.push(
{t:'fuss', q:`Knöchern-kongenitale Erkrankungen des Fußes: Beispiele und was gilt manualtherapeutisch?`, a:`Grundlegend manualtherapeutisch nicht viel zu machen.
Z. B. Aplasie der Fibula, Plattfuß, Klumpfuß, Sichelfuß, Hackenfuß, akzessorische Fußwurzelknochen.`},
{t:'fuss', q:`Welche heilungsverzögernden Faktoren klärst du bei traumatischen Fußverletzungen ab?`, a:`1. Yellow/Blue Flags
2. Systemerkrankungen
3. Mechanische Obstruktion
4. Nicht angepasstes Bewegungsverhalten
5. Gelenkige Fehlfunktion`},
{t:'fuss', q:`Warum ist am Sprunggelenk lateral häufiger eine Bandläsion als medial?`, a:`Medial ist die Sicherung besser, deshalb ist der laterale Kapsel-Band-Apparat (KBA) öfter verletzt.`},
{t:'fuss', q:`Lig. talofibulare ant./post. + calcaneofibulare: Mechanismus, Untersuchung, Therapie?`, a:`• Inversions- bzw. Supinationstrauma
• Schubladentest (Anterior Drawer Sign) + Palpation
• Konservative Behandlung
• Knöchernen Ausriss ausschließen
• Kann chronifizieren, dann Schmerz medial durch Kompression = Knochen auf Knochen`},
{t:'fuss', q:`Syndesmosenverletzung: Mechanismus, Tests, Therapie und welche Bänder gehören dazu?`, a:`• IRot-Trauma des Unterschenkels, Supination mit lateral Shift, starke DExt nach Sprung
• Kleiger-Test / Varus-Klick (entscheiden über MRT)
• Konservativ oder operativ; bei alten Verletzungen eher oft nicht möglich
• Gehen oft nicht möglich
Syndesmosenbänder: Lig. tibiofibulare ant., post., transversum, interosseum.`},
{t:'fuss', q:`Lig. deltoideum: Anteile, Mechanismus, Untersuchung?`, a:`Anteile: Lig. tibiotalare ant. + post., tibionaviculare, tibiocalcaneare.
• Eversions- bzw. Pronationstrauma
• Knöchernen Ausriss ausschließen
• Schubladentest (Anterior Drawer Sign) + Palpation`},
{t:'fuss', q:`Pfannenbandläsion und Lig. talocalcaneum interosseum: Was ist das Besondere?`, a:`• Pfannenbandläsion (Talus zum Naviculare): Landung aus großer Höhe
• Lig. talocalcaneum interosseum: Begleitverletzung nach In- & Eversionstrauma; Besonderheit: hat die meisten Propriozeptoren im Körper → Verletzung = funktionelle Abnahme von Stabilität`},
{t:'fuss', q:`Verletzungen der dorsalen und plantaren Fußwurzel?`, a:`• Dorsale Fußwurzel: Lig. bifurcatum + Lig. talonaviculare dorsale
• Plantare Fußwurzel: i. d. R. nur Begleitverletzung nach Fraktur`},
{t:'fuss', q:`Kapselläsionen am Fuß: Welche Gelenke und Mechanismen?`, a:`• Art. talocruralis: abrupte, endgradige PF; gemeinsam mit KBA in Eversion oder Inversion
• Art. subtalaris: passiert i. d. R. nicht
• Art. tibiofibularis distalis: max. IR des Unterschenkels, max. DE, Supination mit lat. Shift Talus (s. Syndesmose)
• Außerdem: Gelenke von Chopart & Lisfranc, Zehengelenke`},
{t:'fuss', q:`Was sind die Ottawa Ankle Rules?`, a:`Röntgen, wenn eines zutrifft:
Sprunggelenk:
1. Dorsale distale Fibula, Unterrand Malleolus lat. (Druckschmerz)
2. Dorsale distale Tibia, Unterrand Malleolus med.
3. 4 Schritte gehen nicht möglich
Mittelfuß:
1. Basis Metatarsale V
2. Naviculare
3. 4 Schritte gehen nicht möglich`},
{t:'fuss', q:`Was ist die Bernese Ankle Rule?`, a:`Schmerz beim Gegenpressen von Tibia & Fibula 10 cm oberhalb des Malleolus.`},
{t:'fuss', q:`Frakturen an Unterschenkel und Sprunggelenk: Welche gibt es?`, a:`Immer Red Flags!
• Tibiaschaftfraktur: Anpralltrauma (z. B. Tritte), Torsionen
• Distale Tibia: Anpralltrauma, In- oder Eversion
• Fibulaschaftfraktur: oft einfache Frakturlinie, oft in Kombi mit Tibiafrakturen
• Maisonneuve-Fraktur: prox. Fraktur des Fibulaschaftes mit Beteiligung der Membrana interossea + Syndesmosebänder; i. d. R. operativ
• Sprunggelenknahe Tibia- & Fibulafrakturen`},
{t:'fuss', q:`Weber-Frakturen: Mechanismus, Einteilung und Therapie?`, a:`Inversions- oder Eversionstrauma.
• A: unterhalb der Syndesmose, Syndesmose intakt
• B: auf Höhe der Syndesmose, Syndesmose intakt oder verletzt
• C: oberhalb der Syndesmose, Syndesmose verletzt, ggf. auch Membrana interossea
Typ A i. d. R. konservativ, bei B muss die Stabilität beurteilt werden, C i. d. R. OP.`},
{t:'fuss', q:`Frakturen von Rück-, Mittel- und Vorfuß: Welche Knochen und wodurch?`, a:`• Rückfuß: Talus (z. B. traumatische Osteochondrosis dissecans), Calcaneus
• Mittelfuß: Naviculare, Cuboid, Cuneiformia
• Vorfuß: Metatarsalia + Zehen
Fußwurzel & Vorfuß: Anpralltrauma & Fallen von Gegenständen.
Bei symptomfreien Intervallen, Twinges, federndem EG, Giving way, wechselnder Beschwerdelokalisation: IMMER Röntgen!`},
{t:'fuss', q:`Bone Bruise am Fuß: Symptome und Behandlung?`, a:`(Überlastungsfraktur)
• Dumpfer, diffuser Knochenschmerz, i. d. R. posttraumatisch, z. T. auch durch Überlastung
• Mikrofraktur in der Spongiosa
• Ermüdungsfraktur = fortgeschrittenes Stadium
• Behandlung: 6 Wo ruhigstellen`},
{t:'fuss', q:`Kompartmentsyndrom und Sinus-tarsi-Syndrom: Was ist das?`, a:`• Kompartmentsyndrom: Folge von Frakturen oder Frakturversorgung; gesteigerter Druck im Muskel → Anämie (Minderdurchblutung); progredienter Muskelschmerz, ggf. Schwellung, Parästhesien
• Sinus-tarsi-Syndrom: Vertiefung am lat. Fußrand, die z. B. Ligg. + Schleimbeutel beinhaltet → Beschwerden in diesem Bereich`},
{t:'fuss', q:`Achillessehnenruptur und Peronealsehnenluxation: Woran erkennst du sie?`, a:`Achillessehnenruptur:
• I. d. R. durch große Krafteinwirkung, die Sehne war vorher meist schon beschädigt
• Schmerz lässt nach dem Trauma schnell nach; PF & Zehenspitzenstand nicht möglich
• Hörbarer Peitschenschlag
Luxation der Peronealsehne: Trauma in DE.`},
{t:'fuss', q:`Loose Body am Fuß: Symptome und Behandlung?`, a:`Traumatisch oder degenerativ.
Symptome: Twinges, Giving way, wechselnde Beschwerdelokalisation, symptomfreie Intervalle, federndes EG/Blockaden → IMMER Röntgen.
• Knöcherne Loose Bodies werden nicht behandelt
• Knorpelig: 2 Manipulationstechniken nach Cyriax, subtalar & talocrural`},
{t:'fuss', q:`Entzündliche Erkrankungen am Fuß: rheumatisch vs. postinfektiös?`, a:`• Rheumatisch: Schübe & Remissionen, multiple Gelenkregionen; Gelenke, Muskeln, Faszien oder auch Darm, Haut, innere Organe
• Postinfektiös: persistierende Schmerzen, stärker bei Belastung; geschwollene, gerötete, überwärmte Gelenke; zurückliegende Infektionen/Wunden abfragen`},
{t:'fuss', q:`Talocruralarthrose, distale Tibiofibulararthrose und Subtalararthrose: Was ist typisch?`, a:`Gemeinsam: morgendlicher Anlaufschmerz, Morgensteifigkeit, Belastungsschmerz.
• Talocruralarthrose: i. d. R. posttraumatisch oder rheumatisch; festeres EG, Kapselmuster PF > DE, Krepitation
• Distale Tibiofibulararthrose
• Subtalararthrose: oft nach Kalkaneusfrakturen; Kapselmuster Varisierung > Valgisierung`},
{t:'fuss', q:`Fersensporn, Haglundferse und Hallux valgus?`, a:`• Fersensporn: Abflachung des Längsgewölbes; Schmerzen unter prox./med. Kalkaneus + Druckschmerz
• Haglundferse: erworbene Formabweichung des Tuber calcanei durch falsches Schuhwerk
• Arthrose Fußwurzel
• Hallux valgus: Metatarsale I weicht nach medial ab, Großzehengrundgelenk kann subluxieren; die Muskulatur zieht den Zeh nicht in Ext, sondern in Abd → Point of no Return = OP-Indikation`},
{t:'fuss', q:`Neoplastische Erkrankungen am Fuß: Tumore und Red Flags?`, a:`• Primärtumore Fußregion: Ewing-Sarkom, Osteosarkom …
• Hämatogene Metastasierung möglich
B-Symptomatik: bewegungsunabhängiger Schmerz, ungewollter Gewichtsverlust, unerklärliches Fieber, Nachtschweiß → nur eins der Symptome reicht als Red Flag!`},
{t:'fuss', q:`Funktionsstörungen am Fuß: Restriktion, Blockierung, Instabilität?`, a:`• Restriktionen: können posttraumatisch, postinfektiös, neoplastisch, degenerativ auftreten, zw. allen Gelenken
• Blockierungen: durch Traumata oder nicht angepasstes Haltungs- & Bewegungsverhalten; oft Cuboid nach Inversionstrauma!, z. T. auch Naviculare; Behandlung: Manipulation
• Instabilität: durch Traumata oder nicht angepasstes Haltungs- & Bewegungsverhalten, postentzündlich; Hyperfunktion/Laxität KBA
• Außerdem: Lähmungen, Spastik`},
{t:'fuss', q:`Welche Überlastungssyndrome und aseptischen Knochennekrosen gibt es am Fuß?`, a:`Überlastungssyndrome (→ Belastungsreduktion):
• Achillodynie (kann zur Ruptur führen)
• Shin Splint
• Plantarfasziitis (Abflachung Längsgewölbe)
• Tarsaltunnelsyndrom (Überlastung Tibialis post.)
Aseptische Knochennekrosen:
• M. Köhler I (Os naviculare)
• M. Köhler II (Köpfchen Os metatarsale II)
• Osteochondrosis dissecans`},
);

// ===== Fälle Hüfte, Knie, Fuß, Becken =====
F.push(
{t:'huefte', q:`Ein 6-jähriger Junge hinkt seit 5 Tagen und klagt über Schmerzen in der Leiste und im Knie. Vor zwei Wochen hatte er eine Erkältung. Kein Sturz.`, a:`Konklusion: Verdacht auf Coxitis fugax („Hüftschnupfen“): Immunreaktion nach Infekt, Kinder 4–8 J., Leistenschmerzen ohne erkennbare Ursache + Funktionseinschränkung im Gangbild, Knieschmerzen.
Untersuchung (Arzt): Sonografie, Entzündungsparameter. Therapie: Entlastung.
CAVE: M. Perthes ausschließen, insb. wenn die Beschwerden über 14 Tage anhalten.`},
{t:'huefte', q:`Ein 7-jähriges Mädchen hat seit 4 Wochen Leisten- und Knieschmerzen, die beim Spielen zunehmen. Nachts wacht es manchmal mit Schmerzen auf. Einen Infekt gab es nicht.`, a:`Konklusion: Verdacht auf M. Perthes: aseptische Knochennekrose ohne klare Ursache, Kinder 4–8 J., Leisten- & Knieschmerzen bei Belastung zunehmend, nächtlicher Ruheschmerz. Dauer > 14 Tage und kein Infekt sprechen gegen eine Coxitis fugax.
→ Ärztliche Abklärung (Bildgebung).`},
{t:'huefte', q:`Ein 13-jähriger, übergewichtiger Junge hat seit Wochen Knie- und Leistenschmerzen rechts und hinkt. Bei passiver Hüftflexion weicht das Bein in Außenrotation aus.`, a:`Konklusion: Verdacht auf Epiphysiolysis capitis femoris (Epiphysenlösung des Femurkopfes, insb. Jugendliche, akut oder schleichend). Ausweichen in ARo bei Flex = positives Drehmann-Zeichen.
Gefahr: Ruptur versorgender Gefäße → Hüftkopfnekrose.
→ Sofort Arzt/Röntgen; operative Versorgung je nach Grad der Abkippung. Keine MT.`},
{t:'huefte', q:`Eine 82-jährige Frau ist im Bad auf die Seite gestürzt. Sie kann nicht aufstehen, das Bein liegt außenrotiert. Bei passiver Flexion gibt es kein festes Endgefühl.`, a:`Konklusion: Verdacht auf proximale Femurfraktur: oft ohne adäquates Trauma (Osteoporose), Sturz auf die Seite; Unfähigkeit zu Stehen/Gehen, leeres EG bei Flex, ARot des Beins.
→ Red Flag, Notarzt/Röntgen. Einteilung nach Pauwels oder Garden. Stabile, nicht dislozierte Frakturen konservativ, sonst OP.`},
{t:'huefte', q:`Ein 26-jähriger Fußballer hat nach dem Training Leistenschmerzen. Flexion, Adduktion und Innenrotation provozieren den Schmerz. Fitzgerald und Flex-Add-axiale Kompression sind positiv.`, a:`Konklusion: Verdacht auf CAM-Impingement (M > F, Leistenschmerzen nach sportlicher Aktivität, provozierbar in Flex/Add/IRot; oft durch kongenitale CAM-Deformität = Verdickung des Collum femoris). Präarthrotische Deformität.
Die Tests können nicht belegen, nur ausschließen → weitere Untersuchung (Bildgebung) nötig.
DD beim Fußballer: Schambeinentzündung, Adduktoren, Labrumläsion, Hernie.`},
{t:'huefte', q:`Eine 45-jährige Läuferin hat Leistenschmerzen nach dem Joggen, provozierbar in Flex/Add/IRot. Im Röntgen zeigt sich eine vermehrte Überdachung des Hüftkopfes.`, a:`Konklusion: Pincer-Impingement: vermehrte Überdachung des Caput femoris durch erweiterte/verdickte Acetabulum-Strukturen; F > M, nach dem 40. LJ; Leistenschmerzen nach sportlicher Aktivität. Präarthrotische Deformität.
Untersuchung: Impingementtest, Flex-Add-Axiale Kompression, Fitzgerald (können nicht belegen → weitere Untersuchung).`},
{t:'huefte', q:`Ein 68-jähriger Patient hat morgens steife Hüften und Anlaufschmerzen, im Laufe des Tages wird es schlimmer. Die Innenrotation ist stark eingeschränkt, er geht mit Trendelenburg-Hinken und hat eine vermehrte LWS-Lordose.`, a:`Konklusion: Coxarthrose (Morgensteifigkeit, Anlaufschmerz, Belastungsschmerz im Tagesverlauf schlimmer, Kapselmuster mit IR zuerst). Vermehrte Lordose kompensiert die fehlende Ext, Trendelenburg/Duchenne durch fehlende Abd.
Untersuchung: passiv angulär, Iliopsoas, LWS.
Behandlung: Traktion/Kompression, Roll-Gleit-Mobi, LWS/ISG, Dehnung Iliopsoas, Kräftigung, Spazieren mit großen Schritten; OP: Endoprothese.`},
{t:'huefte', q:`Ein Patient hat Schmerzen über dem Trochanter, wenn er auf der Seite liegt. Er war nicht gestürzt und hat keine besondere Überlastung. Er hat seit Monaten Rückenschmerzen nach 1 Stunde Sitzen.`, a:`Konklusion: Eine Bursitis subtrochanterica ist sehr selten → an Referred Pain aus dem Duralärmel L5 denken! (kleine Area radicularis L5 = Trochanter). Die Sitzzeit von 20 min – 1 h passt zu einer großen Protrusion.
Untersuchung: BS-Anamnese, Slump in SL, neurologische Untersuchung L5.`},
{t:'huefte', q:`Ein 32-jähriger Patient hat Brennen und Taubheit an der Außenseite des Oberschenkels. Er trägt beruflich einen schweren Werkzeuggürtel. Rückenschmerzen hat er nicht.`, a:`Konklusion: Mechanische Obstruktion des N. cutaneus femoris lateralis in der Lacuna musculorum (z. B. durch Gürtel, Fettschürze) → Haut lateraler Oberschenkel.
Abgrenzung: Referred Pain aus dem Duralärmel L5 läge am Trochanter/lat. Oberschenkel, aber mit BS-Klinik.
➕ Ergänzung: Das Krankheitsbild heißt Meralgia paraesthetica.`},
{t:'knie', q:`Eine 22-jährige Handballerin ist bei einer Landung mit gestrecktem Bein eingeknickt und hat sich dabei nach innen gedreht. Es hat „geknallt“, das Knie ist schnell angeschwollen. Lachmann ist positiv.`, a:`Konklusion: Vordere Kreuzbandruptur (Trauma Ext + IRot; Frauen > Männer: zyklusbedingt + größerer Valguswinkel). Das anteromediale Bündel ist fast immer betroffen.
Untersuchung: Lachmann, Pivot-Shift (vordere Schublade schlecht), MRT, Arthroskopie.
Therapie: Jung & sportlich → eher operativ (i. d. R. Semitendinosusplastik). Eine Totalruptur in der Mitte heilt gar nicht.`},
{t:'knie', q:`Ein Motorradfahrer ist mit gebeugtem Knie gegen das Armaturenbrett geprallt. Im Liegen mit 90° gebeugten Knien sackt die Tibia auf der verletzten Seite nach hinten ab.`, a:`Konklusion: Hintere Kreuzbandruptur (Flex + explosive Translation der Tibia nach dorsal). Absacken = positives Gravity-Sign.
Untersuchung: Gravity-Sign, hintere Schublade, MRT, Arthroskopie. Vorher Frakturausschluss (Tibiakopf, Patella = Red Flag).
Operativ oder konservativ; höhere Erfolgschancen als beim VKB (bessere Durchblutung).`},
{t:'knie', q:`Ein 50-jähriger Fliesenleger hat seit Wochen stechende Schmerzen innen am Knie, vor allem bei Belastung und beim Aufstehen aus der Hocke. Kein Unfall. Steinmann I und McMurray sind innen positiv.`, a:`Konklusion: Verdacht auf degenerative Innenmeniskusläsion (kniebelastender Job; Innenmeniskus häufiger betroffen, weil er mit Lig. collaterale med., med. Kapsel, Semitendinosus und Vastus med. verwachsen ist).
Meniskustests haben schlechte Sensitivität + Spezifität → MRT.
Behandlung degenerativ: konservativer Therapieansatz.`},
{t:'knie', q:`Ein 16-jähriger Fußballer hatte vor einem Jahr eine Patellaluxation nach lateral. Jetzt ist die Kniescheibe beim Drehen erneut herausgesprungen. Er hat ein ausgeprägtes Genu valgum.`, a:`Konklusion: Habituelle Patellaluxation (i. d. R. nach lateral; begünstigt durch Genu valgum, Patella alta, Trochleadysplasie). Apprehension-Test.
Röntgen, um Begleitverletzungen auszuschließen.
Eine erneute habituelle Luxation kann man konservativ kaum verhindern → OP: MPFL-Plastik (Verstärkung der medialen Sicherung). Konservativ begleitend: Propriozeption/Stabi, Vastus med., Patella-Mobi nach medial.`},
{t:'knie', q:`Eine 35-jährige Läuferin hat seit 3 Wochen Schmerzen an der Außenseite des Knies, die nach ca. 5 km Laufen beginnen. Kein Trauma, keine Schwellung.`, a:`Konklusion: Runner's Knee (Tractus-Syndrom): kontrakter Tractus bzw. Tensor, Schmerz am Kniegelenk außen, Druckdolenz der Bursa iliotibialis.
Therapie: Entlastung.
DD: Außenmeniskus, Lig. collaterale laterale (isoliert sehr selten).`},
{t:'knie', q:`Ein Patient hat seit Monaten wechselnde Schmerzen im Knie, ab und zu „knickt das Knie weg“ und es fühlt sich an, als würde kurz etwas einklemmen. Dazwischen hat er tagelang keine Beschwerden.`, a:`Konklusion: Verdacht auf Loose Body: Twinges, federndes EG, Giving way, wechselnde Beschwerdelokalisation, symptomfreie Intervalle.
→ Röntgen: knöchern → Arzt!
Knorpelig: 3 Techniken (Varus Strain, Cyriax in BL, Rocking the Tibia).`},
{t:'knie', q:`Ein 8-jähriges Kind klagt abends über Schmerzen in beiden Beinen, die am nächsten Morgen wieder weg sind. Das passiert unregelmäßig. Kein Trauma, keine Schwellung, das Kind ist beim Spielen fit.`, a:`Konklusion: Passt zu Wachstumsschmerzen (unklare Schmerzen, am nächsten Morgen weg, bis 10 LJ, unregelmäßig, keine Ursache).
Aber: ernsthafte Erkrankung ausschließen! → ärztliche Abklärung, z. B. bei nächtlichem Ruheschmerz an M. Perthes oder Tumore denken.`},
{t:'knie', q:`Eine 70-jährige Patientin hat morgens Anlaufschmerzen im Knie, die Flexion ist stärker eingeschränkt als die Extension. Hinten in der Kniekehle spürt sie eine Spannung, dort ist eine prall-elastische Schwellung tastbar.`, a:`Konklusion: Gonarthrose (Anlaufschmerz, Kapselmuster Flex > Ext) mit Baker-Zyste (zystische Aussackung der dorsalen Kapsel aufgrund von Arthrose/Entzündung).
Die zugrunde liegende Erkrankung sollte therapiert werden: Roll-Gleit-Mobi in Flex & Ext, Traktion/Kompression, Patella-Mobi, aktives Training (Ergometer, Spazieren).`},
{t:'fuss', q:`Ein 24-jähriger Basketballer ist auf dem Fuß eines Gegenspielers gelandet und nach außen umgeknickt. Der Außenknöchel ist geschwollen. Er kann 4 Schritte gehen, hat aber Druckschmerz an der Hinterkante der distalen Fibula.`, a:`Konklusion: Inversions-/Supinationstrauma mit V. a. Läsion von Lig. talofibulare ant./post. + calcaneofibulare. Druckschmerz an der dorsalen distalen Fibula = Ottawa Ankle Rule positiv → Röntgen (Weber-Fraktur bzw. knöchernen Ausriss ausschließen).
Danach: Schubladentest (Anterior Drawer Sign) + Palpation; konservative Behandlung. Heilungsverzögernde Faktoren abklären.`},
{t:'fuss', q:`Ein Skifahrer hat sich bei einem Sturz den Unterschenkel nach innen verdreht. Jetzt hat er Schmerzen am Sprunggelenk, und auch hoch oben an der Außenseite des Unterschenkels. Gehen geht kaum.`, a:`Konklusion: Verdacht auf Syndesmosenverletzung (IRot-Trauma des Unterschenkels), ggf. Maisonneuve-Fraktur (prox. Fibulaschaftfraktur mit Beteiligung von Membrana interossea + Syndesmosebändern).
→ Red Flag: Röntgen inkl. prox. Fibula. Kleiger-Test/Varus-Klick entscheiden über MRT. Maisonneuve i. d. R. operativ.`},
{t:'fuss', q:`Ein 45-jähriger Hobby-Tennisspieler spürt beim Sprint einen Schlag in die Wade, „als hätte ihn jemand getreten“. Der Schmerz ließ schnell nach, aber er kann sich nicht auf die Zehenspitzen stellen.`, a:`Konklusion: Achillessehnenruptur: große Krafteinwirkung (Sehne meist vorgeschädigt), hörbarer Peitschenschlag, Schmerz lässt schnell nach, PF & Zehenspitzenstand nicht möglich.
→ Sofort ärztliche Abklärung.`},
{t:'fuss', q:`Eine Patientin hatte vor 4 Wochen ein Supinationstrauma. Die Bänder sind verheilt, aber sie hat weiterhin lateral am Fuß Schmerzen bei Belastung. Die Mittelfußbeweglichkeit lateral ist fest, ohne Nachfedern.`, a:`Konklusion: Blockierung, oft des Cuboids nach Inversionstrauma (z. T. auch Naviculare). Entsteht durch Traumata oder nicht angepasstes Haltungs-/Bewegungsverhalten.
Behandlung: Manipulation.
Heilungsverzögernde Faktoren mitbedenken (Yellow/Blue Flags, Systemerkrankungen, gelenkige Fehlfunktion …).`},
{t:'fuss', q:`Eine 55-jährige Patientin hat morgens beim ersten Auftreten starke Schmerzen unter der Ferse innen. Es gibt Druckschmerz am proximalen, medialen Kalkaneus, das Längsgewölbe ist abgeflacht.`, a:`Konklusion: Fersensporn bzw. Plantarfasziitis (Abflachung des Längsgewölbes; Schmerzen unter prox./med. Kalkaneus + Druckschmerz).
Überlastungssyndrom → Belastungsreduktion.`},
{t:'fuss', q:`Ein 30-jähriger Bauarbeiter ist vor 2 Tagen ein Stahlträger auf den Vorfuß gefallen. Seitdem schmerzt der Fuß dumpf und diffus, er hat eine Schwellung. Ein Kollege meint, es sei „nur geprellt“.`, a:`Konklusion: Fußwurzel- & Vorfußfrakturen entstehen durch Anpralltrauma & Fallen von Gegenständen → Red Flag, Röntgen (Ottawa: Basis Metatarsale V, Naviculare, 4 Schritte?).
Ohne Fraktur: Bone Bruise möglich (Mikrofraktur der Spongiosa, dumpfer diffuser Knochenschmerz) → 6 Wo ruhigstellen.
Bei zunehmendem Muskelschmerz, Schwellung, Parästhesien: Kompartmentsyndrom bedenken.`},
{t:'fuss', q:`Ein 10-jähriger Junge hat Schmerzen am Fußinnenrand, die beim Laufen zunehmen. Kein Trauma. Druckschmerz über dem Os naviculare.`, a:`Konklusion: Verdacht auf aseptische Knochennekrose: M. Köhler I (Os naviculare). (M. Köhler II betrifft das Köpfchen Os metatarsale II.)
→ Ärztliche Abklärung (Röntgen).`},
{t:'isg', q:`Eine Patientin, die zu enge Hosen und einen breiten Gürtel trägt, beschreibt Kribbeln an der Oberschenkelinnenseite und eine schwächere Adduktion. An welchen Durchtritt denkst du?`, a:`Konklusion: Foramen obturatorium: N. obturatorius (sensibel & motorisch Add) und R. cutaneus (sensibel Oberschenkelinnenseite) → mögliche mechanische Obstruktion.
Abgrenzung: Gürtel und Fettschürze drücken typischerweise auf den N. cutaneus femoris lateralis in der Lacuna musculorum (lateraler Oberschenkel, ohne motorische Ausfälle).`},
);

// ===== Allgemeine Pathologie =====
W.push(
// --- Bindegewebe ---
{t:'bindeg', q:`Welche Funktionen hat das Bindegewebe?`, a:`• Abwehr
• Transport
• Ernährung`},
{t:'bindeg', q:`Fixe vs. mobile Bindegewebszellen: Welche gibt es und was machen sie?`, a:`• Fixe Zellen: Fibroblasten, Fibrozyten, Myofibroblasten (Narbenbildung) → Auf-/Ab- & Umbau der extrazellulären Matrix
• Mobile Zellen: Makrophagen, Leukozyten, Osteoklasten → wandern aus dem Blut ins Gewebe`},
{t:'bindeg', q:`Was ist die Matrix und woraus besteht sie?`, a:`Die Gesamtheit aller Strukturen außerhalb der Zelle: Gerüst, an dem sich Zellen anlagern, binden & Gewebe reparieren.
• Elastische Fasern
• Kollagenfasern`},
{t:'bindeg', q:`Kollagen Typ 1, 2 und 3: Wo kommen sie vor und worauf reagieren sie?`, a:`• Typ 1: in 28 Knochen, Sehnen, Haut → Zug
• Typ 2: hyaliner Gelenkknorpel, Diskus → Druck
• Typ 3: Membrana fibrosa/synovialis, Fibroblasten, Myofibroblasten`},
{t:'bindeg', q:`Physiologische vs. pathologische Crosslinks: Was ist der Unterschied?`, a:`Gehören zu den nicht kollagenen Proteinen (neben Proteoglykanen & GAGs).
• Physiologisch: Wasserstoff → Quervernetzung, bis 4 Wo Wundheilung
• Pathologisch: Lipid (Mobi über Schmerz), Sulfat (Manipulation)`},

// --- Schmerz ---
{t:'schmerz', q:`Wovon hängt ab, ab welcher Reizschwelle Schmerz wahrgenommen wird? Welche Schmerzreize gibt es?`, a:`Reizschwelle abhängig von:
• Aspezifischem Arousal (nicht angepasstes Verhalten des vegetativen NS, z. B. durch Stress, Angst, Schlafmangel …)
• Medikamenten
• Ernährung
Schmerzreize: mechanisch, thermisch, chemisch.`},
{t:'schmerz', q:`Lokaler Schmerz: Definition, primärer und sekundärer Schmerz?`, a:`Schmerzquelle & Wahrnehmung an der gleichen Stelle in BG-Struktur (Nerv = kein BG = kein lokaler Schmerz).
• Primär: IIIb-Fasern → hell, begrenzt auf das Schädigungsgebiet
• Sekundär: IV-Fasern → 5–10 min später, dumpf, Areal größer, Lokalisation nicht möglich`},
{t:'schmerz', q:`Primäre vs. sekundäre Hyperalgesie?`, a:`• Primäre Hyperalgesie: 1) Entzündungsmediatoren wandern ein → lokale Hyperalgesie (erhöhte Schmerzempfindlichkeit) + Vasodilatation; 2) zusätzliche Entzündungsmediatoren (nicht immer) → Problem nach der 2. Phase nicht gelöst?
• Sekundäre Hyperalgesie: Im dorsalen Spinalganglion wird Substanz P ausgeschüttet (in der Peripherie + im Hinterhorn RM) → dadurch Schmerz im gesamten neuroanatomischen Segment`},
{t:'schmerz', q:`Nenne die Merkmale von Referred Pain.`, a:`• Schmerzquelle & Wahrnehmung an unterschiedlichen Stellen
• Bleibt im neuroanatomischen Segment, von dem die ursächlich beschädigte Struktur innerviert wird
• Bleibt in den betroffenen Areae radiculares
• Immer proximal nach distal
• Ausgehend von bindegewebiger Struktur
• Von niedriger nozisensorischer Dichte zu hoher
• Kreuzt nicht die Medianlinie
• Überspringt keine Struktur im neuroanatomischen Segment`},
{t:'schmerz', q:`Wie hängt die Ausbreitung des Referred Pain von der Innervation der Schmerzquelle ab?`, a:`Die nozisensorische Quelle bestimmt das Muster:
• bilateral innervierte Struktur → bilateraler Referred Pain
• unilateral → unilateral
• multisegmental → multisegmental
• monosegmental → monosegmental`},
{t:'schmerz', q:`Wohin strahlt Referred Pain aus L1–S1 aus?`, a:`• L1 und L2: Leiste, ggf. weiter in den med. Oberschenkel
• L3 und L4: prox. ventraler Oberschenkel, ggf. etwas kaudal
• L5: Trochanter major, ggf. lateraler Oberschenkel
• S1: Tuber, ggf. dorsolateraler Oberschenkel`},
{t:'schmerz', q:`Neuropathischer Schmerz und Phantomschmerz: Was ist typisch?`, a:`• Neuropathischer Schmerz: im gesamten Verlauf des Nerven, einschießend & unerträglich
• Phantomschmerz: als weitere Schmerzart im Skript genannt
➕ Ergänzung: Phantomschmerz = Schmerz in einem nicht mehr vorhandenen (amputierten) Körperteil.`},

// --- Flaggen & Wundheilung ---
{t:'wund', q:`Red, Yellow, Blue und Black Flags: Was bedeuten sie?`, a:`• Red Flags: zurück zum Arzt! Bsp.: Neoplasien, zentral-neurologische Erkrankung, Frakturen, Rheuma … Tests: Ottawa Ankle Rules, Klopftest, Sign of the Buttock
• Yellow Flags: psychosoziales Verhaltensmuster, das zur Chronifizierung führen kann; Bsp.: Depressionen, Angst, zu wenig Belastung
• Blue Flags: Arbeitsplatzfaktoren
• Black Flags: finanzielle Faktoren`},
{t:'wund', q:`Wie hängen Flags und eine vegetative Dysfunktion (ASA) zusammen?`, a:`Flags können Auslöser einer vegetativen Dysfunktion sein: ASA = Sympathikus & Parasympathikus sind nicht in einer Homöostase → die Trophik wird schlechter! (Hohe Aktivität des vegetativen NS mit niedriger Selektivität.)
Zeichen: hektisches Erscheinungsbild, niedrige Reizschwelle, schlechte Konzentration, Einschlaf-/Durchschlafstörung, Müdigkeit, trockene Schleimhäute.`},
{t:'wund', q:`Nenne die „Big 5“ der heilungsverzögernden Faktoren.`, a:`• Mechanische Obstruktion
• ASA
• (Gelenkige Fehlfunktion)
• Systemerkrankung & Trophik
• Disposition
• Nicht angepasstes Bewegungs- & Belastungsverhalten`},
{t:'wund', q:`Regeneration, Reparation, Kompensation, Restauration: Was ist der Unterschied?`, a:`• Regeneration: vollständige Heilung mit ursprünglichem Gewebe → nach den Heilungsphasen mit dem Originalzustand vergleichbar, ca. 1 Jahr
• Reparation: Heilung mit Narben oder Ersatzgewebe, z. B. bei Gewebe mit schlechtem adaptivem Vermögen, heilungsverzögernden Faktoren, zu großer Schädigung
• Kompensation: keine Heilung möglich, z. B. Arthrose; körpereigen (z. B. Osteophytenbildung) oder therapeutisch (Erarbeitung aktiver Kompensationsmechanismen)
• Restauration: normale Prozesse von Zellabbau, Zellteilung, Zellaufbau …`},
{t:'wund', q:`Entzündungsphase: Dauer und was passiert in der vaskulären und zellulären Phase?`, a:`Entzündungsphase: 5–7 Tage.
• 1.–2. Tag, vaskuläre Phase: Vasokonstriktion (Blutung stoppen), Gerinnung; Entzündungszeichen durch Vasodilatation (Schmerz durch Prostaglandin); primärer & sekundärer Schmerz + primäre & sekundäre Hyperalgesie; pH-Wert ↑; Leukozyten bauen verletztes Gewebe ab; Myofibroblasten stellen Kollagen Typ 3 her
• 3.–5. (7.) Tag, zelluläre Phase: BG-Verschluss der Wunde; Myofibroblasten & Fibroblasten ↑ → Produktion Kollagen Typ III ↑; Makrophagen nehmen ab; Belastbarkeit gering = Immobilisation! (Weil: wenig Proteoglykane → binden Kollagen)`},
{t:'wund', q:`Proliferationsphase: Dauer und Merkmale?`, a:`7.–21. Tag.
• Schmerzen nehmen ab; Monozyten, Lymphozyten und Makrophagen nehmen ab
• Myofibrozyten & Fibrozyten vermehrt anwesend
• Neubildung (Proliferation) von Kollagen durch Myofibroblasten
• Aktiv/passiv Bewegen zum Ende schmerzfrei, Roll-Gleiten zur Faserausrichtung
• KEIN Sport`},
{t:'wund', q:`Konsolidierungsphase: Dauer und Merkmale?`, a:`21.–60. Tag.
• Schmerzfreiheit, Stabilisierung von Kollagen = Umwandlung Typ III in I
• Kaum noch Myofibroblasten, viele Fibroblasten
• „Fühlt sich an wie fit“ → Belastung steigern, z. B. Joggen, aber kein Kontaktsport
• Endgradige Mobi für volle Belastbarkeit; physiologische Crosslinks & pathologische lösen (Sulfat: Mobi über Schmerz, Lipid: Manipulation laut Skript)
• Kontrakturen müssen beseitigt werden`},
{t:'wund', q:`Umbauphase: Dauer und Merkmale?`, a:`60.–360. Tag.
• Bis 120. Tag ca. Kollagensynthese, Sportfähigkeit wird wieder erreicht
• Ab ca. 150. Tag Kollagen Typ I
• Bei wenig Mobi: Kontrakturen schwierig zu lösen`},
{t:'wund', q:`Was ist wichtig, wenn ein Patient nach der Proliferationsphase noch Schmerzen hat?`, a:`Nach der Proliferation noch Schmerzen → heilungsverzögernde Faktoren abklären!
(Er sollte im Alltag schmerzfrei sein, evtl. in der Therapie noch etwas.)`},

// --- Einteilung der Pathologie ---
{t:'einteil', q:`Knöchern-kongenitale Erkrankungen: Was gilt allgemein?`, a:`• Können genetisch bedingt sein oder Umwelt-/Krankheitseinflüssen zugrunde liegen
• Verursachen klinisch primär keine Beschwerden; Beschwerden erst ab der 4. Lebensdekade
• Treten gehäuft auf
• Können Erkrankungen negativ beeinflussen + heilungsverzögernder Faktor
• Hinweis: übermäßig starke Behaarung an untypischen Körperstellen, z. B. LWS bei Spina bifida
• Röntgen, um sicherzustellen; OP nur bei Extremen
• Unphysiologische Heilung? → Abklärung heilungsverzögernder Faktoren`},
{t:'einteil', q:`Traumatische Erkrankungen: Definition und Traumaanalyse?`, a:`Einmalige Überschreitung der aktuellen Belastbarkeit des Gewebes.
• Regionen mit verringerter Belastbarkeit (z. B. durch Entzündungen) → reicht ein inadäquates Trauma (z. B. bei Osteoporose)
• Traumaanalyse: Was? Wo? Wann? Richtung/Größe/Geschwindigkeit der Kraft? Krepitation? Vergleichbare Traumen in der Vergangenheit? Vorschädigung?
• Je nach Schwere konservativ oder operativ
• Einteilung Frakturen: AO-Klassifikation`},
{t:'einteil', q:`Entzündliche Erkrankungen (rheumatisch): seropositiv vs. seronegativ, HLA?`, a:`Anzeichen = Red Flag.
• Bestimmte Merkmale der Zelloberflächenmembran können Autoimmunerkrankungen begünstigen: HLA (z. B. Bechterew)
• Seropositiv: Antikörper im Blut
• Seronegativ: keine Antikörper → bestimmte Symptome: Gelenkschmerz, Veränderung der Haut/Auge/Organe …
• Ändert nichts an der Therapie
• Röntgen als wichtiger Bestandteil der Diagnose
• Wechsel zwischen Schüben (Entzündungswerte im Blut erhöht: CRP, Immunglobuline G) & Remission`},
{t:'einteil', q:`Wie entsteht eine Autoimmunerkrankung (Ablauf der Immunabwehr)?`, a:`Geht oft mit vorangegangener Virusinfektion einher.
1. Ortsgebundene Makrophage erkennt Antikörper (Antigen) → entweder eliminiert sie ihn (Immunabwehr endet erfolgreich) oder
2. sie kann ihn nicht eliminieren → leitet Information über Botenstoffe (Zytokine) weiter an T-Lymphozyten (dabei Tumornekrosefaktor + Interleukin)
3. T-Lymphozyt schickt den Auftrag zur Makrophage zurück oder leitet über Zytokine an B-Lymphozyten weiter
4. B-Lymphozyten produzieren bestimmte Antikörper; diese markieren Antigene & hemmen sie in ihrer Funktion
5. Antikörper & Immunglobulin G aktivieren die Entzündung + TNF + Interleukin aktivieren die Abwehr
Autoimmunerkrankung: wenn B-Lymphozyten nicht nur Antigene, sondern körpereigene Zellen markieren.`},
{t:'einteil', q:`Welchen Einfluss haben Prostaglandin I, II und III auf die Entzündung?`, a:`• Prostaglandin I: hemmt Entzündung & fördert Gerinnung (Nachtkerzenöl + Fischöl)
• Prostaglandin II: fördert Entzündung & hemmt Gerinnung (Milchprodukte, Fleisch, Fisch, Omega-6-Fettsäuren, z. B. Rapsöl & Sonnenblumenöl)
• Prostaglandin III: hemmt Prostaglandin II (Lachs + Atlantischer Hering)`},
{t:'einteil', q:`Postinfektiöse Erkrankungen: Beispiel, Ursache, Anzeichen?`, a:`Bsp.: Sepsis.
• Durch endogene oder exogene Keime
• Anzeichen: vorangegangene Infektion + gerötete/schmerzhafte Regionen; Schmerzen halten nachts an & werden bei Belastung schlimmer; ggf. Schon- & Fehlhaltung`},
{t:'einteil', q:`Degenerative Erkrankungen: wer, Risikofaktoren, Symptome?`, a:`• I. d. R. ab 50 LJ
• Risikofaktoren: knöchern-kongenitale Erkrankung, Alter, Beruf, Traumata
• Verläuft progredient
• Symptome: morgendlicher Anlaufschmerz, belastungsabhängiger Schmerz, eingeschränkte Gelenkfunktion durch Kapselkontraktion (KM), verändertes EG
• In der WS nicht durch die o. g. Symptome zu diagnostizieren → Röntgen!`},
{t:'einteil', q:`Neoplastische Erkrankungen: Definition und Symptome (Red Flag)?`, a:`Neubildung von Gewebe durch fehlgeleitetes Zellwachstum; benigne oder maligne. Maligne Tumore neigen zur Metastasierung über Blut oder Lymphbahn.
Symptome (Red Flag):
• Nachtschweißigkeit
• Ungewollter Gewichtsverlust
• Bewegungsunabhängiger Schmerz
• Fieber, subfebrile Temperatur
• Genetische Neoplasie
• Vorangegangene Neoplasie`},
{t:'einteil', q:`Osteosarkom vs. Ewing-Sarkom?`, a:`• Osteosarkom: maligner Tumor, der seine Zellen direkt im Knochen bildet; häufigster Primärtumor im Knochen; aggressives Wachstum, ggf. Metastasen in der Lunge
• Ewing-Sarkom: Stammzellentumor; Kinder & junge Erwachsene (12–17 LJ); intermittierende Schmerzen, die nachts anhalten & bei Bewegung zunehmen`},
{t:'einteil', q:`Funktionsstörungen: Was untersuchst du aktiv und passiv?`, a:`• Bewegungsbereitschaft, Qualität, Schmerz, Bewegungsausmaß, EG (Seitenvergleich)
• WS: ein- & dreidimensional untersuchen`},
{t:'einteil', q:`Hypo- und Hyperfunktion im Gelenk: Welche Formen gibt es?`, a:`Hypofunktion:
• Hypomobilität: Kontraktur der Kapsel durch Alter, Verletzungen, Entzündungen, Immobilisation …
• Blockierung
• Versteifung
Hyperfunktion:
• Hypermobilität: physiologisch (kann muskulär stabilisiert werden, z. B. durch Anpassung vom Sport, ARot GHG Tennis) oder pathologisch (durch Fehl-/Überbelastung, Trauma …)
• Instabilität
• Luxation`},
{t:'einteil', q:`Hypo- und Hyperfunktion der Muskulatur?`, a:`Hypofunktion: Verkürzung, Spastik, Kraftverlust, Lähmung, Koordinationsstörung.
Hyperfunktion: unausgeglichene Kraft zwischen Synergist & Antagonist.`},

// --- Autoimmunerkrankungen ---
{t:'auto', q:`M. Crohn: Was ist das, wo und welche Symptome?`, a:`• Chronisch entzündliche Darmerkrankung
• Gesamter Verdauungstrakt kann betroffen sein, aber insb. Dick- & Dünndarm (Colitis ulcerosa: nur Dickdarm)
• Symptome: Durchfall + Schmerzen (C. U.: Schleim)
• Schübe & Remissionen; kann genetisch bedingt sein; in zivilisierten Ländern eher`},
{t:'auto', q:`M. Crohn: Gelenkbeteiligung (Typ I und II) und ISG?`, a:`• Typ I: asymmetrische Beteiligung von < 5 Gelenken; Gelenkbeschwerden zeitgleich zum Schub
• Typ II: symmetrische Beteiligung von > 5 Gelenken; unabhängig vom Schub
• Morgendliche ISG-Beschwerden, die sich bei Bewegung bessern (wie Bechterew!)
• Calcium & Vitamin D kann der Darm nicht vernünftig aufnehmen → Osteoporose-Risiko
• Weitere Symptome: Hautveränderung & Aphten & Augenentzündungen`},
{t:'auto', q:`Welche Verlaufstypen hat M. Crohn?`, a:`• Entzündlicher Typ: Durchfall, Fieber, erhöhte Entzündungswerte
• Stenosierender Typ: entwickelt entzündliche Stenosen; kann operiert werden
• Penetrierender Typ: entwickelt Fisteln, bei Pat., die die Erkrankung lange haben`},
{t:'auto', q:`Colitis ulcerosa: Merkmale und Abgrenzung zur B-Symptomatik?`, a:`• CED, nur Dickdarm
• Zu Beginn unspezifische Beschwerden (z. B. vermehrter Stuhlgang)
• Später: Durchfall mit Schleim & Blutungen, Krämpfe
• Während des Schubes oft Appetitlosigkeit, Übelkeit & dadurch Gewichtsverlust → Abgrenzung zur B-Symptomatik!
• Entwickeln oft Anämie`},
{t:'auto', q:`M. Bechterew: Symptome, Diagnostik, Verlauf?`, a:`• Tief sitzender Rückenschmerz, v. a. morgens, wird bei Bewegung besser (wie bei M. Crohn)
• Zusätzlich Entzündungen großer Gelenke/Sehnen/Augen/Darm
• WS versteift
• Blutuntersuchung: HLA-B27 (vererbbar)
• Verläuft schubartig: während des Schubs Schmerz → wenig Bewegung → Versteifung schreitet fort
• Röntgen: „buntes Bild“`},
{t:'auto', q:`Psoriasis-Arthritis: Was ist typisch und welche Formen gibt es?`, a:`• Betrifft Haut & Gelenke (i. d. R. erst Haut, dann Gelenke); Gelenke oft asymmetrisch
• Schuppenflechte als Risikofaktor; oft Juckreiz, Spannungsgefühl, Tüpfelnägel
Formen:
• Asymmetrische oligoartikuläre Arthritis: < 5 Gelenke, „Wurstfinger“
• Symmetrische: mehrere Gelenke
• Distale Interphalangeale: Endgelenke der Finger
• Spondylitis: WS
• Arthritis mutilans: kleine Gelenke`},
{t:'auto', q:`Rheumatoide Arthritis und M. Reiter: Was musst du wissen?`, a:`• Rheumatoide Arthritis: seronegativ + seropositiv; oft Finger bzw. kleine Gelenke betroffen
• M. Reiter: seronegativ; meist durch Chlamydien, selten durch Salmonellen; Trias: Arthritis (Gelenkentzündung) + Bindehautentzündung + Urethritis; HLA-B27; Behandlung durch Antibiose`},
);
F.push(
{t:'schmerz', q:`Ein Patient hat sich vor 20 Minuten mit dem Hammer auf den Daumen geschlagen. Erst war der Schmerz hell und genau an der Stelle, jetzt ist er dumpf, breiter und schwer zu lokalisieren. Wie erklärst du das?`, a:`Konklusion: Lokaler Schmerz (Schmerzquelle & Wahrnehmung an der gleichen Stelle in einer BG-Struktur).
• Primärer Schmerz über IIIb-Fasern: hell, begrenzt auf das Schädigungsgebiet
• Sekundärer Schmerz über IV-Fasern: 5–10 min später, dumpf, Areal größer, Lokalisation nicht möglich`},
{t:'schmerz', q:`Ein Patient zeigt auf einen Schmerz in der Leiste, der etwas in den medialen Oberschenkel zieht. Die Hüfte ist in allen Tests unauffällig. Woran denkst du?`, a:`Konklusion: Referred Pain aus L1/L2 (Leiste, ggf. weiter in den med. Oberschenkel). Referred Pain bleibt im neuroanatomischen Segment der geschädigten Struktur, läuft von proximal nach distal und von niedriger zu hoher nozisensorischer Dichte.
→ Hochlumbale Strukturen untersuchen (Facetten, Diskus, Duralärmel L1/L2).
Bei Leistenschmerz außerdem an Hernien, bei Frauen gynäkologische und bei Männern urologische Ursachen denken.`},
{t:'wund', q:`Eine Patientin hatte vor 5 Wochen einen Muskelfaserriss in der Wade. Sie hat im Alltag immer noch deutliche Schmerzen. Seit dem Unfall schläft sie schlecht, ist gestresst wegen ihres Jobs und hat Angst, sich wieder zu verletzen.`, a:`Konklusion: Nach 5 Wochen (Konsolidierungsphase, 21–60 Tage) sollte sie im Alltag schmerzfrei sein. Noch Schmerzen nach der Proliferation → heilungsverzögernde Faktoren abklären!
Hier: Yellow Flags (Angst), Blue Flags (Job), Hinweise auf ASA (Schlafstörung, Stress → schlechtere Trophik).
Big 5 prüfen: mechanische Obstruktion, ASA, Systemerkrankung & Trophik, Disposition, nicht angepasstes Bewegungs-/Belastungsverhalten.`},
{t:'wund', q:`Ein Fußballer hatte vor 10 Tagen eine Bandverletzung am Sprunggelenk. Er fühlt sich fast fit und will am Wochenende wieder spielen. In welcher Heilungsphase ist er und was empfiehlst du?`, a:`Konklusion: Proliferationsphase (7.–21. Tag): Schmerzen nehmen ab, Neubildung von Kollagen (Typ III) durch Myofibroblasten. Das Gewebe ist noch nicht belastbar.
Empfehlung: aktiv/passiv bewegen bis zum Ende schmerzfrei, Roll-Gleiten zur Faserausrichtung, KEIN Sport.
Belastungssteigerung (z. B. Joggen, aber kein Kontaktsport) erst in der Konsolidierungsphase ab Tag 21; Sportfähigkeit in der Umbauphase.`},
{t:'einteil', q:`Ein 15-jähriger Junge hat seit Wochen Schmerzen im Oberschenkel, die nachts anhalten und bei Bewegung zunehmen. Kein Unfall. Er hatte zuletzt leicht erhöhte Temperatur.`, a:`Konklusion: Verdacht auf neoplastischen Prozess, z. B. Ewing-Sarkom (Stammzellentumor, Kinder & junge Erwachsene 12–17 J., intermittierende Schmerzen, die nachts anhalten & bei Bewegung zunehmen). Subfebrile Temperatur = B-Symptomatik.
→ Red Flag, sofort zum Arzt.`},
{t:'einteil', q:`Eine 62-jährige Patientin hat morgens Anlaufschmerzen im Knie, die bei Belastung zunehmen. Die Flexion ist eingeschränkt, das Endgefühl verändert. Kein Trauma, keine Entzündungszeichen. Welche Pathologie-Kategorie passt?`, a:`Konklusion: Degenerative Erkrankung (i. d. R. ab 50 J., progredient; morgendlicher Anlaufschmerz, belastungsabhängiger Schmerz, eingeschränkte Gelenkfunktion durch Kapselkontraktion = Kapselmuster, verändertes EG). Hier: Gonarthrose.
Abgrenzung: Entzündlich (Rheuma) hätte Schübe & Remissionen, Entzündungszeichen; postinfektiös eine vorangegangene Infektion, Nachtschmerz, gerötete Regionen.`},
{t:'einteil', q:`Ein Patient berichtet, dass er vor einem Jahr nach einem Sturz eine Schulterverletzung hatte. Jetzt ist er nach einer geringen Belastung wieder verletzt. Welche Fragen stellst du in der Traumaanalyse?`, a:`Konklusion: Traumatisch = einmalige Überschreitung der aktuellen Belastbarkeit. Bei verringerter Belastbarkeit (z. B. Entzündung, Osteoporose, Vorschädigung) reicht ein inadäquates Trauma.
Traumaanalyse: Was? Wo? Wann? Richtung/Größe/Geschwindigkeit der Kraft? Krepitation? Vergleichbare Traumen in der Vergangenheit? Vorschädigung?
Frakturen: Einteilung nach AO; je nach Schwere konservativ oder operativ.`},
{t:'auto', q:`Ein 28-jähriger Mann hat seit Monaten tiefe Rückenschmerzen, vor allem morgens, die bei Bewegung besser werden. Zusätzlich hat er seit einigen Wochen Durchfall und Bauchschmerzen in Schüben.`, a:`Konklusion: Morgendliche, sich bei Bewegung bessernde ISG-/Rückenbeschwerden + schubweiser Durchfall & Schmerzen → Verdacht auf M. Crohn mit Gelenkbeteiligung. DD: M. Bechterew (gleiches Schmerzmuster; Entzündungen großer Gelenke/Augen/Darm, HLA-B27).
→ Ärztliche Abklärung (Entzündungswerte, ggf. HLA-B27, Röntgen/MRT). Bei M. Crohn auch an Osteoporose denken (Calcium/Vitamin D wird schlecht aufgenommen).`},
{t:'auto', q:`Eine 35-jährige Patientin hat einen geschwollenen „Wurstfinger“ und Schmerzen in drei Gelenken, asymmetrisch verteilt. Sie hat seit Jahren Schuppenflechte und Tüpfelnägel.`, a:`Konklusion: Psoriasis-Arthritis, Form asymmetrische oligoartikuläre Arthritis (< 5 Gelenke, „Wurstfinger“). Schuppenflechte ist Risikofaktor, i. d. R. erst Haut, dann Gelenke.
→ Entzündliche Erkrankung = Red Flag → Arzt (Rheumatologe). Keine Manipulation während eines Schubs.`},
{t:'auto', q:`Ein 24-jähriger Mann hat seit einer Woche ein geschwollenes Knie, gerötete Augen und Brennen beim Wasserlassen. Vor drei Wochen hatte er eine Harnwegsinfektion.`, a:`Konklusion: Trias aus Arthritis + Bindehautentzündung + Urethritis → Verdacht auf M. Reiter (seronegativ, meist durch Chlamydien, selten Salmonellen, HLA-B27).
→ Red Flag, Arzt: Behandlung durch Antibiose.`},
{t:'auto', q:`Eine Patientin mit bekannter Colitis ulcerosa hat 4 kg abgenommen und fühlt sich schlapp. Ist das eine B-Symptomatik?`, a:`Konklusion: Nicht unbedingt. Während eines Schubes haben Patienten mit Colitis ulcerosa oft Appetitlosigkeit, Übelkeit & dadurch Gewichtsverlust; sie entwickeln oft eine Anämie (→ Schlappheit). Das muss von der B-Symptomatik abgegrenzt werden.
Nachfragen: Fällt der Gewichtsverlust mit einem Schub zusammen? Nachtschweiß, Fieber, bewegungsunabhängiger Schmerz? Im Zweifel ärztlich abklären.`},
);

// ===== Pathologie BWS =====
W.push(
{t:'bwspatho', q:`Segmentationsstörungen der BWS: komplett vs. inkomplett?`, a:`Ausbleibende oder nicht komplett vollzogene Segmentation des Mesenchyms der WS.
• Komplett = Blockwirbel: monosegmental oder multisegmental (ventral: kyphotische Fixierung, oder vertikal). MT: keine Bewegung auf dem Segment + hartes Ende
• Inkomplett: Skoliose, pathologische Kyphose & Lordose; unilateral + multisegmental → Skoliosen`},
{t:'bwspatho', q:`Formationsstörungen der BWS: Was ist das und welche Befunde sind möglich?`, a:`Fehlanlagen der Wirbel → seitlicher Defekt eines oder mehrerer Wirbel; von kleinen Formvarianten bis zur Asomie (Ausbleiben eines Wirbels).
Mögliche Befunde:
• Solitäre laterale Halbwirbel → Skoliosen
• Solitäre ventrale Halbwirbel → Kyphosen`},
{t:'bwspatho', q:`Thorakale Spondylolyse & Spina bifida: Wie relevant sind sie?`, a:`Können in der gesamten WS vorkommen, relevant sind sie aber an der LWS!`},
{t:'bwspatho', q:`Kongenitale Skoliose: Ursache, Einordnung, Therapie?`, a:`• Folge multipler Formations-/Segmentationsstörungen
• Gehört zu den symptomatischen Skoliosen, also mit bekannter Ursache (nur ca. 15 % haben Ursachen)
• Kräftigung Rumpf + Mobi
• OP ist bei kongenitalen wahrscheinlicher als bei idiopathischen`},
{t:'bwspatho', q:`Kapselläsion der BWS: Ursache und Symptom?`, a:`Selten.
• Falsch durchgeführte Manipulation
• Begleitverletzung, z. B. nach Sturz
• Schmerz bei homonymer Ext`},
{t:'bwspatho', q:`BWS-Frakturen: Arten, Ursachen, Behandlung?`, a:`Red Flag!
• Kompression: Sturz aus großer Höhe
• Rotation: Sturz Motorrad/Fahrrad
• Distraktion: Verkehrsunfälle in Flex/Ext
• Inadäquat: z. B. Osteoporose
Oft einhergehend mit Sternum- oder Rippenverletzungen oder Organbeteiligung.
Stabile Frakturen konservativ, instabile operativ.`},
{t:'bwspatho', q:`Bandscheibenläsionen und Luxationen an der BWS?`, a:`• BS-Läsionen: isoliert sehr selten; wenn, dann in Verbindung mit Frakturen nach z. B. Verkehrsunfällen (Distraktions- & Rotationsverletzung); es besteht Luxationsgefahr
• Luxationen: wenn, dann in Verbindung mit Frakturen nach Verkehrsunfällen; oft in Kombi mit Rippenfrakturen; Luxation bei horizontaler BS-Ruptur oder dislozierter Fraktur`},
{t:'bwspatho', q:`Entzündliche Erkrankungen der BWS: rheumatisch vs. postinfektiös?`, a:`• Rheumatisch: Spondylarthritiden wie Bechterew, Reiter, M. Crohn, Colitis ulcerosa; Schübe & Remission; multiple Regionen; Gelenke, Muskeln, Faszien
• Postinfektiös: postinfektiöse Osteomyelitis; persistierender Schmerz, der bei Belastung schlimmer wird; geschwollene, gerötete, warme Gelenke (an der WS schwer zu erkennen); zurückliegender Infekt/Wunden/OP; endogene & exogene Keime`},
{t:'bwspatho', q:`Thorakale Spondylarthrose: Häufigkeit, Symptome, Untersuchung?`, a:`= Facettengelenksarthrose; oft durch Haltungsinsuffizienzen, entzündliche/posttraumatische Folgen, kongenitale Erkrankungen.
• Thorakal seltener als lumbal & zervikal → weniger Belastung + bessere Sicherung durch die Rippen
• I. d. R. lokale, belastungsabhängige Beschwerden
• Untersuchung: homonyme Ext → in der klinischen Untersuchung nicht sicher abzugrenzen von der Osteochondrosis intervertebralis
• Ansonsten „typische Arthrosebeschwerden“ + Referred Pain aus Facetten: unilateral, multisegmental (3 Segmente)`},
{t:'bwspatho', q:`Warum ist die thorakale Osteochondrose/BS-Degeneration selten?`, a:`Die thorakale BS ist durch weniger Bewegungsreize schlechter durchblutet + hat eine geringe Höhe → selten!`},
{t:'bwspatho', q:`Thorakale Bandscheibenpathomorphologie: Wer, Merkmale, Symptome?`, a:`• Eher ältere Patienten
• Thorakale BS ist durch weniger Bewegungsreize schlechter durchblutet + geringe Höhe + bindet weniger Wasser
• Ein BS-Staging wie an der LWS gibt es nicht
• Patienten sind ggf. asymptomatisch oder haben stechende lokale Schmerzen mit Verschlimmerung bei Ext`},
{t:'bwspatho', q:`Warum ist eine thorakale Radikulopathie selten und wie äußert sie sich, wenn sie auftritt?`, a:`Thorakal gibt es keine Nerven im lateralen Rezessus: Die Spinalnerven verlaufen direkt nach lateral/kaudal zum nächsten Foramen intervertebrale und treten noch im Foramen aus → können nicht von tiefer liegenden BS tangiert werden.
Wenn doch: interkostale Parästhesien bzw. Taubheit & neuropathischer Schmerz im Sinne einer Interkostalneuralgie.`},
{t:'bwspatho', q:`Welche Red Flag gibt es bei spontanen thorakalen Schmerzen?`, a:`Spontan auftretende zentrale thorakale Schmerzen → osteoporotische Fraktur!`},
{t:'bwspatho', q:`Neoplastische Erkrankungen BWS: Warnzeichen und Knochentumore?`, a:`Red Flag:
• Unerklärliche Schmerzen & Schwellung
• B-Symptomatik: ungewollter Gewichtsverlust, subfebrile Temperatur, Nachtschweißigkeit
Knochentumore: primär Tumore selten, öfter hämatogene Metastasierung.
Organtumore in der Thoraxregion können unklare Schmerzen im Bereich BWS/Thorax zeigen.`},
{t:'bwspatho', q:`Lungenkarzinom: Symptome und Hauptrisikofaktor?`, a:`• In frühen Stadien oft unspezifisch
• Später: chronischer Husten, rezidivierende Erkältungen, Hämoptysen, Atemnot, Trommelschlägelfinger/Uhrglasfinger
• Hauptrisikofaktor: Rauchen!`},
{t:'bwspatho', q:`Pancoast-Tumor: Was ist das und welche Symptome?`, a:`Lungenspitzentumor! = peripheres Bronchialkarzinom im Bereich der Lungenapex.
• Schmerzen im Bereich der Rippen und in der Schulter- & Oberarmregion
• Unklare Parästhesien oder Dysästhesien im Unterarm!
• Obere Einflussstauung
• Horner-Syndrom: Miosis (Engstellung Pupille), Ptosis (herabhängendes Augenlid), Enophthalmus (Einsinken des Augapfels in die Orbitahöhle) → immer Red Flag!
• Gefahr: Durchbrechen der Pleura mit Infiltration des Plexus brachialis, der WS oder Rippen`},
{t:'bwspatho', q:`Wann entsteht beim Pancoast-Tumor ein Horner-Syndrom und worauf musst du achten?`, a:`Nur bei infiltrativem Wachstum mit Affektion des Ganglion stellatum (Nervenknoten des sympathischen Nervensystems).
CAVE: Ohne Horner-Syndrom entsprechen die Symptome einem TOCS!`},
{t:'bwspatho', q:`Pankreas- und Magenkarzinom: Früh- und Spätsymptome?`, a:`Pankreas:
• Frühphase oft aspezifisch/unspezifisch: Oberbauchschmerz, Appetitmangel oder Gewichtsabnahme, Rückenschmerzen
• Spätphase: Ikterus, Schmerzen durch nervale Tumorinfiltration
• Wird oft zu spät erkannt → hohe Todesrate
Magen:
• Frühphase oft aspezifisch/unspezifisch
• Später: anhaltende Bauchschmerzen, Appetitverlust, Gewichtsabnahme`},
{t:'bwspatho', q:`Tumore des Herzens: Was musst du wissen?`, a:`• Primärtumore selten, maligne enden fast immer tödlich
• Symptome: B-Symptomatik, Husten, Herzgeräusche, Brustenge, Brustschmerz, Atemnot`},
{t:'bwspatho', q:`Funktionsstörungen der BWS: Besonderheiten, Restriktion und Blockierung?`, a:`• Ausrichtung der Facettengelenke von dorsal/kaudal nach ventral/kranial, variiert durch individuelle Ausprägung von Kyphosen
• Geringere Bewegungsamplitude aufgrund von Rippen & Sternum als in der LWS
• Restriktion: festeres 3-D-Ende in Flex/Ext im Seitenvergleich + geringes Nachfedern → Behandlung 3D-Mobi
• Blockierung: festeres 3-D-Ende + kein Nachfedern → Behandlung Manipulation
Entstehen durch Immobilisation, Folge von Traumata, postinfektiös, degenerativ.
Die Inter-Rater-Reliabilität der segmentalen Untersuchung ist schlecht.`},
{t:'bwspatho', q:`Warum darf man an der BWS bei Älteren nur in Flexion manipulieren?`, a:`CAVE: Bei Ext/Rot kommt die A. von Adamkiewicz (Blutversorgung des thorakalen Myelons) auf Zug → Manipulation (bei Älteren) nur in Flex! (Gap in BL)`},
{t:'bwspatho', q:`Idiopathische Skoliose: Häufigkeit, Prognose, Befund, OP-Indikation?`, a:`• Ca. 85–90 % sind idiopathisch
• Je früher der Krankheitsbeginn, desto schlechter die Prognose
• I. d. R. asymptomatisch & Zufallsbefund zw. 10 & 12 LJ
• Rotationsstellung in Richtung der Konkavität, Rippenbuckel, Schulterhochstand auf der konvexen Seite
• Starke Ausprägung: mögliche kardiopulmonale oder abdominale Störung
• OP bei Abweichung lumbal > 35° & thorakal > 50°`},
{t:'bwspatho', q:`M. Scheuermann: Ursache, Klinik, Pathomechanismus?`, a:`• Häufigste WS-Erkrankung bei Jugendlichen; i. d. R. multifaktoriell vererbte Disposition + begünstigt durch Haltungsinsuffizienzen/sportliche Überlastung
• Zumeist ohne Klinik; Jungs > Mädchen
• Belastungsabhängige lokale Schmerzen + Myalgie; lumbale & zervikale Überlastungssyndrome
• Vermehrte BWS-Kyphose!
• Wachstumsstörung der ventralen hyalinen Deckplatten an einem oder mehreren WK, i. d. R. thorakal/thorakolumbal
• Im Verlauf: Höhenabnahme + Eindringen von BS-Material in die Spongiosa der WK → wird nach & nach von sklerotischem Saum umgeben = Schmorl'sche Knötchen
• Durch den Verlust von BS-Material: mehr Kyphose
• Heilt i. d. R. bis zum 18. LJ aus`},
{t:'bwspatho', q:`M. Forestier vs. M. Bechterew: Wie unterscheiden sie sich?`, a:`M. Forestier = diffuse idiopathische Skeletthyperostose → Versteifung der WS durch Spangenbildung, insb. BWS.
• Idiopathisch, dickere Leute eher, > 60 Jahre, Risikofaktor Diabetes
• Unspezifische Schmerzen, Steifigkeit, Kyphose, Tendinosen Kalkaneus & Becken
Im Vergleich Bechterew:
• Schübe & Remissionen
• Organbeteiligung & Auge beteiligt
• Leitsymptomatik: morgendlicher, tiefsitzender Rückenschmerz`},
{t:'bwspatho', q:`Thorakale Hernien: Wo und welche Symptome?`, a:`Thorakal: epigastrische Hernien (i. d. R. Linea alba).
Oberbauchschmerz bei Niesen, Husten, Pressen.`},
{t:'bwspatho', q:`Thorakales Aortenaneurysma (TAA): Risikofaktoren und Symptome?`, a:`• Risikofaktoren: Bluthochdruck, Adipositas, Bewegungsmangel, Rauchen & Alkohol; überwiegend > 65 J.
• Frühphase oft asymptomatisch
• Später: Brustschmerz, Schmerz zw. Scapulae, Husten & Heiserkeit, Atemnot
• Dissektion: plötzlich starke Brustschmerzen
• Arterieller Verschluss: 6 P's`},
{t:'bwspatho', q:`Bauchaortenaneurysma (AAA): Risikofaktoren und Symptome?`, a:`• Risikofaktoren: Übergewicht, Rauchen, RR, > 65 J.
• 4× häufiger als thorakal
• Frühphase: oft asymptomatisch
• Später: thorakolumbale Schmerzen, Schmerzen in den Oberschenkeln
• Dissektion: starke, stechende thorakolumbale Schmerzen → lebensbedrohlich
• Arterieller Verschluss: 6 P's
DD: degenerative Retrolisthese mit Druck auf beide Duralärmel S1!`},
{t:'bwspatho', q:`Was sind die 6 P's beim arteriellen Verschluss?`, a:`• Pain (Schmerz)
• Pulselessness (Pulslosigkeit)
• Paleness (Blässe)
• Prostration (Erschöpfung)
• Paresthesia (sensible Störung/Ausfall)
• Paralysis (motorische Störung/Ausfall)`},
);

// ===== Pathologie Rippen & Sternum =====
W.push(
{t:'rippen', q:`Wie artikulieren die Rippen mit der Wirbelsäule (Kostovertebral- und Kostotransversalgelenke)?`, a:`12 Rippenpaare.
• 1., 11., 12. Rippe: Kontakt mit dem gleichnamigen Brustwirbel
• 2.–10. Rippe: artikulieren mit der Fovea costalis inf. des obenliegenden Wirbels, der Fovea costalis sup. des gleichnamigen Wirbels & der dazwischenliegenden BS → daraus gehen die Art. capitis costae (Kostovertebralgelenke) hervor
• Alle Rippen artikulieren zusätzlich mit dem homolateralen Proc. transversus des gleichnamigen Wirbels → Art. costotransversaria
• Die kostotransversale Gelenkausrichtung verändert sich zw. Rippen 6 & 7 von kranial nach kaudal!`},
{t:'rippen', q:`Wie verlaufen die Rippen und wie sind sie mit dem Sternum verbunden?`, a:`• Die 1. Rippe verläuft unmittelbar vom Proc. transversus nach ventral, die weiteren zunehmend nach lateral/kaudal
• 1.–7. Rippe: eigener Gelenkknorpel zum Sternum (Costae verae)
• Knorpel der 8.–10. Rippe verbinden sich & gehen gemeinsam zum Sternum (Costae spuriae)
• 11. & 12. Rippe: keine Verbindung zum Sternum
• In der LWS: rudimentäre Procc. costales`},
{t:'rippen', q:`Wie ist das Sternum aufgebaut?`, a:`• Manubrium mit jeweils einer Gelenkfläche re & li zur Clavicula + zur ersten Rippe
• Zw. Manubrium & Corpus: Gelenkfläche zur 2. Rippe
• Kaudal: Proc. xiphoideus`},
{t:'rippen', q:`Trichterbrust: Ursache, Begleiterscheinungen, Symptome, MT?`, a:`Einziehung des Sternums mit individueller Ausprägung; im Säuglingsalter nur flach, später symmetrisch oder asymmetrisch.
• Ursache: Veränderung der Knorpelverbindung zum Sternum und Einziehung des Proc. xiphoideus (verwächst dann mit dem Diaphragma)
• Oft kombiniert mit BWS-Kyphose
• Kann mit Herz-/Lungenproblemen einhergehen (Herzschlag reduziert & Verlust Leistungsfähigkeit)
• Symptome: reduzierte Ausdauer, Kurzatmigkeit, Engegefühl, Schwindel, thorakale Schmerzen, Palpitationen
• MT: Wir können nur BWS & Rippen mobilisieren, um Funktionsstörungen zu lindern + der Lunge zu helfen`},
{t:'rippen', q:`Kielbrust und Harrenstein-Deformität: Was ist das?`, a:`Kielbrust:
• Vorwölben des Sternums & der kostosternalen Übergänge
• Entwickelt sich während des Wachstums progredient, durch starkes Wachstum der ventralen Rippenabschnitte
• Symptome: Vorwölbung Sternum/kostosternale Übergänge = ventrale Konvexität, Einziehung der Rippen an den Thoraxseiten, BWS-Kyphose
Harrenstein-Deformität: asymmetrische Kielbrust.`},
{t:'rippen', q:`Gabelrippe, Rippenfusion und Brustbeinspalte?`, a:`• Gabelrippe: ventrale Spaltung einer oder mehrerer Rippen; bleibt i. d. R. stumm → möglich ist ein TOCS oder Schmerz, aber selten
• Rippenfusion: Verwachsungen zweier oder mehrerer Rippen; oft in Kombi mit Klippel-Feil oder Blockwirbeln; können Ursache einer Skoliose sein
• Brustbeinspalte: von klinisch nicht relevantem, angedeutetem Spalt bis zur totalen Körperspalte mit Beteiligung der Organe; je nach Ausmaß kann eine OP lebensnotwendig sein; sicht- & tastbare sternale Spaltbildung; Einteilung in obere, untere, totale Spaltung`},
{t:'rippen', q:`Kapsel-/Bandläsionen und Rippenprellung: Ursache, Symptome, Behandlung?`, a:`Kapsel-/Bandläsionen:
• Isoliert so gut wie nie; wenn, dann durch falsch ausgeführte Manipulationen (auch dann eher Frakturen)
• Eher als Begleitverletzung nach Sturz, Schlag, Unfall; dumpfe, diffuse lokale Schmerzen
Rippenprellung:
• Durch direkte, stumpfe Gewalteinwirkung (i. d. R. Schläge, Tritte, Verkehrsunfälle)
• Symptome: atemabhängige Schmerzen, bewegungsabhängige Schmerzen, Druckdolenz, Hämatome
• Behandlung: AT, Detonisierung, ab Proliferationsphase Rippenmobi`},
{t:'rippen', q:`Rippenfrakturen: Ursache, Häufigkeit, Lokalisation?`, a:`• Traumatisch oder pathologisch (Osteoporose oder Neoplasie)
• Häufigste Verletzung im Bereich des Thorax
• I. d. R. Verkehrsunfälle; ansonsten Reanimationen, Schläge
• 4.–9. Rippe am häufigsten
• Lokalisation: parasternal, ventral, dorsal, lateral (ventral beeinträchtigt die Atmung)
• Durch direkte, stumpfe Gewalteinwirkung
• 1. & 2. Rippe nach großer Krafteinwirkung → Beteiligung umliegender Gefäße + Plexus brachialis möglich
• Axilläre & posteriore Frakturen bei Kindern: V. a. Misshandlung!`},
{t:'rippen', q:`Warum haben Kinder häufiger Organverletzungen ohne Rippenfraktur? Welche Begleitverletzungen gibt es?`, a:`Kinder haben elastischere Rippen → häufiger posttraumatische Organverletzungen ohne Rippenfrakturen.
Häufige Begleitverletzungen bei Rippenfrakturen: Pneumothorax, Hämatothorax, Myokardverletzungen, Rupturen thorakale Aorta, Niere, Milz.`},
{t:'rippen', q:`Rippenfrakturen: Symptome und Klassifikation?`, a:`Symptome: atemabhängige Schmerzen, bewegungsabhängige Schmerzen, Druckdolenz, Hämatome, Prellmarken.
Klassifikation:
• Solitär: einzelne Rippe im knöchernen oder knorpeligen Bereich
• Rippenserienfraktur: ≥ 3 übereinanderliegende Rippen
• Instabiler Thorax: Rippenserienfraktur in zwei oder mehr Fragmente
Die Frakturheilung ist durch die permanente Atmung verzögert.`},
{t:'rippen', q:`Sternumfrakturen: Ursache, Begleitverletzungen, Symptome, Klassifikation?`, a:`• I. d. R. Autounfälle (Aufprall aufs Lenkrad), seltener stumpfes Trauma oder Osteoporose
• Oft in Kombi mit Rippenfrakturen
• Querfrakturen z. B. bei American Football; Abrissfraktur Proc. xiphoideus nach Flexionstrauma
• Kinder: durch Misshandlung
• Begleitverletzungen: BWS, Rippen, Clavicula, Lunge, Herz (am häufigsten zum Ende der Diastole, Herz ist gefüllt), Zwerchfell, Kopf
• Symptome: atemabhängige Schmerzen, lokales Hämatom, Schwellung, Krepitationen
• Klassifikation: isoliert = ohne Begleitverletzung; manubriosternale Luxation = Corpus nach ventral oder dorsal (selten)`},
{t:'rippen', q:`Hämatopneumothorax: offen vs. geschlossen, Symptome?`, a:`• Offen: durch spitze Verletzungen der Thoraxwand, z. B. Schüsse, Stiche, Splitter → Verletzung von Pleura visceralis, Lungenparenchym & Thoraxwand; Kontakt zur Außenwelt → OP-Indikation
• Geschlossen: stumpfes Thoraxtrauma, z. B. Verkehrsunfall, Stürze → Verletzung von Pleura visceralis & Lungenparenchym; äußerlich intakt, z. B. durch Rippenfraktur
Symptome: lokaler Druckschmerz & Kompressionsschmerz, Tachypnoe, abgeschwächtes Atemgeräusch, Zyanose, Petechien, Hautemphysem am Thorax.`},
{t:'rippen', q:`Contusio cordis und Myokardtamponade: Was ist das?`, a:`Begleitverletzungen nach Thoraxtrauma:
• Contusio cordis: Prellung Myokard
• Myokardtamponade: Ruptur des Myokards (komplett oder inkomplett) mit Einblutung ins Myokard & Kompression der V. cava; abgeschwächte Herztöne, paradoxer Puls, Stauung Halsvene
Bei Ventrikelbeteiligung: kaum Überlebenschance.`},
{t:'rippen', q:`Zwerchfellruptur: Ursache, Seite, Symptome?`, a:`• Durch massive Steigung des intraabdominellen Drucks → Hochrasanztrauma des Beckens oder des Thorax
• Immer einhergehend mit SHT, Thoraxtrauma, Organbeteiligung, Beckenfrakturen
• 90 % linksseitig = schlechter Schutz durch Bauchorgane
• Symptome: abgeschwächte Atmung, ggf. Atemgeräusche der Axilla, Oberbauchschmerz, unspezifische Schmerzen`},
{t:'rippen', q:`Traumatische Milzruptur: Ursache und Symptome?`, a:`• Durch stumpfes abdominelles Trauma (indirekte oder direkte Gewalteinwirkung), Perforation der Rippen, intraoperative Rupturen
• Symptome: abdominelle Schmerzen im linken unteren Quadranten, ggf. Ausstrahlung in die linke Schulter (Kehr-Zeichen), Druckschmerz Milzpunkt`},
{t:'rippen', q:`Thoraxtrauma: Was ist am häufigsten und welche Gefahr besteht?`, a:`Am häufigsten Rippenfrakturen, seltener Sternumfraktur.
Gefahr: Begleitverletzung Lunge, Herz, Milz, Zwerchfell.
Thorakotomie: Die OP selbst ist ein traumatisches Ereignis für Thorax/Rippen/Sternum.`},
{t:'rippen', q:`Kostovertebral-/Kostotransversalarthrosen: Relevanz und Symptome?`, a:`Möglich, aber ohne Relevanz.
Typische Arthrosezeichen + Referred Pain im Verlauf der Rippen nach lateral/ventral + ggf. Interkostalneuralgie durch Osteophyten.`},
{t:'rippen', q:`Was ist bei Inspiration an Rippen, Sternum und Zwerchfell beteiligt?`, a:`Grundlage für physiologische Atmung, insb. Einatmung: Die Lunge entfaltet sich; es ist kostovertebrale Traktion & kostotransversale Traktion & Translation nötig + Rippenhebung. Ventral ermöglichen die flexiblen sternokostalen Rippenknorpel die Rippenhebung.
• Rippenknorpel = Flexibilität
• Obere Rippen = Vergrößerung sagittaler Durchmesser
• Untere Rippen = Vergrößerung transversaler Durchmesser
• Zwerchfell senkt sich → Vergrößerung vertikaler Durchmesser
• Bauchmuskeln fixieren indirekt das Diaphragma → Diaphragma kontrahiert weiter → untere Rippen heben an`},
{t:'rippen', q:`Was ist die Kompromissachse der Rippen und wie ändert sie sich?`, a:`Bei Inspiration heben sich die Rippen um eine Kompromissachse, die aus kostotransversaler & kostovertebraler Gelenkposition resultiert.
Sie ändert sich von kranial nach kaudal: kranial läuft sie frontal (→ wie Sternum nach vorne/hinten = sagittal), kaudal eher sagittal (→ nach oben/außen = Anheben untere Rippen, vergrößerter transversaler Thoraxdurchmesser).`},
{t:'rippen', q:`Was passiert in der letzten Phase der Inspiration und bei insuffizienten Bauchmuskeln?`, a:`• Letzte Phase: Bauchmuskeln begrenzen die Organe, das Diaphragma läuft auf Höhe BWK 9 fest & wird zum Punctum fixum, da die Bauchorgane nicht weiter nach unten gedrückt werden können → das fixierte Diaphragma hebt die unteren Rippen an → Thoraxdurchmesser wird noch größer
• Insuffiziente Bauchmuskeln: Bauchorgane weichen ab, Diaphragma sinkt weiter, Rippen heben nicht an → Lunge wird schlechter belüftet`},
{t:'rippen', q:`Welche Muskeln sind an Inspiration und Expiration beteiligt?`, a:`• Inspiration: Mm. intercostales externi + interni, Diaphragma & Bauchmuskeln; AHM (Sternocleido & Scaleni)
• Expiration: Mm. intercostales interni & Bauchmuskeln`},
{t:'rippen', q:`Nenne die Lungenvolumina mit Werten (Atemzugvolumen bis Residualvolumen).`, a:`• Atemzugvolumen: Luftmenge während normaler Inspiration + Expiration ≈ 0,5 L
• Inspiratorisches Reservevolumen: nach normaler Inspiration zusätzlich einatembar ≈ 1,5 L
• Inspirationskapazität: Atemzugvolumen + insp. Reservevolumen ≈ 2 L
• Exspiratorisches Reservevolumen: nach normaler Expiration zusätzlich ausatembar ≈ 1,5 L
• Residualvolumen: bleibt nach max. Expiration immer in der Lunge ≈ 0,5 L`},
{t:'rippen', q:`Vitalkapazität, funktionelle Residualkapazität, totale Lungenkapazität und Atemminutenvolumen?`, a:`• Vitalkapazität: Atemzugvolumen + insp. & exsp. Reservevolumen = max. Luftmenge, die an Inspi & Expi beteiligt sein kann ≈ 3,5 L
• Funktionelle Residualkapazität: Luftmenge, die bei normaler Atmung in der Lunge verbleibt = Residualvolumen + exsp. Reservevolumen ≈ 2 L
• Totale Lungenkapazität: Vitalkapazität + Residualvolumen ≈ 4 L
• Respiratorisches Minutenvolumen: Produkt aus Atemfrequenz & Atemzugvolumen; AF ↑ = Atemzugvolumen ↑ → weiterer Anstieg AF = Atemzugvolumen ↓
Für max. Inspiration & max. Expiration unter Nutzung der Reservevolumina ist eine physiologische Rippenmobi erforderlich.`},
{t:'rippen', q:`Rippen: Restriktion vs. Blockierung, Entstehung und Behandlung?`, a:`• Restriktion: festeres 3-D-Ende in Flex/Ext im Seitenvergleich + geringes Nachfedern; durch Immobilisation, Folge von Traumata, postinfektiös, degenerativ → 3D-Mobi
• Blockierung: festeres 3-D-Ende + kein Nachfedern; durch abrupte Bewegungen, i. d. R. nach explosiven Armbewegungen in Elevation oder Folge von Stürzen → Manipulation`},
{t:'rippen', q:`Facettengelenk- vs. Rippenblockierung: Woran erkennst du sie und wie manipulierst du?`, a:`• Facettengelenke blockieren i. d. R. in Flex-Stellung (haltungsbedingt) → der BWK hält die Rippen (re & li) in Expirationsstellung → im Befund gehen die Rippen nicht in Inspiration mit → Manipulation Facettengelenk!
• Rippen blockieren i. d. R. in Inspirationsstellung nach Elevation Arm + Ext BWS → die Rippe geht nicht in Expiration mit, aber die kontralaterale Rippe kann sich bewegen → Manipulation in Expiration (z. B. Mitnehmer im Sitz)!`},
{t:'rippen', q:`Interkostalneuralgie: Ursachen, Symptome, Provokation?`, a:`= thorakale Radikulopathie.
• Multifaktorielle Ursache: BS, Osteochondrosen, Arthrosen, Frakturen, Neoplasien …
• Bewegungsabhängiger neuropathischer Schmerz im Rippenverlauf, ggf. mit Parästhesien im Rippenverlauf
• Provokation durch forcierte Atmung, Husten`},
{t:'rippen', q:`Tietze-Syndrom und Fassthorax: Was ist das?`, a:`• Tietze-Syndrom: idiopathisch oder Überlastungssyndrom (sternosymphysiale Haltung) oder posttraumatisch; lokale chondrosternale Schmerzen, lokale Schwellung; Chondropathie des Rippenknorpels → 90 % mehrere Knorpel betroffen
• Fassthorax: durch Degeneration in der BWS oder Lungenemphysem (weiterschicken zum Arzt); Thorax ist in Inspirationsstellung fixiert, „kurz & breit“`},
);

F.push(
// --- BWS ---
{t:'bwspatho', q:`Eine 74-jährige Patientin bekam beim Anheben eines Wäschekorbs plötzlich starke Schmerzen mittig in der Brustwirbelsäule. Kein Sturz. Sie ist seit 20 Jahren in der Menopause.`, a:`Konklusion: Red Flag: spontan auftretende zentrale thorakale Schmerzen → Verdacht auf osteoporotische Fraktur (inadäquates Trauma bei Frau nach der Menopause).
→ Sofort ärztliche Abklärung (Röntgen), keine MT.`},
{t:'bwspatho', q:`Ein 58-jähriger Raucher hat seit Wochen Schmerzen an den oberen Rippen und in der Schulter, Kribbeln im Unterarm. Seine Frau bemerkt, dass ein Augenlid hängt und die Pupille kleiner wirkt.`, a:`Konklusion: Verdacht auf Pancoast-Tumor (Lungenspitzentumor): Schmerzen Rippen/Schulter/Oberarm, unklare Parästhesien im Unterarm + Horner-Syndrom (Miosis, Ptosis, ggf. Enophthalmus) durch Infiltration des Ganglion stellatum. Hauptrisikofaktor Rauchen.
→ Immer Red Flag, sofort zum Arzt.
CAVE: Ohne Horner-Syndrom würden die Symptome einem TOCS entsprechen.`},
{t:'bwspatho', q:`Ein 15-jähriger Junge hat eine auffällig runde BWS und belastungsabhängige lokale Rückenschmerzen nach dem Sport. Im Röntgen sieht man an mehreren Wirbelkörpern Einbrüche der Deckplatten mit kleinen, sklerotisch umrandeten Knötchen.`, a:`Konklusion: M. Scheuermann: häufigste WS-Erkrankung bei Jugendlichen (Jungs > Mädchen), Wachstumsstörung der ventralen hyalinen Deckplatten; Eindringen von BS-Material in die Spongiosa → Schmorl'sche Knötchen; vermehrte BWS-Kyphose.
Heilt i. d. R. bis zum 18. LJ aus. Begünstigt durch Haltungsinsuffizienzen/sportliche Überlastung → Belastung anpassen.`},
{t:'bwspatho', q:`Eine 11-jährige Schülerin fällt beim Schulsport mit einem Schulterhochstand rechts auf. In der Vorbeuge zeigt sich rechts ein Rippenbuckel. Schmerzen hat sie keine.`, a:`Konklusion: Verdacht auf idiopathische Skoliose (85–90 % idiopathisch; i. d. R. asymptomatisch & Zufallsbefund zw. 10 & 12 LJ). Rippenbuckel & Schulterhochstand auf der konvexen Seite, Rotation in Richtung der Konkavität.
Je früher der Beginn, desto schlechter die Prognose → ärztliche Abklärung (Röntgen, Cobb-Winkel). OP bei Abweichung lumbal > 35°, thorakal > 50°.`},
{t:'bwspatho', q:`Ein 67-jähriger Patient, übergewichtig und Raucher, hat seit einiger Zeit Schmerzen im unteren Rücken und in beiden Oberschenkeln. Heute kam plötzlich ein starker, stechender Schmerz thorakolumbal dazu.`, a:`Konklusion: Verdacht auf Bauchaortenaneurysma (AAA) mit Dissektion: Risikofaktoren Übergewicht, Rauchen, > 65 J.; später thorakolumbale Schmerzen und Schmerzen in den Oberschenkeln; Dissektion = starke, stechende thorakolumbale Schmerzen → lebensbedrohlich!
→ Notarzt. Auf die 6 P's achten (Pain, Pulselessness, Paleness, Prostration, Paresthesia, Paralysis).
DD: degenerative Retrolisthese mit Druck auf beide Duralärmel S1.`},
{t:'bwspatho', q:`Ein 70-jähriger Patient hat eine Blockierung der mittleren BWS. Die Kollegin will in Extension und Rotation manipulieren. Was sagst du?`, a:`Konklusion: CAVE: Bei Ext/Rot kommt die A. von Adamkiewicz (Blutversorgung des thorakalen Myelons) auf Zug → bei Älteren nur in Flex manipulieren (Gap in BL)!
Blockierung: festeres 3-D-Ende in Flex/Ext im Seitenvergleich + kein Nachfedern → Manipulation. Die Inter-Rater-Reliabilität der segmentalen Untersuchung ist schlecht.`},
{t:'bwspatho', q:`Ein 64-jähriger Patient mit Diabetes hat eine zunehmend steife BWS, unspezifische Schmerzen und Schmerzen an der Ferse. Morgensteifigkeit, Schübe oder Augenentzündungen hat er nie gehabt.`, a:`Konklusion: Verdacht auf M. Forestier (diffuse idiopathische Skeletthyperostose): Versteifung der WS durch Spangenbildung insb. BWS; > 60 J., Risikofaktor Diabetes; Tendinosen Kalkaneus & Becken.
Abgrenzung Bechterew: Schübe & Remissionen, Organ- & Augenbeteiligung, morgendlicher tiefsitzender Rückenschmerz, eher jüngere Patienten.`},
// --- Rippen ---
{t:'rippen', q:`Ein Handballspieler bekam im Spiel einen Ellenbogen gegen die seitlichen Rippen. Er hat Schmerzen beim tiefen Einatmen und bei Bewegung, die Stelle ist druckdolent und es gibt ein Hämatom.`, a:`Konklusion: Rippenprellung oder Rippenfraktur (beides: atem- & bewegungsabhängige Schmerzen, Druckdolenz, Hämatome; bei Fraktur oft Prellmarken). Direkte, stumpfe Gewalteinwirkung. 4.–9. Rippe am häufigsten.
→ Fraktur ausschließen (Röntgen); auf Begleitverletzungen achten (Pneumothorax: Tachypnoe, abgeschwächtes Atemgeräusch).
Bei Prellung: AT, Detonisierung, ab Proliferationsphase Rippenmobi.`},
{t:'rippen', q:`Nach einem Autounfall hat ein Patient einen Druckschmerz am Sternum, ein Hämatom und atemabhängige Schmerzen. Er war beim Aufprall gegen das Lenkrad gestoßen.`, a:`Konklusion: Verdacht auf Sternumfraktur (i. d. R. Autounfälle, Aufprall aufs Lenkrad), oft kombiniert mit Rippenfrakturen.
Begleitverletzungen beachten: BWS, Rippen, Clavicula, Lunge, Herz (Contusio cordis, Myokardtamponade: abgeschwächte Herztöne, paradoxer Puls, Halsvenenstauung), Zwerchfell, Kopf.
→ Red Flag, ärztliche Abklärung.`},
{t:'rippen', q:`Ein 2-jähriges Kind wird mit Schmerzen am Brustkorb vorgestellt. Im Röntgen zeigen sich mehrere hintere Rippenfrakturen. Die Eltern sagen, es sei vom Sofa gefallen.`, a:`Konklusion: Axilläre & posteriore Rippenfrakturen bei Kindern → V. a. Misshandlung! Kinder haben elastische Rippen, ein Sturz vom Sofa erklärt hintere Rippenfrakturen nicht.
→ Ärztlich abklären lassen bzw. Kinderschutz einschalten.`},
{t:'rippen', q:`Nach einem Fahrradsturz auf die Seite hat ein Patient Schmerzen im linken Oberbauch, die in die linke Schulter ausstrahlen. Am linken Rippenbogen ist er druckdolent.`, a:`Konklusion: Verdacht auf traumatische Milzruptur (stumpfes abdominelles Trauma; abdominelle Schmerzen links, Ausstrahlung in die linke Schulter = Kehr-Zeichen, Druckschmerz Milzpunkt). Ggf. begleitend Rippenfraktur.
→ Notfall, sofort ärztlich abklären.`},
{t:'rippen', q:`Ein Tennisspieler hat nach einem explosiven Aufschlag einen stechenden Schmerz rechts an einer Rippe. Bei tiefer Ausatmung geht die Rippe nicht mit, die Gegenseite schon.`, a:`Konklusion: Rippenblockierung in Inspirationsstellung (nach explosiver Armbewegung in Elevation + Ext BWS): die Rippe geht nicht in Expiration mit, die kontralaterale Rippe bewegt sich.
Behandlung: Manipulation in Expiration (z. B. Mitnehmer im Sitz).
Abgrenzung: Facettenblockierung (meist in Flex) → BWK hält die Rippen beidseits in Expirationsstellung, sie gehen nicht in Inspiration mit → Manipulation Facettengelenk.`},
{t:'rippen', q:`Eine 35-jährige Patientin hat seit Wochen Schmerzen und eine Schwellung am Übergang mehrerer Rippenknorpel zum Brustbein. Kein Trauma, Herz und Lunge sind ärztlich abgeklärt.`, a:`Konklusion: Tietze-Syndrom: lokale chondrosternale Schmerzen + lokale Schwellung; Chondropathie des Rippenknorpels (90 % mehrere Knorpel betroffen); idiopathisch, Überlastung (sternosymphysiale Haltung) oder posttraumatisch.`},
{t:'rippen', q:`Ein Patient hat einschießende, brennende Schmerzen gürtelförmig entlang einer Rippe. Husten und tiefes Atmen verstärken sie, entlang der Rippe kribbelt es.`, a:`Konklusion: Interkostalneuralgie (= thorakale Radikulopathie): bewegungsabhängiger neuropathischer Schmerz im Rippenverlauf, ggf. Parästhesien; Provokation durch forcierte Atmung, Husten. Multifaktorielle Ursache: BS, Osteochondrosen, Arthrosen, Frakturen, Neoplasien.
Weil thorakal kein Nerv im lateralen Rezessus liegt, sind thorakale Radikulopathien selten → Ursache ärztlich abklären, auch Neoplasien bedenken.`},
);
