/**
 * @file errorHandler.js
 * @description Converts unexpected errors into HTTP responses.
 */
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({ detail: "Internal server error" });
}

module.exports = { errorHandler };
