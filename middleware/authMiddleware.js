const authMiddleware = (req, res, next) => {

  console.log("Middleware Executed");

  next();

};

module.exports = authMiddleware;