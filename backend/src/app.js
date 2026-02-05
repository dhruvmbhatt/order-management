const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const menuRoutes = require('./routes/menu');
const ordersRoutes = require('./routes/orders');
const eventsRoutes = require('./routes/events');

const app = express();
app.use(cors());
app.use(bodyParser());

app.use('/menu', menuRoutes);
app.use('/orders', ordersRoutes);
app.use('/orders', eventsRoutes);

module.exports = app;
