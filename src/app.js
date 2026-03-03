require('dotenv').config();
require('./db/config');


const express = require("express");
const cors = require("cors")
const app = express();

const petRoutes = require("./routes/petRoutes");

// Middlewares
app.use(cors())
app.use(express.json());
app.use("/api/pets", petRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("🐾 App funcionando correctamente");
});

module.exports = app;
