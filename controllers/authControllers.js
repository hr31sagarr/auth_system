const prisma = require("../config/db");
const bcrypt = require("bcrypt");



// ================= REGISTER =================

const register = async (req, res) => {

  try {

    // data from frontend/postman

    const { name, email, password } = req.body;



    // check if user already exists

    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });




    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });

    }




    // create new user
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({

      data: {
        name,
        email,
        password : hashedPassword,
      },

    });




    res.status(201).json({

      message: "User Registered Successfully",

      user,

    });



  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};









// ================= LOGIN =================

const login = async (req, res) => {

  try {

    const { email, password } = req.body;



    // find user

    const user = await prisma.user.findUnique({

      where: {
        email: email,
      },

    });




    // if user not found

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }




    // check password

    if (user.password !== password) {

      return res.status(400).json({
        message: "Wrong password",
      });

    }




    res.status(200).json({
      message: "Login Successful",
    });



  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};

module.exports = {
  register,
  login,
};