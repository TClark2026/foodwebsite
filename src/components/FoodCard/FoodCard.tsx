import "../../styles.scss";
import type { FoodItem } from "../../types/FoodItem";
const FoodCard = ({ title, imageSrc, vegitarian, onClick }: FoodItem) => {
	return (
		<div onClick={onClick} className="foodContainer">
			<h2>{title}</h2>
			<img src={imageSrc} alt={title} />
			<p>{vegitarian ? `Vegeterian Friendly` : `Contains Meat`}</p>
		</div>
	);
};

export default FoodCard;
