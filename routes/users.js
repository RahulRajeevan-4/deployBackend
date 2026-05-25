var express = require('express');
const { getUsers, deleteAllUsers, showUserForm, postUser } = require('../controllers/userController');
var router = express.Router();

/* GET users listing. */
router.get('/', getUsers);
router.get('/delete', deleteAllUsers);
router.get('/usersForm', showUserForm);
router.post('/usersForm', postUser);


module.exports = router;
