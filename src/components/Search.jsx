import { useEffect, useState } from "react";
import styles from "./cssModules/search.module.css";

export default function Search({ foodData, setFoodData }) {
  const [query, setQuery] = useState("burger");
  const apiUrl = "https://api.spoonacular.com/recipes/complexSearch";
  const API_KEY = "d50062d7b1ac409ba6fece430b600de3";

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${apiUrl}?query=${query}&apiKey=${API_KEY}`);
      const data = await res.json();

      console.log(data.results);
      setFoodData(data.results);
    }

    fetchFood();
  }, [query]);

  return (
    <div className={styles.searchContainer}>
      <input
        className={styles.searchInput}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
