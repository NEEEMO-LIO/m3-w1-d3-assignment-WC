 
const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => { //const server was not working
   console.log(`Server running at http://localhost:${PORT}`);
 });