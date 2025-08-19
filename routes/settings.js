require("dotenv").config();
const express = require("express");
const router = express.Router();

router.post("/all-appointment-settings", async (req, res) => {
    const {id} = req.body

        const{data,error} = await req.supabase.from("appointment_configs").select("*").eq("doctor_id",id).single();

    if (error) return res.status(500).json({error: error.message});

    res.status(200).json({ data: data,error:null });
});
router.post("/update-appointment-settings", async (req, res) => {
    const {id,body} = req.body

    const { data, error } = await req.supabase
        .from("appointment_configs")
        .update(body)
        .eq("doctor_id", id)
        .select();

    if (error) return res.status(500).json({error: error.message});

    res.status(200).json({ data: data,error:null });
});
module.exports = router;