const express = require('express');
const { createUser, updateUser, deleteUser, login } = require('../controllers');
const router = express.Router();
const {authenticateUser} = require('../middleware/auth');
// Define your routes here



router.get('/', (req, res) => {
  res.send('Welcome to the home page!');
});

router.get('/about', (req, res) => {
  res.send('This is the about page.');
});

router.post('/createuser', authenticateUser, createUser);
router.post('/login',authenticateUser,login);
router.put('/updateuser/:id', authenticateUser, updateUser);
router.delete('/deleteuser/:id', authenticateUser, deleteUser);

module.exports = router;