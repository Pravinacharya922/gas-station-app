const express = require("express");
module.exports = function (db) {
    const router = express.Router();

    router.get("/", (req, res) => {
        db.all("SELECT * FROM products", [], (err, rows) => {
            if (err) {
                console.error("GET Error:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json(rows);
        });
    });

    router.post("/", (req, res) => {
        const { name, quantity, price, category, shelf_location } = req.body;
        console.log("POST - Creating product:", { name, quantity, price, category, shelf_location });
        db.run(
            "INSERT INTO products (name, quantity, price, category, shelf_location) VALUES (?,?,?,?,?)",
            [name, quantity, price, category, shelf_location],
            function (err) {
                if (err) {
                    console.error("POST Error:", err);
                    return res.status(500).json({ error: err.message });
                }
                res.json({ id: this.lastID });
            }
        );
    });

    router.put("/:id", (req, res) => {
        const productId = req.params.id;
        const quantity = req.body.quantity;
        const price = req.body.price;

        if (quantity === undefined || price === undefined) {
            return res.status(400).json({ error: "quantity and price are required." });
        }

        const q = parseInt(quantity, 10);
        const p = parseFloat(price);

        if (isNaN(q) || q < 0) {
            return res.status(400).json({ error: "quantity must be a valid non-negative integer." });
        }
        if (isNaN(p) || p < 0) {
            return res.status(400).json({ error: "price must be a valid non-negative number." });
        }

        const query = "UPDATE products SET quantity = ?, price = ? WHERE product_id = ?";
        const params = [q, p, productId];

        console.log("[PUT /products/:id] Update product", productId, "with quantity=", q, "price=", p);

        db.run(query, params, function (err) {
            if (err) {
                console.error("[PUT /products/:id] DB error:", err);
                return res.status(500).json({ error: err.message });
            }
            // Return the updated product
            db.get("SELECT * FROM products WHERE product_id = ?", [productId], (err2, row) => {
                if (err2) {
                    console.error("[PUT /products/:id] SELECT error:", err2);
                    return res.status(500).json({ error: err2.message });
                }
                res.json({ success: true, product: row });
            });
        });
    });

    router.delete("/:id", (req, res) => {
        const productId = req.params.id;
        console.log(`DELETE - Deleting product ${productId}`);
        db.run("DELETE FROM products WHERE product_id = ?", [productId], (err) => {
            if (err) {
                console.error("DELETE Error:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json({ deleted: true });
        });
    });

    return router;
};
