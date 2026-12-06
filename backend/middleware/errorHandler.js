function errorHandler(err, _req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.name === 'CastError') {
    statusCode = 400;
    message = "Invalid todo ID";
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  } else if (statusCode === 500) {
    console.error(err);
    message = 'Something went wrong on the server';
  }


  res.status(statusCode).json({ success: false,message });
}

module.exports = errorHandler;
