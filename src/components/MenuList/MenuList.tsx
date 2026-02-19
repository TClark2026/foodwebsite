import FoodCard from "../FoodCard/FoodCard";
import type { MenuListProps } from "../../types/FoodItem";

export default function MenuList({ meals, onMealClick }: MenuListProps) {
	return (
		<div className="menuContainer">
			{meals.map((meal) => (
				<FoodCard
					key={meal.id}
					id={meal.id}
					title={meal.title}
					imageSrc={meal.imageSrc}
					vegitarian={meal.vegitarian}
					onClick={() => onMealClick(meal.id)}
				/>
			))}
		</div>
	);
}
