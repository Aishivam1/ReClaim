const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Permission not allowed.",
      });
    }

    next();
  };
};

module.exports = roleMiddleware;