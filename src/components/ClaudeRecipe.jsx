import React from "react";

export default function ClaudeRecipe({ recipe }) {
  return (
    <section>
      <h2>
        <strong>Chef Claude Recommends:</strong>
      </h2>
      <article className="recipe-container" aria-live="polite">
        <p>{recipe}</p>
      </article>
    </section>
  );
}
