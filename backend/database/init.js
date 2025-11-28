const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const db = new sqlite3.Database(path.join(__dirname, "../db.sqlite"));

// Helper function to read and execute SQL file
function execSQLFile(filePath) {
    return new Promise((resolve, reject) => {
        const sql = fs.readFileSync(filePath, "utf8");
        db.exec(sql, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

async function initDatabase() {
    try {
        console.log("Initializing database schema...");
        await execSQLFile(path.join(__dirname, "schema.sql"));
        console.log("Database schema initialized successfully!");
    } catch (error) {
        console.error("Error initializing database:", error);
    } finally {
        db.close();
    }
}

// Run the init function
initDatabase();


