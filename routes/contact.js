require("dotenv").config();
const express = require("express");
const router = express.Router();


router.post("/all-contact-doctor-profile", async (req, res) => {

    const { doctor_id } = req.body;

    const { data, error } = await req.supabase
        .from("portal_doctors")
        .select("contact_phone, contact_email, contact_location")
        .eq("doctor_id",doctor_id)
        .single()

    if (error) return res.status(500).json({ error: error.message });

    res.status(200).json({ data, error: null });
});



router.post("/update-contact-profile", async (req, res) => {

    const { doctor_id,body } = req.body;

    const { data, error } = await req.supabase
        .from("portal_doctors")
        .update(body)
        .eq("doctor_id", doctor_id)
        .select();

    if (error) return res.status(500).json({ error: error.message });

    res.status(200).json({ data, error: null });
});



module.exports = router;