import type { SearchInputProps } from "../../types/FoodItem";

export default function SearchInput({
	value,
	onChange,
	placeholder,
}: SearchInputProps) {
	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		onChange(event.target.value);
	};

	return (
		<input
			className="searchInput"
			type="search"
			placeholder={placeholder ?? "Search..."}
			value={value}
			onChange={handleChange}
		/>
	);
}
