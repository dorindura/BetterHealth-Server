
const express = require("express");
const router = express.Router();


//########### DOCTOR PROFILE #################
router.post("/doctor-profile", async (req, res) => {
    try {
        const {doctor_id} = req.body;

        const {data, error} = await req.supabase
            .from("portal_doctors")
            .select(
                `
      doctor_id,
      academic_title,
      rating_value,
      rating_votes,
      specialization,
      career_start_date,
      user:portal_creds(first_name, last_name)
    `
            )
            .eq("doctor_id", doctor_id)
            .single();
        if (error) {
            return res.status(400).json({error: error.message});
        }

        res.status(200).json({data});
    } catch (err) {

        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }
});


//########### PATIENT PROFILE #################

router.post("/patient-profile", async (req, res) => {
    try {
        const {patient_id} = req.body;


        const {data, error} = await req.supabase
            .from("portal_patients")
            .select(`patient_id,
            user:portal_creds(first_name,last_name,gender,birth_date)`)
            .eq("patient_id", patient_id)
            .single()

        if (error) return res.status(400).json({error: error.message});

        res.status(200).json({data})
    } catch (err) {
        console.error("Unexpected error:", err);
        return res.status(500).json({error: "Internal Server Error"});
    }
})

module.exports = router;