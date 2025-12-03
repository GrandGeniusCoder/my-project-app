export async function generateRecipe(ingredients) {
  try {
    const res = await fetch("http://localhost:4000/generate-recipe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients }),
    });

    const data = await res.json();
    return data.recipe || "No recipe generated";
  } catch (err) {
    console.error("Error fetching recipe from server:", err);
    return "Error fetching recipe";
  }
}
