const express = require('express');
const app = express();

app.use(express.json());


const hostname = '127.0.0.1';
const port = 3000;
// app.get('/app/:id', (req, res) => {
//    console.log(req.params.id);
//   res.send('Hello World!');
// });

// app.get('/app', (req, res) => {
//    console.log(req.query);
//   res.send('Query req!');
// });

// app.post('/create', (req, res) => {
//    console.log(req.body);
//   res.send('Created! OK!');
// });

app.use('/app', require('./routes/index'));

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});