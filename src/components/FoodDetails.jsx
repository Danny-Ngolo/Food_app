import { useEffect, useState } from "react";
import styles from "./cssModules/foodDetails.module.css";
import IngredientsList from "./IngredientsList";

export default function FoodDetails({ foodId }) {
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
  const API_KEY = "d50062d7b1ac409ba6fece430b600de3";
  const [food, setFood] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await res.json();

      console.log("food details", data);
      setFood(data);
      setIsLoading(false);
    }

    fetchFood();
  }, [foodId]);
  return (
    <div>
      <div className={styles.recipeCard}>
        <h2 className={styles.recipeName}>{food.title}</h2>
        <img className={styles.recipeImage} src={food.image} alt={food.title} />
        <div className={styles.recipeDetails}>
          <span>
            ⌚<strong>{food.readyInMinutes} Minutes</strong>
          </span>
          <span>👨‍👨‍👦‍👦Servings: {food.serving}</span>
          <span>
            <strong>
              {food.vegetarian ? "🍒 Vegeterian" : "🍖 Non-Vegetarian"}
            </strong>
          </span>
        </div>
        <div>
          <span>
            <strong>$ {food.pricePerServing / 100}</strong> Per Serving
          </span>
        </div>

        <IngredientsList food={food} isLoading={isLoading} />
        <div className={styles.recipeInstructions}>
          <h2>Instructions: </h2>
          {isLoading ? (
            <p>Loading...</p>
          ) : (
            <div>
              <ol>
                {food.analyzedInstructions &&
                food.analyzedInstructions.length > 0
                  ? food.analyzedInstructions[0].steps.map((step) => (
                      <li key={step.number}>{step.step}</li>
                    ))
                  : ""}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
