import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "./data/data.json";
import Controls from "./components/Controls/Controls";
import MenuList from "./components/MenuList/MenuList";
import useDebounce from "./hooks/useDebounce";
import "./styles.scss";
import type { FilterType } from "./types/FoodItem";

function App() {
	const navigate = useNavigate();

	const openMealPage = (mealId: string) => {
		navigate(`food/${mealId}`);
	};

	const [selectedFilter, setSelectedFilter] = useState<FilterType>("all");
	const [searchInputValue, setSearchInputValue] = useState<string>("");

	const debouncedSearchValue = useDebounce(searchInputValue, 300);

	const filteredFoodItems = useMemo(() => {
		const normalizedSearchValue = debouncedSearchValue.trim().toLowerCase();

		const filterMatchesCategory = (meal: (typeof data)[number]) => {
			switch (selectedFilter) {
				case "veg":
					return meal.vegitarian;
				case "meat":
					return !meal.vegitarian;
				default:
					return true;
			}
		};

		const filterMatchesSearch = (meal: (typeof data)[number]) => {
			if (!normalizedSearchValue) return true;
			return meal.title.toLowerCase().includes(normalizedSearchValue);
		};

		return data.filter(filterMatchesCategory).filter(filterMatchesSearch);
	}, [selectedFilter, debouncedSearchValue]);

	return (
		<>
			<h1>Let's Chow</h1>

			<Controls
				searchValue={searchInputValue}
				onSearchChange={setSearchInputValue}
				filterValue={selectedFilter}
				onFilterChange={setSelectedFilter}
			/>

			<MenuList meals={filteredFoodItems} onMealClick={openMealPage} />
		</>
	);
}

export default App;
