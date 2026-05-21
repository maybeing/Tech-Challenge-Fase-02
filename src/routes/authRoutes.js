const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const { createTeacher } = require('../controllers/teacherController');

router.post('/login', login);
router.post('/register', createTeacher);

module.exports = router;