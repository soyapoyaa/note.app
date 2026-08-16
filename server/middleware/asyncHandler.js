// Wraps an async route handler so any thrown/rejected error is
// automatically forwarded to Express's error-handling middleware
// via next(err), instead of needing try/catch in every route.
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;