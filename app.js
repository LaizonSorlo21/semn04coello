const express = require('express');
const app = express();

const itemsRoutes = require('./routes/items.routes');
const usuariosRoutes = require('./routes/usuarios.routes');

app.use(express.json());

// Rutas
app.use('/items', itemsRoutes);
app.use('/usuarios', usuariosRoutes);
app.use(express.json());
app.use(express.static('public'));


// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
