
const { StatusCodes } = require("http-status-codes");

class AppError extends Error {
    constructor(message, httpStatusCode) {
        super(message);
        this.statusCode = httpStatusCode;
        //this.status = `${httpStatusCode} Error`;
        this.status = httpStatusCode >= 500 ? 'error' : 'fail';
        this.isOperational = true;
    }
}

const notFound = (msg = 'Not found') => new AppError(msg, StatusCodes.NOT_FOUND);
const badRequest = (msg = 'Bad request') => new AppError(msg, StatusCodes.BAD_REQUEST);

module.exports = {AppError, notFound, badRequest };
