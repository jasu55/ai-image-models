import { NextRequest, NextResponse } from "next/server";

// Basic ingredient database for common foods
const ingredientDatabase: Record<string, string[]> = {
  // Add common food patterns
  default: [
    "Main ingredients based on the dish type",
    "Seasonings (salt, pepper, spices)",
    "Cooking oil or butter",
    "Herbs and aromatics",
    "Optional garnishes",
  ],
};

function getIngredients(foodName: string): string {
  const lower = foodName.toLowerCase();

  // Check for common patterns
  if (
    lower.includes("salad") ||
    lower.includes("салат") ||
    lower.includes("nogoon")
  ) {
    return `Ingredients for ${foodName}:
- Fresh vegetables (lettuce, tomatoes, cucumbers)
- Dressing (oil, vinegar, or mayo-based)
- Seasonings (salt, pepper)
- Optional: cheese, nuts, protein`;
  }

  if (lower.includes("soup") || lower.includes("шөл")) {
    return `Ingredients for ${foodName}:
- Broth or stock base
- Vegetables (onions, carrots, celery)
- Protein (meat, chicken, or beans)
- Seasonings and herbs
- Optional: noodles or rice`;
  }

  if (lower.includes("pizza")) {
    return `Ingredients for ${foodName}:
- Pizza dough
- Tomato sauce
- Cheese (mozzarella)
- Toppings of choice
- Olive oil and herbs`;
  }

  // Generic response
  return `Ingredients typically used for "${foodName}":

Based on the dish name, common ingredients may include:
- Primary base ingredients (protein, vegetables, or grains)
- Seasonings and spices appropriate to the cuisine
- Cooking fats (oil, butter)
- Flavor enhancers (garlic, onions, herbs)
- Optional garnishes or toppings

For accurate ingredient analysis, please provide more details about the dish or try uploading an image in the Image Analysis tab.`;
}

export async function POST(req: NextRequest) {
  try {
    const { prompt2 } = await req.json();
    if (!prompt2) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    console.log("Processing text prompt:", prompt2);

    const text = getIngredients(prompt2);

    return NextResponse.json({ text: text.trim() });
  } catch (error) {
    console.error("Error generating text:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to generate text: " + errorMessage },
      { status: 500 }
    );
  }
}
