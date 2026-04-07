const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/items.json');

// Leer datos
const readData = () => {
    if (!fs.existsSync(filePath)) return [];
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
};

// Guardar datos
const writeData = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// GET /items
exports.getItems = (req, res) => {
    const items = readData();
    res.json(items);
};

// GET /items/:id
exports.getItemById = (req, res) => {
    const items = readData();
    const item = items.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({ error: 'Item no encontrado' });
    }

    res.json(item);
};

// POST /items
exports.createItem = (req, res) => {
    const { nombre, descripcion } = req.body;

    if (!nombre || !descripcion) {
        return res.status(400).json({ error: 'Datos inválidos' });
    }

    const items = readData();
    const newItem = {
        id: Date.now(),
        nombre,
        descripcion
    };

    items.push(newItem);
    writeData(items);

    res.status(201).json(newItem);
};

// PUT /items/:id
exports.updateItem = (req, res) => {
    const { nombre, descripcion } = req.body;

    if (!nombre || !descripcion) {
        return res.status(400).json({ error: 'Datos inválidos' });
    }

    const items = readData();
    const index = items.findIndex(i => i.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: 'Item no encontrado' });
    }

    items[index] = {
        ...items[index],
        nombre,
        descripcion
    };

    writeData(items);
    res.json(items[index]);
};

// DELETE /items/:id
exports.deleteItem = (req, res) => {
    const items = readData();
    const newItems = items.filter(i => i.id != req.params.id);

    if (items.length === newItems.length) {
        return res.status(404).json({ error: 'Item no encontrado' });
    }

    writeData(newItems);
    res.json({ mensaje: 'Item eliminado' });
};
