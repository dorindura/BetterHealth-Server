const express = require("express")
const router = express.Router();

//maybe with get method
router.post("/search-doctors", async (req, res) => {

    try {
        const {data, error} = await req.supabase
            .from("portal_doctors")
            .select(`
             doctor_id,academic_title,specialization,rating_value,city,county,country,
             user:portal_creds(first_name,last_name)
  `)

        if (error) return res.status(500).json({error: error.message})
        res.status(200).json({data})
    } catch (err) {
        console.log("Unexpected error: " + err);
        res.status(500).json({error: "Internal Server Error"})
    }

})
router.post("/search-clinics", async (req, res) => {

    try {
        const {data, error} = await req.supabase
            .from("clinics")
            .select(`
             name,rating_value,city,country,county
  `)

        if (error) return res.status(500).json({error: error.message})
        res.status(200).json({data})
    } catch (err) {
        console.log("Unexpected error: " + err);
        res.status(500).json({error: "Internal Server Error"})
    }

})


module.exports = router;