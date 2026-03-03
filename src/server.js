// Cargamos variables de entorno (.env)
require("dotenv").config();

// Importamos la app de Express
const app = require("./app");

// Importamos la función de conexión a la DB
const connectDB = require("./db/config");

// Puerto desde .env
const PORT = process.env.PORT || 4000;

// Primero conectamos a la base de datos
connectDB();

// Recién si la DB conecta, levantamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

