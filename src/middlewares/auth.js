const adminAuth = (req, res, next) => {
  console.log("Admin auth is checking");
  const token = "xyz";
  if (token === "xyz") {
    next();
  } else {
    res.status(401).send("Unauthorised");
  }
};

const userAuth = (req, res, next) => {
  console.log("User auth is checking");
  const token = "xyz";
  if (token === "xyz") {
    next();
  } else {
    res.status(401).send("Unauthorised");
  }
};

module.exports = {
  adminAuth,
  userAuth,
};
