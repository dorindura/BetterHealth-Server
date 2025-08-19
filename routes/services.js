require("dotenv").config();
const express = require("express");
const router = express.Router();


//add new service
router.post("/create-service",async (req,res)=>{
    const {doctor_id,name,price,time,currency} = req.body;
    const updated_at = new Date().toISOString();

    const { data, error } = await req.supabase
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
    if (error) return res.status(500).json({ error: error.message });
    res.status(200).json({ data:data, error: null });
})

//get all services for doctor profile
router.post("/all-services",async (req,res)=>{
    const {doctor_id} = req.body;

    const{data,error} = await req.supabase.from("services").select("*").eq("doctor_id",doctor_id)  .order("created_at", { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.status(200).json({ data:data, error: null });
})
router.post("/update-service",async (req,res)=>{
    const {service_id,body} = req.body;
    console.log(body)
    const { data, error } = await req.supabase
        .from("services")
        .update(body)
        .eq("service_id", service_id)
        .select();

    if (error) return res.status(500).json({ error: error.message });
    res.status(200).json({ data:data, error: null });
})

router.post("/delete-service",async (req,res)=>{
    const {service_id} = req.body;

    const { data, error } = await req.supabase
        .from("services")
        .delete()
        .eq("service_id", service_id);

    if (error) return res.status(500).json({ error: error.message });
    res.status(200).json({ data:data, error: null });
})







module.exports = router;