import { getFoodById } from '../../data/foodDatabaseService.ts'
import type { FoodItem } from '../../data/models/food.ts'
import type { UserProfile } from '../../data/models/userProfile.ts'
import { getRequirementOverrides } from '../../data/localStorageService.ts'
import { getRequirementsForProfile } from '../nutrient-requirements/requirementService.ts'
import type { NutrientRequirement } from '../nutrient-requirements/models/requirement.ts'
import { getRecipeById } from './recipeService.ts'
import { calculateNovaGroup, calculateRecipeNutrition } from './nutritionCalculator.ts'
import { renderNutritionSummary } from '../nutrition-summary/nutritionSummaryView.ts'
import type { NutritionSummaryHandle } from '../nutrition-summary/nutritionSummaryView.ts'
import { formatNumber } from '../../utils/formatNumber.ts'

export interface RecipeDetailViewOptions {
  container: HTMLElement
  recipeId: string
  profile: UserProfile
  onBack: () => void
}

// Nur eine Detailansicht ist je aktiv — vor jedem Neu-Rendern und beim
// Verlassen der Ansicht wird das vorherige Chart sauber zerstört (Chart.js
// hält sonst Referenzen auf das entfernte Canvas, z.B. für Resize-Handling).
let activeSummary: NutritionSummaryHandle | null = null

function destroyActiveSummary(): void {
  activeSummary?.destroy()
  activeSummary = null
}

/** Siehe Instruktion 2/3: für nicht abgedeckte Altersgruppen (<15 Jahre) gibt es keine DACH-Referenzwerte. */
function getRequirementsSafely(profile: UserProfile): NutrientRequirement[] {
  try {
    return getRequirementsForProfile(profile, getRequirementOverrides())
  } catch {
    return []
  }
}

export async function renderRecipeDetailView(options: RecipeDetailViewOptions): Promise<void> {
  const { container, recipeId, profile, onBack } = options
  destroyActiveSummary()

  const handleBack = (): void => {
    destroyActiveSummary()
    onBack()
  }

  container.innerHTML = `
    <section class="recipe-detail">
      <p class="recipe-list__status">Lade Rezept…</p>
    </section>
  `

  const recipe = await getRecipeById(recipeId)
  if (!recipe) {
    container.innerHTML = `
      <section class="recipe-detail">
        <p class="field-error" role="alert">Rezept nicht gefunden.</p>
        <button type="button" class="button-secondary" data-action="back">Zurück</button>
      </section>
    `
    container.querySelector('[data-action="back"]')?.addEventListener('click', handleBack)
    return
  }

  const foods = await Promise.all(recipe.ingredients.map((ing) => getFoodById(ing.foodId)))
  const foodsById = new Map<string, FoodItem>()
  foods.forEach((food, index) => {
    if (food) foodsById.set(recipe.ingredients[index]!.foodId, food)
  })

  const nutrientValues = calculateRecipeNutrition(recipe, foodsById)
  // Nova bewertet die Art der Zutat, nicht deren Menge — bewusst mit den
  // unskalierten `recipe.ingredients` statt über `calculatePerServing`.
  const novaGroup = calculateNovaGroup(recipe.ingredients, foodsById)
  const requirements = getRequirementsSafely(profile)

  const ingredientRows = recipe.ingredients
    .map((ingredient) => {
      const food = foodsById.get(ingredient.foodId)
      const name = food?.name.de ?? `Unbekannte Zutat (${ingredient.foodId})`
      return `<tr><td>${name}</td><td>${formatNumber(ingredient.amountGrams)} g</td></tr>`
    })
    .join('')
  const ingredientTable = `
    <table class="recipe-detail__table">
      <tbody>${ingredientRows}</tbody>
    </table>`

  // Mit Wortlaut aus der Vorlage (Instruktion 25): diesen zeigen, die
  // Datenbank-Zuordnung bleibt als aufklappbare Berechnungsgrundlage sichtbar.
  const ingredientGroups = recipe.ingredientGroups ?? []
  const ingredientsHtml =
    ingredientGroups.length > 0
      ? `${ingredientGroups
          .map(
            (group) => `
              ${group.title ? `<h3 class="recipe-detail__group-title">${group.title}</h3>` : ''}
              <ul class="recipe-detail__ingredients">
                ${group.items.map((item) => `<li>${item}</li>`).join('')}
              </ul>`,
          )
          .join('')}
        <details class="recipe-detail__basis">
          <summary>Berechnungsgrundlage (Nährwertdatenbank)</summary>
          ${ingredientTable}
        </details>`
      : ingredientTable

  const steps = recipe.instructions ?? []
  const preparationHtml =
    steps.length > 0
      ? `<h2>Zubereitung</h2>
        <ol class="recipe-detail__steps">
          ${steps.map((step) => `<li>${step}</li>`).join('')}
        </ol>`
      : ''

  container.innerHTML = `
    <section class="recipe-detail">
      <h1 class="type-heading-recipe">${recipe.name}</h1>

      <h2>Zutaten</h2>
      ${ingredientsHtml}

      ${preparationHtml}

      <div data-summary-container></div>

      <button type="button" class="button-secondary" data-action="back">Zurück zur Rezeptliste</button>
    </section>
  `

  const summaryContainer = container.querySelector<HTMLDivElement>('[data-summary-container]')
  if (summaryContainer) {
    activeSummary = renderNutritionSummary({
      container: summaryContainer,
      nutrientValues,
      requirements,
      profile,
      heading: 'Nährwerte',
      novaGroup,
    })
  }

  container.querySelector('[data-action="back"]')?.addEventListener('click', handleBack)
}
