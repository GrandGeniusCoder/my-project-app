import React from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import { generateRecipe } from "../api/recipeAI";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);

  const [recipeShown, setRecipeShown] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [aiRecipe, setAiRecipe] = React.useState("");

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prev) => [...prev, newIngredient]);
  }

  async function getAIRecipe() {
    setLoading(true);
    const recipe = await generateRecipe(ingredients);
    setAiRecipe(recipe);
    setLoading(false);
    setRecipeShown(true);
  }

  return (
    <main>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          addIngredient(formData);
          e.target.reset();
        }}
        className="add-ingredient-form"
      >
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <section>
          <h2>Ingredients on hand:</h2>
          <ul className="list-disc list-inside">
            {ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>

          {ingredients.length > 3 && (
            <div className="get-recipe-container">
              <h3>Ready for a recipe?</h3>
              <button onClick={getAIRecipe}>
                {loading ? "Generating..." : "Get a recipe"}
              </button>
            </div>
          )}
        </section>
      )}

      {recipeShown && <ClaudeRecipe recipe={aiRecipe} />}
    </main>
  );
}
