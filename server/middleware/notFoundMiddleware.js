function notFoundMiddleware(request, _response, next) {
  const error = new Error(`API route not found: ${request.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

module.exports = { notFoundMiddleware };
