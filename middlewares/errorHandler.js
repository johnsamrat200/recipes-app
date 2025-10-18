// central error handler
const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const response = {
    message: err.message || 'Internal Server Error'
  };

  // include validation errors from mongoose if present
  if (err.name === 'ValidationError') {
    res.status(400);
    response.message = 'Validation Error';
    response.errors = Object.keys(err.errors).map(key => ({
      field: key,
      message: err.errors[key].message
    }));
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
