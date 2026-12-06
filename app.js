const express = require("express");
const path = require('path');
const app = express();

app.use(express.json());

const boards = require('./routes/canvasRoutes');
app.use(boards);

app.use(express.static('public'));
module.exports = app;