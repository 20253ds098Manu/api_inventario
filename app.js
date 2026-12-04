const express = require("express");
const inventarioRouter = require("./routes/inventario");

const app = express();
app.use(express.json());

app.use("/inventario", inventarioRouter);

app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ mensaje: "JSON inválido" });
    }
    res.status(500).json({ mensaje: "Error interno del servidor" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
