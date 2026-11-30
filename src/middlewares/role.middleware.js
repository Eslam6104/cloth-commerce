export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    user = req.user;
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: "you are not authorized to access this route" });
    }
    next();
  }
}