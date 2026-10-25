import type { MealCategory } from '../../../utils/mealCategoryIcon.ts'

export interface RecipeIngredient {
  /** Referenziert FoodItem.id aus food-database.json (siehe Instruktion 2). */
  foodId: string
  amountGrams: number
}

/**
 * Zutatenliste im Wortlaut der Rezeptvorlage (Instruktion 25), z.B. "½ rote
 * Zwiebel" oder "ca. 1 EL natives Olivenöl". Rein für die Anzeige — die
 * Nährwertberechnung läuft weiterhin über `Recipe.ingredients` (Datenbank-ID
 * + Gramm), weil sich solche Angaben nicht 1:1 einem Lebensmittel zuordnen
 * lassen ("Peterli und Dill", Kreuzkümmel ohne Datenbank-Eintrag usw.).
 */
export interface RecipeIngredientGroup {
  /** Zwischentitel, z.B. "Falafel"; fehlt bei Rezepten ohne Gruppen. */
  title?: string
  items: string[]
}

export interface Recipe {
  id: string
  name: string
  /**
   * Mahlzeiten-Kategorie fürs Icon in der Rezeptliste (Instruktion 20).
   * Bewusst das lesbare deutsche Label direkt (siehe `MealCategory`), nicht
   * ein technischer Code — liest sich beim manuellen Bearbeiten von
   * `recipes.json` zugleich wie ein Kommentar. Optional: fehlt/unbekannt →
   * kein Icon.
   */
  category?: MealCategory
  /**
   * Entspricht immer genau einer Portion (Instruktion 19 — bis dahin gab es
   * hier ein zusätzliches `servings`-Feld für Batch-Zubereitungen mit
   * Divisor). Wer eine grössere Zubereitung abbilden will, trägt die volle
   * Zutatenmenge ein und loggt sie ggf. mit `factor` mehrfach (analog zu
   * Menüs, siehe `LogEntryBase.factor`).
   */
  ingredients: RecipeIngredient[]
  /** Optional (Instruktion 25) — fehlt → Detailansicht zeigt `ingredients` mit Datenbank-Namen. */
  ingredientGroups?: RecipeIngredientGroup[]
  /**
   * Zubereitungsschritte, ein Eintrag pro Schritt, ohne Nummerierung im Text
   * (die erzeugt die Detailansicht). Optional, nur bei Rezepten — Menüs
   * haben kein solches Feld. In der UI als "Zubereitung" beschriftet
   * (Instruktion 25), nur in der Detailansicht, nicht in Listen.
   */
  instructions?: string[]
}
