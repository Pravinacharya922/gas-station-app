const express = require("express");
module.exports = function (db) {
    const router = express.Router();

    router.get("/", (req, res) => {
        db.all("SELECT * FROM associates", [], (err, rows) => {
            res.json(rows);
        });
    });

    router.post("/", (req, res) => {
        const { name, birthdate, ssn } = req.body;
        db.run(
            "INSERT INTO associates (name, birthdate, ssn) VALUES (?,?,?)",
            [name, birthdate, ssn],
            function () {
                res.json({ id: this.lastID });
            }
        );
    });

    router.put("/:id", (req, res) => {
        const { name, birthdate, ssn, hours_worked } = req.body;
        
        // If only hours_worked is provided, add to existing (for logging hours)
        if (hours_worked !== undefined && name === undefined && birthdate === undefined && ssn === undefined) {
            db.run(
                "UPDATE associates SET hours_worked = hours_worked + ? WHERE associate_id = ?",
                [hours_worked, req.params.id],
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
            if (birthdate !== undefined) {
                updates.push("birthdate = ?");
                values.push(birthdate);
            }
            if (ssn !== undefined) {
                updates.push("ssn = ?");
                values.push(ssn);
            }
            if (hours_worked !== undefined) {
                updates.push("hours_worked = ?");
                values.push(hours_worked);
            }
            
            values.push(req.params.id);
            db.run(
                `UPDATE associates SET ${updates.join(", ")} WHERE associate_id = ?`,
                values,
                () => res.json({ updated: true })
            );
        }
    });

    router.delete("/:id", (req, res) => {
        db.run("DELETE FROM associates WHERE associate_id = ?", req.params.id);
        res.json({ deleted: true });
    });

    return router;
};
