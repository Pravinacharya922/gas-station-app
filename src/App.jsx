import { useState } from "react";
import Products from "./pages/Products";
import Associates from "./pages/Associates";
import Stations from "./pages/Stations";
import NavBar from "./components/NavBar";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div className="app-container">
      <NavBar setPage={setPage} />
      <div className="page-content">
        {page === "products" && <Products />}
        {page === "associates" && <Associates />}
        {page === "stations" && <Stations />}
      </div>
    </div>
  );
}
