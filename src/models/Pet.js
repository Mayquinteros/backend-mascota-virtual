/**
 * Modelo de la Mascota Virtual
 *
 * Acá definimos:
 * - cómo es una mascota
 * - qué datos guarda
 * - qué tipo de datos son
 */

const mongoose = require("mongoose");

// Creamos el esquema (la forma del documento en MongoDB)
const petSchema = new mongoose.Schema(
    {
    name: {
        type: String,
        required: true, // la mascota debe tener nombre
        trim: true
    },
    type: {
        type: String,
        required: true // perro, gato, etc
    },
    hunger: {
        type: Number,
        default: 50
    },
    happiness: {
        type: Number,
        default: 50
    },
    energy: {
        type: Number,
        default: 50
    }
    },
    {
    timestamps: true // createdAt y updatedAt automáticos
    }
);

// Creamos el modelo
const Pet = mongoose.model("Pet", petSchema);

// Exportamos el modelo
module.exports = Pet;
