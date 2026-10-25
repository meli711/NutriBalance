# Instruktion: Rezepte ersetzen und Feld «Zubereitung» ergänzen

## Ziel
1. Alle bestehenden Rezepte löschen und durch die 10 untenstehenden Rezepte ersetzen.
2. Ein neues Feld **«Zubereitung»** hinzufügen, das **nur für Rezepte** gilt (nicht für andere Einträge/Inhaltstypen).
3. Die Zubereitung wird **nur in der Detailansicht** eines Rezepts angezeigt, **nicht** in der Übersicht/Liste, auf Karten oder in Vorschauen.

## Anforderungen

### Datenmodell
- Beim Inhaltstyp «Rezept» ein neues Feld `zubereitung` ergänzen.
- Typ: geordnete Liste von Schritten (Array von Texten). Ein Schritt = ein Eintrag; die Nummerierung wird beim Anzeigen automatisch erzeugt und **nicht** im Text gespeichert.
- Das Feld ist optional (leere Liste erlaubt), damit nichts bricht, falls ein Rezept keine Zubereitung hat.
- Andere Inhaltstypen erhalten dieses Feld **nicht**.
- Bestehende Felder (Titel, Kategorie, Zutaten usw.) bleiben unverändert erhalten.

### Bestehende Rezepte ersetzen
- Alle bisherigen Rezepte vollständig entfernen (keine Duplikate, keine Reste).
- Die 10 neuen Rezepte in der untenstehenden Reihenfolge anlegen.
- Zutaten exakt wie angegeben übernehmen (Menge + Zutat getrennt, falls das Datenmodell das vorsieht).
- Zutatengruppen (z. B. bei der Falafel-Bowl) als Zwischentitel innerhalb der Zutatenliste darstellen, falls Gruppen unterstützt werden; sonst als eine fortlaufende Liste.
- Kategorie: Rezept 4 = **Frühstück**, alle anderen = **Hauptmahlzeit**.
- Portionen: jeweils **1 Portion**.

### Anzeige
- **Übersicht/Liste/Karten:** wie bisher (Titel, ggf. Kategorie, Bild usw.) – **ohne** Zubereitung.
- **Detailansicht:** unterhalb der Zutaten einen Abschnitt mit Überschrift **«Zubereitung»** anzeigen, Schritte als nummerierte Liste (1., 2., 3. …).
- Ist die Zubereitung leer, wird der Abschnitt in der Detailansicht ausgeblendet (keine leere Überschrift).
- Falls ein Bearbeitungsformular für Rezepte existiert: Feld «Zubereitung» dort ergänzen (Schritte hinzufügen, entfernen, umsortieren).

### Abnahmekriterien
- [ ] Es existieren genau die 10 untenstehenden Rezepte, keine alten mehr.
- [ ] Jedes Rezept hat die korrekten Zutaten und Zubereitungsschritte.
- [ ] In der Übersicht ist keine Zubereitung sichtbar.
- [ ] In der Detailansicht erscheint «Zubereitung» als nummerierte Liste unter den Zutaten.
- [ ] Andere Inhaltstypen haben kein Feld «Zubereitung».
- [ ] Keine Fehler bei Rezepten ohne Zubereitung.

---

## Rezeptdaten

### 1. Ofen-Süsskartoffeln mit Poulet
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 250 g Süsskartoffeln
- 120 g Pouletbrust
- 50 g Peperoni
- 20 g Microgreens
- ½ rote Zwiebel
- 70 g Cherrytomaten
- 50 g Rucola
- 10 g Kürbiskerne
- ca. 1 EL natives Olivenöl
- 50 g Naturjoghurt mit lebenden Kulturen
- ½ Zitrone (Saft)
- ½ Knoblauchzehe
- ¼ TL Salz (ca. 1,2 g)

**Zubereitung**
1. Ofen auf 200 °C Umluft vorheizen. Süsskartoffeln mit Schale in 2 cm grosse Würfel schneiden, mit 2 TL Olivenöl, Paprika, Thymian und der Hälfte des Salzes mischen und 15 Minuten rösten.
2. Peperoni in Streifen und Zwiebel in Spalten schneiden, dazugeben und weitere 15 Minuten rösten.
3. Poulet mit Pfeffer und dem restlichen Salz würzen und in 1 TL Olivenöl pro Seite 5–6 Minuten braten. In Streifen schneiden.
4. Kürbiskerne ohne Öl 2–3 Minuten rösten.
5. Joghurt mit Zitronensaft, geriebenem Knoblauch, 1 TL Olivenöl und Pfeffer verrühren.
6. Rucola und halbierte Tomaten anrichten, Ofengemüse und Poulet darauflegen, mit Joghurt beträufeln und mit Kürbiskernen und Microgreens bestreuen.

### 2. Griechische Falafel-Bowl
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**

*Falafel*
- 120 g Kichererbsen, gekocht (Dose)
- ¼ Zwiebel
- 10 g Peterli und Dill
- 1 EL Vollkorn-Dinkelmehl
- 1 TL natives Olivenöl
- ½ TL Kreuzkümmel

*Reis*
- 50 g Vollkornreis (oder 40 g Vollkorn- und 10 g schwarzer Reis)
- 1 TL natives Olivenöl
- 4 grüne Oliven
- 15 g Feta

*Gemüse, Salat und Sauce*
- 60 g Karotten
- 60 g Zucchetti
- 1 TL natives Olivenöl
- 2 Cherrytomaten
- 30 g Blattsalat
- 8 g Tahini (Sesampaste)
- 2 TL Zitronensaft
- 10 g Peterli und Dill
- ½ Scheibe Vollkornbrot

**Zubereitung**
1. Reis 35 Minuten in Wasser kochen. Ofen auf 200 °C vorheizen.
2. Kichererbsen, Zwiebel, Kräuter, Kreuzkümmel und Mehl grob mixen, 4 Bällchen formen und mit 1 TL Olivenöl bestreichen.
3. Karotten und Zucchetti in Stängel schneiden, mit 1 TL Olivenöl mischen und mit den Falafel 25 Minuten backen. Die Falafel nach der Hälfte wenden.
4. Tahini mit Zitronensaft und 2 EL Wasser glatt rühren.
5. Reis mit 1 TL Olivenöl und Kräutern mischen, Oliven in Ringen und Feta darüberstreuen.
6. Alles mit Salat, Tomaten, Sauce und Brot anrichten. Kein zusätzliches Salz verwenden.

### 3. Vollkorn-Tortillas mit Bohnen und Gemüse
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 1 Vollkorn-Tortilla, gekauft (ca. 120 g)
- 150 g rote Kidney-Bohnen, gekocht (Dose, gut abgespült)
- ½ kleine rote Zwiebel, Knoblauchzehe und etwas Rapsöl
- 1 TL Kakaopulver, ungesüsst (5 g)
- 1 Karotte (80 g)
- 100 g Cherrytomaten
- 40 g Blattsalat, gemischte Farben
- 10 g Microgreens
- 1 EL Leinöl, kaltgepresst
- ½ Zitrone (Saft) und 1 Scheibe zum Servieren
- 10 g Kürbiskerne

**Zubereitung**
1. Zwiebel und Knoblauch fein hacken und im Rapsöl 3 Minuten andünsten.
2. Bohnen, Kakao, je ½ TL Kreuzkümmel und Paprika sowie 3 EL Wasser dazugeben, 5 Minuten köcheln und grob zerdrücken.
3. Karotte in Stifte schneiden, Tomaten halbieren, Kürbiskerne ohne Öl 2 Minuten rösten.
4. Leinöl mit Zitronensaft und Pfeffer verrühren. Das Leinöl nicht erhitzen.
5. Tortilla in einer Pfanne ohne Öl kurz erwärmen, Bohnen darauf streichen, mit Salat, Karotten, Tomaten und Kürbiskernen belegen.
6. Mit dem Leinöl-Dressing beträufeln, mit Microgreens bestreuen und mit einer Zitronenscheibe servieren.

### 4. Overnight Oats mit Himbeeren und Skyr
Kategorie: **Frühstück** · 1 Portion

**Zutaten**
- 50 g Haferflocken (Vollkorn)
- 12 g (1 EL) Chiasamen
- 150 g Skyr nature
- 1 dl Milch (halbentrahmt)
- 100 g Himbeeren (frisch oder tiefgekühlt)
- 4 Stück (ca. 60 g) Erdbeeren

**Zubereitung**
1. Am Vorabend Haferflocken, Chiasamen, Skyr und Milch in einem Glas verrühren.
2. Die Hälfte der Himbeeren zerdrücken und unterrühren.
3. Zugedeckt mindestens 6 Stunden in den Kühlschrank stellen.
4. Am Morgen umrühren und mit den restlichen Himbeeren und den Erdbeeren servieren.

### 5. Lachs mit Kartoffeln und Bohnensalat
Kategorie: Hauptmahlzeit · 1 Portion · ca. 40 Minuten

**Zutaten**
- 120 g Lachsfilet
- 250 g Kartoffeln (mit Schale)
- 2 TL natives Olivenöl
- 120 g Broccoli
- 80 g weisse Bohnen, gekocht
- 20 g rote Zwiebel
- 1 EL Zitronensaft
- 1 TL Rapsöl
- 1 EL Peterli
- ¼ TL Salz knapp (ca. 0,8 g)

**Zubereitung**
1. Ofen auf 200 °C vorheizen. Kartoffeln mit Schale vierteln, mit Olivenöl, Rosmarin und der Hälfte des Salzes mischen und 35 Minuten backen.
2. Nach 20 Minuten den Lachs mit Pfeffer und Zitronenschale würzen und 12–15 Minuten mitbacken.
3. Broccoli in Röschen 5 Minuten dämpfen.
4. Bohnen abspülen und mit gehackter Zwiebel, Zitronensaft, Rapsöl, Peterli und dem restlichen Salz mischen.
5. Alles zusammen anrichten.

### 6. Couscous-Salatbowl
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 60 g Vollkorn-Couscous
- 100 g Kichererbsen, gekocht
- 50 g Federkohl
- 50 g Granatapfelkerne
- 80 g Gurke
- 2 EL Peterli und Minze
- 15 g Baumnüsse
- Saft von ½ Zitrone
- 2 TL natives Olivenöl
- 20 g Feta
- 1 kleine Prise Salz

**Zubereitung**
1. Couscous mit 1 dl kochendem Wasser übergiessen und zugedeckt 10 Minuten quellen lassen.
2. Federkohl ohne Stiele fein schneiden und mit Zitronensaft und Olivenöl 1 Minute einmassieren.
3. Gurke würfeln, Kräuter hacken, Baumnüsse grob hacken.
4. Alles mit Kichererbsen und Couscous mischen und mit Salz und Pfeffer abschmecken.
5. Mit Granatapfelkernen und Feta servieren.

### 7. Vollkornpenne mit Gemüse
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 80 g Vollkornpenne
- 150 g Zucchetti
- 150 g Cherrytomaten
- 80 g weisse Bohnen, gekocht (Dose, abgespült)
- 1 Knoblauchzehe
- 1 EL natives Olivenöl
- 15 g Parmesan
- 10 g Baumnüsse, grob gehackt
- einige Blätter Basilikum
- 1 Prise Salz (ca. 0,6 g)

**Zubereitung**
1. Penne in Wasser bissfest kochen (10–12 Minuten).
2. Zucchetti würfeln, Knoblauch hacken und beides im Olivenöl 5 Minuten dünsten.
3. Halbierte Tomaten und abgespülte Bohnen dazugeben und 3 Minuten köcheln.
4. Pasta untermischen und mit Salz und Pfeffer abschmecken.
5. Mit Parmesan, Baumnüssen und Basilikum servieren.

### 8. Gefüllte Peperoni mit Quinoa
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 1 grosse rote Peperoni (ca. 200 g)
- 65 g Quinoa
- 100 g schwarze Bohnen, gekocht
- 40 g Mais (Dose)
- 100 g gehackte Tomaten (Dose)
- 30 g Zwiebel
- 2 TL natives Olivenöl
- 25 g Mozzarella
- Saft von ¼ Limette oder Zitrone
- 1 Prise Salz

**Zubereitung**
1. Quinoa in der doppelten Menge Wasser 15 Minuten kochen. Ofen auf 200 °C vorheizen.
2. Zwiebel hacken und im Olivenöl andünsten. Tomaten, Bohnen, Mais, Kreuzkümmel, Paprika und Salz dazugeben und 5 Minuten köcheln. Quinoa und Limettensaft untermischen.
3. Peperoni längs halbieren und entkernen, füllen und in eine Form legen.
4. Mit Mozzarella belegen und 20–25 Minuten backen.

### 9. Zitronen-Poulet-Bowl mit Birne und Feta
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 110 g Pouletbrust
- Saft von ½ Zitrone
- 1 TL Senf
- 2 TL natives Olivenöl
- 150 g Süsskartoffel
- ½ rote Zwiebel
- 1 TL Rapsöl
- 40 g Belugalinsen
- 60 g grüne Bohnen
- 30 g Babyspinat
- 15 g Rucola
- ½ Birne
- 20 g Feta
- 1 TL Randenpulver (oder gefriergetrocknete Himbeeren)
- 15 g Baumnüsse
- 1 EL Granatapfelkerne
- 1 Prise Salz (ca. 0,4 g)

**Zubereitung**
1. Ofen auf 200 °C vorheizen. Poulet mit 1 EL Zitronensaft, ½ TL Senf, 1 TL Olivenöl und Thymian einreiben.
2. Süsskartoffel würfeln, Zwiebel in Spalten schneiden, mit Rapsöl mischen und 25 Minuten backen. Nach 5 Minuten Poulet und Birnenschnitze dazulegen.
3. Linsen 20 Minuten kochen, die Bohnen in den letzten 6 Minuten dazugeben.
4. Restlichen Zitronensaft, Senf und Olivenöl verrühren und mit Spinat und Rucola mischen.
5. Alles anrichten, Poulet in Tranchen schneiden. Feta mit Randenpulver, Baumnüssen und Granatapfel darüberstreuen.

### 10. Gemüse-Paella
Kategorie: Hauptmahlzeit · 1 Portion

**Zutaten**
- 80 g Vollkornreis
- 30 g Zwiebel
- 1 Knoblauchzehe
- 80 g rote Peperoni
- 100 g gehackte Tomaten (Dose)
- 60 g Erbsen (tiefgekühlt)
- 60 g grüne Bohnen
- 80 g weisse Bohnen, gekocht
- 1½ EL natives Olivenöl
- 1,2 dl Gemüsebouillon und 1,5 dl Wasser
- Zitronenschnitz

**Zubereitung**
1. Zwiebel und Knoblauch im Olivenöl andünsten, Peperoni in Streifen dazugeben und 3 Minuten mitdünsten.
2. Reis mit Safran und geräuchertem Paprika kurz mitdünsten.
3. Tomaten, Bouillon und Wasser dazugiessen und zugedeckt 35 Minuten köcheln, bei Bedarf wenig Wasser nachgiessen.
4. Grüne Bohnen nach 25 Minuten, Erbsen und weisse Bohnen nach 30 Minuten dazugeben.
5. Mit einem Zitronenschnitz servieren.
