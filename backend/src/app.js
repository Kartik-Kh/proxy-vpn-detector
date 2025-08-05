const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

//Routes
const detectRoute = require('./routes/detect');
app.use("/api/detect", detectRoute);

module.exports = app;
// This file sets up the Express application, enabling CORS and JSON parsing.
// It also sets up the routes for the application, in this case, the `/api/detect
//` route for detecting proxy or VPN IP addresses.
// This file initializes the Express application, enabling CORS and JSON parsing.
// It imports the necessary routes and applies them to the application.
// The application listens for incoming requests and processes them according to the defined routes.