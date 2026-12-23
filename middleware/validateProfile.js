const validateProfile = (req, res, next) => {
  const { name, email, title, bio } = req.body;

  if (!name || !email || !title || !bio) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'All fields (name, email, title, bio) are required.'
    });
  }

  next();
};

module.exports = validateProfile;