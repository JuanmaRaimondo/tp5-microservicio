import express from 'express';

const app = express();
const PORT = 3001;
const URL_CATALOGO = 'http://localhost:3000/api/libros';

app.use(express.json());

app.post('/api/prestamos', async (req, res) => {
  const { id_libro, nombre_usuario } = req.body ?? {};

  if (
    (typeof id_libro !== 'string' && typeof id_libro !== 'number') ||
    typeof nombre_usuario !== 'string' ||
    nombre_usuario.trim() === ''
  ) {
    return res.status(400).json({
      error: 'Se requieren id_libro y nombre_usuario'
    });
  }

  try {
    const respuestaCatalogo = await fetch(
      `${URL_CATALOGO}/${encodeURIComponent(id_libro)}`
    );

    if (respuestaCatalogo.status === 404) {
      return res.status(400).json({ error: 'El libro no está disponible' });
    }

    if (!respuestaCatalogo.ok) {
      return res.status(502).json({ error: 'Error al consultar el catálogo' });
    }

    const libro = await respuestaCatalogo.json();
    return res.status(201).json({
      mensaje: 'Préstamo aprobado',
      libro,
      nombre_usuario: nombre_usuario.trim()
    });
  } catch (error) {
    console.error('Error al comunicarse con el servicio de catálogo:', error);
    return res.status(500).json({
      error: 'El servicio de catálogo no responde. Intente más tarde'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Microservicio de préstamos escuchando en el puerto ${PORT}`);
});
