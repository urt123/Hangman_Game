module.exports = (error, req, res, next) => {
  console.error(error.message);
  const status = error.status || 500;
  res.status(status).json({ error: status === 500 ? 'Server error' : 'Bad request' });
};