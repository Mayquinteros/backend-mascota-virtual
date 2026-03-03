const { validationResult } = require("express-validator");
const Pet = require("../models/Pet");

const axios = require("axios");

const getAnimalFact = async () => {
    try {
        console.log("🔥 Getting animal fact...");

        const response = await axios.get("https://catfact.ninja/fact");

        console.log("✅ Fact received:", response.data);

        return response.data.fact;

    } catch (error) {
        console.error("❌ Error getting animal fact:", error.message);
        return "Animals are amazing and we can always learn something from them.";
    }
};

// Crear mascota
const createPet = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const pet = new Pet(req.body);
        await pet.save();
        res.status(201).json(pet);
    } catch (error) {
    res.status(500).json({ message: "Error al crear la mascota" });
    }
};

// Obtener mascotas
const getPets = async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json(pets);
    } catch (error) {
    res.status(500).json({ message: "Error al obtener mascotas" });
    }
};

// Alimentar mascota
const feedPet = async (req, res) => {
    try {
        const { id } = req.params;

        const pet = await Pet.findById(id);

        if (!pet) {
            return res.status(404).json({ message: "Mascota no encontrada" });
        }

    // Lógica del juego
    pet.hunger = Math.max(0, pet.hunger - 10);
    pet.happiness = Math.min(100, pet.happiness + 5);

    await pet.save();

    res.json(pet);
    } catch (error) {
    res.status(500).json({ message: "Error al alimentar mascota" });
    }
};

const playPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (!pet) {
            return res.status(404).json({ message: "Mascota no encontrada" });
        }

        if (pet.energy < 15) {
            return res.status(400).json({ message: "No tiene suficiente energía" });
        }

        // Mantengo TU lógica
        pet.happiness = Math.min(pet.happiness + 10, 100);
        pet.energy = Math.max(pet.energy - 15, 0);
        pet.hunger = Math.min(pet.hunger + 5, 100);

        await pet.save();

        // 🔥 Nuevo: obtener dato curioso
        const fact = await getAnimalFact();

        // Ahora devolvemos ambos
        res.json({
            pet,
            fact
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const restPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (!pet) {
            return res.status(404).json({ message: "Mascota no encontrada" });
        }

    pet.energy = Math.min(pet.energy + 20, 100);
    pet.hunger = Math.min(pet.hunger + 5, 100);

    await pet.save();

    res.json(pet);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPet,
    getPets,
    feedPet,
    playPet,
    restPet,
};
