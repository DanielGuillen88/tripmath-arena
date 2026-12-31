import User from '../../models/User.js'
import { VALIDATORS, ERROR_MESSAGES } from '@tripmath-arena/com'

// @desc    Actualizar la contraseña del usuario autenticado
// @route   PATCH /api/auth/password
// @access  Private
export const updatePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body

        // 1. campos obligatorios
        // if (!currentPassword || !newPassword) {
        //     res.status(400)
        //     throw new Error(ERROR_MESSAGES.AUTH.MISSING_FIELDS)
        // }

        // 2. validar contraseña actual
        if (!VALIDATORS.isValidString(currentPassword)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_PASSWORD)
        }

        // 3. validar nueva contraseña
        if (!VALIDATORS.isValidPassword(newPassword)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_PASSWORD)
        }

        // 4. Recuperar al usuario incluyendo el hash de su contraseña
        const user = await User.findById(req.user.id).select('+password')

        if (!user) {
            res.status(404)
            throw new Error(ERROR_MESSAGES.AUTH.USER_NOT_FOUND)
        }

        // 5. autenticar contraseña
        if (!(await user.matchPassword(currentPassword))) {
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_CURRENT_PASSWORD)
        }

        // 6. no repetir contraseña
        if (await user.matchPassword(newPassword)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.SAME_PASSWORD)
        }

        // 7. nueva contraseña
        user.password = newPassword

        // 8. guardamos
        await user.save()

        // 9. Confirmar que la contraseña se ha actualizado
        res.status(200).json({
            message: '✅ Contraseña actualizada correctamente'
        })

    } catch (error) {
        next(error)
    }
}