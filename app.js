const express = require('express');
const app = express();
const PUERTO = 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.send('¡Hola Mundo desde Express! Esta es la ruta principal.');
    console.log('Petición recibida en la ruta raíz (/).');
});


app.get('/saludo/:nombre', (req, res) => {
    const nombre = req.params.nombre;
    res.send(`¡Hola, ${nombre}! Bienvenido a tu servidor Express.`);
    console.log(`Petición de saludo para: ${nombre}`);
});

app.get('/json', (req, res) => {
    res.json({
        mensaje: 'Esto es un ejemplo de respuesta JSON.',
        data: {
            servidor: 'Express',
            version: '4.x',
            lenguaje: 'Node.js'
        }
    });
    console.log('Petición recibida en la ruta /json.');
});


app.post('/datos', (req, res) => {
    console.log('Datos recibidos (POST):', req.body);

    if (req.body && req.body.mensaje) {
        return res.json({
            status: 'recibido',
            tuMensaje: req.body.mensaje
        });
    }

    res.status(400).json({
        status: 'error',
        mensaje: 'Formato de datos no válido. Envía un JSON con la propiedad "mensaje".'
    });

    console.log('Petición POST recibida en la ruta /datos.');
});


app.listen(PUERTO, () => {
    console.log(`Servidor Express corriendo en http://localhost:${PUERTO}`);
    console.log('Presiona Ctrl+C para detener el servidor.');
});
