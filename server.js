const WebSocket = require('ws');  // import the WebSocket library

const server = new WebSocket.Server({ port: 8080 });    // create a WebSocket server on port 8080

console.log('Server started on port 8080');             // log that the server has started

server.on('connection', (socket) => {                   // listen for new client connections

    console.log('A client connected');                  // log that a client has connected

    socket.send('Welcome to the WebSocket server');     // send a welcome message to the client

    socket.on('message', (message) => {                 // listen for messages from the client

        console.log('Received:', message.toString());   // log the received message

        socket.send('Server got your message');         // send a response back to the client
    });

});