const express = require("express");
const router = express.Router();

const mainRouter = require('./main');
const loginRouter = require('./login');

router.use('/', mainRouter);
router.use('/login', loginRouter);

module.exports = router;
