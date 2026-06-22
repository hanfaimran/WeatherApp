// middleware/errorHandler.js
// A catch-all error handler that Express calls when next(err) is invoked.
// Without this, unhandled errors leak stack traces to the client in production.

function errorHandler(err, req, res, next) {
  console.error('[unhandled error]', err.message);

  // Don't override a status that was already set
  const status = res.statusCode !== 200 ? res.statusCode : 500;

  res.status(status).json({
    success: false,
    message: err.message || 'An unexpected error occurred.',
  });
}

module.exports = errorHandler;
