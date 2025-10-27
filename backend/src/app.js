const express = require('express');
const songRoutes = require('./routes/song.routes');
const cors = require('cors');

const app = express();

app.use(cors()); // it is a middleware that enables Cross-Origin Resource Sharing (CORS).
// it allows requests from different origins like frontend applications running on different domains or ports.
// in our case the frontend might be running on localhost:3000 while the backend is on localhost:5173

app.use(express.json()); // Middleware to parse JSON request bodies

app.use('/', songRoutes);



module.exports = app;