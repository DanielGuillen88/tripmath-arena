import { ERROR_MESSAGES } from "@tripmath-arena/com"

export const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500

    res.status(statusCode).json({
        error: err.message || ERROR_MESSAGES.COMMON.INTERNAL_SERVER_ERROR,
        ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
    })
}