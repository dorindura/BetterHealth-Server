require("dotenv")
const express = require("express")
const router = express.Router();


router.post("/all-about-doctor-profile", async (req, res) => {
    try {
        const {doctor_id} = req.body;

        const {data, error} = await req.supabase
            .from("portal_doctors")
            .select("education,experience,description")
            .eq("doctor_id", doctor_id)
            .single()

        if (error) return res.status(400).json({error: error.message})
        res.status(200).json({data})
    } catch (err) {
        console.log("Unexpected error: " + err);
        return res.status(500).json({error: "Internal Server Error"})
    }

})

module.exports = router;