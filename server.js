const express = require("express");
const http = require("http");
const path = require("path");
const { setupSocket } = require("./socket");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

// Serve React frontend
app.use(express.static(path.join(__dirname, "client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

// Setup Socket.io
setupSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
