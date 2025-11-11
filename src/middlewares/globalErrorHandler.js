const { StatusCodes } = require("http-status-codes");
const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode ||
    (typeof err.status === 'number' ? err.status : 500);
    err.status = err.status && typeof err.status === 'string'
      ? err.status
      : statusCode >= 500 ? 'error' : 'fail';
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message || 'Internal server error',
        error: err,
        // stack: err.stack, //we can turn this on for development to see Error Stack
    });
};

module.exports = globalErrorHandler;