const { createUserToken, validateToken } = require("../services/auth");

const checkForAuthenticationCookie = (cookieName) => {
  return (req, res, next) => {
    const tokenCookieValue = req.cookies[cookieName];
    if (!tokenCookieValue) {
      return next();
    }
    try {
      const userPayload = validateToken(tokenCookieValue);
      req.user = userPayload;
    } catch (error) {}
    return next();
  };
};

const restrectedToLoggedInUsersOnly = (req, res, next) => {
  if (!req.user) {
    return res.redirect("/");
  }
  next();
};

module.exports = {
  checkForAuthenticationCookie,
  restrectedToLoggedInUsersOnly,
};
