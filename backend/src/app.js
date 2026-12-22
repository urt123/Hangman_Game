const path = require('path');
const express = require('express');
const routes = require('./routes/gameRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use('/api', routes);
// frontend folder-o ei server theke cholbe
app.use(express.static(path.join(__dirname, '../../frontend')));
app.use(errorHandler);

module.exports = app;