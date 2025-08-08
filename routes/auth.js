require("dotenv").config();
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET;

function authenticateToken(req, res, next) {
    const token = req.cookies.authToken;
    if (!token) return res.status(401).json({ error: "Access denied" });

    jwt.verify(token, SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid token" });
        req.user = user;
        next();
    });

}

router.post("/register", async (req, res) => {
    const {first_name, last_name, email, password} = req.body;

    const {data, error} = await req.supabase.from("portal_creds").insert([{first_name, last_name, email, password}]).select().single();

    if (error) return res.status(500).json({error: error.message})

    const token = jwt.sign({id: data?.id, email: data?.email}, SECRET, {expiresIn: "1h"});
    res.cookie("authToken", token, { httpOnly: true, secure: true, sameSite: "Strict" });
    res.status(200).json({message: "User has been registered successfully.", data});
})

router.post("/login", async (req, res) => {
    const {email, password} = req.body;

    const {data, error} = await req.supabase.from("portal_creds").select("*").eq("email", email).eq("password", password).single()

    if (error || !data) return res.status(401).json({error: "Invalid Credentials"});

    const token = jwt.sign({ id: data?.id, email: data?.email }, SECRET, { expiresIn: "1h" });
    res.cookie("authToken", token, { httpOnly: true, secure: true, sameSite: "Strict" });
    res.status(200).json({message: "Logged in successfully.", user: data});
})

router.get("/protected-data", authenticateToken, (req, res) => {
    res.status(200).json({ message: "Success!", user: req.user });
});

router.get("/check-auth", authenticateToken, (req, res) => {
    res.status(200).json({ user: req.user });
});

router.post("/logout", (req, res) => {
    res.clearCookie("authToken");
    res.status(200).json({ message: "Logged out successfully" });
});

module.exports = router;