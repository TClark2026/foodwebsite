export type FoodItem = {
	id: string;
	title: string;
	imageSrc: string;
	vegitarian: boolean;
	onClick?: () => void;
};

export type ControlsProps = {
	searchValue: string;
	onSearchChange: (value: string) => void;
	filterValue: FilterType;
	onFilterChange: (value: FilterType) => void;
};

export type FilterType = "all" | "veg" | "meat";

export type FilterDropdownProps = {
	value: FilterType;
	onChange: (value: FilterType) => void;
};

import data from "../data/data.json";
export type Meal = (typeof data)[number];

export type MenuListProps = {
	meals: Meal[];
	onMealClick: (mealId: string) => void;
};

export type SearchInputProps = {
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
};
