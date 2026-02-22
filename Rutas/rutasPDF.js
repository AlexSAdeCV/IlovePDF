const express = require('express');
const router = express.Router(); // Creamos un mini-servidor de rutas
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// 1. Importamos la función desde nuestro controlador cruzando la "puerta"
const { procesarSello, UnirPDFS, DividirPDFS, OrdenarPDFS } = require('../Controladores/pdfcontroller');

// 2. Definimos la ruta (nota que usamos router.post en lugar de app.post)
router.post('/subir', upload.array('documentoPdf'), async (req, res) => {
    if ((!req.files || req.files.length === 0)) {
        return res.send('No se detectó ningún archivo.');
    }

    try {
        // 3. ¡Usamos nuestro controlador pasándole el buffer del archivo!
        const pdfModificado = await procesarSello(req.file.buffer);
        
        res.contentType('application/pdf');
        res.send(Buffer.from(pdfModificado));
    } catch (error) {
        console.error("Hubo un error:", error);
        res.status(500).send("Error al procesar el documento.");
    }
});

router.post('/unir', upload.array('documentosPdf'), async (req, res) => {
  // Validamos que la lista de archivos exista y no esté vacía
    if (!req.files || req.files.length === 0) {
        return res.send('No se detectaron archivos para unir.');
    }

    try {
        // Le pasamos la lista completa a nuestra herramienta
        const pdfUnido = await UnirPDFS(req.files);
        
        // Devolvemos el PDF nuevo y combinado
        res.contentType('application/pdf');
        res.send(Buffer.from(pdfUnido));
    } catch (error) {
        console.error("Hubo un error al unir:", error);
        res.status(500).send("Error al unir los documentos.");
    }
});

router.post('/dividir', upload.single('documentosPdf'), async (req, res) => {
    if (!req.file) {
        return res.send('No se detectaron archivos para unir.');
    }

    if (!req.body.paginas) {
        return res.send('No se indicaron las páginas a extraer.');
    }

    try {
        const pdfDividido = await DividirPDFS(req.file.buffer, req.body.paginas);
        res.contentType('application/pdf');
        res.send(Buffer.from(pdfDividido));
    } catch (error) {
        console.error("Hubo un error al unir:", error);
        res.status(500).send("Error al dividir los documentos.");
    }
})

router.post('/ordenar', upload.single('documentosPdf'), async (req, res) => {
    if (!req.file) {
        return res.send('No se detectaron archivos para unir.');
    }

    if (!req.body.paginas) {
        return res.send('No se indicaron las páginas a ordenar.');
    }

    try {
        const pdfOrdenado = await DividirPDFS(req.file.buffer, req.body.paginas);
        res.contentType('application/pdf');
        res.send(Buffer.from(pdfOrdenado));
    } catch (error) {
        console.error("Hubo un error al unir:", error);
        res.status(500).send("Error al dividir los documentos.");
    }
})
// Exportamos el enrutador para que el server.js lo pueda usar
module.exports = router;