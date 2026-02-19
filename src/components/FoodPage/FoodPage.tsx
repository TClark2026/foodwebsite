import { useParams } from "react-router-dom";
import data from "../../data/data.json";
import "../../styles.scss";
import type { FoodItem } from "../../types/FoodItem";

export default function FoodPage() {
	const { mealId } = useParams<{ mealId: string }>();

	const meal = data.find((item: FoodItem) => item.id === mealId);

	if (!meal) {
		return <div>Meal not found</div>;
	}

	return (
		<div className="foodContainer">
			<h1>{meal.title}</h1>

			<img src={meal.imageSrc} alt={meal.title} />

			<p>{meal.vegitarian ? "Vegetarian" : "Not vegetarian"}</p>
		</div>
	);
}
