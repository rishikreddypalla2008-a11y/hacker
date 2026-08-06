export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      error: {
        message: 'Forbidden: Admin privilege required to access this security node.',
        code: 'FORBIDDEN',
      },
    });
  }
  next();
};
