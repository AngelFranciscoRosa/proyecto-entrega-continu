const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Responde con un mensaje HTML simple al acceder a la raíz
app.get("/", (req, res) => {
  res.send("<h1>Hola Mundo desde Docker y DevOps</h1>");
});

// Inicia el servidor HTTP en todas las interfaces de red del contenedor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});