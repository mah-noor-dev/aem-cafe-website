const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    console.log('Access denied. User role:', req.user?.role);
    res.status(403).json({ message: 'Not authorized as admin' });
  }
};

module.exports = { admin };