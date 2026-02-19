import type { ControlsProps } from "../../types/FoodItem";
import FilterDropdown from "../FilterDropdown/FilterDropdown";
import SearchInput from "../SearchInput/SearchInput";

export default function Controls({
	searchValue,
	onSearchChange,
	filterValue,
	onFilterChange,
}: ControlsProps) {
	return (
		<div className="controls">
			<SearchInput
				value={searchValue}
				onChange={onSearchChange}
				placeholder="Search by title..."
			/>
			<FilterDropdown value={filterValue} onChange={onFilterChange} />
		</div>
	);
}
