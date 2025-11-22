import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [productos, setProductos] = useState([]);

  const agregarProducto = async () => {
    if (!nombre || !precio || !cantidad) {
      alert("Completa todos los campos");
      return;
    }

    // Enviar al backend
    try {
      await axios.post("http://localhost:3001/productos", {
        nombre,
        cantidad: parseInt(cantidad),
        costo: parseFloat(precio)
      });

      alert("Producto guardado en BD");

    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Error al guardar en servidor");
      return;
    }

    // Agregar al estado local
    const nuevoProducto = {
      id: Date.now(),
      nombre,
      precio: parseFloat(precio),
      cantidad: parseInt(cantidad),
      total: parseFloat(precio) * parseInt(cantidad)
    };

    setProductos([...productos, nuevoProducto]);

    setNombre("");
    setPrecio("");
    setCantidad("");
  };

  const totalGeneral = productos.reduce((acc, item) => acc + item.total, 0);

  return (
    <div style={{ padding: "25px", maxWidth: "700px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>Factura de Productos</h1>

      <div style={{ marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
<button onClick={() => window.open("http://localhost:3001/factura/pdf")}>
  Descargar factura PDF
</button>

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <input
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
        />

        <button onClick={agregarProducto}>Agregar</button>
      </div>

      <table border="1" width="100%" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cant</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>{p.cantidad}</td>
              <td>${p.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ textAlign: "right", marginTop: "20px" }}>
        Total General: ${totalGeneral}
      </h2>
    </div>

    
  );
}

export default App;
