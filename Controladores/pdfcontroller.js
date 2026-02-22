const { PDFDocument, rgb, PDFInvalidObject, PDFField } = require('pdf-lib');

// Esta función ahora solo recibe los datos crudos (el buffer) y devuelve el PDF modificado
const procesarSello = async (archivoBuffer) => {
    const documentoPdf = await PDFDocument.load(archivoBuffer);
    const paginas = documentoPdf.getPages();
    const primeraPagina = paginas[0];

    primeraPagina.drawText('¡PROCESADO POR MI SERVIDOR!', {
        x: 50,
        y: 500,
        size: 35,
        color: rgb(1, 0, 0),
    });

    return await documentoPdf.save();
};

const UnirPDFS = async(listaarchivos) => {
    const PDFFinal = await PDFDocument.create();

    for (const pdf of listaarchivos) {
        const PDFActual = await PDFDocument.load(pdf.buffer); //Carga el archivo
        const IndicePaginas = PDFActual.getPageIndices();
        const PaginasCopiadas = await PDFFinal.copyPages(PDFActual, IndicePaginas);
        
        for (const pagina of PaginasCopiadas) {
            PDFFinal.addPage(pagina);
        }
    }

    return await PDFFinal.save();
};

const DividirPDFS = async(archivo, paginas) => {
    const paginaarray = paginas.split(',').map(texto => parseInt(texto.trim()) - 1);
    const PDFFInal = await PDFDocument.create();
    const PDFActual = await PDFDocument.load(archivo);
    const PaginasCopiadas = await PDFFInal.copyPages(PDFActual, paginaarray)

    PaginasCopiadas.forEach(pagina => 
        {PDFFInal.addPage(pagina);}
    );

    return await PDFFInal.save();
}

const OrdenarPDFS = async (archivo, paginas) => {
    // 1. Convertimos el texto "3,1,2" en un array de números [2, 0, 1]
    const nuevoOrden = paginas.split(',')
        .map(texto => parseInt(texto.trim()) - 1)
        .filter(num => !isNaN(num)); // Seguridad: ignoramos si no es un número

    const PDFOriginal = await PDFDocument.load(archivo);
    const PDFFinal = await PDFDocument.create();

    // 2. Copiamos las páginas en el orden solicitado
    const paginasOrdenadas = await PDFFinal.copyPages(PDFOriginal, nuevoOrden);

    // 3. Las añadimos al nuevo documento
    paginasOrdenadas.forEach(pagina => PDFFinal.addPage(pagina));

    return await PDFFinal.save();
};

// Exponemos la función al resto de la aplicación
module.exports = { procesarSello, UnirPDFS, DividirPDFS, OrdenarPDFS };