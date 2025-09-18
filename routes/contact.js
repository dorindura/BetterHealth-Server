
const express = require("express");
const router = express.Router();


router.post("/all-contact-doctor-profile", async (req, res) => {

    try {
        const {doctor_id} = req.body;

        const {data, error} = await req.supabase
            .from("portal_doctors")
            .select("contact_phone, contact_email, contact_location")
            .eq("doctor_id", doctor_id)
            .single()

        if (error) return res.status(500).json({error: error.message});

        return res.status(200).json({data});
    } catch (err) {

        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }

});


router.post("/update-contact-doctor-profile", async (req, res) => {

    try {
        const {doctor_id, body} = req.body;

        const {data, error} = await req.supabase
            .from("portal_doctors")
            .update(body)
            .eq("doctor_id", doctor_id)
            .select();

        if (error) return res.status(500).json({error: error.message});

         res.status(200).json({message:"Contact updated successfully"});
    } catch (err) {

        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }

});


module.exports = router;