require("dotenv").config();
const express = require("express");
const router = express.Router();

//Retrieves all the necessary information about the doctor when the profile is clicked
router.post("/doctor-profile", async (req, res) => {

    const { doctor_id } = req.body;

    const { data, error } = await req.supabase
        .from("portal_doctors")
        .select(`
    *,
    user:portal_creds(*)
  `)
        .eq("doctor_id", doctor_id)
        .single();

    if (error) return res.status(500).json({ error: error.message });

    res.status(200).json({ data, error: null });
});

module.exports = router;