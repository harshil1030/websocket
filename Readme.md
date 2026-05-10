# Simple WebSocket Demo

This project shows a very small WebSocket setup using Node.js, the `ws` package, and a plain HTML page.

It demonstrates how a browser client can open a persistent WebSocket connection to a server, send messages through that connection, and receive responses without repeatedly making new HTTP requests.

## What Is a WebSocket?

A WebSocket is a communication protocol that keeps a connection open between a client and a server.

With normal HTTP, the browser sends a request and the server sends one response. If the browser needs more data later, it sends another request.

With WebSockets, the connection stays open after it is created. Both the client and the server can send messages over the same connection whenever they need to. This makes WebSockets useful for things like:

- Chat apps
- Live notifications
- Multiplayer games
- Collaborative editors
- Real-time dashboards

WebSocket URLs usually start with:

- `ws://` for an unencrypted WebSocket connection
- `wss://` for an encrypted WebSocket connection, similar to HTTPS

This project uses `ws://localhost:8080` because it is running locally.

## Project Files

- `server.js` creates the WebSocket server.
- `index.html` creates the browser client.
- `package.json` defines the Node.js project and the `ws` dependency.

## How This Project Works

### Server

The server is configured in `server.js`:

```js
const WebSocket = require('ws');

const server = new WebSocket.Server({ port: 8080 });
```

This imports the `ws` library and starts a WebSocket server on port `8080`.

The server then listens for new client connections:

```js
server.on('connection', (socket) => {
    console.log('A client connected');

    socket.send('Welcome to the WebSocket server');
});
```

Each connected client gets its own `socket` object. The server uses that socket to send messages to that specific client.

The server also listens for messages from the client:

```js
socket.on('message', (message) => {
    console.log('Received:', message.toString());

    socket.send('Server got your message');
});
```

When the browser sends a message, the server logs it and sends a response back.

### Client

The client is configured in `index.html`:

```js
const socket = new WebSocket("ws://localhost:8080");
```

This tells the browser to open a WebSocket connection to the local server.

When the connection opens, this handler runs:

```js
socket.onopen = () => {
  addMessage("Connected to server");
};
```

When the server sends a message, this handler receives it:

```js
socket.onmessage = (event) => {
  addMessage(event.data);
};
```

When the user clicks the Send button, the client sends the input value to the server:

```js
socket.send(input.value);
```

The same open WebSocket connection is reused for every message.

## Request Flow

1. Start the Node.js WebSocket server.
2. Open `index.html` in a browser.
3. The browser connects to `ws://localhost:8080`.
4. The server accepts the connection.
5. The server sends a welcome message.
6. The user types a message and clicks Send.
7. The browser sends the message to the server.
8. The server logs the message and sends a response.
9. The browser displays the server response.

## Setup

Install dependencies:

```bash
npm install
```

This installs the `ws` package used by `server.js`.

## Running the Demo

Start the WebSocket server:

```bash
node server.js
```

You should see:

```text
Server started on port 8080
```

Then open `index.html` in a browser.

Type a message into the input box and click Send. The browser will display your message and the server response.

## Important Notes

- The server must be running before the browser page can connect.
- The browser connects to `ws://localhost:8080`, so the server must use port `8080`.
- This is a simple learning example. A production WebSocket app usually needs error handling, reconnect logic, authentication, and secure `wss://` connections.

## Dependency

This project uses:

```json
"ws": "^8.20.0"
```

`ws` is a popular WebSocket library for Node.js. It provides the WebSocket server used in this project.
