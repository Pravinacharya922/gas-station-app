export default function NavBar({ setPage }) {
  return (
    <nav style={{
      display: "flex",
      gap: "1rem",
      padding: "1rem 2rem",
      background: "linear-gradient(135deg, #0066cc 0%, #004499 100%)",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <h1 style={{ color: "white", fontSize: "1.5rem", margin: 0, marginRight: "2rem" }}>Gas Station App</h1>
      <button 
        onClick={() => setPage("products")}
        style={{
          background: "rgba(255, 255, 255, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          color: "white",
          padding: "0.6rem 1.2rem",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.2s",
          fontSize: "1rem"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.3)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.2)";
          e.target.style.transform = "translateY(0)";
        }}
      >
        Products
      </button>
      <button 
        onClick={() => setPage("associates")}
        style={{
          background: "rgba(255, 255, 255, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          color: "white",
          padding: "0.6rem 1.2rem",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.2s",
          fontSize: "1rem"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.3)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.2)";
          e.target.style.transform = "translateY(0)";
        }}
      >
        Associates
      </button>
      <button 
        onClick={() => setPage("stations")}
        style={{
          background: "rgba(255, 255, 255, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          color: "white",
          padding: "0.6rem 1.2rem",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.2s",
          fontSize: "1rem"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.3)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255, 255, 255, 0.2)";
          e.target.style.transform = "translateY(0)";
        }}
      >
        Stations
      </button>
    </nav>
  );
}
  