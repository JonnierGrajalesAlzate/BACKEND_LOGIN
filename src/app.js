const express = require("express");
const cors = require("cors");

require("./database/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.use("/productos", productRoutes);

app.get("/", (req, res) => {
    res.send("API funcionando");
});

module.exports = app;