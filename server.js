require("dotenv").config();

const express = require("express");

const app = express();



// database connection

const prisma = require("./config/db");



// routes

const authRoutes = require("./routes/authRoutes");




// middleware

app.use(express.json());




// routes middleware

app.use("/api/auth", authRoutes);




// test route

app.get("/", (req, res) => {

  res.send("Server is running, its authentication page");

});




// server

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(`Server is running on port ${PORT}`);

});