const express = require("express");

const router = express.Router();



// import controllers

const {
  register,
  login,
} = require("../controllers/authControllers");




// ================= REGISTER ROUTE =================

router.post("/register", register);




// ================= LOGIN ROUTE =================

router.post("/login", login);




module.exports = router;