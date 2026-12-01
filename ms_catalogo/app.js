import express from 'express';

const app = express();
const PORT = 3000;

const libros = [
  { id: '1', titulo: 'El principito', stock: 5 },
  { id: '2', titulo: 'Cien años de soledad', stock: 3 },
  { id: '3', titulo: 'Don Quijote de la Mancha', stock: 0 }
];

app.get('/api/libros/:id', (req, res) => {
  const libro = libros.find((item) => item.id === req.params.id);

  if (!libro || libro.stock <= 0) {
    return res.status(404).json({ error: 'El libro no existe o no tiene stock' });
  }

  return res.status(200).json(libro);
});

app.listen(PORT, () => {
  console.log(`Microservicio de catálogo escuchando en el puerto ${PORT}`);
});
