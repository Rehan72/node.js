const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');

// Middleware to parse JSON bodies
app.use(express.json());


mongoose.connect("mongodb://admin:admin123@localhost:27017/blogs?authSource=admin")
  .then(() => console.log("Connected to blogs DB"))
  .catch(err => console.log(err));


// app.use((req, res, next) => {
//   const start = Date.now();

//   res.on("finish", () => {
//     const duration = Date.now() - start;

//     console.log(
//       `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`
//     );
//   });

//   next();
// });

// Import routes
const indexRouter = require('./routes/index');
app.use('/', indexRouter);  



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});