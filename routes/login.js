const express = require('express');
const loginService = require("../services/loginService");

let route = express.Router();

route.post('/try', async (req, res) => {
  loginService.tryLogin(req.body)
  .then((u) => {
    res.status(200).json({success: true, message: `success!`, user: u[0]});
  })
  .catch((e) => {
    console.log(e)
    res.status(500).json({success: false, message: "something went wrong"})
  })
});

route.post('/create', async (req, res) => {
  loginService.createAcc(req.body)
  .then((u) => {
    res.status(200).json({success: true, message: `success!`, user: u[0]});
  })
  .catch((e) => {
    console.log(e)
    res.status(500).json({success: false, message: "something went wrong"})
  })
});

module.exports = route;
