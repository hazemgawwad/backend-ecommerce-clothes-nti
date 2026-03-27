import logger from '../utilites/logger.utilites.js'

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    logger.error(`${err.statusCode} - ${err.message}-${req.originalUrl} - ${req.method} - ${req.ip}`);

    if (res.headersSent) {
        return next(err);
    }

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : null
    });
};
export default globalErrorHandler;