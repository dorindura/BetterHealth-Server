
const express = require("express");
const router = express.Router();


router.post("/all-appointments", async (req, res) => {

    try {
        const {doctor_id} = req.body;

        const {data, error} = await req.supabase
            .from("appointments")
            .select("*")
            .eq("doctor_id", doctor_id);

        if (error) return res.status(500).json({error: error.message});

         res.status(200).json({data});
    } catch (err) {

        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }

});

router.post("/create-appointments", async (req, res) => {

    try {
        const {doctor_id, patient_id, scheduled_at} = req.body;

        const {data, error} = await req.supabase
            .from("appointments")
            .insert([
                {doctor_id, patient_id, scheduled_at}
            ])
            .select()
            .single();

        if (error) return res.status(500).json({error: error.message});
         res.status(201).json({message:"Appointment created successfully"});
    } catch (err) {

        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }
});

module.exports = router;