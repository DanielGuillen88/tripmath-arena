// @desc    Obtener el perfil del usuario autenticado
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
    try {
        // 1. Obtener el usuario autenticado mediante requireAuth
        const user = req.user

        // 2. Devolver los datos del usuario SIN DATOS SENSIBLES
        res.status(200).json(user.toJSON())

    } catch (error) {
        next(error)
    }
}