const db = require("../database/db");


// OBTENER TODOS
const obtenerProductos = (req, res) => {

    const sql = `SELECT * FROM productos`;

    db.all(sql, [], (err, productos) => {

        if(err){
            return res.status(500).json({
                mensaje: "Error del servidor"
            });
        }

        res.json(productos);

    });

};


// CREAR PRODUCTO
const crearProducto = (req, res) => {

    const {
        nombre,
        descripcion,
        precio,
        stock,
        imagen
    } = req.body;

    // VALIDACIONES
    if(!nombre || !descripcion || !precio || stock == null){
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if(precio <= 0){
        return res.status(400).json({
            mensaje: "El precio debe ser mayor a 0"
        });
    }

    if(stock < 0){
        return res.status(400).json({
            mensaje: "El stock no puede ser negativo"
        });
    }

    const sql = `
        INSERT INTO productos
        (nombre, descripcion, precio, stock, imagen)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [nombre, descripcion, precio, stock, imagen],
        function(err){

            if(err){
                return res.status(500).json({
                    mensaje: "Error al crear producto"
                });
            }

            res.status(201).json({
                mensaje: "Producto creado",
                id: this.lastID
            });

        }
    );

};
const obtenerProductoPorId = (req, res) => {

    const { id } = req.params;

    const sql = `
        SELECT * FROM productos
        WHERE id = ?
    `;

    db.get(sql, [id], (err, producto) => {

        if(err){
            return res.status(500).json({
                mensaje: "Error del servidor"
            });
        }

        if(!producto){
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.json(producto);

    });

};
const actualizarProducto = (req, res) => {

    const { id } = req.params;

    const {
        nombre,
        descripcion,
        precio,
        stock,
        imagen
    } = req.body;

    if(!nombre || !descripcion || !precio || stock == null){
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const sql = `
        UPDATE productos
        SET nombre = ?,
            descripcion = ?,
            precio = ?,
            stock = ?,
            imagen = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [nombre, descripcion, precio, stock, imagen, id],
        function(err){

            if(err){
                return res.status(500).json({
                    mensaje: "Error al actualizar producto"
                });
            }

            if(this.changes === 0){
                return res.status(404).json({
                    mensaje: "Producto no encontrado"
                });
            }

            res.json({
                mensaje: "Producto actualizado"
            });

        }
    );

};
const eliminarProducto = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM productos
        WHERE id = ?
    `;

    db.run(sql, [id], function(err){

        if(err){
            return res.status(500).json({
                mensaje: "Error al eliminar producto"
            });
        }

        if(this.changes === 0){
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.json({
            mensaje: "Producto eliminado"
        });

    });

};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};