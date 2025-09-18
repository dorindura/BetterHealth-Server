
const express = require("express");
const router = express.Router();

router.post("/all-appointment-settings", async (req, res) => {

    try {
        const {id} = req.body

        const {data, error} = await req.supabase.from("appointment_configs").select("*").eq("doctor_id", id).single();

        if (error) {
            return res.status(400).json({error: error.message});
        }

        return res.status(200).json({data});
    } catch (err) {
        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }
});
router.post("/update-appointment-settings", async (req, res) => {
    try {
        const {id, body} = req.body

        const {data, error} = await req.supabase
            .from("appointment_configs")
            .update(body)
            .eq("doctor_id", id)
            .select();

        if (error) return res.status(500).json({error: error.message});

        return res.status(200).json({message: "Appointment settings updated successfully"});

    } catch (err) {
        console.log("Unexpected error: " + err)
        return res.status(500).json({error: "Internal Server Error"})
    }
});
module.exports = router;