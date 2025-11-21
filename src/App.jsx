import { useState } from "react";
import Products from "./pages/Products";
import Associates from "./pages/Associates";
import Stations from "./pages/Stations";
import NavBar from "./components/NavBar";

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <>
      <NavBar setPage={setPage} />
      {page === "products" && <Products />}
      {page === "associates" && <Associates />}
      {page === "stations" && <Stations />}
    </>
  );
}
