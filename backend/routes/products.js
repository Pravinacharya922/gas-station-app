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
        const { name, quantity, price, category, shelf_location } = req.body;
        
        // If only quantity is provided, add to existing (for refill/restock)
        if (quantity !== undefined && name === undefined && price === undefined && category === undefined && shelf_location === undefined) {
            db.run(
                "UPDATE products SET quantity = quantity + ? WHERE product_id = ?",
                [quantity, req.params.id],
                () => res.json({ updated: true })
            );
        } else {
            // Full update
            const updates = [];
            const values = [];
            
            if (name !== undefined) {
                updates.push("name = ?");
                values.push(name);
            }
            if (quantity !== undefined) {
                updates.push("quantity = ?");
                values.push(quantity);
            }
            if (price !== undefined) {
                updates.push("price = ?");
                values.push(price);
            }
            if (category !== undefined) {
                updates.push("category = ?");
                values.push(category);
            }
            if (shelf_location !== undefined) {
                updates.push("shelf_location = ?");
                values.push(shelf_location);
            }
            
            values.push(req.params.id);
            db.run(
                `UPDATE products SET ${updates.join(", ")} WHERE product_id = ?`,
                values,
                () => res.json({ updated: true })
            );
        }
    });

    router.delete("/:id", (req, res) => {
        db.run("DELETE FROM products WHERE product_id = ?", req.params.id);
        res.json({ deleted: true });
    });

    return router;
};
