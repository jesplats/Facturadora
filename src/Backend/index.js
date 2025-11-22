import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 📌 Conexión a MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "BD_PR"
});

// Verificar conexión
db.connect(err => {
    if (err) {
        console.error("Error de conexión:", err);
        return;
    }
    console.log("Conectado a BD_PR");
});

// 📌 Guardar producto desde React
app.post("/agregar", (req, res) => {
    const { nombre, precio, cantidad, total } = req.body;

    const sql = "INSERT INTO productos (nombre, precio, cantidad, total) VALUES (?, ?, ?, ?)";
    db.query(sql, [nombre, precio, cantidad, total], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Producto guardado", id: result.insertId });
    });
});

// 📌 Obtener lista de productos
app.get("/productos", (req, res) => {
    db.query("SELECT * FROM productos", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

app.listen(3001, () => {
    console.log("Servidor backend corriendo en http://localhost:3001");
});
