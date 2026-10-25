# NutriBalance

Matura-Arbeit von Meliane Sterchi: Nährstoffbedarf vs. Nährstoffaufnahme,
inkl. Rezept-Feature. Reines Frontend-Projekt, installierbar als PWA auf
macOS, iPad/iPhone und Desktop-Browsern.

## Setup

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

Startet den Vite-Dev-Server mit Hot Module Reload unter http://localhost:5173.

## Build

```bash
npm run build
```

Erstellt einen produktionsfähigen Build in `dist/` (inkl. PWA-Manifest und
Service Worker via `vite-plugin-pwa`).

## Build lokal testen

```bash
npm run preview
```

## Linting & Formatierung

```bash
npm run lint
npm run format
```

## Tech-Stack-Entscheidungen

- **Vite statt Webpack**: schnellerer Dev-Server (native ESM, HMR), einfachere
  Konfiguration, eingebauter TypeScript-Support und ein ausgereiftes
  PWA-Plugin (`vite-plugin-pwa`).
- **Vanilla TypeScript statt Framework** (kein React/Vue/Svelte): bewusst
  einfach gehalten, damit sich die Architektur in der schriftlichen Arbeit
  gut erklären lässt. Modularer Aufbau über TS-Module/Klassen.
- **PWA** (Web App Manifest + Service Worker): ermöglicht Installation auf
  macOS, iPad/iPhone ("Zum Home-Bildschirm hinzufügen") und Desktop-Browsern
  ohne App-Store.
- **`localStorage`** für einfache Key-Value-Daten (Alter, Grösse, Geschlecht,
  ausgewählte Nährstoffe, eigene Zutaten – siehe Instruktion 13),
  **`IndexedDB`** (via `idb`) für strukturierte, grössere Daten (z. B.
  Rezepte, Verlauf). Kein Cookie-basierter Storage.
- **Chart.js** ist als spätere Dependency vorgesehen (noch nicht integriert).

## Projektstruktur

```
src/
  app/            App-Einstiegspunkt, Routing/Views
  data/           Datenmodelle, Storage-Zugriff (localStorage/IndexedDB)
  features/       spätere Feature-Module (Bedarf, Aufnahme, Rezepte)
  styles/         CSS
  utils/
public/
  icons/          PWA-Icons (aktuell Platzhalter)
```

## Datenquellen (Rohdaten nicht im Repo)

Die App nutzt Daten Dritter, die für dieses Repo konvertiert bzw. als
Referenz verwendet, aber **nicht selbst veröffentlicht** werden (die
Rohdaten gehören nicht diesem Projekt). Der Ordner `quellen/` ist deshalb
in `.gitignore` und lokal nachzubauen:

1. **Schweizer Nährwertdatenbank** (Basis für `public/data/food-database.json`)
   - Quelle: [naehrwertdaten.ch](https://naehrwertdaten.ch/) (Bundesamt für
     Lebensmittelsicherheit und Veterinärwesen BLV), Excel-Export
     "Generische Lebensmittel" (in diesem Projekt verwendet: V 7.1)
   - Ablegen unter `quellen/Schweizer_Nahrwertdatenbank.xlsx`, danach:
     ```bash
     npm run convert:food-db
     ```
     Details zur Spalten-Zuordnung: `scripts/convert-food-db.ts`.
   - Eigene Markenprodukte, die es in der generischen BLV-Datenbank nicht
     gibt, stehen in `quellen/eigene-produkte.json` (JSON-Array von
     `FoodItem`-Objekten, Werte pro 100 g). Diese Datei _ist_ im Repo (im
     Gegensatz zu den Rohdaten Dritter) und wird von `convert:food-db` in die
     `food-database.json` gemischt: gleiche `id` überschreibt den generischen
     Eintrag, neue `id` wird angehängt. Einträge können optional ein
     `novaGroup` (1–4, Nova-Klassifikation nach Verarbeitungsgrad,
     Instruktion 17) mitbringen — die generische BLV-Datenbank liefert dafür
     keine Datengrundlage und bleibt deshalb ohne diese Angabe.
   - Daneben lassen sich weitere eigene Zutaten **direkt in der App**
     erfassen (Nav-Reiter "Zutaten" → Tab "Eigene Zutaten", Instruktion 13,
     UI-Ort seit Instruktion 14) — ohne Build-Schritt, nur im `localStorage`
     dieses Geräts (ID-Präfix `custom-local-`, um Überschneidungen mit
     `eigene-produkte.json` auszuschliessen). Beide Wege fliessen zur
     Laufzeit über `foodDatabaseService.ts` in dieselbe Suche ein.

2. **DACH-Referenzwerte** (Basis für die Bedarfswerte in
   `src/features/nutrient-requirements/data/referenceValues.ts`)
   - Quelle: [DGE – Referenzwerte für die Nährstoffzufuhr](https://www.dge.de/wissenschaft/referenzwerte/)
     (Deutsche Gesellschaft für Ernährung; dieselben Werte werden von der
     SGE für die Schweiz übernommen, [sge-ssn.ch](https://www.sge-ssn.ch/))
   - Konkret verwendete Unterseiten: `energie`, `protein`,
     `fett-essenzielle-fettsaeuren`, `kohlenhydrate`, `ballaststoffe`,
     `calcium`, `eisen`, `vitamin-c`, `vitamin-b12`, `folat`
   - Ausgewertete Nährstoffe (Bedarf vs. Aufnahme): Energie, Protein, Fett,
     Kohlenhydrate, Ballaststoffe, Calcium, Eisen, Vitamin C, Vitamin B12,
     Folat. Zusätzlich wird Fett in der Nährwerttabelle nach gesättigten,
     einfach und mehrfach ungesättigten Fettsäuren aufgeschlüsselt (ohne
     Bedarfsvergleich, da die DGE dafür keinen Zahlenwert angibt)
   - Für die schriftliche Arbeit wurden lokale HTML-Snapshots dieser Seiten
     archiviert (Stand siehe `source`-Angaben in `referenceValues.ts`) —
     ebenfalls nicht im Repo, da fremder Seiteninhalt.

## Instruktionen (Entwicklungsverlauf)

Die App wurde schrittweise mit Claude Code umgesetzt. Jeder Schritt ist als
Auftrag in `Instruktionen/` dokumentiert (Kontext, Aufgaben, Abgrenzung) und
entspricht grob einem Commit `Instruktion N: …`.

| #   | Thema                                                                                                                                                                           | Datei                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | Projekt-Setup: Vite + TypeScript (strict) + PWA-Grundgerüst                                                                                                                     | [`01-claude-code-setup-instruktion.md`](Instruktionen/01-claude-code-setup-instruktion.md)                     |
| 2   | Schweizer Nährwertdatenbank einbinden + Feature-Modul "Nährstoffbedarf" (DACH-Referenzwerte)                                                                                    | [`02-claude-code-datenbank-bedarf.md`](Instruktionen/02-claude-code-datenbank-bedarf.md)                       |
| 3   | UI für die Profil-Eingabe (Alter, Grösse, Geschlecht …) + Anzeige des berechneten Bedarfs                                                                                       | [`03-claude-code-profil-ui.md`](Instruktionen/03-claude-code-profil-ui.md)                                     |
| 4   | Aufnahme-Feature: Rezepte mit Zutaten, Nährstoffberechnung pro Portion                                                                                                          | [`04-claude-code-rezepte.md`](Instruktionen/04-claude-code-rezepte.md)                                         |
| 5   | Charts: Bedarf vs. Aufnahme als Radar- und Balkendiagramm (Chart.js)                                                                                                            | [`05-claude-code-charts.md`](Instruktionen/05-claude-code-charts.md)                                           |
| 6   | Menü-Builder: eigene Menüs aus Zutaten zusammenstellen, Ablage in IndexedDB                                                                                                     | [`06-claude-code-menu-builder.md`](Instruktionen/06-claude-code-menu-builder.md)                               |
| 7   | Look & Feel: Branding, Design-Pass, Bildsprache (Detail-Plan in `DESIGN.md`)                                                                                                    | [`07-claude-code-look-and-feel.md`](Instruktionen/07-claude-code-look-and-feel.md)                             |
| 8   | JSON-Export eigener Menüs, Merge zurück in `recipes.json`                                                                                                                       | [`08-claude-code-menu-export.md`](Instruktionen/08-claude-code-menu-export.md)                                 |
| 9   | Tages-Log: Rezepte / Menüs / einzelne Zutaten pro Tag erfassen, neuer Startbildschirm                                                                                           | [`09-claude-code-tages-log.md`](Instruktionen/09-claude-code-tages-log.md)                                     |
| 10  | Daten-Backup (Export/Import als eine Datei) auf der Profilseite, Storage-Persistenz                                                                                             | [`10-claude-code-backup.md`](Instruktionen/10-claude-code-backup.md)                                           |
| 11  | Verlauf: Wochen-/Monatsübersicht der Aufnahme pro Nährstoff mit Bedarfs-Linie                                                                                                   | [`11-claude-code-verlauf.md`](Instruktionen/11-claude-code-verlauf.md)                                         |
| 12  | Eigene Markenprodukte in `quellen/eigene-produkte.json` in die Lebensmitteldatenbank mischen; JSON ins PWA-Precache                                                             | [`12-claude-code-eigene-produkte.md`](Instruktionen/12-claude-code-eigene-produkte.md)                         |
| 13  | Eigene Zutaten direkt in der App erfassen/bearbeiten/löschen (nur `localStorage`), Einbindung in Suche + Daten-Backup                                                           | [`13-claude-code-eigene-zutaten.md`](Instruktionen/13-claude-code-eigene-zutaten.md)                           |
| 14  | Neuer Nav-Reiter "Zutaten": Datenbank durchsuchen inkl. Nährwerte + Chart, eigene Zutaten von der Profilseite hierher umgezogen, Nav-Reihenfolge neu sortiert                   | [`14-claude-code-zutaten-seite.md`](Instruktionen/14-claude-code-zutaten-seite.md)                             |
| 15  | Faktor pro Log-Eintrag (Zutat/Rezept/Menü): wie oft ein Eintrag an einem Tag vorkommt                                                                                           | [`15-claude-code-log-faktor.md`](Instruktionen/15-claude-code-log-faktor.md)                                   |
| 16  | Typ-Farben für Zutat/Menü/Rezept (Tages-Log + Listen-/Detail-Screens)                                                                                                           | [`16-claude-code-typ-farben.md`](Instruktionen/16-claude-code-typ-farben.md)                                   |
| 17  | Nova-Score (Verarbeitungsgrad) für eigene Zutaten erfassbar, für Rezepte/Menüs/Tages-Log aus den Zutaten abgeleitet                                                             | [`17-claude-code-nova-score.md`](Instruktionen/17-claude-code-nova-score.md)                                   |
| 18  | Selektiver Import einzelner eigener Zutaten/Menüs aus einer Backup-Datei (z.B. von einer anderen Person), inkl. automatischem Mitimport referenzierter, lokal fehlender Zutaten | [`18-claude-code-import-eigene-zutaten-menus.md`](Instruktionen/18-claude-code-import-eigene-zutaten-menus.md) |
| 19  | `servings` aus dem Rezept-Modell entfernt — ein Rezept entspricht immer genau einer Portion, Rezept-Log-Einträge nutzen wie Menüs nur noch `factor`                             | [`19-claude-code-rezept-ohne-servings.md`](Instruktionen/19-claude-code-rezept-ohne-servings.md)               |
| 20  | Rezept-Kategorie fürs Listen-Icon direkt in `recipes.json` (statt fester ID-Tabelle im Code), neue Kategorie "Getränk", optionale Abfrage beim Export                           | [`20-claude-code-rezept-kategorie-icon.md`](Instruktionen/20-claude-code-rezept-kategorie-icon.md)             |
| 21  | Kategorie (mit Icon) auch für eigene Menüs, wählbar per Dropdown beim Erstellen; Kategorie-Icons zusätzlich pro Zeile im Tages-Log                                              | [`21-claude-code-menu-kategorie.md`](Instruktionen/21-claude-code-menu-kategorie.md)                           |
| 22  | Eigene Menüs nachträglich bearbeiten (Name/Beschreibung/Kategorie/Zutaten), In-Place im Detail-Screen wie bei eigenen Zutaten                                                   | [`22-claude-code-menu-bearbeiten.md`](Instruktionen/22-claude-code-menu-bearbeiten.md)                         |
| 23  | Vitamin B12 und Folat als ausgewertete Nährstoffe (Nährwerttabellen, Chart, Profil, Verlauf), ohne Datenmigration                                                               | [`23-claude-code-vitamin-b12-folat.md`](Instruktionen/23-claude-code-vitamin-b12-folat.md)                     |
| 24  | Fett in der Nährwerttabelle nach gesättigten/einfach/mehrfach ungesättigten Fettsäuren aufgeschlüsselt (reine Information, ohne Bedarfsvergleich)                               | [`24-claude-code-fettsaeuren.md`](Instruktionen/24-claude-code-fettsaeuren.md)                                 |
| 25  | Rezepte ersetzt (10 neue Rezepte), Zutaten im Wortlaut der Vorlage (mit Gruppen) und Zubereitung als nummerierte Liste nur in der Detailansicht                                 | [`25-claude-code-rezepte.md`](Instruktionen/25-claude-code-rezepte.md)                                         |

Ergänzend: [`DESIGN.md`](Instruktionen/DESIGN.md) — Design-Plan zu Instruktion 7
(Farbpalette, Typografie, Bildsprache, konkrete UI-Anpassungen).

## Nächste Schritte

- Weitere Mikronährstoffe in den Referenzwerten ergänzen
- Deployment (siehe `npm run build:nutribalance-subpath` für Unterordner-Hosting)
