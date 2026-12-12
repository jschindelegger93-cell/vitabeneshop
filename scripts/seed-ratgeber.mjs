// Erzeugt die Start-Ratgeberartikel (einmalig). Danach Pflege über das CMS (/admin).
import { writeFileSync, mkdirSync } from 'node:fs';
const out = 'src/content/ratgeber';
mkdirSync(out, { recursive: true });
const y = (v) => JSON.stringify(v);

const A = [
  {
    slug: 'pflegebett-kaufen-oder-mieten', kat: 'Pflegebett', kats: ['pflegebetten'], min: 5, datum: '2026-12-10',
    titel: 'Pflegebett kaufen oder mieten? Die ehrliche Rechnung',
    teaser: 'Ab wann sich der Kauf lohnt, was bei der Miete inklusive ist und wie Sie in drei Fragen zur richtigen Entscheidung kommen.',
    antwort: 'Mieten lohnt sich, wenn die Pflegedauer unklar ist oder es schnell gehen muss – ab € 65 pro Monat inklusive Lieferung, Aufbau und Abholung. Brauchen Sie das Bett voraussichtlich länger als ein Jahr, ist der Kauf ab € 1.049 günstiger.',
    produkte: ['pflegebett-komfort', 'niederflurbett-sicher', 'komfortmatratze-soft', 'wechseldruck-matratze'],
    faq: [
      ['Kann ich vom Mieten zum Kaufen wechseln?', 'Ja. Entscheiden Sie sich in den ersten drei Monaten für den Kauf, rechnen wir die bezahlte Miete an.'],
      ['Ist die Matratze beim Pflegebett dabei?', 'Die Matratze wählen Sie passend zum Bedarf dazu – von der Komfortmatratze bis zum Wechseldrucksystem.'],
    ],
    body: `## Drei Fragen, die die Entscheidung klären

1. **Wie lange wird das Bett gebraucht?** Nach einer Operation oft nur wenige Wochen, bei chronischer Pflegebedürftigkeit meist Jahre.
2. **Wie schnell muss es da sein?** Miet- und Kaufbetten liefern wir in 2–3 Werktagen. Bei der Miete entfällt die große Anfangsinvestition.
3. **Wer kümmert sich um Service?** Bei der Miete sind Wartung, Reparatur und Abholung inklusive.

## Die Rechnung im Vergleich

| Nutzungsdauer | Miete (€ 65/Monat) | Kauf (€ 1.049) |
| --- | --- | --- |
| 3 Monate | € 195 | € 1.049 |
| 6 Monate | € 390 | € 1.049 |
| 12 Monate | € 780 | € 1.049 |
| 18 Monate | € 1.170 | € 1.049 |
| 24 Monate | € 1.560 | € 1.049 |

Die Preise sind Richtpreise für das Pflegebett Komfort. Der Kauf rechnet sich also etwa ab dem 16. bis 17. Monat – in der Praxis empfehlen wir ihn, sobald absehbar ist, dass das Bett länger als ein Jahr bleibt.

## Wann wir zur Miete raten

- nach einer Spitalsentlassung, wenn der weitere Verlauf offen ist
- in der Palliativbegleitung
- wenn Sie ausprobieren möchten, ob das Bett in den Raum und in den Alltag passt

## Wann wir zum Kauf raten

- bei dauerhafter Pflegebedürftigkeit
- wenn eine 24-Stunden-Betreuung langfristig geplant ist
- wenn Sie ein bestimmtes Dekor oder Sonderausstattung wünschen

## Und der Zuschuss?

Für Pflegebetten ist mit ärztlicher Verordnung ein Kostenzuschuss des Versicherungsträgers möglich. Die Regeln unterscheiden sich je Träger. Fragen Sie vor der Entscheidung dort nach – wir stellen Ihnen einen Kostenvoranschlag für beide Varianten aus.`,
  },
  {
    slug: 'pflegebett-zuhause-worauf-achten', kat: 'Pflegebett', kats: ['pflegebetten'], min: 5, datum: '2026-12-08',
    titel: 'Pflegebett für zu Hause: Worauf Sie achten sollten',
    teaser: 'Platzbedarf, Höhenverstellung, Seitengitter, Niederflur: die wichtigsten Kriterien verständlich erklärt.',
    antwort: 'Ein Pflegebett für zu Hause sollte elektrisch höhenverstellbar sein (ca. 40–80 cm), eine Liegefläche von 90 × 200 cm haben und rundum etwa 3 × 2,2 m Stellfläche bekommen. Bei Sturzgefahr oder Demenz ist ein Niederflurbett die sicherere Wahl.',
    produkte: ['pflegebett-komfort', 'niederflurbett-sicher', 'betttisch-flex', 'sensormatte-bett'],
    faq: [
      ['Passt ein Pflegebett durch normale Türen?', 'Ja. Das Bett wird zerlegt geliefert und im Zimmer aufgebaut. Eine Türbreite von 80 cm genügt.'],
      ['Braucht ein Pflegebett Starkstrom?', 'Nein, eine normale Steckdose reicht. Der Antrieb arbeitet mit 24 Volt Niederspannung.'],
    ],
    body: `## Wozu ein Pflegebett überhaupt?

Ein Pflegebett hilft zwei Menschen: Der gepflegten Person erleichtert es das Aufsetzen und Aufstehen. Der pflegenden Person schont es den Rücken, weil sie auf angenehmer Höhe arbeitet.

## Die fünf wichtigsten Kriterien

### 1. Höhenverstellung
Zum Aufstehen sollte die Bettkante etwa auf Kniehöhe sein, zum Pflegen auf Hüfthöhe der Betreuungsperson. Gute Betten fahren elektrisch zwischen etwa 40 und 80 cm.

### 2. Verstellbare Liegefläche
Rückenteil und Beinteil sollten getrennt verstellbar sein – zum Essen, Lesen, Atmen und zur Entlastung der Beine.

### 3. Seitengitter – ja oder nein?
Seitengitter schützen vor dem Herausfallen, können aber als Freiheitsbeschränkung gelten, wenn die Person sie nicht wünscht. Geteilte Seitengitter oder ein Niederflurbett sind oft die bessere Lösung. Besprechen Sie das mit Ärztin oder Pflegefachkraft.

### 4. Platz
Planen Sie rund um das Bett Platz ein: ideal ist Zugang von beiden Längsseiten, mindestens aber 90 cm auf einer Seite – genug für Rollator oder Rollstuhl.

### 5. Optik
Das Bett steht im Wohn- oder Schlafzimmer, nicht im Spital. Holzdekor und wohnliche Formen machen einen großen Unterschied für das Wohlbefinden.

## Normales Pflegebett oder Niederflurbett?

| | Pflegebett Komfort | Niederflurbett Sicher |
| --- | --- | --- |
| Niedrigste Liegehöhe | ca. 40 cm | ca. 21 cm |
| Geeignet bei | körperlicher Schwäche, nach OP | Sturzgefahr, Demenz, Unruhe |
| Kaufpreis | € 1.049 | € 3.290 |
| Miete (Richtpreis) | ab € 65 / Monat | ab € 119 / Monat |

## Was Sie vor der Lieferung vorbereiten

- Stellplatz freiräumen, Teppiche entfernen
- Steckdose in Reichweite prüfen
- Weg vom Eingang zum Zimmer freihalten`,
  },
  {
    slug: 'spitalsentlassung-checkliste', kat: 'Pflege organisieren', kats: ['pflegebetten', 'pakete', 'bad'], min: 6, datum: '2026-12-06',
    titel: 'Entlassung aus dem Spital: Checkliste für die ersten Tage zu Hause',
    teaser: 'Was vor dem Entlassungstag organisiert sein sollte – von Hilfsmitteln über Medikamente bis zur Betreuung.',
    antwort: 'Klären Sie spätestens drei Tage vor der Entlassung fünf Punkte: Entlassungsbrief und Medikamente, Pflegebett und Hilfsmittel, sichere Wege in der Wohnung, Betreuung in den ersten Wochen und den Antrag auf Pflegegeld. Hilfsmittel sind in 2–3 Werktagen lieferbar.',
    produkte: ['startpaket-pflege-zuhause', 'pflegebett-komfort', 'toilettensitzerhoehung-plus', 'wohnungsrollator-schmal'],
    faq: [
      ['Wer hilft im Spital bei der Organisation?', 'Das Entlassungsmanagement bzw. die Sozialarbeit des Spitals. Sprechen Sie die Station früh darauf an – am besten gleich nach der Aufnahme.'],
      ['Wie schnell bekomme ich ein Pflegebett?', 'In der Regel innerhalb von 2–3 Werktagen, inklusive Aufbau. Bei kurzfristigen Entlassungen rufen Sie uns bitte direkt an.'],
    ],
    body: `## Vor der Entlassung (3–7 Tage vorher)

- **Gespräch mit dem Entlassungsmanagement:** Welche Pflege ist nötig? Welche Hilfsmittel werden verordnet?
- **Verordnungen mitnehmen:** für Hilfsmittel, Heilbehelfe, Hauskrankenpflege, Therapien.
- **Betreuung klären:** Angehörige, mobile Dienste oder 24-Stunden-Betreuung.
- **Hilfsmittel bestellen:** Pflegebett, Toilettensitzerhöhung, Rollator, Duschhocker.

## Die Wohnung vorbereiten

- Stolperfallen entfernen: lose Teppiche, Kabel, Schwellen
- Wege verbreitern, damit Rollator oder Rollstuhl durchkommen
- Nachtlichter zwischen Bett und WC anbringen
- Häufig Gebrauchtes auf Griffhöhe räumen

## Am Entlassungstag

- Entlassungsbrief und aktuelle Medikamentenliste kontrollieren
- Medikamente für die ersten Tage besorgen (Apothekenöffnungszeiten beachten)
- Transport organisieren: Wer holt ab, ist ein Krankentransport nötig?

## Die ersten zwei Wochen

- Termin bei Hausärztin oder Hausarzt vereinbaren
- Pflegegeld beantragen bzw. Erhöhung prüfen lassen (beim zuständigen Pensionsversicherungsträger)
- Beobachten, was im Alltag fehlt – und nachrüsten

## Was fast immer gebraucht wird

| Situation | Bewährte Hilfsmittel |
| --- | --- |
| Nach Hüft- oder Knie-OP | Toilettensitzerhöhung, Greifhilfe, Duschhocker, Rollator |
| Nach Schlaganfall | Pflegebett, Rollstuhl, Haltegriffe, Ess- und Trink-Set |
| Allgemeine Schwäche | Wohnungsrollator, Nachtlichter, Duschstuhl |
| Bettlägerigkeit | Pflegebett, Lagerungskissen, Bettschutz, Hautpflege-Set |`,
  },
  {
    slug: 'sturzpraevention-zuhause', kat: 'Sicherheit', kats: ['alltag', 'bad', 'mobilitaet'], min: 5, datum: '2026-12-04',
    titel: 'Stürze vermeiden: 12 Maßnahmen, die wirklich helfen',
    teaser: 'Die meisten Stürze passieren in den eigenen vier Wänden. Diese Maßnahmen kosten wenig und wirken sofort.',
    antwort: 'Die wirksamsten Maßnahmen gegen Stürze zu Hause sind gutes Licht in der Nacht, rutschfeste Böden und Schuhe, Haltegriffe im Bad, das Entfernen von Stolperfallen und regelmäßige Bewegung. Die meisten davon sind an einem Nachmittag umgesetzt.',
    produkte: ['nachtlicht-set', 'haltegriff-set', 'antirutsch-socken', 'notruf-armband'],
    faq: [
      ['Ab welchem Alter sollte man an Sturzvorsorge denken?', 'Spätestens, wenn Unsicherheit beim Gehen, Schwindel oder ein erster Sturz auftreten. Viele Maßnahmen sind aber schon ab 60 sinnvoll – Vorsorge ist einfacher als Reha.'],
      ['Was tun nach einem Sturz?', 'Ruhe bewahren, auf Schmerzen achten, im Zweifel den Notruf 144 wählen. Jeder Sturz sollte ärztlich abgeklärt werden, auch wenn scheinbar nichts passiert ist.'],
    ],
    body: `## Warum Stürze so ernst zu nehmen sind

Ein Sturz ist bei älteren Menschen oft der Beginn von Pflegebedürftigkeit. Die gute Nachricht: Ein großer Teil lässt sich mit einfachen Mitteln verhindern.

## In der ganzen Wohnung

1. **Lose Teppiche entfernen** oder mit Antirutschmatten fixieren.
2. **Kabel und Schwellen** sichern oder entfernen.
3. **Nachtlichter mit Bewegungsmelder** zwischen Bett und WC.
4. **Rutschfeste Hausschuhe oder Socken** statt glatter Sohlen.
5. **Häufig Gebrauchtes** auf Höhe zwischen Hüfte und Schulter lagern.

## Im Bad

6. **Haltegriffe** an Dusche, Wanne und WC – verschraubt, nicht gesaugt.
7. **Duschhocker** oder Duschstuhl.
8. **Rutschfeste Matten** in Dusche und Wanne.
9. **Toilettensitzerhöhung**, wenn das Aufstehen schwerfällt.

## Für die Person selbst

10. **Bewegung:** Kraft- und Gleichgewichtstraining senkt das Sturzrisiko nachweislich. Schon zehn Minuten täglich helfen.
11. **Medikamente prüfen lassen:** Manche Kombinationen machen schwindlig. Fragen Sie Ärztin oder Apotheke.
12. **Sehen und Hören kontrollieren:** einmal jährlich.

## Wenn doch etwas passiert

Wer allein lebt, sollte Hilfe rufen können, auch wenn das Telefon außer Reichweite ist. Ein Notruf-Armband am Handgelenk schließt diese Lücke.`,
  },
  {
    slug: 'badezimmer-sicher-machen-ohne-umbau', kat: 'Bad & WC', kats: ['bad'], min: 4, datum: '2026-12-02',
    titel: 'Barrierearmes Bad ohne Umbau: So geht es an einem Nachmittag',
    teaser: 'Ein Badumbau kostet tausende Euro. Mit vier Hilfsmitteln wird das bestehende Bad für unter € 200 deutlich sicherer.',
    antwort: 'Ein bestehendes Bad wird ohne Umbau sicherer mit Duschhocker, verschraubten Haltegriffen, Toilettensitzerhöhung und rutschfesten Matten – zusammen unter € 200. Wer weiter baden möchte, nutzt einen Badewannenlift statt eines Wannenumbaus.',
    produkte: ['sicherheitspaket-bad', 'duschhocker-stabil', 'badewannenlift-sanft', 'haltegriff-set'],
    faq: [
      ['Darf ich in der Mietwohnung Haltegriffe montieren?', 'Kleine Bohrlöcher gelten üblicherweise als gewöhnliche Nutzung. Sprechen Sie im Zweifel kurz mit der Hausverwaltung.'],
      ['Hocker oder Stuhl – was ist besser?', 'Wer sicher sitzt und sich selbst wäscht, kommt mit dem Hocker aus. Bei wenig Rumpfstabilität oder wenn jemand hilft, ist der Stuhl mit Lehnen sicherer.'],
    ],
    body: `## Die vier Gefahrenstellen im Bad

| Gefahrenstelle | Lösung ohne Umbau | Richtpreis |
| --- | --- | --- |
| Stehen in der Dusche | Duschhocker Stabil | € 59,90 |
| Ein- und Aussteigen, Aufstehen | Haltegriff-Set Bad | € 39,90 |
| Tiefes WC | Toilettensitzerhöhung Plus | € 64,90 |
| Nasse Fliesen | Anti-Rutsch-Socken, rutschfeste Matte | ab € 19,90 |

Alle vier zusammen gibt es als Sicherheitspaket Bad.

## Haltegriffe richtig platzieren

- **Dusche:** ein Griff senkrecht am Einstieg, einer waagrecht auf Hüfthöhe
- **WC:** seitlich, etwa 20 cm vor der Vorderkante der Schüssel
- **Wanne:** am Wannenrand und an der Wand darüber

Wir empfehlen verschraubte Griffe. Sauggriffe können sich unbemerkt lösen.

## Weiter baden trotz Einschränkung

Ein Badewannenlift senkt Sie auf Knopfdruck in die Wanne und hebt Sie wieder heraus. Er wird ohne Bohren eingesetzt und kann beim Umzug mitgenommen werden. Auch zur Miete erhältlich.

## Wann ein Umbau trotzdem sinnvoll ist

Wenn ein Rollstuhl dauerhaft gebraucht wird, führt an einer bodenebenen Dusche meist kein Weg vorbei. Für Umbauten gibt es in den Bundesländern unterschiedliche Förderungen – erkundigen Sie sich bei Ihrer Landesregierung.`,
  },
  {
    slug: 'rollator-richtig-auswaehlen-einstellen', kat: 'Mobilität', kats: ['mobilitaet'], min: 4, datum: '2026-11-30',
    titel: 'Rollator auswählen und richtig einstellen',
    teaser: 'Drinnen oder draußen? Wie hoch müssen die Griffe sein? Und wie bremst man richtig? Die wichtigsten Antworten.',
    antwort: 'Für draußen eignet sich ein leichter Rollator mit großen, weichen Rädern und Sitz; für die Wohnung ein schmaler Wohnungsrollator mit Tablett. Die Griffe sind richtig eingestellt, wenn sie bei locker hängenden Armen auf Höhe der Handgelenke liegen.',
    produkte: ['rollator-leicht', 'wohnungsrollator-schmal', 'gehstock-faltbar', 'faltrollstuhl-reise'],
    faq: [
      ['Brauche ich zwei Rollatoren?', 'Viele unserer Kundinnen und Kunden nutzen einen für draußen und einen schmalen für die Wohnung. So bleibt der Straßenschmutz vor der Tür.'],
      ['Kann ich einen Rollator mieten?', 'Ja, zum Beispiel für die Zeit nach einer Operation. Der Rollator Leicht kostet zur Miete ab € 19 pro Monat (Richtpreis).'],
    ],
    body: `## Drinnen oder draußen?

| | Rollator Leicht (draußen) | Wohnungsrollator Schmal (drinnen) |
| --- | --- | --- |
| Breite | ca. 60 cm | 55 cm |
| Räder | groß und weich | klein und wendig |
| Extras | Sitz, Tasche, Stockhalter | Tablett, Korb |
| Preis | € 229 | € 189 |

## So stellen Sie die Griffhöhe ein

1. Aufrecht hinstellen, Schuhe anlassen, Arme locker hängen lassen.
2. Die Griffe auf Höhe der Handgelenke einstellen.
3. Beim Greifen sind die Ellbogen dann leicht gebeugt.

Zu hohe Griffe verspannen die Schultern, zu niedrige führen zu gebückter Haltung.

## Richtig gehen und bremsen

- **Nah am Rollator gehen** – der Körper bleibt zwischen den Hinterrädern.
- **Vor dem Hinsetzen** immer beide Feststellbremsen ziehen.
- **Randsteine** rückwärts hinunter, vorwärts mit der Ankipphilfe hinauf.

## Worauf Sie beim Kauf achten

- **Gewicht:** unter 7,5 kg lässt sich ein Rollator gut ins Auto heben.
- **Faltung:** längs gefaltete Modelle stehen von selbst.
- **Bremsen:** müssen sich mit wenig Kraft ziehen lassen.
- **Belastbarkeit:** zum Körpergewicht passend wählen.`,
  },
  {
    slug: 'inkontinenz-produkte-ueberblick', kat: 'Inkontinenz', kats: ['hygiene'], min: 5, datum: '2026-11-28',
    titel: 'Inkontinenz: Welches Produkt passt zu welcher Situation?',
    teaser: 'Einlage, Pants oder Unterlage? Ein Überblick ohne Scham – mit Tipps für Haut, Alltag und Nachschub.',
    antwort: 'Bei leichter Blasenschwäche genügen dünne Einlagen, bei mittlerer bis starker Inkontinenz sind Pants die diskrete Lösung für mobile Menschen. Waschbare Bettschutzunterlagen schützen Matratze und Sessel. Wichtig ist die richtige Größe und eine milde Hautpflege.',
    produkte: ['inkontinenz-pants-monatsbox', 'inkontinenz-einlagen', 'bettschutz-waschbar', 'pflege-set-haut'],
    faq: [
      ['Wie diskret ist die Lieferung?', 'Wir versenden in neutralen Kartons ohne Hinweis auf den Inhalt.'],
      ['Kann ich das Abo pausieren?', 'Ja, jederzeit. Sie bestimmen das Lieferintervall und können es anpassen, pausieren oder beenden.'],
    ],
    body: `## Zuerst: Sprechen Sie darüber

Inkontinenz ist häufig und in vielen Fällen behandelbar. Ein Gespräch mit Hausärztin, Urologe oder Gynäkologin lohnt sich immer – auch wegen möglicher Verordnungen.

## Welches Produkt wofür?

| Situation | Empfehlung |
| --- | --- |
| Tröpfchen beim Husten, Lachen, Sport | Einlagen Diskret |
| Mittlere bis stärkere Blasenschwäche, mobil | Inkontinenz-Pants |
| Nachts oder im Sessel zusätzlich schützen | Bettschutz Waschbar |
| Pflege im Bett | Pants oder Vorlagen plus Bettschutz, Hautpflege-Set |

## Die richtige Größe

Messen Sie den Hüftumfang an der breitesten Stelle. Zu große Pants laufen aus, zu kleine schneiden ein. Im Zweifel die kleinere Größe probieren – ein guter Sitz ist wichtiger als maximale Saugstärke.

## Hautpflege nicht vergessen

- Produkte regelmäßig wechseln
- Mild reinigen, am besten pH-hautneutral und ohne Parfum
- Haut gut trocknen, Hautschutzcreme dünn auftragen
- Rötungen, die nicht abklingen, ärztlich zeigen

## Nachschub ohne Stress

Mit einem Abo kommt die Monatsbox automatisch – und Sie sparen 10 %. Viele Angehörige richten das Abo für ihre Eltern ein und haben ein Thema weniger im Kopf.

## Zuschuss

Für Inkontinenzprodukte ist mit ärztlicher Verordnung ein Kostenersatz durch den Versicherungsträger möglich. Bitte erkundigen Sie sich dort nach den aktuellen Bedingungen.`,
  },
  {
    slug: 'ruecken-schonen-pflegende-angehoerige', kat: 'Pflegende Angehörige', kats: ['transfer', 'pflegebetten'], min: 5, datum: '2026-11-26',
    titel: 'Rückenschonend pflegen: Transfers ohne Heben',
    teaser: 'Wer pflegt, hebt oft falsch und zu viel. Mit Technik und kleinen Hilfsmitteln bleibt Ihr Rücken gesund.',
    antwort: 'Rückenschonend pflegen heißt: nicht heben, sondern gleiten und drehen lassen. Stellen Sie das Bett auf Hüfthöhe, bleiben Sie nah an der Person und nutzen Sie Rutschbrett, Drehscheibe und Aufstehgurt. Lassen Sie sich die Handgriffe einmal von einer Fachkraft zeigen.',
    produkte: ['rutschbrett-transfer', 'drehscheibe-aufstehen', 'aufstehgurt', 'pflegebett-komfort'],
    faq: [
      ['Wo kann ich die Handgriffe lernen?', 'Mobile Pflegedienste und viele Organisationen bieten Schulungen für pflegende Angehörige an, teilweise direkt bei Ihnen zu Hause. Auch unsere Betreuungsteams zeigen Angehörigen gerne die wichtigsten Techniken.'],
      ['Ab wann brauche ich einen Lifter?', 'Wenn die Person nicht mehr mithelfen kann und ein Transfer im Sitzen nicht mehr sicher gelingt. Lassen Sie sich dazu beraten.'],
    ],
    body: `## Die Grundregeln

1. **Arbeitshöhe:** Bett auf Ihre Hüfthöhe fahren.
2. **Nähe:** Je näher Sie an der Person stehen, desto geringer die Last.
3. **Beine statt Rücken:** in die Knie gehen, Rücken gerade halten.
4. **Ansagen:** Jede Bewegung ankündigen, damit die Person mithelfen kann.
5. **Zeit lassen:** Eile ist die häufigste Ursache für Stürze und Zerrungen.

## Vom Bett in den Sessel – Schritt für Schritt

1. Bett auf Sitzhöhe des Sessels fahren, Sessel schräg ans Bett stellen, Bremsen fixieren.
2. Person an die Bettkante setzen, Füße fest auf den Boden (oder die Drehscheibe).
3. Aufstehgurt anlegen, gemeinsam auf „drei“ nach vorne oben aufstehen.
4. Drehen – mit der Drehscheibe ohne Trippelschritte.
5. Langsam hinsetzen, Gurt erst danach lösen.

Kann die Person nicht stehen, gleitet sie mit dem Rutschbrett im Sitzen hinüber.

## Kleine Hilfsmittel, große Wirkung

| Hilfsmittel | Wofür | Preis |
| --- | --- | --- |
| Aufstehgurt | Sicher führen beim Aufstehen und Gehen | € 44,90 |
| Drehscheibe | Drehen ohne Schritte | € 69 |
| Rutschbrett | Transfer im Sitzen | € 79 |
| Lagerungskissen-Set | Stabile Seitenlage | € 89 |

## Achten Sie auf sich

Pflege ist ein Marathon. Nehmen Sie Entlastung an: Tagesbetreuung, mobile Dienste, Kurzzeitpflege oder eine 24-Stunden-Betreuung. Wer selbst gesund bleibt, kann länger für andere da sein.`,
  },
  {
    slug: 'hilfsmittel-kosten-zuschuss-oesterreich', kat: 'Kosten & Zuschüsse', kats: ['pflegebetten', 'mobilitaet', 'hygiene'], min: 5, datum: '2026-11-24',
    titel: 'Wer zahlt Pflegehilfsmittel? Zuschüsse in Österreich im Überblick',
    teaser: 'Verordnung, Versicherungsträger, Pflegegeld, Steuer: So gehen Sie vor, damit Sie kein Geld liegen lassen.',
    antwort: 'In Österreich beteiligen sich die Versicherungsträger an vielen Hilfsmitteln, wenn eine ärztliche Verordnung vorliegt. Zusätzlich unterstützt das Pflegegeld (sieben Stufen, Antrag beim Pensionsversicherungsträger), und Kosten können unter Umständen steuerlich geltend gemacht werden.',
    produkte: ['pflegebett-komfort', 'rollator-leicht', 'faltrollstuhl-reise', 'inkontinenz-pants-monatsbox'],
    faq: [
      ['Muss ich die Verordnung vor dem Kauf haben?', 'Ja, in aller Regel. Holen Sie die Verordnung und – falls nötig – die Bewilligung ein, bevor Sie bestellen. Wir stellen Ihnen dafür einen Kostenvoranschlag aus.'],
      ['Gilt das auch für Mietgeräte?', 'Manche Träger stellen Hilfsmittel leihweise zur Verfügung oder beteiligen sich an Mietkosten. Fragen Sie konkret nach Ihrem Fall.'],
    ],
    body: `## Schritt für Schritt zum Zuschuss

1. **Ärztliche Verordnung holen** – bei Hausärztin, Facharzt oder im Spital.
2. **Kostenvoranschlag anfordern** – stellen wir kostenlos aus.
3. **Beim Versicherungsträger einreichen** und Bewilligung abwarten, falls erforderlich.
4. **Bestellen** und Rechnung aufbewahren.

Die Höhe der Kostenübernahme, Selbstbehalte und Obergrenzen unterscheiden sich je Versicherungsträger und ändern sich regelmäßig. Verbindliche Auskunft gibt nur Ihr Träger.

## Pflegegeld

Das Pflegegeld ist eine pauschale Geldleistung in sieben Stufen, abhängig vom monatlichen Pflegebedarf. Es wird beim zuständigen Pensionsversicherungsträger beantragt und ist nicht zweckgebunden – Sie können es also auch für Hilfsmittel verwenden. Bei verschlechtertem Zustand kann eine Erhöhung beantragt werden.

## Förderungen der Länder

Für Wohnraumanpassungen, etwa einen Badumbau oder Treppenlift, gibt es in den Bundesländern unterschiedliche Förderungen. Auskunft geben die Ämter der Landesregierungen und das Sozialministeriumservice.

## Steuer

Kosten für Hilfsmittel und Pflege können unter bestimmten Voraussetzungen als außergewöhnliche Belastung berücksichtigt werden. Lassen Sie sich dazu steuerlich beraten.

## Unser Tipp

Warten Sie mit dringend benötigten Hilfsmitteln nicht wochenlang auf eine Bewilligung, wenn die Sicherheit leidet. Mieten überbrückt die Zeit – und wird bei späterem Kauf in den ersten drei Monaten angerechnet.`,
  },
  {
    slug: '24-stunden-betreuung-hilfsmittel', kat: 'Betreuung', kats: ['pflegebetten', 'transfer', 'alltag'], min: 4, datum: '2026-11-22',
    titel: '24-Stunden-Betreuung: Diese Hilfsmittel sollten vor dem Start da sein',
    teaser: 'Damit Betreuungskraft und Familie vom ersten Tag an gut arbeiten können: unsere Ausstattungsliste aus der Praxis.',
    antwort: 'Vor dem Start einer 24-Stunden-Betreuung sollten ein höhenverstellbares Pflegebett, sichere Hilfen im Bad, Transferhilfen und eine Grundausstattung für Hygiene vorhanden sein. Das schützt die Gesundheit der Betreuungskraft und die Sicherheit der betreuten Person.',
    produkte: ['pflegebett-komfort', 'startpaket-pflege-zuhause', 'duschstuhl-komfort', 'sensormatte-bett'],
    faq: [
      ['Organisiert vitabene auch die Betreuung selbst?', 'Ja. vitabene vermittelt und begleitet 24-Stunden-Betreuung in ganz Österreich. Informationen finden Sie auf vitabene.at.'],
      ['Muss alles am ersten Tag da sein?', 'Nein. Bett, Bad und Hygiene sind die Basis. Alles Weitere zeigt sich in den ersten Wochen – die Betreuungskraft weiß meist rasch, was fehlt.'],
    ],
    body: `## Warum die Ausstattung so wichtig ist

Eine Betreuungskraft hebt, stützt und pflegt jeden Tag. Ohne passende Hilfsmittel leidet ihr Rücken – und die Sicherheit der betreuten Person. Gute Ausstattung ist deshalb kein Luxus, sondern Voraussetzung für eine Betreuung, die langfristig funktioniert.

## Die Basisausstattung

| Bereich | Was | Warum |
| --- | --- | --- |
| Schlafen | Pflegebett mit Höhenverstellung | Rückenschonende Pflege, leichteres Aufstehen |
| Bad | Duschstuhl, Haltegriffe, Sitzerhöhung | Sicheres Waschen und Toilettengänge |
| Transfer | Aufstehgurt, Drehscheibe oder Rutschbrett | Umsetzen ohne Heben |
| Hygiene | Bettschutz, Hautpflege-Set, Inkontinenzprodukte | Hautschutz, weniger Wäsche |
| Sicherheit | Nachtlichter, Sensormatte | Ruhigere Nächte für alle |

## Das Zimmer der Betreuungskraft

Auch daran denken: ein eigenes Zimmer mit Bett, Kasten, Tisch und Internetzugang. Wer gut schläft, betreut besser.

## Unser Angebot für vitabene-Familien

Wenn Sie Ihre Betreuung über vitabene organisieren, stimmen wir die Ausstattung im kostenlosen Beratungsgespräch vor Ort mit Ihnen ab und liefern rechtzeitig vor dem ersten Betreuungstag.`,
  },
];

for (const a of A) {
  const fm = [
    `titel: ${y(a.titel)}`, `kategorie: ${y(a.kat)}`, `kategorien: ${y(a.kats)}`, `datum: ${y(a.datum)}`,
    `aktualisiert: ${y('2026-12-12')}`, `lesezeit: ${a.min}`, `teaser: ${y(a.teaser)}`, `antwort: ${y(a.antwort)}`,
    `produkte: ${y(a.produkte)}`,
    `faq:\n${a.faq.map(([q, an]) => `  - q: ${y(q)}\n    a: ${y(an)}`).join('\n')}`,
  ].join('\n');
  writeFileSync(`${out}/${a.slug}.md`, `---\n${fm}\n---\n\n${a.body}\n`);
}
console.log(A.length, 'Ratgeber geschrieben');
