const express = require("express");
module.exports = function (db) {
    const router = express.Router();

    router.get("/", (req, res) => {
        db.all(
            `SELECT * FROM refill_stations
             JOIN tanks ON refill_stations.tank_number = tanks.tank_number`,
            [],
            (err, rows) => res.json(rows)
        );
    });

    router.put("/:tank/refill", (req, res) => {
        const { amount } = req.body;
        db.run(
            "UPDATE tanks SET current_amount = current_amount + ? WHERE tank_number = ?",
            [amount, req.params.tank],
            () => res.json({ refilled: true })
        );
    });

    return router;
};
