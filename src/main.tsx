import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import FoodPage from "./components/FoodPage/FoodPage";
import App from "./App";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<App />} />
				<Route path="/food/:mealId" element={<FoodPage />} />
			</Routes>
		</BrowserRouter>
	</StrictMode>,
);
