const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

// 1. Importamos nuestras nuevas rutas
const rutasPdf = require('./Rutas/rutasPDF');

// 2. Servimos la carpeta del Frontend
app.use(express.static('public'));

// 3. Conectamos las rutas a la aplicación
app.use('/', rutasPdf);

app.listen(PORT, () => {
  console.log(`El servidor está corriendo en http://localhost:${PORT}`);
});