import express from 'express';
import mongoose from 'mongoose';
import conectarDB from './db.js';

const app = express();
const PORT = 3000;

const Libro = mongoose.model(
  'Libro',
  new mongoose.Schema({}, { strict: false }),
  'libros'
);

app.get('/api/libros', async (req, res) => {
  try {
    await conectarDB();
    const libros = await Libro.find({ Disponibilidad: true }).lean();
    return res.status(200).json(libros);
  } catch (error) {
    console.error('Error al listar los libros disponibles:', error.message);
    return res.status(500).json({ error: 'Error al consultar el catálogo' });
  }
});

app.get('/api/libros/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: 'El libro no existe o no está disponible' });
  }

  try {
    await conectarDB();
    const libro = await Libro.findOne({
      _id: req.params.id,
      Disponibilidad: true
    }).lean();

    if (!libro) {
      return res.status(404).json({ error: 'El libro no existe o no está disponible' });
    }

    return res.status(200).json(libro);
  } catch (error) {
    console.error('Error al consultar el catálogo:', error.message);
    return res.status(500).json({ error: 'Error al consultar el catálogo' });
  }
});

app.listen(PORT, () => {
  console.log(`Microservicio de catálogo escuchando en el puerto ${PORT}`);
});
