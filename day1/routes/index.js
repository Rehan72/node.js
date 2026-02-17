const express = require('express');
const { createUser,getUserById,getUserByQuery } = require('../controllers');
const router = express.Router();


// router.get('/app/:id', (req, res) => {
//    console.log(req.params.id);
//   res.send('Hello World!');
// });

// router.get('/app', (req, res) => {
//    console.log(req.query);
//   res.send('Query req!');
// });
router.get('/:id',   getUserById);
router.get('/', getUserByQuery);

router.post('/create', createUser);

module.exports = router;