/**
 * Configuración y conexión a MongoDB
 *
 * Este archivo:
 * - se encarga SOLO de la base de datos
 * - NO levanta el servidor
 * - exporta una función que se llama connectDB
 */
require('dotenv').config(); //conecto con la hoja de .env, lo hizo el profe en la clase, preguntar a chatgpt
// Importamos mongoose (librería que conecta Node con MongoDB)
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI // esto tambien preguntar, lo agregue de la clase, hace la conexion con nuestro enlace a mongo



/**
 * Función que conecta la app con MongoDB
 * Es async porque la conexión tarda un poquito
 */
// estructura try-catch:
const connectDB = async () => {
    try {
    // Intentamos conectar usando la URI guardada en el .env, try: logica que queremos ejecutar
    await mongoose.connect(process.env.MONGO_URI);

    // Si todo sale bien
    console.log("🟢 MongoDB conectado correctamente");
    } catch (error) {
    // Si algo falla, mostramos el error
    console.error("🔴 Error al conectar a MongoDB:", error.message);

    // Cortamos la app si no hay DB
    process.exit(1);
    }
};

connectDB(); //esto lo hizo el profe tambien 

// Exportamos la función para usarla en server.js
module.exports = connectDB;