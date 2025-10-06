import IngredientItem from "./IngredientItem";

export default function IngredientsList({ food, isLoading }) {
  return (
    <div>
      <div>
        <h2>Ingredients: </h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <div>
            {food.extendedIngredients.map((item) => (
              <IngredientItem key={item.name} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
