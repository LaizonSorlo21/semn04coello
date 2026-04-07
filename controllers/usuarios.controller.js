const axios = require('axios');

// GET /usuarios
exports.getUsuarios = async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        let usuarios = response.data;

        // FILTRO (por ciudad o nombre)
        const { city, name } = req.query;

        if (city) {
            usuarios = usuarios.filter(u => 
                u.address.city.toLowerCase().includes(city.toLowerCase())
            );
        }

        if (name) {
            usuarios = usuarios.filter(u => 
                u.name.toLowerCase().includes(name.toLowerCase())
            );
        }

        // TRANSFORMACIÓN (solo nombre y email)
        usuarios = usuarios.map(u => ({
            nombre: u.name,
            email: u.email
        }));

        res.json(usuarios);

    } catch (error) {
        res.status(500).json({ error: 'Error al consumir API externa' });
    }
};
