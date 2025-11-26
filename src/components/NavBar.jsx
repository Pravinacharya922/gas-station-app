export default function NavBar({ setPage }) {
    return (
      <nav style={{ display: "flex", gap: "15px", padding: "10px", background: "#ddd", width: "100%" }}>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("associates")}>Associates</button>
        <button onClick={() => setPage("stations")}>Stations</button>
      </nav>
    );
  }
  