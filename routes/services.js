
const express = require("express");
const router = express.Router();


//add new service
router.post("/create-service", async (req, res) => {

    try {
        const {doctor_id, name, price, time, currency} = req.body;
        console.log(doctor_id)
        const updated_at = new Date().toISOString();

        const {data, error} = await req.supabase
            .from(`services`)
            .insert([
                {
                    doctor_id,
                    name,
                    price,
                    time,
                    currency,
                    updated_at
                }
            ]);
        if (error) return res.status(500).json({error: error.message});
         res.status(200).json({message:"Service created successfully"});
    } catch (err) {
        console.log("Unexpected error: " + err)
        return res.status(500).json({error: "Internal Server Error"})
    }


})

//get all services for doctor profile
router.post("/all-services", async (req, res) => {
    try {
        const {doctor_id} = req.body;

        const {
            data,
            error
        } = await req.supabase.from("services").select("*").eq("doctor_id", doctor_id).order("created_at", {ascending: false});

        if (error) return res.status(500).json({error: error.message});
         res.status(200).json({data});
    } catch (err) {
        console.log("Unexpected error: " + err)
        return res.status(500).json({error: "Internal Server Error"})
    }

})
router.post("/update-service", async (req, res) => {

    try {
        const {service_id, body} = req.body;
        console.log(body)
        const {data, error} = await req.supabase
            .from("services")
            .update(body)
            .eq("service_id", service_id)
            .select();

        if (error) return res.status(500).json({error: error.message});
         res.status(200).json({message:"Service updated successfully"});
    } catch (err) {
        console.log("Unexpected error: " + err)
        return res.status(500).json({error: "Internal Server Error"})
    }

})

router.post("/delete-service", async (req, res) => {

    try {
        const {service_id} = req.body;

        const {data, error} = await req.supabase
            .from("services")
            .delete()
            .eq("service_id", service_id);

        if (error) return res.status(500).json({error: error.message});
        return res.status(200).json({message:"Service deleted successfully"});
    } catch (err) {
        console.log("Unexpected error: " + err);
        return res.status(500).json({error: "Internal Server Error"})
    }

})


module.exports = router;