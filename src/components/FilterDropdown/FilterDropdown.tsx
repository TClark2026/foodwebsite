import type { FilterDropdownProps, FilterType } from "../../types/FoodItem";

export default function FilterDropdown({
	value,
	onChange,
}: FilterDropdownProps) {
	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		onChange(event.target.value as FilterType);
	};

	return (
		<select className="filterDropdown" value={value} onChange={handleChange}>
			<option value="all">Show all</option>
			<option value="veg">Vegetarian only</option>
			<option value="meat">Meat only</option>
		</select>
	);
}
