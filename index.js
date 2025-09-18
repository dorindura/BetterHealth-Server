const express = require("express");
const dotenv = require("dotenv");
const { createClient } = require ("@supabase/supabase-js");
    const authRoutes = require("./routes/auth");
const settingsRoutes = require("./routes/settings");
const appointmentsRoutes = require("./routes/appointments");
const profilesRoutes = require("./routes/profiles");
const servicesRoutes = require("./routes/services");
const contactRoutes = require("./routes/contact");
const aboutRoutes = require("./routes/about");
const searchRoutes = require("./routes/search");

const cors = require("cors");

dotenv.config()

const app = express()
app.use(express.json());

app.use(cors({
    origin: ["http://localhost:5173","http://localhost:4173"],
    credentials: true
}));

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

app.use((req, res, next) => {
    req.supabase = supabase
    next()
})

app.use("/auth", authRoutes)
app.use("", settingsRoutes)
app.use("", appointmentsRoutes)
app.use("/profile", profilesRoutes)
app.use("/", servicesRoutes)
app.use("/contact", contactRoutes)
app.use("/about", aboutRoutes)
app.use("/search", searchRoutes)

const PORT = 3030
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))