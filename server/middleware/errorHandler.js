// Global error handler. Must be registered LAST, after all routes,
// and must take exactly 4 arguments for Express to recognize it
// as an error-handling middleware.
const errorHandler = (err, req, res, next) => {
    // Mongoose validation errors (e.g. missing required title)
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ error: messages.join(', ') });
    }

    // Mongoose bad ObjectId (malformed :id in the URL)
    if (err.name === 'CastError') {
        return res.status(400).json({ error: `Invalid id: ${err.value}` });
    }

    // Errors we threw ourselves via ApiError (e.g. 404s)
    if (err.statusCode) {
        return res.status(err.statusCode).json({ error: err.message });
    }

    // Anything else (DB connection drops, unexpected crashes, etc.)
    // Log the real error server-side, never leak it to the client.
    console.error('Unexpected error:', err);
    res.status(500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;