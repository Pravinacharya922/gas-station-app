const express = require("express");
module.exports = function (db) {
    const router = express.Router();

    router.get("/", (req, res) => {
        db.all("SELECT * FROM products", [], (err, rows) => {
            res.json(rows);
        });
    });

    router.post("/", (req, res) => {
        const { name, quantity, price, category, shelf_location } = req.body;
        db.run(
            "INSERT INTO products (name, quantity, price, category, shelf_location) VALUES (?,?,?,?,?)",
            [name, quantity, price, category, shelf_location],
            function () {
                res.json({ id: this.lastID });
            }
        );
    });

    router.put("/:id", (req, res) => {
        const { quantity } = req.body;
        db.run(
            "UPDATE products SET quantity = quantity + ? WHERE product_id = ?",
            [quantity, req.params.id],
            () => res.json({ updated: true })
        );
    });

    router.delete("/:id", (req, res) => {
        db.run("DELETE FROM products WHERE product_id = ?", req.params.id);
        res.json({ deleted: true });
    });

    return router;
};
