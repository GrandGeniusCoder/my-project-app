import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const HF_API_KEY = process.env.HF_API_KEY;
console.log("Loaded API Key:", HF_API_KEY ? "YES" : "NO");

app.post("/generate-recipe", async (req, res) => {
  const { ingredients } = req.body;

  if (!HF_API_KEY) {
    return res.status(500).json({ recipe: "No API key configured" });
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/bigscience/bloomz-560m",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `Give me a detailed cooking recipe using these ingredients: ${ingredients.join(", ")}`,
        }),
      }
    );

    const text = await response.text();

    if (!response.ok) {
      console.error("HF API Error:", text);
      return res
        .status(500)
        .json({ recipe: "Error fetching recipe from Hugging Face" });
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return res.status(500).json({ recipe: "Invalid response format" });
    }

    const result = data[0]?.generated_text || "No recipe generated";
    res.json({ recipe: result });
  } catch (err) {
    console.error("Server Error:", err);
    res.status(500).json({ recipe: "Error generating recipe" });
  }
});

app.listen(4000, () => console.log("✅ Server running on port 4000"));
