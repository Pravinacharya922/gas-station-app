const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./db.sqlite");

const { products, associates, tanks, refill_stations } = require("../src/Data/dummyData");

// clear database if it's already populated
db.serialize(() => {
  db.run("DELETE FROM products");
  db.run("DELETE FROM associates");
  db.run("DELETE FROM tanks");
  db.run("DELETE FROM refill_stations");
});

// insert data from dummy data
db.serialize(() => {
  // insert products
  const prodStmt = db.prepare(
    "INSERT INTO products (product_id, name, quantity, price, category, shelf_location) VALUES (?, ?, ?, ?, ?, ?)"
  );
  products.forEach(p => {
    prodStmt.run(p.product_id, p.name, p.quantity, p.price, p.category, p.shelf_location);
  });
  prodStmt.finalize();

  // insert associates
  const assocStmt = db.prepare(
    "INSERT INTO associates (associate_id, name, birthdate, ssn, hours_worked) VALUES (?, ?, ?, ?, ?)"
  );
  associates.forEach(a => {
    assocStmt.run(a.associate_id, a.name, a.birthdate, a.ssn, a.hours_worked);
  });
  assocStmt.finalize();

  // insert tanks
  const tankStmt = db.prepare(
    "INSERT INTO tanks (tank_number, capacity, current_amount) VALUES (?, ?, ?)"
  );
  tanks.forEach(t => {
    tankStmt.run(t.tank_number, t.capacity, t.current_amount);
  });
  tankStmt.finalize();

  // insert refill stations
  const stationStmt = db.prepare(
    "INSERT INTO refill_stations (pump_number, tank_number) VALUES (?, ?)"
  );
  refill_stations.forEach(s => {
    stationStmt.run(s.pump_number, s.tank_number);
  });
  stationStmt.finalize();

  console.log("Dummy data inserted successfully.");
});

db.close();
