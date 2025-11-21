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
        const { hours_worked } = req.body;
        db.run(
            "UPDATE associates SET hours_worked = hours_worked + ? WHERE associate_id = ?",
            [hours_worked, req.params.id],
            () => res.json({ updated: true })
        );
    });

    router.delete("/:id", (req, res) => {
        db.run("DELETE FROM associates WHERE associate_id = ?", req.params.id);
        res.json({ deleted: true });
    });

    return router;
};
