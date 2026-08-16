// Small helper so route handlers can throw an error with a specific
// HTTP status code, and the global error handler knows what to send.
class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

module.exports = ApiError;