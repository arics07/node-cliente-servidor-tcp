const net = require('net');

const server = net.createServer();

//Manejo del evento 'connection' que se emite cuando el cliente le manda un mensaje al servidor
server.on('connection', (socket) => {

    socket.on('data', (data) => {
        console.log(`El ciente ${socket.remoteAddress}:${socket.remotePort} dice: ${data.toString()}`);
        socket.write("Mensaje recibido.");
    });

    socket.on('close', () => {
        console.log("El cliente se ha desconectado. Comunicación finalizada.");
    });

    socket.on('error', (err) => {
        console.error(`Ocurrió un error: ${err.message}`);
    });

});

//Iniciar el servidor
const PORT = 4000;

server.listen(PORT, () => {
    console.log(`Servidor escuchado en el puerto ${server.address().port}`);
});