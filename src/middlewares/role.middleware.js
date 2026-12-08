export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    const user = req.user;
    if (!user) {
      return res
        .status(401)
        .json({ message: "Authentication required before authorization" });
    }
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: "you are not authorized to access this route" });
    }
    next();
  }
}