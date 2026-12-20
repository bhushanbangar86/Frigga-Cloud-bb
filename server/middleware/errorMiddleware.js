function errorMiddleware(error, _request, response, _next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Unexpected server error";

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid MongoDB ObjectId";
  }

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(". ");
  }

  if (error.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(error.keyValue || {})[0];
    message = duplicateField
      ? `Duplicate value for ${duplicateField}`
      : "Duplicate value";
  }

  if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON request body";
  }

  if (statusCode === 500 && process.env.NODE_ENV === "production") {
    message = "Unexpected server error";
  }

  response.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = { errorMiddleware };
