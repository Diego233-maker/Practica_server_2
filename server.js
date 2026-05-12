const express = require('express');
const alumnoModel = require('./models/alumnoModel');

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static('public'));

app.get('/api/alumnos', (req, res) => {
    alumnoModel.obtenerAlumnos((error, results) => {
        if (error) {
            res.status(500).json({ error: 'Error al obtener alumnos' });
        } else {
            res.json(results);
        }
    });
});

app.post('/api/alumnos', (req, res) => {
    const { nombre } = req.body;
    alumnoModel.agregarAlumno(nombre, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Error al agregar alumno' });
        } else {
            res.status(201).json({ message: 'Alumno agregado correctamente' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});