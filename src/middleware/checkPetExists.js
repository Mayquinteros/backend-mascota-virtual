const Pet = require("../models/Pet");

const checkPetExists = async (req, res, next) => {
    try {
        const { id } = req.params;

        const pet = await Pet.findById(id);

        if (!pet) {
            return res.status(404).json({ message: "Mascota no encontrada" });
        }

        req.pet = pet; // guardamos la mascota en la request
        next(); // sigue al controller
    } catch (error) {
        return res.status(500).json({ message: "Error verificando mascota" });
    }
};

module.exports = { checkPetExists };

