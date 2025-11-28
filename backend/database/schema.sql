CREATE TABLE IF NOT EXISTS products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    price REAL,
    category TEXT,
    shelf_location TEXT
);

CREATE TABLE IF NOT EXISTS associates (
    associate_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    birthdate TEXT,
    ssn TEXT UNIQUE,
    hours_worked REAL DEFAULT 0
);

CREATE TABLE tanks (
    tank_number INTEGER PRIMARY KEY AUTOINCREMENT,
    capacity REAL,
    current_amount REAL
);

CREATE TABLE refill_stations (
    pump_number INTEGER PRIMARY KEY AUTOINCREMENT,
    tank_number INTEGER UNIQUE NOT NULL,
    FOREIGN KEY (tank_number) REFERENCES tanks(tank_number)
);

