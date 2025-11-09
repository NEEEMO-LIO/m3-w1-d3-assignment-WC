require('dotenv').config();
const mongoose = require('mongoose');

require('./models/Registration'); 
const app = require('./app');

const PORT = 3000;

mongoose.connect(process.env.DATABASE, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});


mongoose.connection
  .on('open', () => {
    console.log('Mongoose connection open');
  })
  .on('error', (err) => {
    console.log(`Connection error: ${err.message}`);
  });


app.listen(PORT, () => { //const server was not working
   console.log(`Server running at http://localhost:${PORT}`);
 });