const db = require("../database/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registro = async (req, res) => {

    const { nombre, correo, password } = req.body;

    // VALIDACIONES
    if(!nombre || !correo || !password){
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if(password.length < 6){
        return res.status(400).json({
            mensaje: "La contraseña debe tener mínimo 6 caracteres"
        });
    }

    // ENCRIPTAR PASSWORD
    const passwordHash = await bcrypt.hash(password, 10);

    // INSERTAR USUARIO
    const sql = `
        INSERT INTO usuarios(nombre, correo, password)
        VALUES(?,?,?)
    `;

    db.run(sql, [nombre, correo, passwordHash], function(err){

        if(err){

    if(err.message.includes("UNIQUE")){
        return res.status(400).json({
            mensaje: "El correo ya existe"
        });
    }

    return res.status(500).json({
        mensaje: "Error del servidor"
    });
}

        res.status(201).json({
            mensaje: "Usuario registrado",
            id: this.lastID
        });

    });

};
const login = (req, res) => {

    const { correo, password } = req.body;

    // VALIDAR CAMPOS
    if(!correo || !password){
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    // BUSCAR USUARIO
    const sql = `
        SELECT * FROM usuarios
        WHERE correo = ?
    `;

    db.get(sql, [correo], async (err, usuario) => {

        if(err){
            return res.status(500).json({
                mensaje: "Error del servidor"
            });
        }

        // VALIDAR SI EXISTE
        if(!usuario){
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        // COMPARAR PASSWORD
        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        );

        if(!passwordCorrecta){
            return res.status(401).json({
                mensaje: "Contraseña incorrecta"
            });
        }

        // GENERAR TOKEN
        const token = jwt.sign(
            {
                id: usuario.id,
                correo: usuario.correo
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            mensaje: "Login exitoso",
            token
        });

    });

};

module.exports = {
    registro,
    login
};