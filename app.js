const express = require('express');
const path = require('path');
const routes = require('./routes/index');

const app = express(); 


app.use(express.static('public'));


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');


app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    if (req.method === 'POST') {
      console.log('POST', req.url, req.headers['content-type']);
    }
    next();
  });

app.use('/',routes);

module.exports = app;