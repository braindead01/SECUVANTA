export const errorHandler = (err, _req, res, _next) => {
  const status = err.statusCode || (err.code === 11000 ? 409 : 500);
  const message =
    err.code === 11000
      ? 'A record with that unique value already exists.'
      : err.message || 'Internal server error';

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
