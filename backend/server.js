const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./db.sqlite");

// Load routes
app.use("/products", require("./routes/products")(db));
app.use("/associates", require("./routes/associates")(db));
app.use("/stations", require("./routes/stations")(db));

const PORT = 4000;
app.listen(PORT, () => console.log("Backend running on port", PORT));
