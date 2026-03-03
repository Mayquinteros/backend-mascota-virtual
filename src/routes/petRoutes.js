const { checkPetExists } = require("../middleware/checkPetExists");
const { body, validationResult } = require("express-validator");
const express = require("express");
const router = express.Router();

const petController = require("../controllers/petController");

router.post(
    "/",
    [
        body("name")
            .trim()
            .notEmpty()
            .withMessage("El nombre es obligatorio")
            .isLength({ min: 3, max: 12 })
            .withMessage("El nombre debe tener entre 3 y 12 caracteres")
            .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/)
            .withMessage("El nombre solo puede contener letras"),

        body("type")
            .trim()
            .notEmpty()
            .withMessage("El tipo es obligatorio"),
    ],
    petController.createPet
);

router.get("/", petController.getPets);

router.put("/feed/:id", checkPetExists, petController.feedPet);
router.put("/rest/:id", checkPetExists, petController.restPet);
router.put("/play/:id", checkPetExists, petController.playPet);

router.delete("/:id", async (req, res) => {
    try {
        await Pet.findByIdAndDelete(req.params.id);
        res.json({ message: "Mascota eliminada" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar mascota" });
    }
});

module.exports = router;