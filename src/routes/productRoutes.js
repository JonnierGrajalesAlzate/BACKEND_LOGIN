const express = require("express");

const router = express.Router();

const {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require("../controllers/productController");

const verificarToken = require("../middlewares/authMiddleware");


// PUBLICAS
router.get("/", obtenerProductos);

router.get("/:id", obtenerProductoPorId);


// PRIVADAS
router.post("/", verificarToken, crearProducto);

router.put("/:id", verificarToken, actualizarProducto);

router.delete("/:id", verificarToken, eliminarProducto);

module.exports = router;