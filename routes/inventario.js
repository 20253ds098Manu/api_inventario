const express = require("express");

const router = express.Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let siguienteId = 4;

router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body ?? {};

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser un entero mayor a cero" });
    }

    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

router.get("/", (req, res) => {
    res.status(200).json(inventario);
});

router.put("/:id/usar", (req, res) => {
    const id = Number(req.params.id);
    const objeto = inventario.find((o) => o.id === id);

    if (!objeto) {
        return res.status(404).json({ mensaje: "Objeto no encontrado" });
    }

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ mensaje: "No se puede usar un objeto con cantidad cero" });
    }

    objeto.cantidad--;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter((o) => o.id !== id);
        return res.status(200).json({
            mensaje: "Objeto utilizado y eliminado del inventario por quedarse sin existencias",
            objeto
        });
    }

    res.status(200).json({ mensaje: "Objeto utilizado", objeto });
});

module.exports = router;
