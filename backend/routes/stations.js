const express = require("express");
module.exports = function (db) {
    const router = express.Router();

    router.post("/create_station", (req, res) => {
        const { capacity, current_amount } = req.body;

        if (capacity == null || current_amount == null) {
            return res.status(400).json({ error: "Missing fields" });
        }

        // create tank
        const insertTank = `
            INSERT INTO tanks (capacity, current_amount)
            VALUES (?, ?)
        `;

        db.run(insertTank, [capacity, current_amount], function (err) {
            if (err) return res.status(500).json({ error: err.message });

            const tankId = this.lastID; //get id of tank number that was just inserted

            //  create new station linked to that tank
            const insertStation = `
            INSERT INTO refill_stations (tank_number)
            VALUES (?)
            `;

            db.run(insertStation, [tankId], function (err2) {
                if (err2) return res.status(500).json({ error: err2.message });

                const pumpId = this.lastID;

                res.status(201).json({
                    message: "Station created",
                    pump_number: pumpId,
                    tank_number: tankId
                });
            });
        });
    });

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

    router.put("/:tank/drain", (req, res) => {
        const { amount } = req.body;
        const tankNumber = req.params.tank;
        
        // get current amount from tanks
        db.get(
            "SELECT current_amount FROM tanks WHERE tank_number = ?",
            [tankNumber],
            (err, row) => {
                if (err) { return res.status(500).json({ error: err.message }); }
                if (!row) { return res.status(404).json({ error: "Tank not found" }); }

                const newAmount = Math.max(0, row.current_amount - Number(amount)); // clamp current_amont from tanks
                
                // update current_amount with new value
                db.run(
                    "UPDATE tanks SET current_amount = ? WHERE tank_number = ?",
                    [newAmount, tankNumber],
                    (err2) => {
                        if (err2) { return res.status(500).json({ error: err2.message }); }
                        res.json({ drained: true, current_amount: newAmount });
                    }
                );
            }
        );
    });


    router.delete("/delete_station/:pump_number", (req, res) => {
        const { pump_number } = req.params;

        if (!pump_number) { return res.status(400).json({ error: "Missing pump_number" }); }

        // find tank number linked to station
        db.get(
            "SELECT tank_number FROM refill_stations WHERE pump_number = ?",
            [pump_number],
            (err, row) => {
                if (err) {return res.status(500).json({ error: err.message });}
                if (!row) {return res.status(404).json({ error: "Station not found" });}

                const tank_number = row.tank_number;

                // first delete the station
                db.run("DELETE FROM refill_stations WHERE pump_number = ?", [pump_number], function (err2) {
                    if (err2) {return res.status(500).json({ error: err2.message });}

                    // then delete then delete teh tank
                    db.run("DELETE FROM tanks WHERE tank_number = ?", [tank_number], function (err3) {
                        if (err3) {return res.status(500).json({ error: err3.message });}

                        res.status(200).json({ message: "Station and tank deleted", pump_number, tank_number });
                    });
                });
            }
        );
    });

    return router;
};
